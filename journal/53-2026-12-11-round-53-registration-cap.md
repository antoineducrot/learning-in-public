# Round 53: capping sign-ups without a new table

Date: 2026-12-11 (about 07:15 Paris). Topic: registration throttle (private consumer social app, R8).

## Why this one
Sign-up is the one unauthenticated write, and it triggers the most expensive operation I have (password hashing). Login was throttled already; registration was the gap.

## Options, criteria: survives serverless, no new service, no extra personal data
1. Cap on rows already stored (people created in the last hour, database clock). 2. Per-IP counter: needs a trustworthy client address, which I cannot verify behind the host's proxy. 3. CAPTCHA: a service and friction. 4. Nothing, rely on the private deployment: no, the wall is not access control (round 51).
Why 1: zero new storage, uses the database clock so it holds across instances. Cost accepted: a burst can block honest sign-ups for up to an hour; per-IP would be fairer once an address can be trusted.

## Method and result
Prediction: red before (4th sign-up succeeds), green after, and the refused attempt must not create a row nor hash a password (cap checked before hashing, since hashing is the cost an attacker wants me to pay). Confirmed; the window test moves old rows two hours back and sign-ups resume. verify green.

## Lesson
Look for the cost the attacker wants you to pay, and put the guard before it.

## Topic changes
- Closed: registration throttle.
- Appeared: the cap is global, so the owner and a stranger compete for the same budget; per-address limiting reopens when the proxy address is trustworthy.
- Open: deployed account and token check, per-file test duration check, session and failure-row cleanup, test time now 10 s (ceiling 15).
