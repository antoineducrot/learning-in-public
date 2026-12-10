# 0005 — Modular monolith, pure domain layer, import guard in lint

Status: accepted (2026-12-10). Tested in round 14.

- Layout: `src/domain` (pure types and rules; no I/O, no `node:` imports), `src/infra` (clock, ids, later DB). `src/app` (use cases) arrives with the first use case.
- Direction: infra -> domain, never the reverse.
- Enforced by Biome `noRestrictedImports` on `src/domain/**` (patterns `node:*`, `**/infra/**`, `**/app/**`) so `pnpm verify` fails on a violation.
- Why: one deployable, boundaries by folder, mechanical guard. Alternatives: dependency-cruiser (real graph rules, but a new dependency for a 3-folder project), microservices (cost with no scale reason), convention only in AGENTS.md (agents ignore prose).
- Reopen if: more than ~4 layers or per-module boundaries are needed (then dependency-cruiser or similar), or Biome patterns miss a real violation.
