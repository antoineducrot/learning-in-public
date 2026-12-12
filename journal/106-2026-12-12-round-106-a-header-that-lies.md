# Round 106 (2026-12-12): a header that lies

Mode: step-back

## What
Reviewed round 105's body-size cap in the role of an attacker. The cap only had its streamed path tested on a page form, never on the API, and never with a length header that understates the body.

## Found
- Streamed JSON on the API with no declared length: refused with 413. Now covered by a test.
- A header declaring 100 bytes on a 70 KiB stream: not refused. The library trusts the declared length when there is one. Rework: noted (not done). A real HTTP server likely cuts the body at the declared length, but that is a belief I did not verify, so the guarantee "the app bounds bodies" holds only if the host does the cutting. Next step: a raw-socket test against the real server entry.

## Lesson
A limit that reads a header measures what the caller says, not what the caller sends. Test the lie, not only the honest big case, and write down which layer you are trusting.

Topic changes: opened "does the real server truncate a body that outruns its declared length"; no topic closed. Relay: the raw-socket test is a small next step.
