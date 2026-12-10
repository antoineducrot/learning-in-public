## 2026-12-10 — Round 13 (14:40): roadmap rank 4 — TypeScript design fluency on the slice

**Why this topic:** it is rank 4; prerequisites (setup, glossary, product slice) are done, and ranks 5-8 (architecture, tests, data, API) all consume these types.
**Method:** write-then-attack: prediction first, then code, then a test that tries to contradict it.
**Prediction:** branded ids + a discriminated union make swapped ids and illegal states compile errors; and my `@ts-expect-error` tests would genuinely fail if the protection were absent.
**Built:** `saas/src/domain/ids.ts` (brands, Result, id parsers), `idea.ts` (Idea open|archived, createIdea, archiveIdea, exhaustive describeError), 4 tests. `pnpm verify` green.
**Result:** confirmed. Removing the `@ts-expect-error` lines makes typecheck report errors (count > 0), so they are real tests rather than rumours.
**Why these choices:** brands over classes (no runtime cost, erasable syntax required by Node type stripping); `Result` over exceptions (manifesto #3); hand-written over a library like zod/effect for now: the domain is tiny and a library adds a dependency before I have a boundary (rank 8) to parse; revisit then.
**Mistake/limit:** brands lie if data skips the parsers; `createIdea` input type with Omit/Extract is hard to read — simplify later. Not yet used: Member/Board/Organization entities.
**Topic changes:** rank 4 done (thin). T1 partially explored. New sub-topic: runtime parsing library choice (zod vs hand-written) tied to rank 8. Next: rank 5 architecture + import guards.
