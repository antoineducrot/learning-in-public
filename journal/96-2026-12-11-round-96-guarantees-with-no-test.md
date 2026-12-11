# Round 96 (2026-12-11): guarantees with no test

Mode: step-back

## What
Re-read round 95 (row-level security policies for account erasure) as an SRE reviewing a migration. Question: is it safe on an existing database, and does each claimed guarantee have a test that can fail?

## How
Role: SRE/migration. Rework: yes (tests only). The migration only adds policies, touches no data, and the forward-only migrator runs it once inside a transaction, so rerun and existing-data risks do not apply. Two claims had no test: the read policy gives the app role nothing, and the owner-role policies reach only the person named in the setting. I wrote both, then checked each by mutation (removed the role clause, then the person clause): each test failed. Source read: the PostgreSQL row security chapter (policy expressions run with the querying user's privileges; security-definer functions are the exception). Verify green.

## Why (decisions)
- Why: add tests, not change the policies. Alternative rejected: moving the role check into a `TO role` clause (cannot express "everyone but the app role"). Would change my mind: a second privileged path, then a dedicated definer function owned by a separate role.
- Rework: yes. Noted instead of fixed: a future security-definer function would run as the table owner and inherit the policies while the app role can set the person id freely; no function does today.

## Topic changes
- Changed: invariant tests now include a mutation check before a guarantee is declared.
- Noted: login, logout and sweeps remain untested under a role that can be refused.

## Lessons
- A test that passes proves little until you break the code it guards and watch it fail.
