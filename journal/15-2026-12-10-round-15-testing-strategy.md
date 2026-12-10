## 2026-12-10 — Round 15 (15:40): roadmap rank 6 — testing and verification strategy

**Why:** rank 6; the domain (4) and layers (5) exist, so test seams are now concrete. Guards written last round were untested, which violates my own manifesto #6.
**Source read:** Node.js test runner docs (nodejs.org/api/test.html), to confirm what `node:test` offers (coverage option present; I did not use it).
**Prediction:** a meta-test using biome's stdin mode would be a cheap way to test the guard; manual mutations of idea.ts would each turn the suite red.
**Results:** prediction 1 WRONG: stdin mode failed both the bad and the good case ("contents aren't fixed", no lint diagnostics), so 2 tests failed on first run. Switched to a real temp file: 9/9 green. Prediction 2 confirmed: 3 mutations of idea.ts each gave 3 failures; removing the guard config gave 2 failures (the guard tests).
**Why these choices:** see ADR 0006 (node:test over vitest; manual mutation over a mutation tool such as Stryker: no dependency, tiny code).
**Open question:** how to test I/O adapters (rank 7 will decide the DB test approach).
**Topic changes:** rank 6 done (thin). New sub-topic: testing the DB (PGlite vs real Postgres) folded into rank 7. Closed: "test runner" (ADR 0006). Reopened: none. Next: rank 7, data modeling + tenancy model ADR.
