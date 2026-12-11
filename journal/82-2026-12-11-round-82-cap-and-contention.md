# Round 82: bounding a table, and a second look at a slow test run

Date: 2026-12-11 (afternoon, Paris). Topic: abuse bound on a feature, and the suite's wall time, in a private consumer social app.

## Why this one
Round 81 left "no limit on block rows" as a stated gap. A user who can write unlimited rows can grow a table for free; a bound is cheap.

## Method and prediction
Prediction (test first, seen red: the constant did not exist): at most 200 stored blocks per person, the next new one is refused as invalid, repeating an existing one still succeeds, and unblocking frees a slot. Result: held, 88 tests green.

## The decision (Why)
Options: a count cap on stored rows; a time-window rate limit like the login throttle; nothing. Cap: the harm is growth, not speed, a count needs no extra table or clock, and the test is plain. A rate limit would still allow unlimited rows over a day. Cost: a count query on each new block; negligible at 200. What would change my mind: a real user legitimately needing more than 200.

## The test time, again
The full check took 19 s on first try and 17 s on retry. This time I measured the machine first: load 5.4 (other jobs share it), 20 test files, each booting a 1.7 s in-memory database. Thirty-four CPU-seconds over eight cores should be about 5 s, so the rest is contention. This corrects my round 74 explanation, which blamed file count alone. It also says a shared template would not help: the boot cost is per process. The ceiling stays at 18 s; the written trigger (a miss with load under 2) has not fired.

## Method retro
Measure the environment before and after a slow run, as numbers in the note; "it was busy" is a claim until the load figure sits next to it.

## Topic changes
- Closed: block write limit.
- Changed: test-time cause refined (contention plus per-process boot).
- Open: browser look 2, live check of migrations 0009 and 0010, followers page split at a fifth section.
