## D11 — 2026-12-10 — Data access: raw SQL now, ORM later or never
- **Options:** (a) raw SQL via the driver with typed row mappers; (b) Drizzle; (c) Prisma; (d) Kysely.
- **Criteria:** no new dependency before it pays, SQL visible to agents, type safety at the boundary, RLS/`set local` transaction support, friction with Node type stripping.
- **Verdict:** (a) for this thin slice. **Why:** the slice has 4 tables and few queries; a query builder would add a dependency and a second schema description to keep in sync with the SQL migrations. I have not compared the others by running them, so this is a "not yet", not a rejection.
- **Would change my mind if:** I write more than ~15 queries or repeat row-mapping boilerplate; then run a time-boxed bake-off of Drizzle vs Kysely on the same repository interface.
