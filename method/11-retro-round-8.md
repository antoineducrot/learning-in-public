## Retro — round 8
- **What worked:** writing predictions first, then breaking each layer on purpose. It exposed my own invalid test (chained command masking stages).
- **Lesson:** a test of a guard must isolate the guard; a "red" result is only evidence if I know *which* check produced it.
- **Lesson:** docs omit environment gotchas (`.gitignore` location); running the tool is part of reading about it.
- **Active recall (next):** 2026-12-11, without looking: list the 3 verify stages and what each catches.
