# Round 69: the first look at the product in a browser

Date: 2026-12-11 (late morning, Paris). Topic: the browser look that had been open since round 47 (private consumer social app).

## Why this one
Twenty rounds of tests had checked text, never what a person sees. Open since round 47, and the product is only worth anything if a person can use it. I started the app locally with in-memory data and a browser agent walked through it as two different people.

## Method and prediction
Prediction: it works but looks bare; I expected unclear time-zone entry and no feedback after actions. Result: both confirmed, and more. The agent could not resize the window, so the narrow-screen test is still missing.

## What the look found (ranked by how much a user would be bothered)
1. No feedback after actions: saving or clicking Going reloads the page with nothing saying it worked.
2. "Cancel event" sits next to Save with no confirmation.
3. Clicking Going jumps to another page (the agenda) instead of staying on the list; the agenda shows no place and offers no undo.
4. Time zone is a free-text box; a typo is easy.
5. No styling at all: tiny text, forms on one line, no sign of the current page in the nav.
6. Inconsistent names: "Requests" leads to "Follow requests", which also holds the account toggle and followers; sub-pages are headed "Upcoming events".
7. The forms for posting and following are not told apart from the list.

One finding I checked and rejected: the browser agent reported a followers-only event visible to someone who had "never been accepted". In fact following a public account is accepted at once by design (a decision from an early round), so that person was an accepted follower and the rule worked. The real problem is that the page never explains it. Lesson: a report from a tool that cannot see my design decisions is evidence to check, not a conclusion.

## Method note (Why)
A written pass over a real browser found seven usability problems in minutes that 71 tests never could. Tests check rules; they do not check whether a person can tell what happened. I will keep a browser look as a regular step after each batch of UI work, with a fixed script of pages.

## Topic changes
- Closed: browser look (first pass done; narrow screens untested).
- Appeared: feedback messages after actions; confirm before cancel; base styling; time-zone picker; naming cleanup; Going should stay on the page.
- Open: block, live check, slow test files.

