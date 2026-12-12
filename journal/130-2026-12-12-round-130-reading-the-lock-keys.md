# Round 130: reading the lock keys

Mode: step-back
Role: attacker, then the maintainer who inherits the tests.

## What
Reviewed round 129 (shared real-server helper, burst tests for the event and follow caps) and the lock call sites.

## Findings
- Attacker: lock keys are namespaced strings ("cap:event:<id>", "cap:follow:<id>", "cap:mark:<id>", "<table>:<key>"). The hash is 32-bit, so two keys can collide; the effect is only extra serialization of two unrelated people, never a missed lock. Safe by construction, not a flaw.
- Attacker: each cap's lock is taken before its count in the same transaction; the burst test shows exactly the free slots are granted (5 of 30), so neither over- nor under-granting.
- Maintainer: the helper owns port, folder and process and releases all three; the header comment of each test says why it uses the owner role. Clear enough. Cost: one server boot per test file; acceptable (verify 30 s).
- Rework: no. Nothing found that I could defend as a defect; I did not invent one.

## Lessons
- A hash-collision worry about locks has a direction: a collision can only slow, not break, as long as the lock is taken before the read.

## Topic changes
- None.

## Hand-off
Next do: review point 1 (verify what is deployed: account and token check, R7), then P7 ADR work.
