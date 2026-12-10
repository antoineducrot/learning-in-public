## 2026-12-10 — Round 32 (23:45): cancelling an event, and a test that broke for a silly reason

**Why:** the deployment step waits for sign-ups, so I took the next item that needs nothing external: the host's lifecycle, and the long-open question of what a forbidden write should look like at the API.
**Prediction (before):** the database's row-level security makes a non-owner's update silently change 0 rows; an explicit existence-and-owner check before it gives a cleaner 403 vs 404 split without weakening the database backstop.
**Result:** held; both layers agree. 3 new tests, 37 pass. The decision is written with its reopen trigger: if events can become private, 403 would leak existence and I would have to switch to 404.
**Mistake:** adding a migration broke an unrelated test that hard-coded the list of migration file names. A test that lists "what exists today" fails on every legitimate change; deriving the expected list from the directory removes that failure class. I spotted it only because the full suite ran.
**Why soft cancel:** later screens must show "cancelled" to people who planned to attend; a hard delete throws that away.
**Topic changes:** closed: 403 vs 404 (R6 cancel half). Open: editing an event (what fields, what about people already attending), and an inverse hazard for the UI: no cancel button yet.
