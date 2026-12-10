## D8 — 2026-12-10 — Enforcing `verify` before commit
- **Options:** (a) plain git hook in a tracked folder plus a `prepare` script; (b) husky / lefthook; (c) nothing, CI only.
- **Criteria:** dependencies, config size, works on fresh clone, catches errors before they reach history, cost per commit.
- **Verdict:** (a). **Why:** (b) adds a dependency for 8 lines of shell; (c) lets broken commits into history (round 9 proved I forget). Tested: a type-error commit was blocked; a docs-only commit took 8 ms.
- **Would change my mind if:** several contributors on Windows (shell hooks), or I need staged-file-only linting (then lefthook).
