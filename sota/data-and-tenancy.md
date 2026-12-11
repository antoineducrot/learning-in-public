# Data modeling, tenancy and storage choices (current best understanding, 2026-12-11)

## Tenancy model (learning experiments; the private app later replaced org tenancy with per-person ownership, private ADR 0003)
- Pool model + `org_id` first in every primary key + composite FKs: references cannot cross tenants (experiments/tenancy, R4; D1).
- References and reads are two halves: schema enforces references; reads need a required tenant argument in repositories plus RLS as backstop. A lookup by id alone is a leak.
- RLS: USING + WITH CHECK on `org_id = current_setting('app.org_id', true)`; unset -> NULL -> zero rows (fail closed). Default-deny means a missing policy also hides rows, so pair the negative test with a positive one and a mutation (experiments/rls, R5-R6; D2).
- Fail-open roles, tested on PGlite 0.6.3: superuser, BYPASSRLS role, and the table owner unless FORCE ROW LEVEL SECURITY. FORCE binds only the owner, so the app connects as a limited role distinct from the migration role (experiments/rls/owner.test.mjs).
- Set the tenant with SET LOCAL inside a transaction; plain SET leaks to the next request on a reused connection.
- Invariants in the schema: check constraints (lengths, status, "archived iff archived_by set"); the TypeScript union and the SQL check say the same thing.
- Forward-only SQL migrations with a tiny runner; no ORM yet (D11).
- Driver default: node:sqlite has FKs ON; classic SQLite is OFF per connection.

## Production database
- Free PaaS filesystems are ephemeral and free Postgres tiers can expire or scale to zero: production must be a network Postgres; PGlite is for tests only (D16). Deployed once on a managed free Postgres through its pooler and checked through the deployed app (private ADR 0004, result 2026-12-11).
- Pooler = PgBouncer transaction mode: only SET LOCAL / `set_config(..., true)` inside a transaction. Migrations run on a direct URL. Tested locally via pglite-socket plus one deployed read check; load, concurrency and prepared statements through the pooler remain untested.
- The Db port (D17) is proven by one contract test on PGlite and postgres.js over pglite-socket (D18).
- **Security-definer helper functions** let a rule read a table the user may not read (e.g. "is there a block between us"); the table needs RLS **enabled but not forced**, otherwise the owner is blocked too (learned R78). The helper must take identity from the session setting, not from an argument (see access-and-privacy.md).
- Each PGlite instance starts in ~1.2-1.5 s: share one per file, truncate between tests.

## Storage and search choices (measured, R83-R86)
- **Images:** quotas read before building (R83): small-files-in-Postgres cost 1.04 times the raw size (measured, 300 rows of 150 KB), so a bytea column with a hard cap keeps the visibility rule in the database; a file store would move the rule into code and add an account. A generated cover (hash of the title -> hue, integer only in the style attribute) needs no storage (R84); its low contrast is acceptable only because it carries no information (measured over all 360 hues, R85).
- **Search:** ILIKE 2.3 ms common word, 15.6 ms rare word (full scan); full-text index 0.5 ms rare, 2.7 ms common (10x only for rare words). The trigram extension is not available in the local test database, so the option could not be tested; a test environment that cannot run an option is a cost of that option. Deciding criterion was not speed but where the visibility rule lives: search on the same table inherits it (R86).
- **Counts and caps:** bound a table by a count cap rather than a rate limit when the harm is growth, not speed (R82).
- **Erasure:** list every table that names a person; one hard delete in a transaction is easier to reason about than a flag each query must respect (R87).
