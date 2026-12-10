# Project setup and tooling (current best understanding, 2026-12-10)

**Principle:** one command (`pnpm verify`) runs every check in a fixed order and is the definition of "done". It must be fast (mine: ~2 s) so people and agents run it constantly.

**Current stack and why** (decision D7 in ../decisions/README.md): Biome (format + lint + imports), tsc strict for types, node:test, Node running TypeScript directly (type stripping, stable since Node 24.12; no type checking, no build step) [sources #50, #51].

**tsconfig flags that matter:** `strict`, `noUncheckedIndexedAccess`, `exactOptionalPropertyTypes`, `erasableSyntaxOnly` (no enums/namespaces/parameter properties), `verbatimModuleSyntax`, `rewriteRelativeImportExtensions`.

**Verified by experiment (round 8):** each broken thing is caught by exactly one stage: formatting/lint → `lint`; type errors, enums, unchecked indexing, extensionless imports → `typecheck`; failing behaviour → `test`.

**Gotchas found:** `biome init` needs a `.gitignore` inside the project folder; `node --test` needs a glob, not a directory; test stages separately when proving guards, because a chained command stops at the first failure.

**Resolved since:** boundary enforcement = Biome noRestrictedImports (D10); pre-commit hook (D8); CI parked, never run (D13). **Still unknown:** type stripping vs a future ORM (D11: no ORM yet).
