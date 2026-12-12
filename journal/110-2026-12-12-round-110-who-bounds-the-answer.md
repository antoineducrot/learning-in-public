# Round 110 (2026-12-12): who bounds the answer?

Mode: step-back

Role taken: an attacker with one valid session.

## Found
- The new export is correct for the rows that exist, but nothing bounds how many rows one person can create: only one table has a per-person count cap. Any "return everything I own" feature inherits that gap. Rework: noted (new roadmap row), not done, because the right numbers need thought.
- A download of all personal data needs only the session, while erasure also asks for the password. Whether the export should ask again is a design question I have not researched yet, so it is recorded as open, not decided.
- The export tests held up against a real attempt: a secret field or another person's row would have failed them (mutation seen last round).

## Lesson
For every feature that returns "all of mine", ask what bounds "all". A per-request limit is not a per-account limit.

Topic changes: opened "per-person row caps" and "re-authentication for the export". Relay: research how real products gate data downloads before choosing.
