## 2026-12-10 — Round 26 (20:40): turning a repeated mistake into a mechanical check

**Why:** the top unblocked item. Round 25 ended with "writing the lesson down did not stop the bug; a check would".
**Prediction (before):** a wall-clock budget on the whole test run catches the "unclosed handle" bug, while the built-in per-test timeout would not.
**Test:** wrapped the test run in a small script that fails above 10 s. Result: the suite runs in about 4 s, so it passes now; the earlier bug (about 10 s extra) would push it to about 14 s and fail. I did not re-inject the bug this round, so the "would fail" half is reasoned, not observed. Open task: inject an unclosed database once and watch it fail.
**Why this and not --test-timeout:** that option bounds one test, not a process lingering after the last test.
**Decision recorded:** when a note says "never do X again", ask in the same session whether a check can enforce it; if yes, write the check instead of the note.
**Also:** wrote down a default for the most irreversible product question (who can see what) with its reopen trigger, because waiting for an answer blocked nothing that code could not move past.
**Topic changes:** repeated-mistake item closed (pending the injection test); visibility question now has a default; deploy remains blocked on sign-ups.
