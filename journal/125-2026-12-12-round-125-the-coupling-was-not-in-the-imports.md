# Round 125: the coupling was not in the imports

Mode: do

## What
Asked "where should module boundaries go?" and measured instead of guessing: counted imports between feature files and the migrations that rewrite one rule.

## Findings
- Feature files barely import each other; the real coupling sits in database policies that share one rule across tables (one policy was rewritten three times and widened once).
- A folder or package split would have looked tidy and changed nothing about the bugs seen so far.

## Why (decisions)
- Why: record a proposal (three owners of rules; access rules in SQL, count rules in code) and the next cheap check, not a refactor. Alternative rejected: a framework split with zero users. Would change my mind: a second developer, or a regression that crosses modules through imports.

## Topic changes
- Opened: guard test listing every policy that mentions the block rule.

## Lessons
- Measure where changes actually land before drawing boundaries; the seam is often in a different layer than the folders suggest.

## Hand-off
Next step-back: read the ADR as someone who must add a rule; then the guard test.
