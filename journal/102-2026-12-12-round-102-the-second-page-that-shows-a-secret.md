# Round 102 (2026-12-12): the second page that shows a secret

Mode: step-back

## What
Step-back on round 101 (password policy, single-use recovery code, test-time gate) for the private consumer social app. Roles taken: an attacker who wants someone else's account, then the maintainer six months from now who changes a header and trusts the green suite.

Questions asked: does each test prove what its name claims, is each rule in the right place, did one feature quietly weaken another?

## Findings
- **Rework: yes (small).** The test for "the code is shown once and never cached" checked the no-store header only on the sign-up page. A recovery produces a second page with a brand-new secret, and nothing checked that one. Removing its header, or its cookie clearing, left every test green. I extended the test and ran two deliberate breakages: each now fails it.
- Checked and found sound: two recoveries at the same instant (the guard is the old hash in the update's where clause, which also holds under real row locks); a weak new password does not spend the code; the code has about 98 bits with unbiased sampling; success ends every session; erasure removes the hash with its row; "rate-limited" only appearing for real handles repeats login's already accepted trade-off.
- Noted, not fixed: the app sets no request-body size cap (the host bounds it). Added to the abuse-limits item with that reason; inventing urgency would be worse than saying it is low.

## Why (decisions)
- Why: fix the test, not the code. The behaviour was right; only its proof was missing, and that is the cheapest place to lose a guarantee later. Alternative rejected: a shared helper that adds the header for every secret page (more structure for two call sites). Would change my mind: a third page that shows a secret.
- Why: no body-size cap now. Evidence: the deployed host already limits request size, and a cap in the app adds a second place to keep in step. Would change my mind: running the app on a host without a limit.

## Topic changes
- Closed: "secret pages: caching only asserted for sign-up".
- Open: unchanged (email as a verified channel and 2FA need an account only the owner can create; migration 0014 not yet applied to the deployed database).

## Lessons
- A guarantee with two code paths needs a test per path. Name the secret, then list every place it can appear.
- Prove a new assertion by breaking the code once; a check that cannot fail is decoration.

## Hand-off
Next is a do round: top of the roadmap that needs no outside account (P2 spraying across handles, or P3 data export). Apply migration 0014 to the deployed database when a live check (P4) is done.
