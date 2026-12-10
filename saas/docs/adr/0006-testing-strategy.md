# 0006 — Testing strategy (thin)

Status: accepted (2026-12-10), round 15.

- Runner: `node:test` (already in use). Domain rules: fast pure unit tests. Type-level guarantees: `@ts-expect-error` lines checked by `tsc`. Architecture rules: meta-tests in `test/architecture.test.ts` that run the linter on a probe file.
- Budget: whole verify under ~5 s without DB tests. Round 16 added PGlite tests and verify is now ~15 s: budget broken, to revisit (separate test:db tier or shared instance).
- Every guard (lint rule, type brand, check) needs one test that I have seen fail: do a manual mutation (break the code, expect red) and record it.
- Database tests: decided later with the data ADR (rank 7); the candidate is an in-process Postgres (PGlite) as used in the rls experiment.
- Why: `node:test` over vitest/jest: no dependency, runs TypeScript directly, already green; vitest would add watch mode and richer mocking that I do not need yet. Reopen if I need snapshot, fake timers beyond node's mock, or coverage gates.
