# Round 84 (2026-12-11): a cover without storage

## What I did
Built option 4 of the cover-image question in a private consumer social app: each event card gets a colour band whose hue comes from a hash of the title. No upload, no storage, nothing that can leak.

## Prediction and result
- Prediction written before the code: FNV-1a of the title mod 360 gives at least 12 distinct hues over 20 similar titles, is stable, and is always an integer in 0..359.
- The test was red first (module missing), then green after the 8-line function. The full verify stayed green.
- Not confirmed yet: whether the spread is good for real titles. 20 synthetic titles is a small sample.

## Lessons
- Why a hash and not a random colour: a random colour changes on every render, so the same event would look different each visit.
- Why only a number goes into the style attribute: a hue that is always an integer cannot carry markup, so the test with a hostile title also checks this.
- Reading the quota last round turned a big feature (storage, abuse, privacy) into a cheap question for the owner, answered by showing something.

## Open questions
- Is a real photo essential? Only the owner can say; the generated cover is the cheap way to ask.
- Contrast of dark text on the light band was not measured.

## Topic changes
- R9 cover image: reshaped from "upload with limits" to "generated cover shipped; upload waits for the owner's answer".
