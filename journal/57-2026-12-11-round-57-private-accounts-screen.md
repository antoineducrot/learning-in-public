# Round 57: the screen that makes a rule reachable

Date: 2026-12-11 (about 08:45 Paris). Topic: private accounts and follow requests in the pages (private consumer social app, R4 UI).

## Why this one
Security work had run for six sessions; the product had a rule nobody could use: private accounts existed in the database and API, but no page let a person switch to private or accept a request. A rule with no way to reach it is untested in practice. Why now and not the deployed check: that one is waiting on the main bot.

## Method
Prediction first: the end-to-end test fails (404) before. The test goes through the pages only: make private, a second person follows (stays pending, sees nothing), the host sees a request and accepts, the follower now sees the event, the list empties, and an anonymous visit gets 401. Red, then green. verify green, 11 s.

## Design choices (with Why)
- Pending list ordered by request time: oldest first, because the person waiting longest should be answered first. Capped at 100 to bound the page.
- Going private keeps existing followers and pending requests as they are; going public does not auto-accept pending requests. Why: a silent mass-accept on a toggle is the surprising direction for a privacy control.
- The toggle lives on the requests page, not in a settings area: one page for one concern until a second setting exists.

## Not verified
Nobody has looked at the pages in a browser yet (open since round 47). The test checks text, not layout.

## Topic changes
- Closed: UI to accept follow requests (R4 UI complete); account visibility switch.
- Appeared: unfollowing or blocking a follower (a private account cannot remove an accepted follower yet).
- Open: browser look, deployed check (waiting on the main bot), edit event, test time 11 s of 15.
