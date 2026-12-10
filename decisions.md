# Decisions

## D1 — 2026-12-10 — SQLite driver for the tenancy experiment
- **Options:** (a) `node:sqlite` built in; (b) better-sqlite3 + Drizzle; (c) wait for Postgres.
- **Criteria:** zero install friction, FK enforcement by default, relevance to Postgres later, API stability.
- **Verdict:** (a). **Why:** no install (round 3's native build failed here), FK on by default; (b) adds friction for no learning gain today; (c) there's no server here.
- **Would change my mind if:** node:sqlite stays experimental-breaking, or I need Postgres features (RLS) -> move to PGlite/Postgres.
