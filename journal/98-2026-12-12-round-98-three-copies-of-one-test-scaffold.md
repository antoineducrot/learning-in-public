# Round 98 (2026-12-12): three copies of one test scaffold

Mode: step-back

## What
Re-read round 97 (login, logout and sweeps under a role without bypass) as the maintainer of a private consumer social app six months from now, and triaged the open points of an outside review.

## Role and findings
Role: maintainer in six months. Question I asked: if I need this role simulation again, where do I find it, and can I trust it? Findings: the simulation (create role, grant, set role) was copied in three places in two test files, with slightly different grants; one copy ran some statements outside the role, so a missing right on one table went unseen until all statements were forced under the role.

Rework: yes. Test first: a structure test that fails when a test file defines the role inline (it failed on two files). Then one shared helper; the suite caught the hidden case at once (a sign-up counter table needed a right the real owner has), so the helper now grants the owner's full rights. `pnpm verify` green (second attempt: the 18 s test budget was exceeded by under a second on the first pre-commit run, which is now a real nuisance, not a theory).

## Why (decisions)
- Why: helper plus structure test, not a convention note. Alternative rejected: a comment saying "use the helper" (decays). Would change my mind: a test that genuinely needs a different role shape; then the helper gets a parameter, not a copy.
- Why: review points 2 and 3 are ranked, not built now. The product-language rules page (point 2) is cheap and makes the later authorization comparison (point 3) concrete, so it goes before it. I take no side on point 3 until I have counted the files and migrations a visibility change touches.

## Topic changes
- Changed: roadmap gains two rows (rules in product language; non-superuser by default); review points triaged; changes log session 98; method note on rewrites and safe defaults.
- Open: Result-style account functions, authorization-placement decision, test time budget.

## Lessons
- A scaffold copied twice is a bug waiting for the third copy to differ; the fix is a test that fails on the copy, not a reminder.
- A simulated role that only applies to some statements simulates nothing.

## Hand-off
Next do-session: P7b (write the rules page from the policies and tests, each rule pointing at its test), then P7c remainder, then measure P6 since hooks now fail near the budget.
