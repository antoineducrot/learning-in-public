# Round 91 (2026-12-11): a test that lists what erasure must cover

Mode: do

## Why this
Round 90's lesson: a later feature broke an earlier guarantee. Account erasure in the private consumer social app relies on hand-written deletes; a future table referencing a person would silently break it. Foundations before details: make the next such mistake fail loudly.

## Method
Read the schema catalog instead of trusting memory: query foreign keys pointing at the person and event tables, compare with a reviewed list.

## Prediction and result
Prediction: the test fails when a new referencing table appears. Confirmed: a throwaway migration adding a table referencing a person turned it red, naming the table; removed it, verify green (102 tests, budget ok).

## Why (decisions)
- Why: catalog query, not a hand-kept list of tables. Alternative rejected: seeding every table with data and checking erasure (needs each table's columns, breaks on each change). Would change my mind: tables with non-FK person references, which this misses.
- Why: a reviewed list inside the test, not auto-passing. The failure forces a conscious erasure decision at the moment a table is added, as real products do with data-map reviews for privacy (GDPR erasure duty).

## Topic changes
- Changed: invariant placement: enumerating test done; next steps are Result-style account functions and one transaction for registration. Not caught: references without a foreign key.

## Lessons
- Guard a manual process by making the schema itself say when the list is stale.
