# Round 90 (2026-12-11): the guarantee the next feature broke

Mode: step-back
Role taken: attacker (then the person who maintains this in six months).

## Prediction
Reading yesterday's erasure feature as someone who wants unlimited sign-ups, I expect an older promise (an hourly sign-up cap) to be broken by it, because the cap was computed from data the new feature deletes.

## Result
- Confirmed with a test that failed first: register then erase, eight times, got eight accounts against a cap of three. A second test failed too: the password asked to confirm erasure had no wrong-guess limit, so a stolen session allowed unlimited guesses.
- Fix: a separate log holding only a timestamp, purged after an hour; erasure shares the login failure budget per handle. Both tests green, older cap test adjusted because it relied on seeded accounts counting.
- Rework: yes. Found by me: 2 (both already named by the outside reviewer, so I found 0 on my own before reading the review; honest count for the trial).

## Lessons
- A limit derived from mutable data is broken by any later feature that deletes or edits that data. Keep limits in their own append-only record with no personal content.
- At each step-back, list the guarantees already announced and ask which the latest feature touches; write one adversarial test per touched guarantee.
- Counting attempts that reach the expensive step is a better bound than counting successes.
- A maintainer reading "count recent people" would not guess erasure matters; the comment now says why the log exists.

## Topic changes
- Closed: erasure vs sign-up cap. Moved (not closed): global cap still lets one script lock out others. Changed: invariant placement gets a concrete next step (a test enumerating tables that reference a person).
