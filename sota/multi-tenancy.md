# Multi-tenancy (current version, 2026-12-10)
- Isolation has two halves: **references** (enforce in schema: put org_id in every child PK, use composite FKs) and **reads** (repository takes orgId as a required argument; real enforcement needs row-level security, Postgres only, untested by me yet).
- Lookups by id alone are a leak and ambiguous when ids repeat across orgs.
- Check the driver's FK default: `node:sqlite` ON by default; classic SQLite is OFF per connection.
- Experiment: experiments/tenancy. Source: sources/README.md #30. Decision: decisions/README.md D1.

## Reads: Postgres RLS (round 5, PGlite 0.6.3, experiments/rls)
- Policy: USING + WITH CHECK on org_id = current_setting('app.org_id', true) (the true flag makes an unset value NULL -> zero rows, fail closed).
- Fail-open roles (all tested): superuser, BYPASSRLS role, and the table owner unless FORCE ROW LEVEL SECURITY is set. FORCE binds only the owner. App must connect as a limited role distinct from the migration/owner role (experiments/rls/owner.test.mjs).
- Set the tenant with SET LOCAL inside a transaction; plain SET leaks to the next request on a reused connection.
- Decision: decisions/README.md D2.
