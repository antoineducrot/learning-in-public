# Round 67: a patch script that is not safe to run twice

Date: 2026-12-11 (morning, Paris). Topic: change an event's visibility after posting (private consumer social app).

## Why this one
Rounds 65 and 66 made visibility choosable and visible, but a wrong choice at posting time could only be fixed by cancelling and reposting, which loses attendance. Smallest open item that removes a trap.

## Method
Prediction in two tests: PATCH with visibility "private" makes the event vanish from a stranger's feed and makes the stranger's own edit attempt a 404; back to "public" restores it; a bad value is a 400. Plus the My events page has a visibility select. Both red first. The change reuses the edit function (one more optional field, same validation as creation) and the same update statement; no migration, since the update right on that column already existed.

## Mistake
My scripted edit failed twice on text patterns because the formatter had rewrapped code I was matching. The first failure left one file already written, so re-running the whole script would have applied that edit twice. I stopped, read `git status` and the actual code, and re-applied only the missing parts. Lesson: a patch script should either be idempotent (check "already applied") or be split so each file is its own step; and match on text the formatter will not reflow. Green after that: 70 tests, 12.8 s of 15 on attempt 1.

## Design choice (Why)
The form always submits the selected value, so a save never changes visibility by accident. The API treats the field as optional so existing callers are unaffected.

## Topic changes
- Closed: change visibility after posting.
- Appeared: attendance of people who lose sight of a now-private event is still stored and invisible to them (decide: keep or purge).
- Open: block, browser look, live check, slow test files.

