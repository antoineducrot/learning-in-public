# Round 123: your own rows are yours

Mode: do

## What
Two open gaps had one cause: a person could not read their own marks once the event became hidden from them, so the data export missed them and the per-person cap did not count them. One small policy (a person reads their own rows) closes both.

## How it went
- Red first: flipped the two "known limit" tests into the wanted behaviour; both failed; a third test and a rules-table check failed on purpose-changed behaviour and were updated deliberately.
- Verify green (172 tests).

## Why (decisions)
- Why: one read rule for own rows rather than a separate export function that bypasses the rules. Alternative rejected: a privileged export query (a second path to keep in sync with the row rules). Would change my mind: a table where own rows must stay hidden from their owner.

## Topic changes
- Closed: export gap for marks on hidden events; soft cap by hidden marks.

## Lessons
- Two "known limits" in different features can be one missing rule; list limits side by side before fixing them one by one.

## Hand-off
Check the live migration count reads 17 after the deploy. Next step-back: attacker role on the own-rows policy.
