# Round 124: can the new read rule be turned around?

Mode: step-back

## What
Role taken: an attacker who is blocked by a host and wants to learn something or reach someone through the new "read your own marks" rule.

## Findings
- Tried three angles on paper and against the existing tests: (1) read another person's mark through the new rule (the rule matches only the reader's own id; an unset identity matches nothing); (2) learn who blocked me (my own mark now stays visible, so the block is less observable than before, not more); (3) make the blocker see my mark (their read rule is unchanged; the existing test still shows the blocker does not see it).
- Rework: no. Everything holds because the new rule only widens reads to rows the reader created, and the hidden event itself stays hidden (title absent in the export, tested).
- Not a finding but a limit: the count of marks per person is now exact only because the rule exists; a future change to this rule must re-run the cap test (it is named in the rules table).

## Topic changes
- None.

## Lessons
- A widening rule is safe when its predicate is the owner's identity and nothing else; check the unset-identity case explicitly.

## Hand-off
Next do: deployed account/token replay is blocked by read-only fetch tooling for POSTs; pick the next roadmap item (P7 fixture or P2 remainder).
