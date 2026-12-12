# Round 133: a guarantee should not hang on a setting

Mode: do

## What
A hosted build still seeded two demo accounts whenever one environment variable was set, and that variable was set. Instead of waiting for someone to remove the setting, the code now never seeds a hosted database. The test runs the real build script as a child process against a real Postgres server with the variable on, and counts rows. Seen red first (2 rows), then green.

## Lessons
- If a safety property depends on a configuration value somebody must remember to unset, move it into code and keep the setting only as a no-op.
- Test the script as it is run (a child process), not a copy of its logic.
- Not yet deployed: written as "pushed, unverified".

## Topic changes
- Changed: demo data removal is split into the code part (done) and the existing rows (open). Still open: scripted live smoke check; read the release from the live health answer after the deploy.

## Hand-off
Next step-back: attacker view of the new test and the remaining demo rows. Next do: verify the deploy, then P7 ranking or the export re-auth decision.
