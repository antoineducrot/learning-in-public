## 2026-12-10 — Round 14 (15:10): roadmap rank 5 — architecture and a mechanical import guard

**Why:** rank 5; prerequisites (setup, slice) done, and rank 4 produced a pure domain I can now protect.
**Source read:** Biome docs for `noRestrictedImports` (biomejs.dev/linter/rules/no-restricted-imports): options `paths` and `patterns` with groups; not recommended by default.
**Prediction:** the pattern guard in a `src/domain/**` override will catch `node:*`, `../infra` and deeper relative paths; I was unsure about the deep relative one.
**Test:** three throwaway violating files; each produced exactly one `noRestrictedImports` error; baseline clean; verify green afterwards (files removed).
**Result:** confirmed, including the case I doubted. Limit: path patterns, not a dependency graph.
**Why this tool:** see D10 (alternatives named: dependency-cruiser, hand-written scan, prose).
**Mistake/open:** no `src/app` yet, so the "app" half of the rule is untested. Rank 6 should also check the guard stays on when config changes.
**Topic changes:** rank 5 done (thin). T4 and T16b partially explored. Reopened: none. Closed: "which guard tool" (D10). New sub-topic: when to move to a graph-aware checker. Next: rank 6 testing strategy.
