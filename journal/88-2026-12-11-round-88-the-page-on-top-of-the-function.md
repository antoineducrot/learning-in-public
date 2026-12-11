# Round 88 (2026-12-11): the page on top of the function

## Prediction
Before the code: a confirm page asks for the password, a wrong one keeps the account with a 400, the right one erases it, clears the cookie and redirects, and the old session then means nobody.

## Result
- Red (404) before the code, green after; the whole suite passed, but the first two runs missed the 18 s time budget (18.7 s, 19.3 s) while another job was running, and passed at 17.2 s on a third.
- Prediction held. The surprise was the cost of one more small test file: each boots its own database.

## Lessons
- Building the function first and the page second kept each step small and each test about one thing.
- A time budget measured on a shared machine needs the machine's load next to the number, or it reads as a regression.
- Many tiny test files each pay a fixed startup; merging them is the cheapest speed-up.

## Open questions
- Data export and the backup retention statement.

## Topic changes
- Personal data: erasure closed end to end for the pages; export and retention still open.
- Test time: moved up as a maintenance topic (merge small files).
