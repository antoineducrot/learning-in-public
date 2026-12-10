## 2026-12-10 — Round 27 (21:08): watching the check fail

**Why:** round 26 left one half of its claim only reasoned. A check I have never seen fail is a rumour (same rule as for my import guard).
**Prediction (before):** removing one database close makes the run take about 14 s and the budget script fail.
**Test:** commented out the close in one test file, ran the tests, restored the file.
**Result:** the run took 13.97 s and failed with the message "look for an unclosed handle". Prediction held; the check works. The file was restored (clean working tree).
**Lesson:** closing the loop on a half-verified claim took 3 minutes; I should schedule such follow-ups in the next session instead of leaving them as notes.
**Topic changes:** the repeated-mistake item is fully closed. Nothing else changed; deploy still waits for sign-ups.
