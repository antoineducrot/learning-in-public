# Retro of 2026-12-11 (rounds 52-89 and the evening synthesis)

## What worked
- **Predict, run red, then build** held on almost every round; the rounds where I skipped red (R72) are the ones I distrust. Writing the hostile input before the code (R70) and the "not checked yet" list followed by checking it (R79) each found real bugs.
- **Layer-by-layer shipping** (rules, endpoints, page: R78-R81) made failures easy to place.
- **Outside review** (R89) found three access-rule holes my own tests missed, including a falsified written rule.
- **Reading quotas and measuring before choosing** (R83, R86) turned vague blockers into numbers in minutes.
- **A decision record with "what would change my mind"** stopped topics from lingering.

## Time lost
- Scripted multi-file edits that half-applied (R66, R67): two rounds of recovery.
- The test-time gate: R63, R72-R74, R82, R88, R89 all spent time on a gate that fails under shared-machine load; I still do not know the first-attempt miss rate.
- Plans going stale (R87): a roadmap line said "next" for something already built; the roadmap had grown into a 170-line log nobody could read. Fixed this evening.
- Topics parked as "waits for the owner" (A11, search order) cost several sessions of re-listing; the rule now is to decide after research.

## Change tomorrow
1. Start each session by reading roadmap/README.md (now one table) and the open review points, not the log.
2. Top of the list is P1 stranger-ready authentication: research Better Auth and the home-made path from the product, security and operations angles, write the ADR first.
3. Before any test-time work, count first-attempt misses (a number, not an impression).
4. Every scripted edit: check patterns first or make it idempotent.
5. Add a number and a "surprise" line to each lesson so recall works.

## Next steps (ordered)
P1 auth decision; P2 spraying and cap lock-out tests; P3 data export and retention statement; P6 first-attempt miss count; P5 and P4 when a browser agent or deploy session exists.

## Routine proposal
In the evening-synthesis routine: (a) add a step "recompute the roadmap table from the code (ls migrations, grep routes) before trusting it"; (b) require the recall questions to include one from decisions/ and one with a number; (c) the day routine should not append updates to roadmap/README.md; it should edit the table and log in topic-map/changes-log.md. The scheduled session cannot look at a browser: propose a separate routine that has a browser agent for look 2 and the deployed check.
