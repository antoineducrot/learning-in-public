## 2026-12-10 — Round 21 (18:35): roadmap rank 9d (part 2) — where does it run, and with which database

**Why:** the server runs locally; hosting is the next unblocked piece of the skeleton, and the choice can reopen the data layer (D11), so it must come before the UI.
**Sources:** Render free docs, Neon plans, Vercel Hobby, Koyeb FAQ (half read); see sources/11. Vendor docs only; no independent reports.
**Prediction:** PGlite on the host's disk works on a free tier, so no data-layer change is needed.
**Result:** wrong, from documentation alone: Render's free filesystem is ephemeral (explicitly lists "local SQLite databases"), so my persistence test from round 20 (it passed locally) proves nothing about production. This is a good example of a local test confirming something that production forbids. I did not run an experiment this round; the verdict is a paper one.
**Decision:** D16 (Render + Neon over PGlite-on-disk, Vercel functions, or not deploying).
**Open:** I cannot sign up for Render/Neon myself (no accounts without Antoine), so deployment itself is blocked on him; meanwhile the `Db` interface work is unblocked. Is Neon's scale-to-zero compatible with `set local role` + RLS per transaction? (expected yes, untested.)
**Topic changes:** reopened D11 (engine: prod = Postgres over the network, PGlite = tests only). New: `Db` port/interface (rank 9d-2), Postgres driver comparison, connection handling with scale-to-zero. Deferred: UI (9b) after the `Db` port. Next: introduce the `Db` interface and run the same tests against it; then compare drivers against a real local Postgres if one is installable.
