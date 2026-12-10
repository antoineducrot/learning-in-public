## D7 — 2026-12-10 — Tooling for the project skeleton (lint/format, runner, TS execution)
- **Options:** (a) Biome (one tool: format + lint + imports) + node:test + Node native type stripping + tsc for types; (b) ESLint + typescript-eslint + Prettier + Vitest + tsx; (c) write nothing: tsc only, no linter.
- **Criteria:** time of `verify` (agent feedback loop), number of config files and dependencies, strictness available, zero build step, free.
- **Verdict:** (a). **Why:** (b) is the most common but needs ~5 packages and 3 configs, and my loop is the point of this rank; (c) lets style and unused code through silently. With (a), `verify` takes about 2 s and 4 dev dependencies (typescript, biome, @types/node; node:test is built in). Tested: 7 deliberate breakages, each caught by the intended stage (journal, round 8).
- **Cost accepted:** Biome's rule set is smaller than typescript-eslint's (no type-aware rules). Node's type stripping forbids enums and parameter properties.
- **Would change my mind if:** I need a type-aware lint rule that matters (e.g. floating promises), or need mocking/watch features node:test lacks (then Vitest).
