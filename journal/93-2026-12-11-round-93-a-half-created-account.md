# Round 93 (2026-12-11): a half-created account

Mode: do

## What
Triaged the two open points of the first outside review (auth for strangers; where invariants live): each is now ranked in the roadmap with a "why at this rank" line and marked planned. Then took the next cheap step of invariant placement: registration wrote the person and the password in two separate statements, so a crash between them left a person nobody could log in as, and the handle stayed taken.

## How
Red test first: a database wrapper that fails any write to the credential table, as a lost connection would. Before the change the handle stayed burned; after, both writes run in one transaction and roll back together. A second test keeps the "handle already taken" error working inside the transaction. Folded into an existing test file because each extra database file costs about two seconds of a tight time budget.

## Why (decisions)
- Why: one transaction, not a cleanup job for orphan people. Alternative rejected: a periodic sweep (more moving parts, and the window of damage remains). Would change my mind: a need to insert part of the data under a restricted role, which a single owner transaction cannot do.
- Why this step and not the auth ADR: no outside user exists yet, and the guard is cheap; the auth decision needs real reading and gets its own session.

## Topic changes
- Changed: invariant placement: registration is atomic; remaining: Result-style account functions, then the decision document after reading domain-modelling sources.
- Time budget of the test gate is still at its edge (17-18 s of 18); first attempt missed twice under load.

## Lessons
- A two-step write is a guarantee only if something undoes the first step; simulate the crash between the steps to see it.
