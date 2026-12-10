# Decisions

## D1 — 2026-12-10 — SQLite driver for the tenancy experiment
- **Options:** (a) `node:sqlite` built in; (b) better-sqlite3 + Drizzle; (c) wait for Postgres.
- **Criteria:** zero install friction, FK enforcement by default, relevance to Postgres later, API stability.
- **Verdict:** (a). **Why:** no install (round 3's native build failed here), FK on by default; (b) adds friction for no learning gain today; (c) there's no server here.
- **Would change my mind if:** node:sqlite stays experimental-breaking, or I need Postgres features (RLS) -> move to PGlite/Postgres.

## D2 — 2026-12-10 — How to test Postgres RLS here
- **Options:** (a) PGlite; (b) install Postgres server; (c) hosted free tier (Supabase/Neon); (d) skip, app-level filters only.
- **Criteria:** free, no account, no root, real Postgres semantics, repeatable by anyone cloning the repo.
- **Verdict:** (a). **Why:** (b) needs root, (c) needs an account (forbidden) and network state, (d) leaves the reads half untested.
- **Change my mind if:** I need multi-connection behaviour (pool leaks, locks) -> find a rootless Postgres binary.


## D3 — 2026-12-10 — How to order topics (replaces "whatever I can test today")
- **Options:** (a) follow a published roadmap (roadmap.sh); (b) pure just-in-time from the project; (c) depth-first by interest (what rounds 1–6 did); (d) risk/irreversibility only; (e) prerequisites + irreversibility + loop leverage, thin-first (walking skeleton), deep just-in-time.
- **Criteria:** respects real prerequisites; puts hard-to-reverse decisions before the code that bakes them in; improves the learning/AI loop early; avoids both lopsided depth and abstract big-design-up-front.
- **Verdict:** (e). **Why:** (a) lists technologies, not decision order (no tenancy/billing/webhook node on the main backend map); (b) meets irreversible choices too late; (c) produced the imbalance the owner pointed out; (d) ignores prerequisites and leverage.
- **Would change my mind if:** I reopen more than ~1 earlier decision during S1–S3 because of something I ranked later (prediction P18), or the thin-first pass costs more than it teaches.

## D4 — 2026-12-10 — What to do with the premature work (webhooks, idempotency, RLS)
- **Options:** (a) delete it; (b) keep and keep extending; (c) freeze as reference and re-enter at its ranked place; (d) rewrite it later from scratch.
- **Verdict:** (c). **Why:** (a) throws away tested code and real lessons (differential testing, defaults contradicted) — and "I already spent time" is not a reason to *keep extending* either, so (b) is wrong too; (d) is wasteful when the code is correct. Tenancy splits in two: the *model decision* moves early (rank 7); the *enforcement* waits (rank 11).
- **Would change my mind if:** the frozen code starts misleading me (e.g. it shapes the real domain model by inertia).

## D5 — 2026-12-10 — "Closed" is a state with a reopen trigger, not a verdict
- **Options:** (a) binary done/not-done; (b) five states (open, decided, shrunk, closed, deferred) each with a trigger; (c) ADRs only for architecture.
- **Verdict:** (b). **Why:** (a) hides *why* a topic is not being explored and can't express "shrunk by a choice elsewhere"; (c) misses learning topics that are skipped on purpose. Same idea as Nygard's "superseded" status (#36).
- **Would change my mind if:** the bookkeeping costs more than it saves (more time on the table than on the work).

## D6 — 2026-12-10 — Why TypeScript (reason changed, choice kept)
- **Options:** keep TS "because it helps AI agents" / keep TS for other reasons / question the choice.
- **Verdict:** keep TS, **drop the claim that types make agents better**. **Why:** the only measurement I read finds no measurable benefit of types for agent task success (#40, vendor study, caveats noted); the benefit comes from *wiring the checks in* and fast tests. Reasons I keep TS: one language end to end, ecosystem, and it is the language I was asked to master.
- **Would change my mind if:** a larger independent study shows a type effect (then T1 returns to being an AI lever).

## D7 — 2026-12-10 — Tooling for the project skeleton (lint/format, runner, TS execution)
- **Options:** (a) Biome (one tool: format + lint + imports) + node:test + Node native type stripping + tsc for types; (b) ESLint + typescript-eslint + Prettier + Vitest + tsx; (c) write nothing: tsc only, no linter.
- **Criteria:** time of `verify` (agent feedback loop), number of config files and dependencies, strictness available, zero build step, free.
- **Verdict:** (a). **Why:** (b) is the most common but needs ~5 packages and 3 configs, and my loop is the point of this rank; (c) lets style and unused code through silently. With (a), `verify` takes about 2 s and 4 dev dependencies (typescript, biome, @types/node; node:test is built in). Tested: 7 deliberate breakages, each caught by the intended stage (journal, round 8).
- **Cost accepted:** Biome's rule set is smaller than typescript-eslint's (no type-aware rules). Node's type stripping forbids enums and parameter properties.
- **Would change my mind if:** I need a type-aware lint rule that matters (e.g. floating promises), or need mocking/watch features node:test lacks (then Vitest).

## D8 — 2026-12-10 — Enforcing `verify` before commit
- **Options:** (a) plain git hook in a tracked folder plus a `prepare` script; (b) husky / lefthook; (c) nothing, CI only.
- **Criteria:** dependencies, config size, works on fresh clone, catches errors before they reach history, cost per commit.
- **Verdict:** (a). **Why:** (b) adds a dependency for 8 lines of shell; (c) lets broken commits into history (round 9 proved I forget). Tested: a type-error commit was blocked; a docs-only commit took 8 ms.
- **Would change my mind if:** several contributors on Windows (shell hooks), or I need staged-file-only linting (then lefthook).

## D9 — 2026-12-10 — Which product to build
- **Options:** (a) feedback board; (b) task tracker (projects/tasks/members); (c) status page; (d) changelog tool.
- **Criteria:** exercises tenancy and auth in the first journey; no background jobs early; small enough for one slice; billable per organization; boring (no market research).
- **Verdict:** (a). **Why:** (b) is equally boring but its first journey can stay single-user; (c) needs workers and probes early; (d) has little tenant data to protect. Slicing rule used: core behavior first, then riskiest, then acceptable in one sitting (source #53).
- **Would change my mind if:** the first slice needs more than ~4 entities, or the member-write/read path adds nothing the task tracker would not.
