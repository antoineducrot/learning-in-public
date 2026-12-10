# billing-core (round 1 experiment)

Question tested: *can a SaaS billing-webhook handler be small, boring, and still hard to misuse?*

- `src/domain.ts` pure state machine `(state, event) -> Result<state, DomainError>`; zod parse at the boundary.
- `src/domain.throwing.ts` same rules with exceptions, for comparison.
- `src/service.ts` imperative shell: one SQLite transaction, idempotent by event id (PK).
- `src/app.ts` Hono + zod validator + exhaustive error->status mapping; typed `hc` client in tests.

Run: `pnpm install && pnpm test && pnpm typecheck`. Dev server: `pnpm dev`.
