## 2026-12-10 — Round 24 (20:10): DATABASE_URL wiring, checked against Neon's pooler rules

**Why:** D16 chose Neon; round 23 proved the driver locally; the open risk was the pooler. Reading its docs is cheap and could have invalidated the tenancy design.
**Source:** Neon "Connection pooling" docs (sources/12).
**Prediction:** my design is safe in transaction-mode pooling because tenant context uses only transaction-local settings.
**Result:** consistent with the doc, not proven on Neon. The doc names exactly the failure I avoid: plain `SET` leaks across clients; `SET LOCAL` is the documented fix. This confirms the round-4-to-6 choice of `set local role` plus `set_config(..., true)`, and shows a plain `SET` shortcut would have been a cross-tenant leak in production. Also learned: migrations should use a direct URL, so `server.ts` now takes `DATABASE_URL` (app, pooled) and optional `MIGRATE_DATABASE_URL` (direct), else PGlite as before. New end-to-end test: spawn the real `server.ts` against a Postgres wire server, POST an idea, check the row in the database, SIGTERM; it passes. 23 tests, verify ~3.7 s.
**My own bug (caught by timing):** the new test first made verify 8 s instead of 3.4 s; my 5 s fallback `setTimeout` in `Promise.race` kept the process alive after the test (same family as round 18: something left open holds the loop). Fixed with `clearTimeout`.
**Unverified:** real Neon (scale-to-zero reconnects, protocol-level prepared statements in postgres.js through the pooler, role privileges for `create role app_user` on a managed service).
**Decisions:** none new (D16/D18 stand; reopen triggers noted).
**Topic changes:** pooler compatibility: read, design consistent (not closed until tested on real Neon). New: "app role privileges on a managed DB" and "connection retry after scale-to-zero". Next: the thin UI (9b), since everything else in 9 now waits on Antoine's accounts.
