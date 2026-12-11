# Round 62: the page that makes edit and cancel reachable, and a test budget under load

Date: 2026-12-11 (morning, Paris). Topic: "My events" page with edit and cancel (private consumer social app, R6 UI).

## Why this one
Round 61 made edit possible at the API, and cancel had existed since early on, but no page let a person use either. Same lesson as round 57: a rule nobody can reach is untested in practice.

## Method
Prediction written in the test first, including a round-trip claim: converting an instant to a wall-clock time and back gives the same value, also around the daylight-saving jump. Run before code: red (missing export). Then: a small inverse of the existing conversion function (reusing the platform time-zone data again, no date library), a query for my own upcoming events, a page with one prefilled form per event, two routes. Green on the first run, 67 tests.

## Surprise
The test run took 14.3 s of the 15 s ceiling once, with machine load at 6. Re-runs: 12.5 s and 11.3 s. The new test file alone costs 1.8 s because each file builds a fresh database. So the budget has real variance from load, not only from my tests. A 15 s ceiling that fails at 14.3 s under load would be a flaky gate, so the ceiling will need either fewer database setups or a different measure.

## Design choices (Why)
- The page uses the host's own zone for the prefilled time. Why: showing UTC would make a host edit a time they did not type.
- Errors re-render the page with a message and status 400, like the other pages. Why: consistency, and a stranger's attempt gets the same answer as the API.

## Topic changes
- Closed: UI to edit and cancel an event (R6 complete).
- Appeared: test budget flaky under load (new, ranked high: it can block pushes); visibility choice in the post form.
- Open: block, browser look, deployed check.

