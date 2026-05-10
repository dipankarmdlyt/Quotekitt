import { Router, type IRouter, type Request, type Response } from "express";
import { eq } from "drizzle-orm";
import { db, proposalsTable, invoicesTable, usersTable } from "@workspace/db";
import {
  GetPublicProposalParams,
  GetPublicProposalResponse,
  SignProposalParams,
  SignProposalBody,
  SignProposalResponse,
} from "@workspace/api-zod";

const router: IRouter = Router();

function serializeProposal(p: typeof proposalsTable.$inferSelect) {
  return {
    ...p,
    pricingTiers: (p.pricingTiers as unknown) ?? null,
    signedAt: p.signedAt?.toISOString() ?? null,
    createdAt: p.createdAt.toISOString(),
    updatedAt: p.updatedAt.toISOString(),
  };
}

function serializeInvoice(inv: typeof invoicesTable.$inferSelect) {
  return {
    ...inv,
    dueDate: inv.dueDate?.toISOString() ?? null,
    paidAt: inv.paidAt?.toISOString() ?? null,
    createdAt: inv.createdAt.toISOString(),
    updatedAt: inv.updatedAt.toISOString(),
  };
}

// Public — no auth required
router.get("/public/proposals/:token", async (req: Request, res: Response): Promise<void> => {
  const params = GetPublicProposalParams.safeParse(req.params);
  if (!params.success) {
    res.status(400).json({ error: params.error.message });
    return;
  }

  const [proposal] = await db
    .select()
    .from(proposalsTable)
    .where(eq(proposalsTable.publicToken, params.data.token));

  if (!proposal) {
    res.status(404).json({ error: "Proposal not found" });
    return;
  }

  // Get sender's display name
  const [user] = await db
    .select()
    .from(usersTable)
    .where(eq(usersTable.id, proposal.userId));

  const businessName = user
    ? [user.firstName, user.lastName].filter(Boolean).join(" ") || null
    : null;

  res.json(
    GetPublicProposalResponse.parse({
      id: proposal.id,
      title: proposal.title,
      status: proposal.status,
      clientName: proposal.clientName,
      businessName,
      aiScope: proposal.aiScope,
      aiTimeline: proposal.aiTimeline,
      aiTerms: proposal.aiTerms,
      pricingTiers: (proposal.pricingTiers as unknown) ?? null,
      signedAt: proposal.signedAt?.toISOString() ?? null,
      createdAt: proposal.createdAt.toISOString(),
    })
  );
});

// Public — no auth required
router.post("/public/proposals/:token/sign", async (req: Request, res: Response): Promise<void> => {
  const params = SignProposalParams.safeParse(req.params);
  if (!params.success) {
    res.status(400).json({ error: params.error.message });
    return;
  }

  const parsed = SignProposalBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.message });
    return;
  }

  const [proposal] = await db
    .select()
    .from(proposalsTable)
    .where(eq(proposalsTable.publicToken, params.data.token));

  if (!proposal) {
    res.status(404).json({ error: "Proposal not found" });
    return;
  }

  if (proposal.signedAt) {
    res.status(409).json({ error: "Proposal already signed" });
    return;
  }

  const now = new Date();

  // Update proposal with signature
  const [signedProposal] = await db
    .update(proposalsTable)
    .set({
      status: "signed",
      signatureData: parsed.data.signatureData,
      signedAt: now,
      signedByName: parsed.data.signerName,
      signedByEmail: parsed.data.signerEmail,
      selectedTierName: parsed.data.selectedTierName,
      selectedTierPrice: parsed.data.selectedTierPrice,
    })
    .where(eq(proposalsTable.publicToken, params.data.token))
    .returning();

  // Auto-generate invoice
  const year = now.getFullYear();
  const randomSuffix = Math.floor(Math.random() * 9000) + 1000;
  const invoiceNumber = `INV-${year}-${randomSuffix}`;

  const dueDate = new Date(now);
  dueDate.setDate(dueDate.getDate() + 30);

  const [invoice] = await db
    .insert(invoicesTable)
    .values({
      userId: proposal.userId,
      proposalId: proposal.id,
      invoiceNumber,
      clientName: parsed.data.signerName,
      clientEmail: parsed.data.signerEmail,
      proposalTitle: proposal.title,
      amount: parsed.data.selectedTierPrice,
      status: "pending",
      dueDate,
    })
    .returning();

  res.json(
    SignProposalResponse.parse({
      proposal: serializeProposal(signedProposal),
      invoice: serializeInvoice(invoice),
    })
  );
});

export default router;
