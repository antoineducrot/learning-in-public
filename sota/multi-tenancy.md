# Multi-tenancy (current version, 2026-12-10)
- Isolation has two halves: **references** (enforce in schema: put org_id in every child PK, use composite FKs) and **reads** (repository takes orgId as a required argument; real enforcement needs row-level security, Postgres only, untested by me yet).
- Lookups by id alone are a leak and ambiguous when ids repeat across orgs.
- Check the driver's FK default: `node:sqlite` ON by default; classic SQLite is OFF per connection.
- Experiment: experiments/tenancy. Source: sources.md #30. Decision: decisions.md D1.
