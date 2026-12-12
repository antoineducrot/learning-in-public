# Round 112 (2026-12-12): a limit nobody can read

Mode: step-back

Role taken: the person who hits the limit (user), then the maintainer.

## Found
- The caps from round 111 worked, but the page answered with an internal code. A rule the user cannot read is a rule that looks like a bug. Rework: yes. The three cap refusals now have sentences built from the constants, so the text cannot disagree with the number. Test written first and seen red (it printed the raw code).
- The cap logic itself held on re-reading: the repeat of an existing follow is checked before the count, and each cap's mutation fails its test. The lock stays unproven for the same single-connection reason as before.

## Lesson
When you add a refusal, follow it to the screen: error value, API answer, page text. Each layer can still be wrong when the one below is right.

Topic changes: none opened or closed. Relay: marks cap next, then export paging.
