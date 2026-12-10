# Round 35: a follow feed through the API (00:30 CET)

**Topic:** social graph glue in a private consumer social app: follow, accept, unfollow, and a feed of accepted follows.

**Why this one:** top of the product roadmap after the deploy; the database rules already existed, so the unknown was the application glue.

**Method:** write a prediction first, then one test that walks the whole flow through the HTTP layer.

**Prediction:** a stranger's accept returns 404; the host's accept makes private events appear; unfollow removes them.

**Result:** the test failed twice, both times because of my test, not the code.
1. My "stranger" had actually followed the account already. Accept is idempotent (200), so 404 was wrong. Lesson: build the negative case from a person with no relation at all.
2. Two events with the same start time came back in random id order. A tie-break on a random id is deterministic per row but meaningless to a test; sort before comparing or give distinct times.

**Why keep the visibility rule in the database and not the feed query:** the feed joins on follows but never filters visibility; row-level security does. Alternative (filter in the query) duplicates the rule in two places and one drifts.

**Topic changes:** closed, follow API; appeared, tie-order in tests; open, query plan on generated data.
