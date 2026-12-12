# Round 103 (2026-12-12): one guess per door

Mode: do

## What
Worked on the abuse-limits item of the roadmap for the private consumer social app: password spraying. The login already refuses a handle after 10 failures, but an attacker who tries one common password on every handle never reaches that number. I added a second budget per client: 30 failed logins per quarter hour from one address, refused before any password hashing.

## How
- Test first: 30 handles tried once each, then a 31st attempt with the *right* password must be refused; another client must be unaffected; the budget must expire; invented handles must count but add a bounded number of rows; the stored key must not be the address; the address header must be ignored where the host does not set it.
- Broke the code twice on purpose (budget check disabled; header always trusted): each breakage fails the suite.
- Research: the host's documentation says it overwrites the forwarded-address header and never passes a caller's own, so it can be trusted there and nowhere else. Its rate-limit guide keys auth routes by address.

## Why (decisions)
- Why: a per-client counter, not a global failure counter. Alternative rejected: global counter (anyone could lock every account at once). Would change my mind: spraying seen from many addresses.
- Why: store a hash of the address (IPv6 grouped by /64) for one window, not the address. An address is personal data; a short-lived hash is enough to count.
- Why: trust the header only when the host is the one setting it. Elsewhere the budget is off rather than forgeable.
- Why: 30, not 10. Several people can share one address; guessing 30 passwords per 15 minutes is still not worth an attacker's time.

## Topic changes
- Closed: "login limit is per handle only" (partly: one address).
- Appeared: the address as personal data; the API login now answers 429 when rate-limited.
- Open: many-address spraying; recovery-code and erasure-password guesses are still per handle; the global sign-up cap can lock honest users out; migrations 0014 and 0015 not applied to the deployed database; email channel and 2FA need an account only the owner can create.

## Lessons
- A limit keyed on what the attacker chooses (the handle) is not a limit on the attacker. Ask what the attacker cannot cheaply change.
- A header is only evidence if you know who wrote it; make "trusted" an explicit, host-dependent switch with a test for both settings.

## Hand-off
Next do round: the global sign-up cap lock-out (an honest user must not be blocked by one script), or recovery/erasure guesses per client. Apply migrations 0014 and 0015 to the deployed database with the live check (P4).
