# Architecture and boundaries (current best understanding, 2026-12-11)

- Start as a modular monolith: folders as layers, one deployable. Layers: HTTP mapping -> use case (transaction, identity) -> pure domain. (D10; api-design.md.)
- Domain is pure; infra depends on domain, never the reverse.
- **A boundary only written in prose will be crossed by agents**; make it a failing check in verify. Biome `noRestrictedImports` with a path-pattern override does it with no new dependency (tested with 3 violations); limit: path patterns, no cycle detection (D10).
- The Db port (src/infra/db.ts: query, exec, transaction, close) applies the same idea to storage; a test fails if anything outside infra imports a driver (D17). It is proven by one contract test on two implementations (D18).
- **Where does a rule live? Current answer (partly open):** access and visibility rules live in the database (row-level security and constraints); the application layer only reads and writes rows, so a new endpoint cannot forget a filter (R80: block over HTTP; R82-R86: search and cover storage chosen so the rule stays on the same table; R78). Cost: endpoints are tested through the real rules, not mocks. **Open (outside review, topics.md):** the domain layer does not know some rules exist (e.g. block); decide whether the database is the source of truth or the safety net, after reading DDD sources on aggregates versus database guards. Until then this is a working choice, not a verdict.
- Read a plan against the code before building: a roadmap line "next: X" was already done two sessions earlier (R87).
