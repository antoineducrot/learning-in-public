# Round 134: the other door

Mode: step-back

## What
Role: an attacker looking for the second way to get the thing the last fix forbids. The previous round stopped the hosted build from seeding demo people, with a test on the build script. But the long-running server also migrates a network database and used to seed there; that path had no test, so someone could put the line back unnoticed. I added a test that starts the real server as a child process against a real Postgres with the setting on and counts rows. Mutation check: putting the seed line back gives 2 rows (red); the current code gives 0.
Rework: yes (test only, no production code change). Found: one untested path.

## Lessons
- When a fix closes one entry point, list every entry point to the same effect and test each; a guard test for one door says nothing about the others.
- A test that passes must be shown to fail against the bug it claims to catch (here by reinstating the line).

## Topic changes
- None opened or closed. Still open: existing demo rows in the hosted database, the variable itself, deploy verification.

## Hand-off
Next do: verify the deploy (health shows the commit), then the P7 ranking or the export re-auth decision.
