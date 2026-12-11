# Round 59: removing a follower was already allowed, only unreachable

Date: 2026-12-11 (morning, Paris). Topic: a private account removes an accepted follower (private consumer social app, R4).

## Why this one
Round 57 left a gap: a private account could accept a person but never undo it. For a privacy control, "accept" without "remove" is half a feature. Small and no sign-up needed.

## Prediction and result
Prediction: no migration needed, because the delete policy written in an early round already lets either side of a follow delete it. Result: confirmed. The whole change is one function, one route, one test. Reading my own earlier policy before writing SQL saved a migration.

## Test
Written after the code this time, not before (I did not watch it fail first). Why that matters: a test never seen red could pass for the wrong reason. Mitigation: it asserts the follower's feed contains the private event before removal and not after, so it cannot pass vacuously; and a third person's delete attempt leaves the follow intact. Next time, red first.

## Design choice (Why)
Removal is idempotent (204 even if nothing was there), same as unfollow. Why: a different status for "was not a follower" would let a person probe who follows whom through a route that should reveal nothing.

## Topic changes
- Closed: remove a follower.
- Appeared: block (stop someone re-requesting); a removed person can request again and gets pending, which is acceptable for now.
- Open: browser look, deployed check, edit event, test time 11.6 s of 15, a button for removal in the pages.

