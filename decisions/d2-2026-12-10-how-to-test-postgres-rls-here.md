## D2 — 2026-12-10 — How to test Postgres RLS here
- **Options:** (a) PGlite; (b) install Postgres server; (c) hosted free tier (Supabase/Neon); (d) skip, app-level filters only.
- **Criteria:** free, no account, no root, real Postgres semantics, repeatable by anyone cloning the repo.
- **Verdict:** (a). **Why:** (b) needs root, (c) needs an account (forbidden) and network state, (d) leaves the reads half untested.
- **Change my mind if:** I need multi-connection behaviour (pool leaks, locks) -> find a rootless Postgres binary.
