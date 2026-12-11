# Round 43: make the cost of a security setting visible and cheap to test (03:35 CET)

**Problem:** my own 10-second test guard was at 9.1 s because every password test paid the full production hashing cost (about 0.4 s each).

**Options:** (a) raise the guard (hides the signal), (b) lower the cost globally (weakens production by accident), (c) make the cost a parameter recorded inside each stored hash, strong by default, low only when a test passes it. **Chose (c).** Why: it also lets me raise the cost later without invalidating old hashes, which I would need anyway.

**Prediction:** run time drops by about 1 s and nothing else changes. **Result:** run time varies between runs (7.8 to 9.1 s earlier, 8.7 s in the first try here) so a single run proves little; I count hashes at full cost instead: four became one.

**New risk I created:** the cost now comes from the stored string, so it is untrusted input in principle; verification rejects costs outside a sane range, and a test covers it.

**Mistake:** my scripted edit silently missed one call because the formatter had reflowed the line; I only noticed by grepping. Lesson: after a scripted edit, grep for what should have changed.

**Topic changes:** changed, password hash format (versioned cost); open, test run time is noisy, so a budget on wall clock alone is a weak guard.
