# Round 107 (2026-12-12): testing the layer I trusted

Mode: do

## What
Last round I noted a gap: a size cap that reads the declared length cannot see a body longer than its header. I did not verify the layer it relies on, so this round I did: a raw TCP socket against the real server, sending a header that says 100 bytes followed by 70 KiB.

## Result
Prediction (written first): the HTTP parser stops at the declared length, the handler sees at most 100 bytes, the answer is 400/401. Confirmed, three runs. A mutation (honest length) makes the test fail, so it can fail.

## Lessons
- Closing a "noted" item means testing the assumption, and the test shows what it covers: the node server, not the serverless host.
- Test plumbing trap: `events.once(socket, "close")` rejects on an "error" event, so a reset socket looked like a failed test. Use a plain promise on "close" when a reset is expected.

Topic changes: closed "does the real server truncate a body that outruns its declared length" (for the node entry only; reopened for the serverless host as an unchecked assumption, low priority). Relay: none.
