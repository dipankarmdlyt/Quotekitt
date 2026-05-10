import { Router, type IRouter, type Request, type Response } from "express";
import { eq, and } from "drizzle-orm";
import crypto from "crypto";
import { db, proposalsTable } from "@workspace/db";
import {
  ListProposalsResponse,
  ListProposalsQueryParams,
  CreateProposalBody,
  GetProposalParams,
  GetProposalResponse,
  UpdateProposalParams,
  UpdateProposalBody,
  UpdateProposalResponse,
  DeleteProposalParams,
  GenerateProposalContentParams,
  GenerateProposalContentBody,
  GenerateProposalContentResponse,
  SendProposalParams,
  SendProposalResponse,
} from "@workspace/api-zod";
import { generateProposalWithAI } from "../lib/proposalAI";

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

router.get("/proposals", async (req: Request, res: Response): Promise<void> => {
  if (!req.isAuthenticated()) {
    res.status(401).json({ error: "Not authenticated" });
    return;
  }
  const userId = req.user!.id;

  const query = ListProposalsQueryParams.safeParse(req.query);
  const status = query.success ? query.data.status : undefined;

  let proposals;
  if (status) {
    proposals = await db
      .select()
      .from(proposalsTable)
      .where(and(eq(proposalsTable.userId, userId), eq(proposalsTable.status, status)));
  } else {
    proposals = await db
      .select()
      .from(proposalsTable)
      .where(eq(proposalsTable.userId, userId));
  }

  res.json(ListProposalsResponse.parse(proposals.map(serializeProposal)));
});

router.post("/proposals", async (req: Request, res: Response): Promise<void> => {
  if (!req.isAuthenticated()) {
    res.status(401).json({ error: "Not authenticated" });
    return;
  }
  const userId = req.user!.id;

  const parsed = CreateProposalBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.message });
    return;
  }

  const [proposal] = await db
    .insert(proposalsTable)
    .values({ ...parsed.data, userId, status: "draft" })
    .returning();

  res.status(201).json(serializeProposal(proposal));
});

router.get("/proposals/:id", async (req: Request, res: Response): Promise<void> => {
  if (!req.isAuthenticated()) {
    res.status(401).json({ error: "Not authenticated" });
    return;
  }
  const userId = req.user!.id;

  const params = GetProposalParams.safeParse(req.params);
  if (!params.success) {
    res.status(400).json({ error: params.error.message });
    return;
  }

  const [proposal] = await db
    .select()
    .from(proposalsTable)
    .where(and(eq(proposalsTable.id, params.data.id), eq(proposalsTable.userId, userId)));

  if (!proposal) {
    res.status(404).json({ error: "Proposal not found" });
    return;
  }

  res.json(GetProposalResponse.parse(serializeProposal(proposal)));
});

router.patch("/proposals/:id", async (req: Request, res: Response): Promise<void> => {
  if (!req.isAuthenticated()) {
    res.status(401).json({ error: "Not authenticated" });
    return;
  }
  const userId = req.user!.id;

  const params = UpdateProposalParams.safeParse(req.params);
  if (!params.success) {
    res.status(400).json({ error: params.error.message });
    return;
  }

  const parsed = UpdateProposalBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.message });
    return;
  }

  const [proposal] = await db
    .update(proposalsTable)
    .set(parsed.data as Partial<typeof proposalsTable.$inferInsert>)
    .where(and(eq(proposalsTable.id, params.data.id), eq(proposalsTable.userId, userId)))
    .returning();

  if (!proposal) {
    res.status(404).json({ error: "Proposal not found" });
    return;
  }

  res.json(UpdateProposalResponse.parse(serializeProposal(proposal)));
});

router.delete("/proposals/:id", async (req: Request, res: Response): Promise<void> => {
  if (!req.isAuthenticated()) {
    res.status(401).json({ error: "Not authenticated" });
    return;
  }
  const userId = req.user!.id;

  const params = DeleteProposalParams.safeParse(req.params);
  if (!params.success) {
    res.status(400).json({ error: params.error.message });
    return;
  }

  const [deleted] = await db
    .delete(proposalsTable)
    .where(and(eq(proposalsTable.id, params.data.id), eq(proposalsTable.userId, userId)))
    .returning();

  if (!deleted) {
    res.status(404).json({ error: "Proposal not found" });
    return;
  }

  res.sendStatus(204);
});

router.post("/proposals/:id/generate", async (req: Request, res: Response): Promise<void> => {
  if (!req.isAuthenticated()) {
    res.status(401).json({ error: "Not authenticated" });
    return;
  }
  const userId = req.user!.id;

  const params = GenerateProposalContentParams.safeParse(req.params);
  if (!params.success) {
    res.status(400).json({ error: params.error.message });
    return;
  }

  const parsed = GenerateProposalContentBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.message });
    return;
  }

  const [existing] = await db
    .select()
    .from(proposalsTable)
    .where(and(eq(proposalsTable.id, params.data.id), eq(proposalsTable.userId, userId)));

  if (!existing) {
    res.status(404).json({ error: "Proposal not found" });
    return;
  }

  req.log.info({ proposalId: params.data.id }, "Generating AI proposal content");

  const generated = await generateProposalWithAI(
    parsed.data.projectDescription,
    parsed.data.clientName ?? existing.clientName ?? undefined,
    parsed.data.industry ?? undefined,
    parsed.data.budget ?? undefined,
  );

  const [updated] = await db
    .update(proposalsTable)
    .set({
      aiScope: generated.scope,
      aiTimeline: generated.timeline,
      aiTerms: generated.terms,
      pricingTiers: generated.pricingTiers as unknown as Record<string, unknown>,
      status: "draft",
    })
    .where(eq(proposalsTable.id, params.data.id))
    .returning();

  res.json(GenerateProposalContentResponse.parse(serializeProposal(updated)));
});

router.post("/proposals/:id/send", async (req: Request, res: Response): Promise<void> => {
  if (!req.isAuthenticated()) {
    res.status(401).json({ error: "Not authenticated" });
    return;
  }
  const userId = req.user!.id;

  const params = SendProposalParams.safeParse(req.params);
  if (!params.success) {
    res.status(400).json({ error: params.error.message });
    return;
  }

  const [existing] = await db
    .select()
    .from(proposalsTable)
    .where(and(eq(proposalsTable.id, params.data.id), eq(proposalsTable.userId, userId)));

  if (!existing) {
    res.status(404).json({ error: "Proposal not found" });
    return;
  }

  const publicToken = existing.publicToken ?? crypto.randomUUID();

  const [updated] = await db
    .update(proposalsTable)
    .set({ status: "sent", publicToken })
    .where(eq(proposalsTable.id, params.data.id))
    .returning();

  res.json(SendProposalResponse.parse(serializeProposal(updated)));
});

export default router;
