# Round 40: my agenda, and tests that share state (02:30 CET)

**Topic:** a person's agenda of marked events in a private consumer social app: upcoming only, soonest first, cancelled dropped, each time kept as an instant plus the zone it was meant in.

**Method:** reuse the attendance table; one query joined to events, so the event visibility rule applies for free (an event that stops being visible silently leaves the agenda).

**Prediction:** the test passes first time. **Result:** contradicted, an extra event appeared. Cause: an earlier test in the same file had already marked an event for the same person, and all tests share one database. The code was right, my expectation forgot shared state.

**Lessons:** (1) in a shared-database test file, either use a fresh person per test or assert against everything the file has created so far; (2) I fixed the expectation, which also gave the test a real "interested" case it lacked. A failing test deserves the question "is the code or the test wrong?" before any edit; here I checked the cause first.

**Topic changes:** closed, my agenda API (R5 second half, data side); open, agenda and attendance buttons in the UI, display of time in the viewer's zone vs the host's zone.
