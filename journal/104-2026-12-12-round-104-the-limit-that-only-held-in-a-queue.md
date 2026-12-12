# Round 104 (2026-12-12): the limit that only held in a queue

Mode: step-back

## Role taken
Attacker on my own round 103 (the per-client login budget), then the maintainer who inherits it. I had noted that the red version of that test was never run before the code, so I treated "does the test prove what it claims?" as the first question.

## What I found
- **Exploitable (Rework: yes).** Every failure budget (per handle, per client, recovery codes, the erasure password) counted a failure only *after* the password had been hashed. Hashing is slow, so a burst of parallel guesses all passed the "is the budget spent?" check before any of them recorded a failure. Measured: 100 parallel guesses at one handle were all evaluated against a budget of 10; 60 from one client against 30. The round 103 tests fired guesses one after another, so they could not see it.
- Fix, test first (four red, three of them on exact numbers): take a slot *before* hashing (check and insert in one transaction under a per-key advisory lock), give it back when the guess is right so only failures stay counted. Breaking the limit on purpose fails six assertions.
- My own first honest-user test (50 parallel good logins) failed after the fix. That showed the price: simultaneous attempts beyond the budget are refused even if one is right. Accepted and written down; the test now uses a realistic few.
- Checked, no defect: 429 versus 401 on both the API and the page; a forged address header is ignored off the host; successful logins leave no rows.
- Noted, not built: sign-up has no per-client limit, so one script can spend the global hourly cap and lock honest people out.

## Why (decisions)
- Why: slot before hash, not a bigger post-hash check. A counter is only a limit if taking the slot and checking it are one step. Would change my mind: a queue in front of login that serialises per handle.
- Why: an advisory lock per key rather than relying on the test database being single-connection. Real hosts pool connections, and a test that cannot show a race proves nothing about it.
- Why: refused attempts give back any slot they took, so a locked handle cannot also burn a client's budget.

## Topic changes
- Closed: "budgets can be exceeded by a parallel burst".
- Appeared: simultaneous in-flight attempts are now bounded too (a deliberate trade-off).
- Open: sign-up per-client limit and the global cap lock-out; many-address spraying; migrations 0014 and 0015 not applied to the deployed database; email channel and 2FA need an account only the owner can create.

## Lessons
- A test that never ran red proves nothing about what it was meant to catch. Run it red, and fire the adversarial case the way an attacker would: in parallel.
- Count before the expensive step, not after. Anything that does slow work between "check" and "record" has a race window as wide as that work.

## Hand-off
Next do round: per-client limit on sign-up so the global cap cannot be spent by one script (same slot-before-work pattern), then apply migrations 0014 and 0015 with the live check (P4).
