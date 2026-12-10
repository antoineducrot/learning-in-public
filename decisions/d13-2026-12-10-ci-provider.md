## D13 — 2026-12-10 — CI provider for the skeleton
- **Options:** GitHub Actions, no CI (rely on the local pre-commit hook), another hosted CI.
- **Criteria:** free for a public repo, zero new account, runs the same single `verify` command, agent-readable config.
- **Verdict:** GitHub Actions running only `pnpm verify`. **Why:** the repo already lives on GitHub so no new account or secret; the hook (D8) can be skipped with `--no-verify`, a server-side run cannot. Another hosted CI would add an account for no gain; no CI leaves the skip hole open. Never run; the push of the workflow file was refused (missing workflow scope), so it is parked in saas/ci/.
- **Would change my mind if:** runs get slow or hit free limits, or I need preview deploys that another platform does better.
