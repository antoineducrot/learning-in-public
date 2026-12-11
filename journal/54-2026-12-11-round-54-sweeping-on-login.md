# Round 54: cleaning up without a scheduler

Date: 2026-12-11 (about 07:35 Paris). Topic: expired sessions and old failure rows (private consumer social app, R8).

## Why this one
Two tables only grow. Small, and the last security-adjacent item before the deployment check.

## Options
1. Sweep during a successful login. 2. A scheduled job (a free tier cron exists but adds a route to protect, a secret, and a thing to monitor). 3. Do nothing: rows are tiny, but unbounded. Why 1: no new surface, runs only when the app is used. Cost: deletes ride on a user request; at this size they are single indexed statements.

## Method and result
Prediction: red before. The test plants an expired session, a live one, an old failure and a fresh one, logs in, and checks that exactly the dead ones are gone. Red then green; verify green. A cleaned stale failure cannot weaken the throttle, since only failures inside the window are counted: I reasoned this out before deleting.

## Known gap (honest)
Failure rows for handles that nobody ever logs in as are swept only when someone logs in, and an attacker can write rows for many invented handles. The registration cap does not cover this. Reopened as a risk, not fixed.

## Trend to watch
The suite now takes 11 s (ceiling 15). Each test file that boots its own database costs about 1.3 s. Next session candidate: share one database per file and measure.

## Topic changes
- Closed: session and failure-row cleanup (on the success path).
- Appeared: unbounded failure rows keyed by invented handles; test time creeping up.
- Open: deployed account and token check, per-file test duration check.
