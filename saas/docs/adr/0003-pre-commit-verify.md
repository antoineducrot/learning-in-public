# 0003 — Pre-commit hook runs verify

- **Status:** accepted (2026-12-10)
- **Context:** Round 9: I committed without running `pnpm verify` and a fresh clone failed.
- **Decision:** A plain POSIX hook in `.githooks/pre-commit`, activated by `pnpm install` (the `prepare` script sets `core.hooksPath`). It runs `verify` only when files under `saas/` are staged.
- **Why:** Alternatives: husky or lefthook (extra dependency and config for one command); nothing (relies on memory, already failed). A plain hook is about 8 lines with no dependency. It can be bypassed with `--no-verify`, so CI must repeat the check later (roadmap rank 9).
- **Consequences:** Commits touching `saas/` take about 2 s longer.
