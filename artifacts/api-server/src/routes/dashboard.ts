import { Router, type IRouter, type Request, type Response } from "express";
import { eq, sql } from "drizzle-orm";
import { db, proposalsTable, invoicesTable, clientsTable } from "@workspace/db";
import {
  GetDashboardStatsResponse,
  GetDashboardActivityResponse,
} from "@workspace/api-zod";

const router: IRouter = Router();

router.get("/dashboard/stats", async (req: Request, res: Response): Promise<void> => {
  if (!req.isAuthenticated()) {
    res.status(401).json({ error: "Not authenticated" });
    return;
  }
  const userId = req.user!.id;

  const [proposalStats] = await db
    .select({
      total: sql<number>`count(*)::int`,
      sent: sql<number>`count(*) filter (where status = 'sent')::int`,
      signed: sql<number>`count(*) filter (where status = 'signed')::int`,
    })
    .from(proposalsTable)
    .where(eq(proposalsTable.userId, userId));

  const [invoiceStats] = await db
    .select({
      totalRevenue: sql<number>`coalesce(sum(amount) filter (where status = 'paid'), 0)`,
      pendingRevenue: sql<number>`coalesce(sum(amount) filter (where status = 'pending'), 0)`,
    })
    .from(invoicesTable)
    .where(eq(invoicesTable.userId, userId));

  const [clientStats] = await db
    .select({ total: sql<number>`count(*)::int` })
    .from(clientsTable)
    .where(eq(clientsTable.userId, userId));

  const total = proposalStats?.total ?? 0;
  const sent = proposalStats?.sent ?? 0;
  const signed = proposalStats?.signed ?? 0;
  const conversionRate = sent > 0 ? Math.round((signed / sent) * 100) : 0;

  res.json(
    GetDashboardStatsResponse.parse({
      totalProposals: total,
      sentProposals: sent,
      signedProposals: signed,
      totalRevenue: Number(invoiceStats?.totalRevenue ?? 0),
      pendingRevenue: Number(invoiceStats?.pendingRevenue ?? 0),
      totalClients: clientStats?.total ?? 0,
      conversionRate,
    })
  );
});

router.get("/dashboard/activity", async (req: Request, res: Response): Promise<void> => {
  if (!req.isAuthenticated()) {
    res.status(401).json({ error: "Not authenticated" });
    return;
  }
  const userId = req.user!.id;

  // Recent proposals
  const recentProposals = await db
    .select()
    .from(proposalsTable)
    .where(eq(proposalsTable.userId, userId))
    .orderBy(sql`updated_at desc`)
    .limit(5);

  // Recent invoices
  const recentInvoices = await db
    .select()
    .from(invoicesTable)
    .where(eq(invoicesTable.userId, userId))
    .orderBy(sql`created_at desc`)
    .limit(5);

  const activity: Array<{ id: number; type: string; description: string; createdAt: string }> = [];

  for (const p of recentProposals) {
    const name = p.clientName ?? "Unknown client";
    let description = "";
    let type = "proposal_created";

    if (p.status === "signed") {
      type = "proposal_signed";
      description = `${name} signed "${p.title}"`;
    } else if (p.status === "sent") {
      type = "proposal_sent";
      description = `Proposal "${p.title}" sent to ${name}`;
    } else {
      description = `Proposal "${p.title}" created`;
    }

    activity.push({ id: p.id * 100, type, description, createdAt: p.updatedAt.toISOString() });
  }

  for (const inv of recentInvoices) {
    const name = inv.clientName ?? "Unknown client";
    const type = inv.status === "paid" ? "invoice_paid" : "invoice_created";
    const description =
      inv.status === "paid"
        ? `Invoice ${inv.invoiceNumber} paid by ${name} — $${inv.amount.toLocaleString()}`
        : `Invoice ${inv.invoiceNumber} generated for ${name} — $${inv.amount.toLocaleString()}`;
    activity.push({ id: inv.id * 100 + 1, type, description, createdAt: inv.createdAt.toISOString() });
  }

  // Sort by date desc
  activity.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());

  res.json(GetDashboardActivityResponse.parse(activity.slice(0, 10)));
});

export default router;
