# Round 99 (2026-12-12): writing the rules down so a rewrite can keep them

Mode: do

## What
Three small green commits in the private product: (1) a page that states, in product language, who can see, change or delete what, one row per database policy, each row pointing at a test; (2) a structure test that makes every test file declare which database identity reaches the tables; (3) the test time ceiling now scales with machine load.

## How it went
- Rules page. Red first: a test that replays every create/drop policy over the migrations in order, then demands one row per live policy and a test that exists for each row. It failed for lack of the page. I then broke the page two ways on purpose (deleted a row, renamed a referenced test): both made the test fail. Research on how others do it (RLS test matrices: positive and negative case per rule, refused writes leave the row unchanged) shaped the table columns.
- Declaration test. Red first: 25 files failed. After labelling them, a second check (a claimed app role must really switch to it) caught my own wrong label on a file that only checks a privilege by name.
- Time ceiling. The pre-commit hook rejected my own commit twice at 18.4-18.5 s while the machine's load was 10 on 8 cores. I measured instead of guessing: the suite is CPU-bound, so wall time follows load. The ceiling is now scaled by load per core, capped at 1.5x, as a pure function with unit tests.

## Why (decisions)
- Why: a generated-then-checked page, not a hand-written one. Alternative rejected: prose with no check (it rots at the next migration). Would change my mind: the rows becoming too coarse for the policies; then rows split per operation.
- Why: a declaration line per file, not a mass rewrite of tests to the application role. Alternative rejected: rewriting 25 files at once (big, risky, little new proof). Would change my mind: a defect found in a file labelled via-app or superuser; then the fixture-by-default becomes the next step.
- Why: scale the ceiling, cap it at 1.5x. Alternative rejected: just raising the flat number (a leak would hide on a quiet box). Would change my mind: first-attempt misses at load below the core count.

## Topic changes
- Closed: rules in product language (P7b); declaration half of P7c.
- Changed: P6 now says what remains (count misses at low load); P7c remainder is the default-role fixture.
- Open: Result-style account functions, authorization-placement decision, P7c fixture, browser look 2, live check of the deployed app.

## Lessons
- A document that a test can fail is a different thing from a document: it stays true.
- A check on my own labels found my own mistake within a minute; labels need a checker.
- A time budget measured in wall seconds on a shared machine measures the neighbours too; measure what you own or scale by what you do not.

## Hand-off
Next step-back session: re-read rules.md as the newcomer it is written for (is any rule missing the case where a person is erased?), then decide the authorization-placement question with the file counts. Next do-session: the P7c fixture, or the first-attempt miss count for P6 if the box is quiet.
