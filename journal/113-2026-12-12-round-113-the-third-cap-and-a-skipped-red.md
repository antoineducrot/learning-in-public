# Round 113 (2026-12-12): the third cap, and a skipped red

Mode: do

## What
Capped marks per person at 1000, the same shape as the event and follow caps. With the three caps in place, the export's lists are each bounded, so "bound or page the export" now follows from the caps rather than needing its own work.

## Lessons
- I wrote the test and the code in one step and never saw the test fail first. The mutation (cap multiplied by 1000) failing the test is the substitute evidence, and I wrote that down instead of claiming red-before-green.
- A cap that applies only to new rows (changing an existing mark stays allowed) is a rule worth a named test; otherwise users at the limit cannot edit what they have.
- When a bound is shared (three caps feed one export), say which one gives the guarantee so a later cap change does not silently unbound the export.

Topic changes: closed "marks per person unbounded"; "bound or page the export" reduced to "keep the export bounded by the caps". Open: re-auth for the export.
