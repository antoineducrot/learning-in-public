# Round 121: reading the migration table online

Mode: do

## What
Answered the mentor's "a READY build proves nothing about migrations" point with a measurement: the health answer now states how many migrations ran and which was last, and I read it from the deployed app.

## How it went
- Prediction: production shows 16 applied, last 0016. Test first (red), then code, verify green, push, read the live answer through the owner-authorized fetch.
- Result: 16 applied, last 0016_signup_client.sql, equal to the repo. Verified for migrations; the deployed account/token check and removing demo data are still open.

## Why (decisions)
- Why: expose a count and one name, no table contents, no credentials needed. Alternative rejected: pulling the database URL to query directly (secret on disk; the variables are write-only on purpose). Would change my mind: the app opens to the public (then this answer must go behind auth).

## Topic changes
- Narrowed: P4 live migration check done; account/token check and demo data removal remain.

## Lessons
- When a secret is rightly unreadable, add a narrow non-secret observation point instead of a way around it.

## Hand-off
Next step-back: attacker role on the new health fields. Next do: the deployed account and token replay (P4 rest).
