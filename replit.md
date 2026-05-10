# QuoteKit

AI-powered SaaS for freelancers and agencies to create proposals, collect e-signatures, and auto-generate invoices.

## Run & Operate

- `pnpm --filter @workspace/api-server run dev` — run the API server (port 8080)
- `pnpm --filter @workspace/web run dev` — run the React frontend (port 22333)
- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run typecheck:libs` — build composite libs (run before api-server typecheck)
- `pnpm --filter @workspace/api-spec run codegen` — regenerate API hooks and Zod schemas from OpenAPI spec
- `pnpm --filter @workspace/db run push` — push DB schema changes (dev only)
- Required env: `DATABASE_URL`, `SESSION_SECRET`, `AI_INTEGRATIONS_ANTHROPIC_BASE_URL`, `AI_INTEGRATIONS_ANTHROPIC_API_KEY`

## Stack

- pnpm workspaces, Node.js 24, TypeScript 5.9
- Frontend: React 19 + Vite, wouter (routing), TanStack Query, shadcn/ui, Tailwind v4
- API: Express 5, pino logging
- DB: PostgreSQL + Drizzle ORM
- Auth: Replit OIDC (openid-client), session cookies in PostgreSQL
- AI: Anthropic Claude via Replit AI integration proxy
- Validation: Zod (zod/v4), drizzle-zod
- API codegen: Orval (OpenAPI → React Query hooks + Zod schemas)
- Build: esbuild (CJS bundle)

## Where things live

- `lib/api-spec/openapi.yaml` — source of truth for all API contracts
- `lib/db/src/schema/` — Drizzle table definitions (auth, clients, proposals, invoices)
- `lib/api-zod/src/generated/api.ts` — generated Zod schemas (do not edit)
- `lib/api-client-react/src/generated/api.ts` — generated React Query hooks (do not edit)
- `lib/replit-auth-web/src/use-auth.ts` — `useAuth()` hook for frontend
- `lib/integrations-anthropic-ai/src/client.ts` — Anthropic client singleton
- `artifacts/api-server/src/routes/` — Express route handlers
- `artifacts/api-server/src/lib/proposalAI.ts` — AI proposal generation with Claude
- `artifacts/web/src/pages/` — React pages (one per route)
- `artifacts/web/src/components/layout.tsx` — app shell with sidebar

## Architecture decisions

- Contract-first API: OpenAPI spec → Orval codegen → both server Zod validators and client React Query hooks. Never write raw fetch calls in the frontend.
- Proposals use `publicToken` (UUID) for the public signing URL; no auth required on `/api/public/*` routes.
- Invoice auto-generation happens server-side on proposal signing — clients never create invoices manually.
- Sessions stored in PostgreSQL `sessions` table (connect-pg-simple pattern); users stored with Replit sub as text PK.
- `lib/replit-auth-web` and `lib/integrations-anthropic-ai` are composite libs — run `pnpm run typecheck:libs` before typechecking leaf packages.

## Product

- **Dashboard**: revenue stats, conversion rate, recent activity feed
- **Proposals**: create with AI (Claude generates scope, timeline, 3-tier pricing); send via public link; track status (draft → sent → signed)
- **Clients**: CRM-light — add clients, view their proposals and invoices
- **E-Signature**: clients open a public URL, select a pricing tier, draw their signature
- **Invoices**: auto-generated on signing with due date +30 days; mark as paid

## Gotchas

- Always run `pnpm run typecheck:libs` before `pnpm --filter @workspace/api-server run typecheck` — the api-server depends on compiled .d.ts from composite libs.
- After editing `openapi.yaml`, run codegen: `pnpm --filter @workspace/api-spec run codegen`
- After codegen, run `pnpm run typecheck:libs` to rebuild the zod/react-query lib declarations.
- The `pricingTiers` column in `proposals` is a JSON column — cast with `as unknown as PricingTier[]` when reading.

## Pointers

- See the `pnpm-workspace` skill for workspace structure, TypeScript setup, and package details
