# TypeScript domain types (current best understanding)

- **Status: challenged, partly unsupported.** Branded IDs rest on prior knowledge plus a compile-error test, no source read; Result rests on one round-1 experiment. Treat both as hypotheses until the comparison session (topics.md, Challenged).
- **Branded IDs** (`string & {[brand]: "X"}`) make swapped ids a compile error at zero runtime cost. Only the `parseXId` functions cast; everything else receives branded values. Why not plain `string`: swaps compile silently. Why not classes/wrapper objects: allocation and serialization friction, and Node's type stripping dislikes some class features.
- **`Result<T, E>` with `ok` discriminant** for expected business errors; exceptions stay for bugs.
- **Discriminated union for state** (`Idea` open|archived): archived-only fields (`archivedBy`) cannot exist on open ideas.
- **Exhaustive switch with `never`** forces handling new error kinds.
- **Test types too**: `@ts-expect-error` lines are tests; verified by removing them (typecheck then reports errors).
- Limit: brands are erased; data from the DB or HTTP must go through the parsers or the brand is a lie.
- Code: `saas/src/domain/`, `saas/test/idea.test.ts`.
