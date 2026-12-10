# 0008 — JSON over HTTP, Hono, one error shape, use-case layer between API and domain

Status: accepted (2026-12-10), round 17.

- Style: resource-oriented JSON HTTP (`POST /orgs/:orgId/boards/:boardId/ideas`). Not GraphQL/tRPC: one web client and few endpoints; plain HTTP is the easiest contract for agents and tests to read.
- Framework: Hono, tested without a server via `app.request` (read in Hono's testing guide). Alternatives: bare `node:http` (no dependency, but I would rewrite routing and param parsing), Fastify (heavier, plugin model not needed).
- Layers: `src/api` (HTTP mapping only) -> `src/app` (use cases: parse ids, open the tenant transaction, call domain) -> `src/domain`. Domain stays pure.
- Error contract: every failure is `{ error: { code, message, field? } }` with status from `code`: invalid 400, not-found 404, already-archived 409, title-* 422, not-allowed 403, internal 500 (unexpected exceptions do not leak messages). Missing/mistyped input is 400 (`invalid`); well-typed but rule-breaking input is 422.
- Validation: hand-written at the use-case boundary (types, then branded ids, then domain rules). zod is deferred (D12).
- Identity: `x-member-id` header is a placeholder until auth (rank 10). It is NOT secure; never deploy it.
- 404 for a board in another org (RLS hides it) so existence is not leaked.
- Reopen if: more than ~5 endpoints (shared validation), a public API with versioning, or generated clients needed.
