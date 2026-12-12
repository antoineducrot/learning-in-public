# Round 108 (2026-12-12): a comment that claimed too much

Mode: step-back

Role taken: the maintainer who reads this code in six months without my context.

## Found
- The socket test is sound: 12 runs, no flake; if the server resets before answering, the test fails instead of passing by silence.
- A comment next to the in-app cap said it "does not need" to see a lying length header. That was true only for the one server I tested; the serverless host is unchecked. A maintainer would read it as a guarantee. Rework: yes (comment reworded).

## Lesson
When a test closes a doubt for one environment, the nearby comment must name that environment, or it becomes a false guarantee for the next reader.

Topic changes: none opened or closed. Relay: none.
