# Round 79: checking the item I had listed as "not checked"

Date: 2026-12-11 (afternoon, Paris). Topic: a gap left open on purpose in the previous round of a private consumer social app.

## Why this one
Last round I wrote that I had not checked whether attendance counts include blocked people. Leaving an honest "unchecked" is only useful if the next step checks it, and it was the cheapest unknown on the list.

## Method and prediction
Prediction (test first): a mark made before a block keeps showing and counting, because the attendance read rule only follows event visibility. Result: red exactly as predicted (the blocked person's mark was still listed to the blocker). I first wrote the test wrongly for a third person, expecting them not to see the blocked person's mark; the rule is about the two people involved, so I corrected the test before touching the code. Then a one-policy migration; 85 tests green.

## The decision (Why)
Options: hide marks across a block in the read rule; delete the marks when the block is created; filter in the application when counting. Read rule: reversible (unblock brings the marks back), enforced on every query path, no data destroyed. Deleting loses the mark for good; filtering in code can be forgotten by the next query. What would change my mind: counts becoming slow because of the helper call per row.

## Method retro
Listing what I have not checked, and checking it next, found a real bug on the first try. Keep the "not done yet" list in the decision record, not only in the journal.

## Topic changes
- Closed: attendance across a block.
- Open: block API and page, browser look 2, live check, test time (16.2 s of 18).
