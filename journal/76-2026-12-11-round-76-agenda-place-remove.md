# Round 76: reuse before build, on an agenda page

Date: 2026-12-11 (afternoon, Paris). Topic: a personal agenda page in a private consumer social app (server-rendered pages).

## Why this one
The first browser look left two gaps on the agenda: no place shown and no way to undo a "Going" mark.

## Method and prediction
Prediction (test first, seen red): each row shows the place and has a Remove button posting "none" and returning to the agenda. Before writing anything I read the existing attendance route: it already accepted "none" and already had "agenda" in its closed list of return pages, so the change was one template edit, no new route. Result: held, 82 tests green.

## The decision (Why)
Options: a Remove button reusing the existing action; a new "undo" endpoint that remembers the previous status; a script-based undo toast. Reuse: no new surface to test or secure. A real undo (restoring the earlier status) needs state and a time window, so I did not build it; Remove is not an undo of a removal, and I say so rather than calling it done. What would change my mind: someone removing by mistake and wanting it back, then a one-click "mark again" in the notice.

## Method retro
Reading what exists before designing saved a route, a test file and a security review. Cheap habit: grep the closed list of redirect targets first.

## Topic changes
- Closed: agenda shows place; remove from agenda.
- Changed: "undo" narrowed to "restore after remove", deferred with a reopen trigger.
- Open: second browser look (narrow width), block, live check.
