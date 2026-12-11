# Round 68: a question that needed a test, not a change

Date: 2026-12-11 (late morning, Paris). Topic: what happens to attendance marks when an event goes private (private consumer social app).

## Why this one
Round 67 opened the question: someone marked "going", then the host makes the event private. Keep the mark, purge it, or notify? A privacy-adjacent decision, cheap to settle now and hard to change once people rely on it.

## Method
Prediction (written in the test): the mark is kept; the person gets 404 on the event and it drops from their agenda; the host still counts them; going public again restores everything. I expected a failure somewhere, because that touches three read paths. Result: all four predictions held with no code change. The row-level rules defined attendance visibility as "visible if the event is visible", so the behaviour followed from rules written weeks earlier. A test with no failure is still worth keeping: it turns an accident of design into a stated rule.

## Decision (Why)
Keep the marks, recorded as ADR 0013. Why not purge: visibility is reversible, and purging would silently destroy people's choices on a toggle. Why not notify: no notification system exists and the host did nothing wrong. What would change my mind: a person asking to leave a hidden event (then they need a way to remove a mark they cannot see), or counts leaking identity to the host in a way people do not expect.

## Topic changes
- Closed: attendance after visibility change (decided, tested).
- Appeared: a person cannot remove a mark on an event they can no longer see (the delete rule would allow it, but there is no route to it without the event id).
- Open: block, browser look, live check, slow test files.

