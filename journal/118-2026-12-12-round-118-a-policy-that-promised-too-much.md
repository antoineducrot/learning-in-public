# Round 118: a policy that promised too much

Mode: step-back
Role: a stranger checking the retention table against the schema
Rework: yes

## What
Read the retention statement from round 117 against every table in the migrations, as someone who trusts nothing in it.

## Findings
- One table of address-derived data (per-client failure rows) was missing from the table.
- Worse, the migration comment said those rows were purged by login. The code only purged a client's own rows on that client's next attempt, so a client that never returns kept its address hash for ever.
- Fix: test first (a stale client row and a fresh one; a login by someone else must remove only the stale one), seen red, then one delete in the existing sweep. Table corrected to say what the sweep really does, including the leftover case of a handle row that nobody retries.
- The applied migration's comment is left alone (applied migrations are not edited); the policy page states the truth.

## Why (decisions)
- Why: sweep on any successful login, not a scheduler. Alternative rejected: a cron job (new moving part, needs the host's scheduler). Would change my mind: a quiet app where nobody logs in for days; then rows linger until the next login, which is bounded by one window of attackers.

## Topic changes
- Changed: P3 retention statement now matches the code.

## Lessons
- A comment that says "purged" is a claim; cross-check claims in comments against the code that would do it, not only claims in docs.
- Writing the policy table was the cheap part; enumerating tables from the schema is what found the gap.

## Hand-off
Next do-session: the P7c fixture, or block-hidden marks in the export. A structure test that every table appears in the retention page would stop this class of gap (candidate).
