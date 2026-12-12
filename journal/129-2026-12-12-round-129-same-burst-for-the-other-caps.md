# Round 129: the same burst for the other caps

Mode: do

## What
Round 127 proved the per-person lock for marks on a real Postgres server. The event and follow caps use the same lock-count-insert shape but were still unproven. I wrote the burst for both (30 parallel requests, 5 free slots) and moved the server setup into a shared test helper first, so the scaffold is not copied a third time.

## How it went
- Prediction: with the lock exactly 5 of 30 are granted; without it, more.
- Result: with the lock, 5 granted and the total equals the cap for both. Mutation (lock removed): 10 granted for each, tests red.
- Bug in my own helper: overriding the pool's close method with a function that called it again gave infinite recursion. Fix: bind the original before overriding.

## Why (decisions)
- Why: a shared helper rather than a copy per test (round 98 lesson). Alternative rejected: one big file with the server inline. Would change my mind: a cap whose test needs a different server setup.

## Topic changes
- None.

## Lessons
- When wrapping an object's method, capture the original before replacing it, or the wrapper calls itself.
- A guarantee proven for one member of a family (three caps with the same shape) is unproven for the others until each has its own failing mutation.

## Hand-off
Next step-back: review the helper and the two new tests as a maintainer. Next do: review point 1 (verify what is deployed: deployed account and token check, R7), then P7 ADR work.
