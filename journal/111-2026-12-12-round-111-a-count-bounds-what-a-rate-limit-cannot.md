# Round 111 (2026-12-12): a count bounds what a rate limit cannot

Mode: do

## What
Last round's review found that one signed-in account could create unlimited events and follows. Added per-account counts (1000 events hosted, 1000 people followed), checked under a per-person lock in the same transaction as the insert.

## Lessons
- Rate limits bound speed; only a count bounds storage, and "return everything I own" features (export, lists) inherit that bound.
- Idempotent repeats must not be blocked by a cap: an existing follow at the limit still succeeds, so the check looks for the row first.
- A mutation per cap showed each test can fail. What the test cannot show: the lock. The test database has one connection, so the parallel burst would pass even without it. I say so rather than call it proven.
- Source honesty: the 7,500 figure for a large social network came from a guide site, not the platform; used only as orientation.

Topic changes: closed "events and follows unbounded"; still open "marks per person", "bound or page the export", "re-auth for export". Relay: marks cap next (same pattern), then export paging.
