import { pgTable, text, serial, timestamp, integer, real, json } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";
import { usersTable } from "./auth";
import { clientsTable } from "./clients";

export const proposalsTable = pgTable("proposals", {
  id: serial("id").primaryKey(),
  userId: text("user_id").notNull().references(() => usersTable.id, { onDelete: "cascade" }),
  clientId: integer("client_id").references(() => clientsTable.id, { onDelete: "set null" }),
  clientName: text("client_name"),
  clientEmail: text("client_email"),
  title: text("title").notNull(),
  status: text("status").notNull().default("draft"),
  publicToken: text("public_token").unique(),
  aiScope: text("ai_scope"),
  aiTimeline: text("ai_timeline"),
  aiTerms: text("ai_terms"),
  pricingTiers: json("pricing_tiers"),
  selectedTierName: text("selected_tier_name"),
  selectedTierPrice: real("selected_tier_price"),
  signatureData: text("signature_data"),
  signedAt: timestamp("signed_at", { withTimezone: true }),
  signedByName: text("signed_by_name"),
  signedByEmail: text("signed_by_email"),
  notes: text("notes"),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow().$onUpdate(() => new Date()),
});

export const insertProposalSchema = createInsertSchema(proposalsTable).omit({ id: true, createdAt: true, updatedAt: true });
export type InsertProposal = z.infer<typeof insertProposalSchema>;
export type Proposal = typeof proposalsTable.$inferSelect;
