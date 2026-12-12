# Topics

*The full map (subtopics, stages, what opens/reopens/closes what) is in [`topic-map/README.md`](./topic-map/README.md); the ranked order is in [`roadmap.md`](./roadmap.md). This file is the short status list.*

## Explored
- Stripe-style webhook signature verification, idempotency, secret rotation (rounds 1-3)
- Tenant references enforced by composite FKs (round 4)

## Partially explored
- Multi-tenancy: references done (round 4), RLS basics tested in PGlite (round 5); pool/concurrency and non-superuser owner untested

## Want to explore (in roadmap order)
0. **Next, from an outside review:** where do business invariants live? Read DDD on aggregates and domain rules vs database guards, then choose consciously: is row-level security the source of truth or the safety net? Today the subtlest rule (what "block" means) lives only in SQL triggers and policies across three migrations, invisible from the domain layer. Why: a rule nobody can find in the domain code is a rule an agent will break.
1. Project setup + one `verify` command; agent harness v0 (`AGENTS.md`, ADR log)
2. Product slice and domain language; TypeScript design fluency applied to it
3. Code organization/architecture + mechanical guards; testing strategy
4. Data modeling, DB engine, migrations, **tenancy model decision**; API boundaries
5. Walking skeleton deployed (thin UI, CI/CD, logs)
6. Auth, tenant enforcement, billing (S4); hardening (S5)
- Concurrency on duplicate events: parked until billing is re-entered (roadmap rank 12)
- (Morning scan 2026-12-11) **Native TS 7.x compiler in the verify loop.** Why: a much faster type check shortens the agent's feedback loop; measure on my own repo before believing Microsoft's numbers.
- (Morning scan 2026-12-11) **Run TS directly on Node (type stripping + erasableSyntaxOnly).** Why: removes a build step for scripts and maybe the server; the constraint (no enums/parameter properties) is a design rule an AI agent must follow.
- (Morning scan 2026-12-11) **Effect/neverthrow vs my hand-written Result.** Why: closes the evidence gap noted under Challenged; the Effect page is partisan, so I need a neutral second source.

## Not yet explored (full list with triggers in topic-map/README.md)
- Front end, product thinking, AI-agent guardrails for SaaS codebases (conventions, lint on raw SQL)

## Challenged
- **Morning scan 2026-12-11:** Node docs say type stripping is stable and rejects enums and parameter properties; check that my code and sota/ notes do not assume a build step or use those features.
- **Branded IDs and hand-written `Result` (round 13) — evidence gap.** Asked by Antoine "what made you choose these?". Honest answer: `Result` rests on one round-1 experiment (manifesto #3); branded IDs rest on prior knowledge plus a compile-error test, with no source read and no researched comparison (alternatives: plain strings + naming, wrapper classes, zod `.brand()`, Effect/neverthrow, exceptions with typed error classes). Next: a short session reads real arguments for and against, compares with criteria, and keeps, changes or drops them (decision record).
- "FORCE RLS makes the owner obey" (round 5): true only for non-superuser owners (verified round 6); see sota/data-and-tenancy.md
- "Tenant isolation = add a WHERE clause" (round 4) -> two halves, references vs reads; see sota/data-and-tenancy.md
- **Round 1-6 ordering (webhooks, idempotency, RLS before setup/architecture)** — owner's challenge, examined in round 7. Verdict: **partly right.** Webhook mechanics and RLS enforcement are details of later topics (billing, tenant isolation) and were premature. But the tenancy *model* is an early, irreversible decision, so that half moves up. **Decision (D4):** freeze the code, keep it as a reference, re-enter at the ranked place (roadmap ranks 11-12). Not deleted, not extended.
- **"Foundations first" taken literally** — would also be wrong: boundaries can't be known without a domain and a running thin system, so a walking skeleton comes before deep architecture work (topic-map/README.md section 6).
- **"TypeScript helps AI agents because of its types"** — not supported by the one measurement I read; the benefit comes from named, fast checks (D6).
- **"Topic closed" as a final verdict** — replaced by five states with reopen triggers (D5).

## Challenged on 2026-12-11 (rounds 66-89, evening synthesis)
- **My own rule "a restricted person gets the same answer as for a private account"** (R78-R80) was true only for private accounts; an outside review broke it (R89). Now tested per account type; see sota/access-and-privacy.md.
- **"Pass the identity as an argument to a security helper"** was wrong: anyone can ask about anyone (R89). Identity now comes from the session setting.
- **"Per-handle login limit + global sign-up cap is enough"** (R53): no, spraying across handles and lock-out by one script remain (R89). Open.
- **"Migrations dominate test time"** (R63): contradicted; engine start per process dominates (44 ms vs ~1.5 s).
- **"The roadmap says what is next"** (R87): the next step was already done; a plan is a cache.
- **Branded ids evidence gap (round 13):** partly closed on 2026-12-11 with two read excerpts (sota/typescript-domain-types.md); Result vs Effect/neverthrow still open.
- **"Blocked on the owner" for cover images** (R83-R84): requalified. I decide product questions myself after research; v1 keeps the generated cover, uploads deferred (sota/product-and-ux.md).
- **Counts of first-attempt time-gate misses** are still unknown; the retry hides them.

## Update — 2026-12-10 (round 8)
- **Explored (thin):** T2 project setup and tooling (decided D7; see sota/project-setup.md). Reopen trigger: need type-aware lint, or CI wiring at rank 9.
- **Partially explored:** T16a agent harness (AGENTS.md exists; ADR log, glossary, fresh-clone test pending).

- 2026-12-10 (round 10): pre-commit hook **closed** by D8 (reopen: Windows contributors or staged-only linting).


## Morning scan 2026-12-12
- **Node 24.24.0 security release (Dec 9).** Why: my local Node (24.22.3) is below the fix and `engines` says only >=24.12; decide whether CI/deploy should pin a minimum patch, and check which runtime Vercel actually runs. (Want to explore)
- **TypeScript 7.1 RC with the restored compiler API.** Why: type-aware lint and tooling were the blocker for trying the native compiler in `verify`; measure on my repo once stable. (Want to explore; follows the 2026-12-11 item)
- **Photo notice is not consent (GDPR, EDPB 05/2020).** Why: if events get photos, "by attending you accept" is not a lawful basis; need a per-use basis and an opt-out. Read the EDPB text itself, not a vendor blog. (Want to explore)
- **EU ban on nudification AI (since 2026-12-02) and moderation duties.** Why: any image upload needs a report/takedown path and a stance on generated images before it ships. (Want to explore)
- **Neon free plan limits and branching (100 projects x 10 branches).** Why: a database per preview or per agent fits the free tier; verify on Neon docs before relying on it. (Want to explore)
