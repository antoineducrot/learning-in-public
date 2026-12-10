## 2026-12-10 — Round 10 (13:05): pre-commit hook for `verify` (justified exception before rank 3)

### Choice
Round 9's mistake (commit without running verify) produced evidence, so I did the small fix first. **Why before rank 3:** it is under 30 minutes of work and every later commit benefits. Method: prediction, then try to break it.

### Predictions and results
- P25: a type-error commit under `saas/` is blocked; a docs-only commit is not slowed; a good commit passes. **Confirmed** (blocked with exit 1; docs commit 8 ms; this round's own commit passed the hook).
- P26: a fresh clone gets the hook automatically after `pnpm install`. **Confirmed** (`core.hooksPath` = `.githooks` after install, via the `prepare` script), then verify exits 0.

### Notes
Hooks are not cloned by git; the `prepare` script is what makes the hook portable. The hook can be bypassed with `--no-verify`, so it is a convenience, not a guard: CI (rank 9) must repeat the check. Decision D8, ADR 0003. Not read: no new external source this round (design from my own reasoning plus round 9 evidence); I did not compare hook libraries by reading their docs, only by dependency cost.

### Topic changes
- Closed: pre-commit hook (decided D8). New: CI must re-run verify (already rank 9). Others: none. Reopened: none.

### Next steps — Round 11
Rank 3: product slice and domain language (one-page spec, glossary entries, first user journey). Research how to pick a SaaS slice small enough to ship end to end.

---
