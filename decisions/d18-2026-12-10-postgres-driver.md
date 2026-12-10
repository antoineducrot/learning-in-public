## D18 — 2026-12-10 — Postgres driver for production
- **Options:** postgres.js, node-postgres (pg), Neon's serverless driver.
- **Criteria:** fits the `Db` interface with little code, raw SQL with parameters, transactions, no native build, works against my local wire-protocol test rig.
- **Verdict:** postgres.js (`src/infra/postgres.ts`, ~20 lines). **Why:** it passed the shared contract test against PGlite's socket server on the first real attempt; pg and the Neon driver were judged from their reputation only, not run.
- **Would change my mind if:** Neon's pooler needs something postgres.js cannot do, or I need the HTTP/WebSocket mode of Neon's driver on a serverless target.
