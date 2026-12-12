# Round 122: the health check as a stranger sees it

Mode: step-back

## What
Role taken: an attacker who can reach the health endpoint after the app opens to the public (today a platform login hides it). Read round 121's diff.

## Findings
- Rework: noted, not coded. The endpoint now tells anyone the number of migrations and the last file name: a small fingerprint of the schema version. Harmless while the deployment is private; before any public opening it must be removed or put behind a secret. It also adds one query per call on an endpoint with no budget.
- The test does prove what it claims (compares to the migration files on disk, and pins the exact key set so nothing else leaks). The comment about the connection owner is accurate.
- Rework: noted (roadmap parked line), reason: no user can reach it yet; coding a secret check now would add a credential to manage for nothing.

## Why (decisions)
- Why: record the trigger ("before public opening") rather than build early. Would change my mind: the platform login being lifted for any reason.

## Topic changes
- Opened: strip or gate /health detail before public opening.

## Lessons
- A debugging aid added for me is a feature for everyone once the door opens: write its removal date next to it.

## Hand-off
Next do: the deployed account and token replay (rest of P4).
