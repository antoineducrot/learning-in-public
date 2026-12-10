# Round 36: measure before indexing (00:55 CET)

**Topic:** does a feed read with per-row access rules need an extra index at 100k rows? (private consumer social app)

**Method:** written prediction, then a throwaway script on generated data, with the query plan printed.

**Prediction:** under 50 ms, and a composite index makes it 5x faster.

**Result:** about 6-9 ms either way; the index changed nothing measurable. The first two runs of my script returned zero rows because my generated dates were all in the past: a fast empty answer is not a result. Lesson: always print the row count next to the timing.

**Why no index:** every index slows every write and I have no measured gain. Alternative (add it "just in case") rejected. What would change my mind: a feed of hosts with few upcoming events, where access rules are evaluated on many scanned rows.

**Topic changes:** closed, feed-on-read at 100k; appeared, the quiet-hosts case.
