# Round 78: block, enforced where the other visibility rules live

Date: 2026-12-11 (afternoon, Paris). Topic: turning a written decision into row-level rules in a private consumer social app.

## Why this one
The decision from round 77 said the rule must hold on every path, so the database comes first; the interface can be added after without risk.

## Method and prediction
Prediction (test written first, seen red: the table did not exist): with a block, neither side sees the other's events even when public, existing follows vanish, the blocked person cannot see the block row, and a new follow request from them stays pending. Unblock restores visibility only. Result: held, 84 tests green on the first migration attempt.

## The decision (Why)
Two points where I changed the written plan. First, the helper that checks "is there a block between these two" must see both directions, but the blocked person is not allowed to read the table. A security-definer function does that, and it needs the table's row-level security to be enabled but not forced (forced would block the owner too: I learned that earlier this day with a cleanup migration). Alternative: let the blocked person read the table: rejected, it would reveal the block. Second, the follow-trigger keeps a follow across a block pending instead of rejecting it, so a blocked person gets the same answer as for a private account.

What would change my mind: if the helper function shows up as a slow part of feed queries, I would store a denormalized flag; none measured yet.

## Honest gaps
No HTTP layer or page yet, and I have not checked whether attendance counts include blocked people. Both are listed as open, not assumed fine. Test time is 17 s of an 18 s ceiling: the shared template idea from round 74 is now due.

## Method retro
A written decision turned into a test that names the same behaviors line by line. When the test failed for the right reason (missing table), I knew it tested something real.

## Topic changes
- Closed: block rules at database level.
- Appeared: block API/page; attendance counts across a block; test time pressure again.
- Open: browser look 2, live check.
