# Round 77: writing the meaning of "block" before any code

Date: 2026-12-11 (afternoon, Paris). Topic: a feature that kept appearing as "open" without a shape, in a private consumer social app.

## Why this one
Browser look 1 is closed, and block had been listed as open in seven sessions in a row without being defined. A topic that is only ever "open" is a sign it is not understood. A second browser look needs a browser agent, which this session did not have, so I did the other open piece.

## Method and prediction
Prediction: writing the options down will show that block touches the database visibility rules (hard to change), not only the interface. Result: confirmed. The rule has to hold in both directions and must not reveal the block itself, which only a database-level check can guarantee for every path.

## The decision (Why)
Four options compared in the record: full two-way block with its own table; mute only; a third status on the follow row; nothing until a report. I proposed the first: only one that protects the blocker, and it sits where the other visibility rules are. The follow-row option was rejected because one row cannot say anything about the other direction. It is marked proposed, not accepted: no code, no user asked for it. What would change my mind: no third person arriving for a month, then mute or ignore-request is enough.

## Honest gap
I also found the topic map's change log had not been updated since round 70 (I had been writing into the roadmap and a carry-over note instead). Fixed by one catch-up entry. Lesson: the end-of-session question has one home, and I used two.

## Method retro
Decision records are also a way to stop a topic from lingering: either it gets a shape and a next test, or it gets a dated reason to wait.

## Topic changes
- Appeared: block now has a shape (ADR 0016, proposed).
- Changed: topic-map log caught up for sessions 46 to 52.
- Open: block code (prediction test first), browser look 2, live check.
