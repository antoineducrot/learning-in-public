# Data modeling and the tenancy model (current best understanding)
- Pool model + `org_id` first in every primary key + composite FKs: references cannot cross tenants (test: composite FK rejects an idea on another org's board).
- RLS with FORCE and a limited role is the read/write backstop; default-deny means a missing policy also hides rows, so a "can't see other org" test alone cannot prove the policy exists. Pair it with a positive test (own org visible) and a mutation (drop the policy, see red).
- Unset tenant -> zero rows (fail closed).
- Invariants belong in the schema: `check` constraints for title length, status, and "archived iff archived_by is set". The TypeScript union and the SQL check say the same thing; the database is the last line.
- Forward-only SQL migrations with a tiny runner; no ORM yet (D11).
- Cost: each PGlite instance takes ~1.2 s to start; share one per test file and truncate between tests.
- Evidence: experiments/tenancy (round 4), experiments/rls (rounds 5-6), decisions D1, D2; ADR saas/docs/adr/0007-data-and-tenancy.md.
- Hosting (D16, paper decision): free PaaS filesystems are ephemeral and free Postgres tiers can expire or scale to zero. Production DB must be a network Postgres; PGlite is for tests only. Needs a Db interface (next).
- App code depends on src/infra/db.ts (Db: query, exec, transaction, close), not on a driver; a test fails if anything outside infra/ and server.ts imports PGlite (D17). Only one implementation so far.
- Db port is proven by one contract test (test/db-contract.test.ts) run on PGlite and on postgres.js over pglite-socket. Not yet proven: real Postgres, or Neon pooler (prepared statements, set local).

## Tenant isolation: two halves, tested facts (merged from the former multi-tenancy.md)
- References are enforced in the schema (org_id in every child PK, composite FKs). Reads need a required orgId argument in repositories plus RLS as backstop. A lookup by id alone is a leak.
- RLS policy: USING + WITH CHECK on org_id = current_setting('app.org_id', true); the true flag makes unset -> NULL -> zero rows (fail closed).
- Fail-open roles, all tested on PGlite 0.6.3: superuser, BYPASSRLS role, and the table owner unless FORCE ROW LEVEL SECURITY is set. FORCE binds only the owner, so the app must connect as a limited role distinct from the migration role (experiments/rls/owner.test.mjs).
- Set the tenant with SET LOCAL inside a transaction; plain SET leaks to the next request on a reused connection.
- Driver default check: node:sqlite has FKs ON; classic SQLite is OFF per connection.
- Untested: pool/concurrency, real Postgres, Neon pooler (prepared statements, set local).
- Pooling: Neon pooler = PgBouncer transaction mode. Use only SET LOCAL / set_config(...,true) inside a transaction for tenant context; never plain SET. Run migrations on a direct URL (MIGRATE_DATABASE_URL). server.ts picks DATABASE_URL, else PGlite. Verified locally via pglite-socket only.
