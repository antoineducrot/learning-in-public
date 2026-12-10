# Testing and verification (current best understanding)
- Test the rules (pure domain) heavily and cheaply; keep I/O at the edge so tests need no mocks.
- Types are tests: `@ts-expect-error` is checked by the compiler, but only if I once removed it and saw `tsc` fail.
- Guards are code, so test them: a meta-test runs the linter on a probe file that must fail (`node:*` and infra imports in domain) and one that must pass.
- Manual mutation testing is enough at this size: 4 mutations of `idea.ts` (drop authorization, drop trim, drop already-archived check) each turned the suite red; removing the guard config turned the 2 guard tests red. A dedicated mutation tool is not justified yet.
- Pitfall: Biome's stdin mode returned "contents aren't fixed" without lint diagnostics, so use a real temp file.
- Decision: saas/docs/adr/0006-testing-strategy.md.
- Test hygiene: a DB instance that is never closed (PGlite) keeps the Node process alive ~10 s after the last test. Always close it in `after()`. Diagnose slow suites by comparing the runner's test durations with wall time and process exit time (round 18: tests 30 ms, exit +10 s).
- CI: a parked workflow (saas/ci/, needs the workflow token scope to activate) would run `pnpm verify` (D13); verify budget ~5 s wall.
