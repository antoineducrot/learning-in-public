## 2026-12-10 — Round 18 (17:05): roadmap rank 9 (part 1) — fix the test-time budget, add thin CI

**Why:** rank 9 is the walking skeleton, and CI will run `verify`, so the reopened rank 6 budget (verify ~15 s) has to be fixed first. Why not start with the UI: a slow loop would be baked into CI and every agent run.
**Method:** measure before guessing (profile by phase, not by test file).
**Prediction:** the cost is PGlite boot (~1.4 s) times the number of instances, so sharing one instance per file is the only lever; expected verify ~6 s.
**Result:** half wrong. Boot is 1.4 s and setup+migrate is 1.6 s in total; the tests themselves take ~30 ms. But each DB test file took 10-12 s: the process stayed alive ~10 s *after* the last test (setup done at 1.9 s, process exit at 11.8 s). Cause: the PGlite instance was never closed. Adding `after(() => db.close())` brought a file from 11.8 s to 1.7 s; `pnpm verify` went from ~15 s to ~5 s wall. Sharing instances was not the fix, closing them was. I did not find out *what* in PGlite holds the loop (not read its source).
**Also:** wrote the workflow, but the push was refused (the token lacks the GitHub `workflow` scope), so it is parked at `saas/ci/saas-verify.yml.disabled` until the owner enables it (checkout, pnpm 10, Node 24, `pnpm install --frozen-lockfile`, `pnpm verify`, path-filtered to `saas/`). Never run on GitHub.
**Decisions:** D13 (CI: GitHub Actions vs none vs other CI). ADR 0006 budget line updated.
**Open:** does the workflow pass on GitHub (Node 24 availability, pnpm version)? Deployment target and thin UI still to do.
**Topic changes:** reopened-then-closed: rank 6 test-time budget (met again, ~5 s). New: "resource leaks that keep the process alive" as a test-hygiene item (added to sota/testing.md). Rank 9 is split: 9a CI (written, unverified), 9b thin UI, 9c structured logs, 9d deploy. Next: verify 9a on GitHub, then 9c logs.
