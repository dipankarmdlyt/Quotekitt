import { Router, type IRouter, type Request, type Response } from "express";
import { eq, and, sql } from "drizzle-orm";
import { db, clientsTable, proposalsTable, invoicesTable } from "@workspace/db";
import {
  ListClientsResponse,
  CreateClientBody,
  GetClientParams,
  GetClientResponse,
  UpdateClientParams,
  UpdateClientBody,
  UpdateClientResponse,
  DeleteClientParams,
} from "@workspace/api-zod";

const router: IRouter = Router();

router.get("/clients", async (req: Request, res: Response): Promise<void> => {
  if (!req.isAuthenticated()) {
    res.status(401).json({ error: "Not authenticated" });
    return;
  }
  const userId = req.user!.id;

  const clients = await db.select().from(clientsTable).where(eq(clientsTable.userId, userId));

  // Compute totalProposals and totalRevenue for each client
  const enriched = await Promise.all(
    clients.map(async (client) => {
      const [proposalCount] = await db
        .select({ count: sql<number>`count(*)::int` })
        .from(proposalsTable)
        .where(and(eq(proposalsTable.clientId, client.id), eq(proposalsTable.userId, userId)));

      const [revenue] = await db
        .select({ total: sql<number>`coalesce(sum(amount), 0)` })
        .from(invoicesTable)
        .where(eq(invoicesTable.userId, userId));

      return {
        ...client,
        totalProposals: proposalCount?.count ?? 0,
        totalRevenue: Number(revenue?.total ?? 0),
        createdAt: client.createdAt.toISOString(),
        updatedAt: client.updatedAt.toISOString(),
      };
    })
  );

  res.json(ListClientsResponse.parse(enriched));
});

router.post("/clients", async (req: Request, res: Response): Promise<void> => {
  if (!req.isAuthenticated()) {
    res.status(401).json({ error: "Not authenticated" });
    return;
  }
  const userId = req.user!.id;

  const parsed = CreateClientBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.message });
    return;
  }

  const [client] = await db
    .insert(clientsTable)
    .values({ ...parsed.data, userId })
    .returning();

  res.status(201).json({
    ...client,
    totalProposals: 0,
    totalRevenue: 0,
    createdAt: client.createdAt.toISOString(),
    updatedAt: client.updatedAt.toISOString(),
  });
});

router.get("/clients/:id", async (req: Request, res: Response): Promise<void> => {
  if (!req.isAuthenticated()) {
    res.status(401).json({ error: "Not authenticated" });
    return;
  }
  const userId = req.user!.id;

  const params = GetClientParams.safeParse(req.params);
  if (!params.success) {
    res.status(400).json({ error: params.error.message });
    return;
  }

  const [client] = await db
    .select()
    .from(clientsTable)
    .where(and(eq(clientsTable.id, params.data.id), eq(clientsTable.userId, userId)));

  if (!client) {
    res.status(404).json({ error: "Client not found" });
    return;
  }

  const [proposalCount] = await db
    .select({ count: sql<number>`count(*)::int` })
    .from(proposalsTable)
    .where(and(eq(proposalsTable.clientId, client.id), eq(proposalsTable.userId, userId)));

  const [revenue] = await db
    .select({ total: sql<number>`coalesce(sum(amount), 0)` })
    .from(invoicesTable)
    .where(eq(invoicesTable.userId, userId));

  res.json(
    GetClientResponse.parse({
      ...client,
      totalProposals: proposalCount?.count ?? 0,
      totalRevenue: Number(revenue?.total ?? 0),
      createdAt: client.createdAt.toISOString(),
      updatedAt: client.updatedAt.toISOString(),
    })
  );
});

router.patch("/clients/:id", async (req: Request, res: Response): Promise<void> => {
  if (!req.isAuthenticated()) {
    res.status(401).json({ error: "Not authenticated" });
    return;
  }
  const userId = req.user!.id;

  const params = UpdateClientParams.safeParse(req.params);
  if (!params.success) {
    res.status(400).json({ error: params.error.message });
    return;
  }

  const parsed = UpdateClientBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.message });
    return;
  }

  const [client] = await db
    .update(clientsTable)
    .set(parsed.data)
    .where(and(eq(clientsTable.id, params.data.id), eq(clientsTable.userId, userId)))
    .returning();

  if (!client) {
    res.status(404).json({ error: "Client not found" });
    return;
  }

  res.json(
    UpdateClientResponse.parse({
      ...client,
      totalProposals: 0,
      totalRevenue: 0,
      createdAt: client.createdAt.toISOString(),
      updatedAt: client.updatedAt.toISOString(),
    })
  );
});

router.delete("/clients/:id", async (req: Request, res: Response): Promise<void> => {
  if (!req.isAuthenticated()) {
    res.status(401).json({ error: "Not authenticated" });
    return;
  }
  const userId = req.user!.id;

  const params = DeleteClientParams.safeParse(req.params);
  if (!params.success) {
    res.status(400).json({ error: params.error.message });
    return;
  }

  const [deleted] = await db
    .delete(clientsTable)
    .where(and(eq(clientsTable.id, params.data.id), eq(clientsTable.userId, userId)))
    .returning();

  if (!deleted) {
    res.status(404).json({ error: "Client not found" });
    return;
  }

  res.sendStatus(204);
});

export default router;
