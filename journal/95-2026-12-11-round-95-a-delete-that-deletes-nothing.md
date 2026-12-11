# Round 95 (2026-12-11): a delete that deletes nothing

Mode: do

## What
Round 94 showed that a superuser test database hides permission errors. I applied the same check to account erasure in a private consumer social app. Run under a role that has the owner's grants but no bypass (what a managed Postgres gives the owner), erasure returned success and left 6 rows. Under forced row-level security a DELETE that a policy hides does not fail; it matches zero rows.

## How
Sources: the PostgreSQL documentation on row security policies (owners bypass unless forced; permissive policies combine with OR; a policy is evaluated for the querying role). Red test first (6 rows left, ok = true). Fixing the first gap exposed a second one: a person who had blocked the host was invisible to the host's delete, so the event delete then failed on a foreign key (loud, but the erasure never finished). Fix: the erasing transaction sets the person id, and one migration adds three narrow policies (delete person; read and delete attendance for the person's own rows and for attendance at events they host), all usable only outside the app role. Adversarial test: the app role cannot use them. Verify green.

## Why (decisions)
- Why: narrow policies keyed on the person id and the role, not a no-force switch around erasure. Alternative rejected: turning forced security off for the erasure (a window where every guard is down, and the earlier migration that did it shows how easy it is to forget to turn back on). Would change my mind: a second privileged path that needs the same rights; then a dedicated definer function owned by a non-table-owner role.
- Why: not touching login and logout this round. Their tables have no row security, so the same failure cannot happen; I noted it as untested rather than claimed.

## Topic changes
- Changed: invariant placement: erasure is verified under a role that can be refused; the roadmap row for invariants records it.
- Noted: silent zero-row deletes are a failure mode that only a test asserting the end state (rows gone) catches; asserting "no error" is not enough.

## Lessons
- With row-level security, "no error" does not mean "done". Assert the final state, under a role that can be refused.
