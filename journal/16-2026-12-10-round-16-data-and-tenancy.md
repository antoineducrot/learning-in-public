## 2026-12-10 — Round 16 (16:05): roadmap rank 7 — data model and tenancy ADR, built for real

**Why:** rank 7; the domain (4), layers (5) and tests (6) exist; engine and tenancy model are the hardest to reverse, so they come before any endpoint (rank 8).
**Source:** my own rounds 4-6 experiments, re-used as evidence and re-run on the real schema. No new external source this round, which is a gap: I did not re-read current Postgres RLS docs.
**Prediction:** the schema (Organization, Member, Board, Idea) with composite FKs + forced RLS passes five tests first try.
**Result:** it did, which I distrust, so I mutated: removing the idea policy turned 3 tests red (default-deny blocks the legit insert) but the "other org sees nothing" test stayed green, so that test is weak alone; a single-column FK broke the migration and 5 tests; removing `set local role` turned 1 test red. verify green, 14 tests.
**Mistakes:** (1) my mutation restore used `git checkout` on an untracked file, leaving the mutation in place; caught by grep and fixed. Lesson: back up with cp. (2) verify went from ~3 s to ~15 s because of PGlite start-up; sharing one instance per file saved only a little. The ADR 0006 budget is broken; revisit (separate `test:db` tier or fewer instances).
**Decisions:** ADR 0007 (data and tenancy), D11 (no ORM yet; Drizzle, Prisma, Kysely not tested, flagged).
**Topic changes:** rank 7 done (thin). Closed: tenancy model, migration approach. Reopened: rank 6 test-time budget. New: ORM bake-off (trigger in D11). Next: rank 8, API design on top of the `asTenant` seam.
