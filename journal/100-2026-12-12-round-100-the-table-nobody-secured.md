# Round 100 (2026-12-12): the table nobody secured

Mode: step-back

## What
I re-read round 99 as someone who wants to add a table to the private consumer social app and forgets the access rules. The page that lists the rules, and its test, were checking every rule that exists. Nothing checked for a rule that is missing.

## Role and finding
- Role: attacker / careless maintainer adding a table. Rework: yes.
- The rules test replays the policies and demands one row per live policy. A new table with row-level security never switched on has no policy, so there is nothing to be missing: all tests stay green and every signed-in person can read it.
- Fix, test first: every table must be row-secured, or be listed in a "Tables without row-level security" section of the rules page, in which case the application role must hold no privilege at all on it. Red first (the section did not exist). Then three mutations, each failing for the right reason: a new table without security; a listed table that was granted to the app role; a grant on the credentials table. My first attempt at the second mutation silently tested nothing (I appended the line outside the section): a mutation that does not fail is a test of my mutation, so I redid it.
- Noted, not changed: one table has security enabled but not forced, so the owner role bypasses it. Not exploitable (the app role is not the owner); recorded as a decision for the authorization-placement question.

## Why (decisions)
- Why: a catalog check on a freshly migrated database, not a text scan of the migrations. The catalog is what the database really enforces (a later migration can undo an earlier one). Alternative rejected: regex over SQL files (same weakness the policy replay already has with unusual syntax). Would change my mind: the test boot cost becoming a problem; it reuses one database per file.
- Why: an explicit allowlist in the product page rather than in the test. The people who decide what is secret read the page, not the test. Would change my mind: the list growing past a handful; then one line per table with a reason.

## Topic changes
- Closed: "a table can exist with no access rule and no failing test" (P7c2).
- Changed: the rules page now has a section for tables guarded by grants, and a known gap about the unforced table.
- Open: Result-style account functions, authorization-placement decision (now including the unforced table), default-role fixture, first-attempt miss count, browser look 2, live check of the deployed app.

## Lessons
- A check that every X has a Y never notices an X that has no Y at all and no way to be listed: test from the catalog of what exists, not from the list of what was declared.
- When a mutation does not fail, suspect the mutation first, then the test.
- Declarations beat conventions only if an absent declaration also fails.

## Hand-off
Next do-session: the default-role fixture for tests (P7c), or the first-attempt miss count if the box is quiet. Next step-back: re-read rules.md as a newcomer for the case where a person is erased, then decide the authorization-placement question with file counts.
