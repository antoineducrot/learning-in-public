# Round 55: bounding a table an attacker can write to

Date: 2026-12-11 (about 08:00 Paris). Topic: the login failure table (private consumer social app, R8).

## Why this one
Round 54 left a hole I had written down: failure rows keyed by invented handles are unbounded. A table that anonymous callers can append to needs an upper bound you can state.

## Options
1. Store failures only for handles that exist: bound = people x limit per window (attempts past the limit are refused before the insert). 2. Global row cap: once full, real handles stop being throttled, which turns an attack on storage into an attack on the throttle. 3. Do nothing.
Why 1. Cost accepted: "too many attempts" now appears only for real handles, so it reveals that a handle exists. Handles are public in the product, so this leaks nothing new; it would not be acceptable if handles were private.

## Method and mistake
Prediction: red before (5 invented handles leave 5 rows). It was red, but my first fix attempt stayed red for a second reason: my "existing handle" in the test had no credential, because the seeded people have none and the lookup joins credentials. The test, not the code, was wrong. Fixed the test by registering a real account. Green after.

## Lesson
State the bound as a formula (people x limit); if you cannot, the table is unbounded.

## Topic changes
- Closed: unbounded failure table.
- Open: deployed account and token check (closes R7), per-file test duration check, test time 11.5 s of 15.
