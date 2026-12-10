## D4 — 2026-12-10 — What to do with the premature work (webhooks, idempotency, RLS)
- **Options:** (a) delete it; (b) keep and keep extending; (c) freeze as reference and re-enter at its ranked place; (d) rewrite it later from scratch.
- **Verdict:** (c). **Why:** (a) throws away tested code and real lessons (differential testing, defaults contradicted) — and "I already spent time" is not a reason to *keep extending* either, so (b) is wrong too; (d) is wasteful when the code is correct. Tenancy splits in two: the *model decision* moves early (rank 7); the *enforcement* waits (rank 11).
- **Would change my mind if:** the frozen code starts misleading me (e.g. it shapes the real domain model by inertia).
