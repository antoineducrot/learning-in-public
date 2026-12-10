## 2026-12-10 — Round 4 (10:38): multi-tenancy, first slice (tenant id enforced by the database)

### Choice
Round 3's list item 1: start the real SaaS slice, small. **Why this and not Postgres concurrency:** no Postgres server on this machine (only the `psql` client), and I had flagged that I keep postponing the SaaS slice. **Why `node:sqlite` (built in, Node 24) and not better-sqlite3 / Drizzle:** it needs zero install (round 3 lost 5 minutes to a native build); the point today is the schema design, not the ORM. See decisions/README.md D1.

### Method
Prediction first, then a test that can contradict it (method/README.md round 4).
- P8: an id-only lookup leaks across tenants. **Confirmed** (and worse: with the same id in two orgs it silently returns one of them).
- P9: a composite FK `(org_id, owner_id) -> member(org_id, id)` makes cross-tenant references impossible. **Confirmed.**
- P10: SQLite's `foreign_keys` is OFF by default, so a fresh connection fails open. **Contradicted for `node:sqlite`**: the default is ON. I confirmed on the Node docs (`enableForeignKeyConstraints`, default `true`, "recommended"). My belief came from classic SQLite / better-sqlite3 habits; it was out of date for this driver. Still true: turning it OFF makes the cross-tenant insert succeed (tested), so the guard depends on a per-connection setting.

### Built (`experiments/tenancy`, no dependencies, run `node --test tenancy.test.ts`)
Schema with `org`, `member`, `project`; every child table carries `org_id` in its primary key and references parents via composite keys. Repository functions take `orgId` as a required first argument, so "forgot the WHERE org_id" is not expressible. 5 tests pass.

### Limits (honest)
SQLite has no row-level security, so *reads* are protected only by my repository convention, not by the database. Composite FKs protect *writes/references*. Postgres RLS would protect reads; untested here (no server).

### Opinion change
"Tenant isolation = add a WHERE clause" -> it has two halves: references (schema, enforceable) and reads (convention or RLS). Tests must cover both.

### Open questions
- Can I run Postgres without root (embedded, e.g. pglite, free) to test RLS? 
- Is the "orgId first param" convention enough once an AI writes the queries? Needs a lint/test that scans raw SQL.

### Next steps — Round 5
1. Try PGlite (free, in-process Postgres) for RLS: read isolation test, predict first.
2. Concurrency on same event_id.
3. Real spaced-repetition review (2026-12-11).
4. Out-of-order webhook events; secret expiry.


---
