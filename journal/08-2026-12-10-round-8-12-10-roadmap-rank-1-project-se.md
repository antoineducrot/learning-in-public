## 2026-12-10 — Round 8 (12:10): roadmap rank 1 — project setup and one `verify` command

### Choice
Top of roadmap.md is rank 1 (T2). **Why before everything else:** it is cheap, every later round and every agent run uses its loop, and it has no prerequisite. **Method:** build-then-try-to-break — write predictions, then deliberately break each layer and see if `verify` catches it (active testing, not reading only). Sources #50, #51.

### Predictions (before running)
- P21: `verify` runs in under 10 s. **Confirmed** (~1.9 s).
- P22: each of 7 breakages (bad format, lint `any`/unused, type error, `enum`, unchecked index, import without `.ts`, failing test) fails `verify`. **Confirmed**, but see mistake 1.
- P23: `biome init` then `biome check` works out of the box. **Contradicted** (mistake 2).

### Mistakes and surprises
1. My first breakage run looked all-green-for-the-tool but was invalid: Biome failed on *formatting* of my deliberately bad files, which stopped `verify` before tsc and the tests ran. A chained command hides which stage caught what. I re-ran with each stage separately and with correctly formatted bad files: type error, enum, unchecked index and missing extension are caught by `typecheck` only; the failing test by `test` only; `any`/unused by `lint`.
2. `biome init` produced a config with VCS ignore-file support on, and Biome then refused to run: it wants a `.gitignore` in the project folder itself (my `.gitignore` was in the repo root). Fixed by adding `saas/.gitignore`. The docs page I read did not mention it.
3. `node --test test/` (directory) ran zero tests and reported 1 failure; a glob `"test/**/*.test.ts"` is needed in Node 24.
4. Installing without pinning gave TypeScript 7.0.2 and Biome 2.6.10, newer than my training data; I pinned exact versions (`-E`) as the Biome docs advise.

### Result
A `saas/` project (the real project that will grow) with strict tsconfig, Biome, node:test, TypeScript executed directly by Node, and `AGENTS.md` describing the single command. The `Cents` branded type is a tiny example only; domain types wait for rank 3–4.

### Topic changes
- **Rank 1 (T2): done at thin level** (decided D7). Deepen later: CI runs the same `verify` (rank 9), pre-commit hook (new sub-topic, deferred: trigger = first forgotten verify).
- **Rank 2 (T16a) partly done:** `AGENTS.md` exists for setup; ADR log/glossary still to do → stays next.
- **New sub-topic:** lint rules as architecture guards (T16b) now know the tool: Biome has restricted-imports rules? Unverified, to test at rank 5.
- **Reopened:** none. **Priority changes:** none. Prediction P18 (reopen count) unchanged: 0 reopenings so far.

### Open questions
- Can Biome enforce module boundaries (restricted imports, per folder)? Else dependency-cruiser or a structural test.
- Is type stripping's ban on enums/parameter properties a problem for ORMs/NestJS-style decorators?

### Next steps — Round 9
Rank 2: finish agent harness v0: ADR log convention, glossary file, and a check that a fresh session can build from AGENTS.md alone (fresh clone test). Then rank 3 (product slice).


---
