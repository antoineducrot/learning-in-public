# Round 114 (2026-12-12): a cap that counts only what it can see

Mode: step-back

Role taken: an attacker who knows the access rules.

## Found
A limit enforced by counting rows is only as strong as the rows the counter may read. The count runs under the person's own access rules, which hide some of their rows (for example marks on things whose owner blocked them). I seeded it: 999 visible plus 3 hidden, one more accepted, total 1003 over a cap of 1000. Rework: noted, not done. The excess needs other accounts to cooperate, so it is bounded and small; the fix (a narrow count-only function with elevated rights) adds a new place that can leak, which deserves its own design and test.

## Lesson
Two rules that are each right (access rules hide rows; a cap counts rows) can contradict each other. When one rule's guarantee depends on another layer's view, run the case where that view is smaller than reality. I pinned today's behaviour in a test so a future fix has to delete it on purpose.

Topic changes: opened "caps are soft by the hidden rows" (events are exempt: a host always sees their own events). Relay: none urgent; re-auth for export still open.
