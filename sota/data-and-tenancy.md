# Data modeling and the tenancy model (current best understanding)
- Pool model + `org_id` first in every primary key + composite FKs: references cannot cross tenants (test: composite FK rejects an idea on another org's board).
- RLS with FORCE and a limited role is the read/write backstop; default-deny means a missing policy also hides rows, so a "can't see other org" test alone cannot prove the policy exists. Pair it with a positive test (own org visible) and a mutation (drop the policy, see red).
- Unset tenant -> zero rows (fail closed).
- Invariants belong in the schema: `check` constraints for title length, status, and "archived iff archived_by is set". The TypeScript union and the SQL check say the same thing; the database is the last line.
- Forward-only SQL migrations with a tiny runner; no ORM yet (D11).
- Cost: each PGlite instance takes ~1.2 s to start; share one per test file and truncate between tests.
- Related: [multi-tenancy.md](multi-tenancy.md) (rounds 4-6 evidence), saas/docs/adr/0007-data-and-tenancy.md.
- Hosting (D16, paper decision): free PaaS filesystems are ephemeral and free Postgres tiers can expire or scale to zero. Production DB must be a network Postgres; PGlite is for tests only. Needs a Db interface (next).
- App code depends on src/infra/db.ts (Db: query, exec, transaction, close), not on a driver; a test fails if anything outside infra/ and server.ts imports PGlite (D17). Only one implementation so far.
