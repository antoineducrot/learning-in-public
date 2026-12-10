# 0002 — Tooling: Biome, tsc strict, node:test, Node type stripping

- **Status:** accepted (2026-12-10)
- **Decision:** See the comparison in the learning repo, D7, in `../../../decisions/README.md`. Summary: Biome for format and lint, `tsc --noEmit` for types, `node:test` for tests, Node runs `.ts` files directly.
- **Why:** About 2 s for `pnpm verify`, four dev dependencies, against ESLint + Prettier + Vitest + tsx (more packages, more config).
- **Consequences:** No enums or parameter properties; no type-aware lint rules.
