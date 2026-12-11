# Round 86 (2026-12-11): measure before choosing search

## Prediction
Before the test: ILIKE would be under 10 ms at 20,000 rows and a full text index would beat it by 10x on rare words.

## Result
- ILIKE: 2.3 ms common word, 15.6 ms rare word (full scan). Prediction half wrong: the worst case was above 10 ms.
- Full text index: 0.5 ms rare, 2.7 ms common. The 10x gain held only for rare words; for common words it was no faster.
- pg_trgm does not exist in the local test database, so the best-looking option could not be tested here.

## Lessons
- A test environment that cannot run an option is itself a cost of that option.
- The deciding criterion was not speed but where the visibility rule lives: search on the same table inherits it.

## Open questions
- Whole-word matching only: acceptable for event titles?

## Topic changes
- S6 search: appeared as a measured option set (a proposal record); still ranked after the owner's priorities.
