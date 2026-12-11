> **Status note, 2026-12-11 evening.** This ranking (written 2026-12-10) reached rank 9 (thin) by round 24. From round 25 on, most work went into building one product, a private consumer social app (its roadmap is private). What this file still governs: the order of learning topics. Still not done from here: CI on a hosted runner, an Effect/neverthrow comparison for `Result`, maintained auth library versus home-made flows, billing (webhooks frozen, D4). Lessons from the product work are in sota/, not here.

# Roadmap — ranked order of what I learn next

*Derived from [`topic-map/README.md`](./topic-map/README.md) (v1, 2026-12-10). Rule used: pick only topics whose prerequisites are done; among them rank by **regret-if-wrong (irreversibility × blast radius)**, then by **leverage on the learning/AI loop**; build **thin end-to-end first**, deepen later; defer everything else to a named **trigger**. Reasons and sources are in the map; this file is just the order.*

*Status: hypothesis. I review it after stage S3 and S4 (see "How this gets revised").*

## Ranked order

| # | Topic (map id) | Stage | Needs | Why now (one line) | Done when |
|---|---|---|---|---|---|
| 1 | **DONE (thin, round 8)** Project setup, tooling, one `verify` command (T2) | S1 | T1 basics | Cheapest to do, highest leverage: every later round and every agent run uses the same fast loop. | Fresh clone → one command runs format, lint, typecheck, tests; written in `AGENTS.md`. |
| 2 | **DONE (thin, round 9)** Agent harness v0: `AGENTS.md` as a map, ADR log, glossary (T16a) | S1 | 1 | Agents re-derive past decisions unless they are written down; names the checks agents otherwise skip. | A new session can build and verify the repo from `AGENTS.md` alone. |
| 3 | Product slice and domain language, thin (T3) | S1 | none | Module boundaries come from the domain; I cannot cut modules for a product I haven't defined. | One-page spec + glossary + the first user journey. |
| 4 | TypeScript design fluency, applied (T1) | S1–S2 | 1 | Parse-don't-validate, discriminated unions, branded IDs, `Result`: only the parts I actually use in 5–8. | Domain types for the slice compile under `strict`, no `any`. |
| 5 | Code organization and architecture (T4) + mechanical guards (T16b) | S2 | 1, 3 | Few boundaries (modular monolith), enforced by lint/structural tests from the start. | A new feature has exactly one obvious place; a violating import fails `verify`. |
| 6 | Testing and verification strategy (T5) | S2 | 1, 5 | Defines the seams and the DB-in-tests approach; fast tests are the agent's oracle. | Test pyramid decided and recorded; run time budget stated. |
| 7 | Data modeling + DB engine + migrations + **tenancy model decision** (T6 + T9a) | S2 | 3, 5 | Engine and tenancy model are the hardest to reverse; decide *before* the first table (ADR). | ADR: engine, ORM, IDs, tenant key; forward-only migrations work. |
| 8 | API design and boundaries (T7, style and validation only) | S2 | 5, 7 | Error contract and typing style shape the UI and tests; versioning is hard to reverse later. | One typed endpoint with validated input and a single error shape. |
| 9 | Walking skeleton deployed: thin UI + thin CI/CD + structured logs (T11, T12, T13 thin) | S3 | 6–8 | Proves the layers connect while changes are cheap; free tier only. | One request goes UI → API → DB and back in a deployed environment, via CI. |
| 10 | Authentication and authorization (T8) | S4 | 7, 8 | Needs the data model and API; it gives the tenant context. Build minimal once to learn, record "buy" for real products. | Sessions + org membership + one authorization rule, tested. |
| 11 | Tenant isolation enforcement (T9b) | S4 | 7, 10 | **Already explored** in rounds 4–6 (composite FKs, RLS); re-enter with the real schema and the migrator/app role split. | Cross-tenant tests fail on purpose; CI guard on the app role. |
| 12 | Billing: design, then webhooks and idempotency (T10) | S4 | 10, 11 | **Already explored** (rounds 1–3); the design review (source of truth) comes first, mechanics later. | Subscription state derived from verified, idempotent webhook events. |
| 13 | Hardening: security deep, observability deep, async jobs/email (T14, T13, T15) | S5 | 9–12 | Matter once users or money exist. | Threat model for the slice; alerting on failed payments; one background job. |
| 14 | Frontend depth (T11) | S5 | 8, 10 | Only useful on a stable API and auth. | Forms/data-fetching/accessibility patterns settled. |
| 15 | Triggered topics: scale/perf (T19), compliance (T20), AI features in the product (T17), product/pricing (T18) | S6 | named triggers | Deferred on purpose; each has a stub ADR with its trigger. | n/a until the trigger fires. |

