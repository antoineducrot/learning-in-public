# Round 39: attendance without copying the visibility rule (02:10 CET)

**Topic:** marking an event "interested" or "going" in a private consumer social app, with counts.

**Design question:** who may see or change an attendance row? **Choice:** a row is visible exactly when its event is visible, by putting a subquery on the event table inside the row-level-security policy; that subquery is itself filtered by the event rule.

**Why:** the alternative (repeat the visibility conditions in the new table's policy) creates two copies of a privacy rule that drift apart. What would change my mind: a measured slowdown from the nested check, or a rule that attendance must be more visible than its event.

**Prediction (written first):** counts right per status, changing status moves the count, a person who cannot see a private event gets 404 on read and write. **Result:** all confirmed on the first run (43 tests). Strong enough? The 404 cases would have failed had the policy been missing, so yes; the part I did not test is concurrent updates of the same row.

**Topic changes:** closed, attendance data and API (R5 first half); open, "my agenda" across time zones, UI, concurrency of the same mark.
