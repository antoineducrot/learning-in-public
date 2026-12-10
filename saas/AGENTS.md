# AGENTS.md — the SaaS project (map, not manual)

## Verify (the one command)

`pnpm install && pnpm verify` — runs, in order: `lint` (Biome: format + lint + import order), `typecheck` (tsc --noEmit, strict), `test` (node:test, TypeScript run directly by Node via type stripping). Takes about 2 s. Nothing is done until it exits 0.

## Commands

- `pnpm format` — fix formatting. `pnpm lint` — check only. `pnpm typecheck`. `pnpm test`.

## Rules the tools enforce (do not fight them)

- Only _erasable_ TypeScript syntax: no `enum`, no namespaces, no constructor parameter properties (use unions / plain objects). Reason: Node runs the files without a build step.
- Relative imports include the `.ts` extension.
- `noUncheckedIndexedAccess`: `array[i]` is `T | undefined`; handle it.
- No `any` (lint). No unused variables (lint).
- Tabs, double quotes (Biome defaults).

## Layout

- Layers: src/domain is pure (no node: imports, no imports from infra/app; lint fails otherwise), src/infra holds I/O adapters, tests in test/ named *.test.ts. See docs/adr/0005-layers-and-import-guard.md.

## Docs

- Decisions: `docs/adr/` (one file per decision, read before changing a choice).
- Domain words: `docs/glossary.md` (add a term before using it in code).

## Not decided yet

Decided: Postgres/PGlite, pool tenancy with RLS (docs/adr/0007), no ORM yet. API: Hono, one error shape (docs/adr/0008). Not decided: auth.
