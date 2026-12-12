# Round 119: a list a test can fail

Mode: do

## What
One green commit in the private product: the retention page now names every table, and a test compares that list with the migrated schema in both directions.

## How it went
- Red first: the test failed for lack of the section; once the list existed it failed again on a table I had not thought about (the migration bookkeeping table), which proves the comparison reads the real catalog.
- Mutation: deleting one line from the page makes the test fail.

## Why (decisions)
- Why: compare against the catalog, not against a hand-kept list in code. Alternative rejected: prose only (it rotted within one round). Would change my mind: tables created outside migrations, which the catalog read would still see.

## Topic changes
- Closed: retention page drift class (round 118 candidate).

## Lessons
- When a hand check finds a gap once, turn the check into a test the same day; the second gap then shows up as a red test, not a review point.

## Hand-off
Next step-back: read the test as a maintainer adding a table (is the failure message enough to tell what to do?). Next do: P7c fixture or block-hidden marks in the export.
