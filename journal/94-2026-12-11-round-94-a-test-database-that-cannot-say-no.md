# Round 94 (2026-12-11): a test database that cannot say no

Mode: step-back

## What
Re-read round 93 (atomic registration) as an operator looking for how it fails in production. The test proved the rollback, but not that the insert is allowed where it will really run. The test database is a superuser and skips row-level security; a managed Postgres does not, and forced security binds even the table owner. Moving the person insert from the restricted role to the owner would have refused every registration after deploy.

## How
Role: attacker/operator. Rework: yes. Red first: ran register inside a transaction under a role with the owner's grants but no bypass; it failed with a policy violation. Fix: the transaction sets the person id the self-insert policy checks. Full verify green.

## Why (decisions)
- Why: set the person id in the transaction, not a new policy for the owner. Alternative rejected: a wider insert policy (weakens a guard to make one path pass). Would change my mind: a second path creating people on behalf of others.

## Topic changes
- Changed: invariant placement: registration is atomic and verified under a non-superuser role.
- Noted: tests on a permissive database prove logic, not permissions; any change of role needs a test under a role that can be refused.

## Lessons
- A green test on a database that cannot say no proves nothing about permissions.
