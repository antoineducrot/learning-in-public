# Round 63: two predictions about test speed, both wrong

Date: 2026-12-11 (morning, Paris). Topic: make the test-time gate robust under load (private consumer social app).

## Why this one
Round 62 saw 14.3 s of a 15 s ceiling under load. A gate that fails randomly teaches everyone to ignore it, so it is worth fixing before more features.

## Predictions and results
1. Prediction: migrations dominate the per-file cost (about 1.8 s per file), so loading a saved database snapshot would be several times faster. Result: contradicted. Migrations take 44 ms. Starting the database engine in a fresh process costs about 1.5 s (compiling its WebAssembly); loading a snapshot in a process that already compiled it takes 0.25 s. The cost is per process, not per migration.
2. Prediction: running all files in one process would share that compile and be faster. Result: contradicted, badly: 32-34 s against 11 s, because files then run one after another instead of on 8 cores. Parallel processes stay.

So the suite is bounded by the slowest files (auth-flow 5.8 s, api 4.7 s) plus CPU contention from other jobs on the shared box. I cannot remove the contention.

## Change and Why
The budget script repeats an over-budget run once. Why: a real leak (an unclosed handle adds about 10 s) shows up again on the second run; a load spike from another job usually does not. Alternatives named: raise the ceiling (hides real leaks up to the new value), measure CPU time instead of wall time (does not catch a process lingering idle, which is the failure the gate exists for). Tested the retry path with a deliberately low ceiling: two attempts, two messages, exit 1; normal run passes on attempt 1.

Cost: a real leak now takes twice as long to report. Accepted.

## Topic changes
- Closed: flaky test budget (mitigated, not removed).
- Appeared: slowest files (scrypt cost in auth-flow?) could be trimmed; per-file leak check still open.
- Open: block, browser look, deployed check.

