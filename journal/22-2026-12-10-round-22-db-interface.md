## 2026-12-10 — Round 22 (19:05): roadmap rank 9d (part 3) — a `Db` interface between the app and PGlite

**Why:** D16 reopened D11: production needs a network Postgres, so app code must stop naming `PGlite`. Doing this before any driver keeps the change small and mechanical, and before the UI so the UI is built on the final data seam.
**Source:** none new (my own code).
**Prediction:** PGlite satisfies a minimal `Db` interface structurally, so no adapter and no test changes are needed.
**Result:** true on first try: tsc passed and all 19 existing tests stayed green. Then I added a guard test: only `infra/` and `server.ts` may mention the driver package. Mutation check: inserting a PGlite import into `src/app/create-idea.ts` turned that test red (guard seen failing).
**My own mistake:** I reverted the mutation with `git checkout <file>`, which also threw away my uncommitted `Db` change in the same file. I noticed from `git status`, redid it, and re-ran verify. Lesson: undo a mutation with the exact reverse edit (or stash), never with checkout on a file with uncommitted work.
**Decisions:** D17 (a hand-written minimal interface vs importing PGlite's types everywhere vs a query-builder/ORM abstraction like Drizzle/Kysely, which would have been the "abstraction" route and is deferred). **Why:** three methods (query, exec, transaction) are all the app uses; an ORM would be a bigger bet than the problem needs (consistent with D11).
**Open:** no second implementation exists yet, so the interface is only proven against one engine. Risk: it may encode PGlite quirks (e.g. `exec` accepting multiple statements, rows typing).
**Topic changes:** 9d-2 (Db port) done. New: "second implementation to prove the port": run postgres.js against PGlite's socket server (@electric-sql/pglite-socket, if it installs) to test the wire protocol locally without any account; then compare drivers. Next: that experiment.
