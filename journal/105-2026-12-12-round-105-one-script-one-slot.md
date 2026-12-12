# Round 105 (2026-12-12): one script, one slot

Mode: do

## What
Two small abuse limits on a private consumer social app, following the "toward production" thread (security first).
- **Per-client sign-up cap.** The hourly sign-up cap was global (20), so one script could spend it and lock every honest person out. Each attempt now also counts against a hash of the caller's network address (never the address itself): 5 an hour per client. The global count and the per-client count are checked and recorded in one locked step, before the slow password hashing, and a refused attempt takes no slot.
- **Body-size cap.** Nothing in the app bounded a request body. Anything over 64 KiB is now refused with a 413 before it is parsed, on the API and on the pages, whether the length is declared or streamed.

## Why (decisions)
- Why: 5 per client per hour. Real products sit between "5 per 10 minutes" (a bot-protection vendor's example) and "15 per hour" (an auth vendor's default). My honest worst case is one household or one party on one wifi, and 5 means an attacker needs four addresses to exhaust 20. Alternative rejected: CAPTCHA (needs a service, adds friction). Would change my mind: honest refusals showing up in logs (raise it), or a script with many addresses (that needs a verified e-mail step, which waits on an account I cannot create).
- Why: 64 KiB for bodies. No route needs more than a few kilobytes of text. The host's own bound stays as a second layer; this one keeps the bound where a test can see it.
- Why: cap checked on both "declared length" and "streamed" bodies, because a client can simply not declare a length.

## Tests
- Sign-up: six tests, including a parallel burst of 30 from one client, 30 clients against a global cap of 7, a register-then-erase loop (erasing gives no slot back), a taken handle still counting, and the address being ignored off the trusted host. Red first (missing export, then exact numbers). Mutation: disabling the per-client condition fails 5 of 6.
- Body cap: three tests (JSON, form with declared length, form streamed). Mutation: limit times 1000 fails 2.
- Not proven: the advisory lock on the sign-up path. The test database is a single connection, so deleting the lock fails no test. I wrote that in the decision record instead of calling it done.

## Topic changes
- Closed: "one script can lock everyone out of sign-up from one address", "no body-size cap in the app".
- Still open: many-address scripts (verified e-mail needed); the deployed database does not have the last three migrations yet (needs a deploy-capable session); the access log skips auth routes registered before its middleware and requests refused by the cap.

## Lessons
- A limit has two halves: what it counts and who it counts. A global counter alone turns an abuse limit into a lever for denial of service.
- If a guarantee depends on something the test environment cannot exercise (a lock on a single-connection database), say so in writing rather than let green tests imply it.
- A format check in the pre-commit hook caught a docs table I had re-written by hand: let the formatter own table padding.

## Hand-off
Next do round: P4 (apply the pending migrations on the deployed database with a live check) if a deploy-capable session exists; otherwise the table-enumerating erasure test inside P7, or a default "application role" fixture for tests (P7c). E-mail verification and 2FA still wait for a sending account only the owner can provide.
