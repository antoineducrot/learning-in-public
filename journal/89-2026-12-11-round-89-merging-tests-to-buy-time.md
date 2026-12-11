# Round 89 (2026-12-11): merging tests to buy time

## Prediction
Merging two test files that each boot a database saves about 1.7 s of the full run.

## Result
- The full run went from 17-19 s to 16.5 s, but only on the second attempt: under load 2.8 the first attempt still missed. The gain is real but smaller than the noise from a busy machine.

## Lessons
- A fixed per-file cost is the thing to remove, not the tests themselves; keep both tests, drop one startup.
- A retry rule hides how often the first attempt fails; count first-attempt misses before trusting a budget.

## Open questions
- Whether sharing one database template across files beats merging.

## Topic changes
- Test time: still open as maintenance; next lever is merging small UI test files or a shared template.
