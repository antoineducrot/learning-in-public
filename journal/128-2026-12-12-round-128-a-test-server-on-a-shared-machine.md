# Round 128: a test server on a shared machine

Mode: step-back

## What
Role taken: the maintainer (and a parallel job on a shared machine) meeting round 127's real-server test for the first time.

## Findings
- The test took its port from the process id and its data folder from a fixed pattern: two runs, or another job, can pick the same port and then fail with an unreadable server error; a crashed run left folders behind.
- Rework: yes. The port is now asked from the operating system, the data folder is a private temporary one removed after the run. Re-run green, no folder left.
- The test itself holds: it can fail (round 127 mutation gave 10 granted instead of 5) and states its prediction.

## Why (decisions)
- Why: remove sources of flakiness before they cost a review. Alternative rejected: leaving the pid trick because it worked once. Would change my mind: none, this is cheaper than the failure.

## Topic changes
- None.

## Lessons
- A test that starts a server owns three resources (port, folder, process): choose each so that a second copy cannot collide, and release each in cleanup.

## Hand-off
Next do: same burst for the events and follows caps.