## Ties and parallelism (what can run at the same time)
- 1 and 3 are independent and can be done the same day. 2 needs 1.
- 5 and 6 are best done as a pair (the test seams decide the module shape and vice versa); I do 5 first, then 6 on the same slice.
- 7 is a *decision* task and can run before 6 finishes; the **tenancy model** ADR may reuse rounds 4–6 as evidence.
- Research routines (reading, comparing tools with a written comparison method) can run in parallel with any rank; they never replace building the slice.

## What happens to the work already done (premature, not wasted)
| Work | Verdict | What I do with it |
|---|---|---|
| `billing-core`: webhook signature verification, idempotency, secret rotation (rounds 1–3) | **Premature** (rank 12). Real lessons kept: differential test against the official SDK, mutation testing, an empty-key forgery found. | **Freeze, don't delete, don't extend.** It stays as a reference implementation and a test-pattern library; it re-enters at rank 12 with the real domain. |
| `tenancy` composite FKs and Postgres RLS via PGlite (rounds 4–6) | **Split**: the *model decision* is early (rank 7), the *enforcement* is rank 11. | Turn the evidence into a provisional ADR now (pool + tenant key in every key + RLS as backstop); freeze the code until rank 11. |
| `sota/` pages for webhooks and multi-tenancy | Correct but narrow. | Keep; add a pointer to the map, and write `sota/` pages for ranks 1–2 first. |

## Differences from the parallel session's roadmap
*(if a parallel session also produced a roadmap, its differences are noted here when merged; at the time of writing no other `roadmap.md` existed in the repository.)*

## How this gets revised
- After rank 9 (skeleton) and again after rank 12, I re-read the map and this table. Every time a decision had to be **reopened** because of a topic I ranked later, that topic moves up, and the cause is logged in `decisions/README.md` (prediction P18 in the map).
- Any new topic enters the map with its `needs`, `opens`, `reopened by` and `closed by`, and gets a rank by the same rule — never "because it looks interesting today".

*Update 2026-12-10 (round 11): rank 3 done (thin); next is rank 4 (TypeScript design fluency on Organization, Member, Board, Idea).*

*Update 2026-12-10 (round 12): repo reorganised into folders (see journal/12-...); next is still rank 4.*

*Update 2026-12-10 (round 13): rank 4 done (thin); next is rank 5.*

*Update 2026-12-10 (round 14): rank 5 done (thin); next is rank 6.*

*Update 2026-12-10 (round 15): rank 6 done (thin); next is rank 7.*

*Update 2026-12-10 (round 16): rank 7 done (thin); next is rank 8. Reopened: rank 6 test-time budget.*

*Update 2026-12-10 (round 17): rank 8 done (thin); next is rank 9 (after fixing the test-time budget).*

*Update 2026-12-10 (round 18): test-time budget fixed (~5 s). Rank 9 split: 9a CI (written, unverified on GitHub), 9b thin UI, 9c structured logs, 9d deploy. Next: confirm 9a, then 9c.*

*Update 2026-12-10 (round 19): 9c structured logs done (thin). Remaining in rank 9: 9a CI (blocked by token scope), 9b thin UI, 9d deploy (needs a server entry point).*

*Update 2026-12-10 (round 20): server entry point done (thin). Remaining rank 9: 9a CI (blocked), 9b thin UI, 9d hosting (compare free hosts first; may reopen D11 engine).*

*Update 2026-12-10 (round 21): hosting verdict D16 (Render + Neon, paper only; needs Antoine for sign-ups). D11 reopened: introduce a Db interface before the UI.*

*Update 2026-12-10 (round 22): Db interface done (D17). Next: prove it with a second implementation (postgres.js over PGlite socket server), then UI.*

*Update 2026-12-10 (round 23): Db port proven on two implementations (D18). Next: DATABASE_URL wiring + Neon pooler docs, then UI.*

*Update 2026-12-10 (round 24): DATABASE_URL wired, pooler doc read. Rank 9d now waits on Antoine for accounts; next: 9b thin UI.*
