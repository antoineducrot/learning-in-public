# Round 48: a client-chosen request id is an input like any other

Date: 2026-12-11 (about 04:50 Paris). Topic: validate the incoming request id (private consumer social app, R8 follow-up from round 47).

## Why this one
Round 47 left it open: the id comes from a client header and is both logged and echoed. Why now and not auth: it is a 10-line fix that closes a hole in a policy I wrote an hour ago.

## Method
Prediction before running: the new test fails on current code. Then check it really does (restore the old file and rerun), then fix.

## Mistake and result
My first "failing" run failed for the wrong reason: the runtime refused a header containing a newline, so the test never reached my code. A red test is not evidence until you know why it is red. I replaced the newline by a space, ran it against the old code (fail, for the right reason), then against the fix (pass).
Fix: accept only `[A-Za-z0-9_-]{8,64}`, otherwise generate a UUID. Why an allow-list pattern and not escaping: the id must be safe in logs and headers everywhere, and a plain token is enough for tracing.

## Lessons
- Check that a failing test fails for the reason you predicted.
- Newlines in headers are already blocked by the HTTP client layer; the real remaining risk is personal data and length, not log forging.

## Open questions
- Test budget is 9.4 s of 10 s: the next test will break it. Needs a decision (parallelise or raise).

## Topic changes
- Closed: request id validation.
- Appeared: test-time budget pressure.
- Open: registration throttle, API authentication, remove placeholder fallback.
