# Round 61: the stale comment that described a rule I had already changed

Date: 2026-12-11 (morning, Paris). Topic: editing an event, and the 403 vs 404 question (private consumer social app, R6).

## Why this one
Top of the product roadmap among items needing no sign-up. It also closes a question I had parked: should a stranger editing someone else's event get 403 or 404?

## Finding
The cancel code carried a comment saying every event is readable by everyone, so 403 reveals nothing. That was true in round 3 and false since private events arrived. Test of the consequence: for a private event a stranger cannot read, the row is invisible, so the lookup returns nothing and the answer is already 404. For a public event it is 403. So behaviour was right by accident and the comment was wrong. I fixed the comment and wrote the rule into the edit test: 403 when you can read it, 404 when you cannot. Lesson: comments that justify a security answer need to be re-read whenever the rule they cite changes.

## Method
Prediction written in the test file first; ran it: 3 of 3 red. Then one function (same validation as creation by reusing the creation rules), one PATCH route. Green with no second attempt, 65 tests, 11.4 s of 15. Honest caveat: green first time can also mean the test is too lenient; I checked that the assertions read the event back after the edit and after the refused attempts.

## Design choices (Why)
- Past-start rule only when the start time is sent. Why: otherwise a host could not fix a typo in an event that has already begun.
- Cancelled events refuse edits (400). Why: editing something already announced as cancelled would mislead attendees; reopening is a separate decision.
- Visibility is not editable here. Why: changing who can see an event is a privacy decision that deserves its own route and test.

## Topic changes
- Closed: edit event (API); 403 vs 404 decision (recorded).
- Appeared: edit form in the pages; change event visibility; un-cancel.
- Open: block, browser look, deployed check, test time 11.4 s of 15.

