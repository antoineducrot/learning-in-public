# 0004 — Product: a multi-tenant feedback board

- **Status:** accepted (2026-12-10)
- **Decision:** See `docs/product.md`. Tenant unit is the organization.
- **Why:** Alternatives: task tracker (projects/tasks), public status page, changelog. A feedback board is as boring as a task tracker but its journey has a public-ish read path and a member write path, so the tenant boundary and authorization are exercised from step 1; a status page needs background workers early; a changelog barely needs tenancy.
- **Consequences:** Entities for now: Organization, Member, Board, Idea. Schema, tenancy and API decisions (ranks 5–8) build on these four.
