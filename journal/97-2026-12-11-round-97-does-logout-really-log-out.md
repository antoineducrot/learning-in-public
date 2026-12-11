# Round 97 (2026-12-11): does logout really log out?

Mode: do

## What
Checked that login, session lookup, logout and the two cleanup sweeps of a private consumer social app still work when the database refuses to let the table owner bypass row-level security, as on a managed Postgres.

## Why this step
Priority: exploitable security first. Two earlier rounds found the same silent failure (a write or delete hidden by a policy does nothing and raises nothing) in sign-up and in account erasure. A logout that silently keeps the session alive would be the same class, on authentication. Not chosen now: the test-time budget (no miss this run), Result-style account functions (design work needing sources).

## How
Sources read: PostgreSQL docs, "Row Security Policies" (the owner normally bypasses policies unless the table is forced; superusers always bypass). Role lens: an operator moving from a laptop database (superuser) to a managed one. Wrote a test that runs each auth call under a role with the owner's grants and no bypass. Prediction before running: green, because the session, credential and failure tables have no policy. It was green. Adversarial part: a second test adds a policy that hides session rows and shows a delete then removes nothing and raises nothing, so the guard can see the failure it exists for. `pnpm verify` green.

## Why (decisions)
- Why: a guard test, no code change. Alternative rejected: enabling row-level security on the session tables now (more surface, no threat that needs it). Would change my mind: any policy added to those tables, or a second app role reading them.
- Rework: no.

## Topic changes
- Changed: roadmap P7 line (login/logout/sweeps now covered); changes log session 97.
- Open: Result-style account functions, invariant ADR.

## Lessons
- When a failure is silent, the test must assert the effect (row gone), not the absence of an error.
