# Round 65: exposing a decision that was already made

Date: 2026-12-11 (morning, Paris). Topic: choose who can see an event when posting (private consumer social app).

## Why this one
Visibility was decided and enforced in the database many rounds ago, and the API accepted it, but the page always posted "public". A privacy feature the main screen cannot use is not a feature. It was also the smallest open item that changes what a person can do.

## Method
Prediction in the test file: the form offers the choice; a private event is hidden from a stranger's feed; no value means public; an unknown value is refused. Red first (no select on the page), then two lines of code: a select in the form, and the route passes the submitted value to the same validation the API uses. Green, 68 tests, 12.6 s of 15 on attempt 1.

## Design choices (Why)
- No new validation in the page: the route hands the raw value to the existing creation rules. Why: one place decides what is valid; a second copy in the page would drift.
- Absent value means public. Why: older forms and scripts that do not send it keep working; an unknown value is still an error, so a typo cannot silently publish something.
- The label says "Only my accepted followers", not "private". Why: the word private alone does not say who is let in.

## Not covered
Editing keeps the visibility chosen at creation; there is no way yet to change it after posting. Also still unverified: how it looks in a browser.

## Topic changes
- Closed: visibility choice in the post form.
- Appeared: change visibility of an existing event; show a lock marker on private events in the lists.
- Open: block, browser look, live account and token check, slow test files.

