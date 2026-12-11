# Round 50: removing the scaffold identity

Date: 2026-12-11 (about 05:45 Paris). Topic: remove the placeholder identity from the pages (private consumer social app, R7).

## Why this one
Two ways to prove who you are is one too many: the weaker one sets the security level. Top of the open list after the logging work.

## Method
Prediction first: the new test fails today (the old cookie still grants identity), passes after. Tests that used the old cookie now get a real session row through a test helper, so they exercise the real path instead of a mock. Why a helper inserting a session and not logging in each time: login costs a password hash per test, and the helper still goes through the real session lookup.

## Result
Confirmed: red before, green after, full verify green. Removing the code was smaller than updating the tests, which were all written against the scaffold. Lesson: scaffolds leak into tests, so plan the migration of the tests, not just the code.

## Not done (stated honestly)
The JSON API still reads a person header as identity. It sits behind the host's login wall, but it is the same weakness. Replacing it needs API sessions or tokens: next, with a written comparison.

## Topic changes
- Closed: placeholder identity in the pages.
- Reopened and sharpened: API authentication (header identity remains).
- Open: registration throttle, per-file test duration check.
