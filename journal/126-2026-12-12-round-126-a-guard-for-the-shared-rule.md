# Round 126: a guard for the shared rule

Mode: step-back

## What
Role taken: the person who must add a rule six months from now, reading my own ADR from round 125.

## Findings
- The measured claims of the ADR re-checked against the files: true (the shared functions exist only since one migration; one policy was rewritten across three).
- The ADR promised a check "next" and a page "to write": a promise nobody would keep. Rework: yes, done now. A test reads every live policy that calls the shared block functions and fails, with the policy names, if its row of the product page does not say "block". Mutation-checked (removing the word from one row fails it). First draft of the test checked both directions and failed on legitimate rows; I narrowed it to the useful direction and said why in a comment.
- The vague "depends on account" list was dropped from the ADR instead of left as a dangling promise.

## Topic changes
- Closed: guard for the block rule on the product page.

## Lessons
- A "next step" written in a decision record is a debt; do it in the same breath or delete it.

## Hand-off
Next do: remaining open items in roadmap P7/P2 after the mentor's 14h review.
