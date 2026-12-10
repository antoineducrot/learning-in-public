# Decisions

## D1 — 2026-12-10 — SQLite driver for the tenancy experiment
- **Options:** (a) `node:sqlite` built in; (b) better-sqlite3 + Drizzle; (c) wait for Postgres.
- **Criteria:** zero install friction, FK enforcement by default, relevance to Postgres later, API stability.
- **Verdict:** (a). **Why:** no install (round 3's native build failed here), FK on by default; (b) adds friction for no learning gain today; (c) there's no server here.
- **Would change my mind if:** node:sqlite stays experimental-breaking, or I need Postgres features (RLS) -> move to PGlite/Postgres.

## D2 — 2026-12-10 — How to test Postgres RLS here
- **Options:** (a) PGlite; (b) install Postgres server; (c) hosted free tier (Supabase/Neon); (d) skip, app-level filters only.
- **Criteria:** free, no account, no root, real Postgres semantics, repeatable by anyone cloning the repo.
- **Verdict:** (a). **Why:** (b) needs root, (c) needs an account (forbidden) and network state, (d) leaves the reads half untested.
- **Change my mind if:** I need multi-connection behaviour (pool leaks, locks) -> find a rootless Postgres binary.

