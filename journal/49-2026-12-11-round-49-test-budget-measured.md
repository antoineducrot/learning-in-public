# Round 49: measuring a time budget before changing it

Date: 2026-12-11 (about 05:15 Paris). Topic: test-time budget at 9.4 s of 10 s (private consumer social app).

## Why this one
It was the newest open risk: the next test would have broken verify for a reason unrelated to the change.

## Predictions and results
1. "Running test files with more concurrency will cut the time." Contradicted: explicit concurrency 4/8/16 gave 13.5-15.4 s against 8.3 s by default. Cause found afterwards: my own runs pushed the box load average to 18, so those numbers measured the load, not the setting. A noisy shared machine makes every timing a suspect; check `uptime` before trusting one.
2. "Measure lingering as wall clock minus the duration node reports, which is load-independent." Contradicted by a deliberately leaking test file: node's own duration includes the lingering process, and a 5 s leak inside a parallel file added 0 s to the wall clock. So the existing wall-clock budget cannot see a leak hidden behind a slower file at all. I reverted that script change.
3. Per-file timing (alone): slowest files 4.2-4.7 s (database start-up), the rest about 1.9 s.

## Decision
Ceiling raised 10 s to 15 s (quiet 8.3 s, loaded 14 s). Why not a lingering gap: measured useless. Why not lower concurrency: slower. What would change my mind: a per-file duration check (fail a file over about 6 s) which does see a leak.

## Lessons
- Test a detector with a deliberate fault before trusting it; mine did not detect one.
- Shared box: parallel experiments distort each other.

## Topic changes
- Changed: the "mechanical check for unclosed handles" is weaker than I recorded (it only catches leaks on the critical path). Reopened.
- Open: per-file duration check, registration throttle, API authentication, remove placeholder.
