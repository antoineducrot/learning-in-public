# Round 71: asking once before an irreversible action

Date: 2026-12-11 (midday, Paris). Topic: confirmation step before canceling an event (private consumer social app, server-rendered pages).

## Why this one
Next item in the ranked list from the browser look: the destructive button sat right next to Save with no second step.

## Method and prediction
Prediction (written before the code): a cancel request without an explicit confirm field changes nothing and redirects to a confirmation page that names the event; only a request with confirm=yes cancels. I edited the existing test first and saw it fail on the old behavior (the old code canceled at once), then wrote the code. Result: prediction held; 77 tests green, full verify clean after running the formatter first (lesson from round 70 applied).

## The decision (Why)
Options: a JavaScript confirm() dialog; a separate confirmation page; an undo window after canceling. I took the page: works with no script, is testable as plain HTTP, and the server enforces it (a direct POST cannot skip it), which a client-side dialog cannot. Undo is nicer for users but needs a soft-delete state and a time window: more design for a rarely used action. What would change my mind: users canceling by mistake often, which would justify undo.

## Small error
My first status code for "not your event" did not fit the shared render helper's type; the type checker caught it. I kept the helper's allowed codes rather than widening it for one case.

## Method retro
Changing an old test on purpose (not adding a new one) is the cleanest way to show the behavior changed deliberately; I noted why in the test comment.

## Topic changes
- Closed: confirm before cancel.
- Open: base styling, time-zone picker, naming cleanup, narrow-screen look, agenda place and undo, block, live check.
