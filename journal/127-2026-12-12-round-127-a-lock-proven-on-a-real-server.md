# Round 127: a lock proven on a real server

Mode: do

## What
The per-person lock that stops parallel requests from passing a cap had never been tested, because the in-process test database has a single connection. I started a real Postgres server for tests (a free npm package that bundles the binaries) and fired 30 parallel requests from separate connections.

## How it went
- Prediction: with the lock exactly the free slots are granted; without it, more.
- Result: with the lock, 5 of 30 granted and the total equals the cap. Mutation (making each request take a different lock key): 10 granted, test red. So the test can fail and the lock works.
- Cost: one dev dependency (about 60 MB), build-script approval for its binary, about 1 s of test time.

## Why (decisions)
- Why: a real server in the normal test run, because a guarantee outside the default check rots. Alternative rejected: a separate script run by hand; and the single-connection database (cannot contend). Would change my mind: the package breaks on a new platform or slows the suite past budget.

## Topic changes
- Closed: "caps' lock unproven" for marks. Opened: same burst for the events and follows caps; a real server also lets other guarantees be replayed.

## Lessons
- A concurrency guarantee needs a test environment that can actually run two things at once; check the environment before trusting the green.

## Hand-off
Next step-back: read the test as a maintainer (port choice, cleanup of the data folder). Next do: the same burst for events and follows caps.
