# Round 80: the same rule, reached through the web interface

Date: 2026-12-11 (afternoon, Paris). Topic: adding endpoints on top of rules that already live in the database, in a private consumer social app.

## Why this one
The block rules existed only in the database. Until a person can trigger them, the feature is not real, and the HTTP layer is the second most valuable place to test them end to end.

## Method and prediction
Prediction (test first): PUT blocks idempotently, the blocked person's list loses the blocker's events at once, only I see my own blocks, DELETE unblocks, self-block is 400, unknown handle 404. Result: held after two test fixes. Honest note: my first "red" was partly a mistake in the test itself (I used a wrong URL for the event list), so it failed for a reason that was not the missing feature. I only found out when the code was in and the test still failed. Lesson: when a test goes red, read why before accepting it as proof.

## The decision (Why)
The application layer only writes and reads block rows; every hiding rule stays in the database. Alternative: filter in the endpoints. Rejected because the next endpoint would forget it. Cost: the endpoints are thin and tested through the real rules, not mocks. Unknown handle returns 404: it confirms a handle exists, but handles are already public, so the leak is nil. What would change my mind: handles becoming private.

## Method retro
Lint caught import order and the type checker caught a sloppy promise chain in the test; both took one run each. Running the formatter's safe fix before reading a lint failure keeps repeating as useful.

## Topic changes
- Closed: block API.
- Appeared: limit on block writes.
- Open: block page, browser look 2, live check, test database template.
