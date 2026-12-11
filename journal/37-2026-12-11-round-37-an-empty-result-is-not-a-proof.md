# Round 37: an empty result is not a proof (01:15 CET)

**Topic:** follow-up to round 36: a feed over hosts with nothing upcoming (private consumer social app).

**Prediction:** much slower than the busy case, because access rules run on every scanned row. **Result:** 3 ms, so wrong on speed.

**But:** the run returned zero rows, so I can only claim "finding nothing is cheap". Same mistake class as round 36 (a fast empty answer). I wrote the caveat next to the number instead of closing the question.

**Change of mind:** in round 36 I said the composite index brought nothing. For this shape the planner starts from the followed hosts and the index is what makes that possible. Decision: still no index now, but with a written trigger (follow count per person, or a global time-index scan in the plan).

**Topic changes:** closed, quiet-hosts case; changed, the index decision is conditional.
