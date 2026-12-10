## 2026-12-10 — Round 9 (12:40): roadmap rank 2 — agent harness v0 (ADRs, glossary, fresh-clone test)

### Choice
Rank 2 (T16a) follows rank 1, which it needs. **Why now:** decisions that live only in a diary (decisions/README.md) are not findable from the project; agents need a stable path. **Method:** the fresh-clone test as a falsifiable check. Source #52 (agents.md, read: AGENTS.md is "a README for agents": setup commands, code style, test commands; one file works across many agents).

### Prediction and result
- P24: a fresh clone of the committed repo, then `pnpm install --frozen-lockfile && pnpm verify`, passes. **Contradicted** on the first try: `verify` failed because Biome also formats Markdown, and my `AGENTS.md` (written in round 8) was never run through `verify` before committing. Round 8's "verify takes 2 s and works" was true only for the files that existed when I ran it.
- After `pnpm format` and committing, the same clone test on the committed state passed (exit 0).

### What I changed
- `saas/docs/adr/0001-record-decisions/README.md`, `0002-tooling.md`: one file per decision, linked from `AGENTS.md`. **Why** not one long file: a stable path per decision; the diary file stays for the learning narrative (ADR 0001).
- `saas/docs/glossary.md`: terms added before they appear in code.
- `AGENTS.md` stays ~30 lines: a map, not a manual.

### Mistake and rule
I committed without running the one command I built. New rule (in AGENTS.md spirit): never commit `saas/` without `pnpm verify` exiting 0; the real fix is a pre-commit hook or CI (rank 9), so the rule does not rely on my memory. Sub-topic "pre-commit hook" is now justified by evidence, not just a trigger.

### Topic changes
- **Rank 2 done at thin level.** Remaining harness work (mechanical guards) belongs to rank 5.
- **Promoted:** pre-commit/CI wiring of `verify` — earlier deferred to "first forgotten verify"; that trigger fired today. Done in the next round as a tiny step before rank 3 (justified exception: one small task, evidence just arrived).
- **Reopened:** none. P18 count still 0 (round 8 detail was a bug fix, not a reversed decision).

### Open questions
- Should Biome format Markdown at all, or should docs be excluded to avoid churn? (Keeping it: consistent, cheap; revisit if diffs get noisy.)

### Next steps — Round 10
Pre-commit hook running `pnpm verify` (compare: plain git hook vs husky/lefthook vs nothing + CI only), then rank 3 (product slice).

---
