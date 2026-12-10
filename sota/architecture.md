# Architecture and boundaries (current best understanding)
- Start as a modular monolith: folders as layers, one deployable.
- Domain layer is pure; infra depends on domain, never the reverse.
- A boundary that is only written in prose will be crossed by agents; make it a failing check in `verify`.
- Biome `noRestrictedImports` with a path-pattern override does this with no new dependency (tested with 3 violations). Limit: it is a path pattern, not a graph; no cycle detection.
- Detail: saas/docs/adr/0005-layers-and-import-guard.md, decisions D10.
- The Db port (src/infra/db.ts) applies the same idea to storage: see data-and-tenancy.md and D17.
