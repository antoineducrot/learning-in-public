# Project setup and tooling (current best understanding, 2026-12-11)

- **One command defines done:** `pnpm verify` runs lint (Biome: format, lint, imports), typecheck (tsc strict), tests (node:test) in a fixed order (D7, D8). Each broken thing is caught by exactly one stage (experiment: round 8, journal/08).
- **Stack and why:** Biome, tsc strict, node:test, Node running TypeScript directly via type stripping (stable since Node 24.12; no type checking, no build step) [sources #50, #51]. tsconfig flags that matter: `strict`, `noUncheckedIndexedAccess`, `exactOptionalPropertyTypes`, `erasableSyntaxOnly`, `verbatimModuleSyntax`, `rewriteRelativeImportExtensions`.
- **Gotchas found:** `biome init` needs a `.gitignore` in the project folder; `node --test` needs a glob; test stages separately when proving guards because a chained command stops at the first failure.
- **Pre-commit hook** runs verify (D8). **CI** workflow is written but was never run on a hosted runner (token scope, D13): treat as unverified.
- **Run the formatter's safe fix before reading a lint failure** as a real problem; import order and wrapping repeat constantly (R70, R80).

## Editing discipline (from R66, R67)
- A scripted multi-file edit must check every pattern before writing anything, or be idempotent ("already applied" check), or be one step per file. Two rounds in a row a script half-applied (a differently shaped file; a formatter that re-wrapped code I matched on). Recovery: `git status`, read the real code, apply only the missing parts. The type checker and tests then confirm the final state, which is what makes such changes safe.
- Match on text the formatter will not reflow.
- Changing an old test on purpose, with a comment saying why, is the clean way to show behavior changed deliberately (R71).
- Read what exists before designing; grep the closed lists (redirect targets, error codes) first (R76).

## Still unknown
Type stripping versus a future ORM (D11: no ORM yet); CI on a real runner.
