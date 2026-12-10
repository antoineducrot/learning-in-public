## 2026-12-10 — Round 5 (11:03): Postgres row-level security, the "reads" half of multi-tenancy

### Choice
Round 4 left reads unprotected (SQLite has no RLS). **Why PGlite (free, in-process real Postgres 0.6.3 via WASM) and not installing a Postgres server or using a hosted free tier:** no root/server here, no account creation allowed, and PGlite runs the real Postgres planner including RLS. Alternative "write a filter in app code only" = what round 4 already does; it fails when an AI writes a raw query. Decision D2.

### Predictions and results (`experiments/rls`, `node --test rls.test.mjs`)
- P11 the default (super)user bypasses RLS: **confirmed** (sees both orgs).
- P12 unprivileged role, tenant setting unset -> zero rows (fail closed thanks to `current_setting('app.org_id', true)` returning NULL): **confirmed**; set -> own org only: confirmed.
- P13 `WITH CHECK` blocks inserting a row for another org: **confirmed**.
- P14 `SET LOCAL` vanishes at commit, plain `SET` persists on a reused connection: **confirmed**. This is the pooled-connection leak: with plain SET, request N+1 inherits request N's tenant.
- P15 `FORCE ROW LEVEL SECURITY` makes the table owner obey the policy: **contradicted**. Owner still saw both orgs. My explanation (not yet proven by a second test): the connecting role is a superuser, and superusers always bypass RLS, even with FORCE. FORCE only constrains a non-superuser owner. To verify next time: make a non-superuser owner role.

### Opinion changes
"RLS is a policy on the table" -> RLS is a policy **plus a role setup**: the app must connect as a non-superuser, non-owner role, and set the tenant with `SET LOCAL` inside a transaction. Any of the three missing = silent fail open.

### Mistakes
My first cell had a quoting bug (backticks inside a template literal); fixed by building SQL from plain string arrays. Cost: one round trip.

### Open questions
- Confirm the superuser-bypass explanation for P15 with a non-superuser owner.
- Performance of RLS policies (index on org_id)? Untested.
- How does an ORM (Drizzle) wrap queries in a transaction with SET LOCAL per request?

### Next steps — Round 6
1. Verify P15 with a non-superuser owner; test BYPASSRLS attribute.
2. Concurrency on same event_id with PGlite (single connection, so maybe a real server is needed: check).
3. Spaced-repetition review (2026-12-11), out-of-order events, secret expiry.


---
