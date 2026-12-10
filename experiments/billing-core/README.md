# billing-core (rounds 1-2)

Question tested: *can a SaaS billing-webhook handler be small, boring, and still hard to misuse?*

- `src/domain.ts` pure state machine `(state, event) -> Result<state, DomainError>`; zod parse at the boundary.
- `src/domain.throwing.ts` same rules with exceptions, for comparison.
- `src/service.ts` imperative shell: one SQLite transaction, idempotent by event id (PK).
- `src/app.ts` Hono + zod validator + exhaustive error->status mapping; typed `hc` client in tests.

Run: `pnpm install && pnpm test && pnpm typecheck`. Dev server: `pnpm dev`.

Round 2 additions:
- `src/signature.ts` Stripe-style HMAC webhook signature verification (pure, injectable clock, `Result` with four error kinds).
- `src/app.ts` verification middleware first; opaque `invalid_signature` 400; own `invalid_payload` contract.
- `src/server.ts` requires `WEBHOOK_SECRET`: `WEBHOOK_SECRET=whsec_dev pnpm dev`.
- `test/signature.test.ts` differential fuzz against the official `stripe` SDK (a devDependency used only as a test oracle), ordering tests, error-kind table.

Round 3 additions:
- `verifySignature` accepts a list of secrets (rotation window, newest first), ignores blank secrets, checks all without short-circuit.
- `parseSecretList` for `WEBHOOK_SECRET=whsec_new,whsec_old`; crashes at boot on a blank entry.
- 5 new tests (29 total); notes/2026-12-10-round3-predictions.md has the predictions.
- Install note: if `pnpm install` fails on `better-sqlite3` (no `make`), use `pnpm install --ignore-scripts`.
