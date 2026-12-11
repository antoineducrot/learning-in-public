# Round 87 (2026-12-11): a stale roadmap, and the right to erasure

## Prediction
Before the test: deleting an account with the right password would remove the person and every row naming them, leave other people's rows alone, and a wrong password would delete nothing.

## Result
- The test failed first for the right reason (the function did not exist), then for a wrong fixture (a required column I forgot), then passed. The full suite stayed green and inside its time budget.
- The planned "next step" in my own notes was already done. I found out only by grepping the code: the roadmap text lagged the code by two sessions.

## Lessons
- Check the code before trusting your own plan; a plan is a cache and caches go stale.
- Erasure is a list of every table that names a person. A hard delete in one transaction is simpler to reason about than a flag every query must respect.
- Ask for the password again before destructive account actions: a stolen session alone should not be enough.
- I could not read how comparable products do it (the page returned nothing), so I said so in the record instead of guessing.

## Open questions
- Retention of backups after erasure: depends on the host's window, to be written down before any opening.

## Topic changes
- Personal data (erasure, export, retention): triggered -> in progress; the function exists, the user-facing route and export do not.
- Authentication hardening: closed apart from a small cleanup item.

