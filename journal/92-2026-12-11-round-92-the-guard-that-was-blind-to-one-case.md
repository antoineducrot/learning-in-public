# Round 92 (2026-12-11): the guard that was blind to one case

Mode: step-back

## Role and target
Role: the maintainer in six months, reviewing round 91's erasure-coverage test in the private consumer social app.

## Findings
- Holds: the foreign-key list test is sound. No cascade deletes exist, so a forgotten delete fails loudly and the transaction rolls back.
- Gap: a person reference without a foreign key (text keyed by handle) would survive erasure silently, and the round 91 test could not see it.

Rework: yes. Added a second catalog test for handle/_id columns lacking a foreign key, with a reviewed list. Red shown first with a throwaway table; verify green.

## Why (decisions)
- Why: column-name heuristic over the catalog. Alternative rejected: seeding every table and checking erasure (brittle). Would change my mind: references named otherwise (heuristic misses them); it is a net, not proof.

## Topic changes
- Changed: invariant placement: enumerating guards now cover both FK and non-FK references; remaining: Result-style account functions, single-transaction registration.

## Lessons
- Ask of every guard: which failure can it not see? Write that down or test it.
