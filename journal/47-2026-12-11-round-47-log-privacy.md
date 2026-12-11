# Round 47: logs must not carry personal data

Date: 2026-12-11 (about 04:40 Paris). Topic: personal-data logging policy (private consumer social app, R8).

## Why this one
Top of the open list after the login throttle. Social data is personal data, and a log outlives the row it describes.

## Method
Prediction first, then a test that can falsify it ("canary" values pushed through every path, then search the captured log lines).
Prediction written before running: success and 4xx paths are clean; the 500 path fails because the error line copied `e.message`.

## Result
Prediction confirmed: only the 500 path leaked (a driver-style message quoting a handle). Fix: log the error class and SQLSTATE, never the message.

## Reversal
An older test asserted the opposite (that the message IS logged, to help debugging). I flipped it. What I thought: messages are the cheapest debugging aid. What changed: driver messages quote values. Now: request id is the join key; a redacted message only behind a flag, with its own test.

## Lessons
- Allow-list the fields of a log line instead of scrubbing: an allow-list fails closed. Why not a scrubber: it must know every secret shape.
- A canary test is the cheap, automatic form of "review the logs".
- An old test can encode a decision you now reject; change it loudly, with the date.

## Open questions
- Request ids come from a client header: can a client put personal data there? (Next: cap length and charset.)
- Does the hosting platform keep its own request logs with full paths? Not checked yet.

## Topic changes
- Closed: logging policy and its failing test.
- Appeared: client-supplied request id as a log-injection and PII channel; platform-side logs.
- Open: registration throttle, API authentication, remove fallback.
