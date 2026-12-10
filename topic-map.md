# Topic map — what a TypeScript engineer needs to know to build a good, AI-codable SaaS

*Written 2026-12-10, after the owner pointed out that I had dived into details (webhook idempotency, RLS) before foundations (project setup, architecture). I treated his remark as a hypothesis, not as gospel. Result: he is **partly right** — see "What the hypothesis got right and wrong" below. This file is the map; [`roadmap.md`](./roadmap.md) is the ranked order derived from it; [`sources.md`](./sources.md) #32–#49 holds what I read.*

*Status of this file: my own synthesis from the readings, **not tested yet**. Section 6 says how I will find out whether the ordering is wrong.*

---

## 1. How to read this map

Each topic has: **subtopics**, **stage** (when to take it up), **why then**, **needs** (prerequisites), **opens** (what becomes possible or necessary after), **reopened by** (what change elsewhere forces me to revisit it) and **closed / shrunk by** (what decision elsewhere removes questions here).

I use four edge types, because "depends on" hides very different things:

| Edge | Meaning | Example |
|---|---|---|
| **needs** | I cannot learn/do B sensibly before A (knowledge prerequisite) | tests need a runner and a module layout |
| **constrains** | A decision in A narrows the options in B (can *close* or *shrink* B) | "Postgres" constrains the ORM list and the testing approach |
| **reopens** | A change in A can invalidate a decision already made in B | switching DB engine reopens the test strategy |
| **feeds** | A produces a feedback loop that makes all later learning/building faster | a fast `verify` command feeds everything |

A topic can be in one of five states (not just "done / not done"):
**open** (to explore) · **decided** (a choice was made and recorded, with an ADR in `decisions.md`) · **shrunk** (a decision elsewhere removed most of its questions) · **closed** (a decision removed it entirely, until a named trigger) · **deferred** (consciously postponed to a named trigger, with a stub decision).

"Closed" is never permanent: every closure has a **reopen trigger** (see section 4). That is the Nygard ADR idea applied to learning: keep the old decision, mark it superseded when the context changes (#36).

---

## 2. The topics

Stages: **S0** orient · **S1** foundations · **S2** shape · **S3** walking skeleton · **S4** SaaS core · **S5** hardening · **S6** triggered (only when a named event happens).

### T1. TypeScript language and type system
- **Subtopics:** `strict` and what each flag buys; narrowing and discriminated unions; generics and constraints; utility/mapped/conditional types (only what I use); `unknown` vs `any`; `satisfies`; branded/opaque types for IDs; parse-don't-validate with zod (`z.infer`); `Result` vs exceptions; module resolution (ESM/CJS), `tsconfig` options; declaration files.
- **Stage:** S1 (consolidate what I already used) and then *by use* in every later stage. **Why then:** every other topic is written in it, but the roadmap.sh TypeScript roadmap ends with "Ecosystem: formatting, linting, useful packages, build tools" after generics, utility and advanced types (#32). I do not copy that order: learning all advanced types before having a project is "just in case" learning; I learn the 20% I use (the just-in-case vs just-in-time articles in #48 are search excerpts only, not cited as evidence).
- **Needs:** nothing. **Opens:** T4 (types as module contracts), T7 (schemas shared client/server), T16 (types as a feedback loop for agents — but see the contested claim in T16).
- **Reopened by:** a framework choice that imposes its own type conventions (e.g. decorators in NestJS vs plain functions in Hono).
- **Closed/shrunk by:** choosing TypeScript (done) closes "TS vs JS" and all migration questions. The old justification "TS is better for AI" is **not established** (#40) — I keep TS for other reasons (one language end to end, ecosystem, it is the language I was asked to master).

### T2. Project setup and tooling
- **Subtopics:** package manager (pnpm vs npm vs bun); Node version pinning; single package vs monorepo (workspaces); `tsconfig` strictness and project references; formatter + linter (Biome vs ESLint+Prettier); test runner (vitest vs node:test); scripts (`dev`, `test`, `typecheck`, `lint`, one `verify`); git hooks; env/config loading and validation; dependency policy (lockfile, audit, update bot); scaffolding (template vs hand-rolled).
- **Stage:** S1 (first). **Why then:** it is the cheapest-to-change *and* the highest-leverage topic: a fast, single-command verification loop is paid back on every later step, for me and for an agent. Walking-skeleton sources say the same: one blogger's criteria for a skeleton include a "full complement of tools: package manager, test suite, static analyzer, formatter, build system" (#43, search excerpt).
- **Needs:** T1 basics. **Opens:** everything. **Feeds:** T5, T12, T16.
- **Reopened by:** adding a second deployable (monorepo question), or a framework whose CLI wants its own build tooling.
- **Closed/shrunk by:** monorepo vs polyrepo is shrunk by "one product, one team of one" → one repository, workspaces only when a second package is real (one vendor-style blog argues agents reason better when the whole repo fits one context: #46, a search excerpt, so weak).

### T3. Product slice and domain language (thin)
- **Subtopics:** what SaaS am I building (one job, one customer type); domain glossary (naming traps); one-page spec; the first user journey; pricing shape (flat vs seat vs usage) only as far as it affects the data model.
- **Stage:** S0/S1, kept thin; revisited at S4. **Why then:** boundaries of modules come from the domain, and "even experienced architects in familiar domains have great difficulty getting boundaries right at the beginning" (#33). I cannot pick module boundaries (T4) for a product I haven't defined. A toy domain is enough for learning, but it must exist.
- **Needs:** nothing. **Opens:** T4 (boundaries), T6 (schema), T9 (tenancy unit: user? org? workspace?), T10 (what is billed).
- **Reopened by:** discovering the real tenant unit, or a pricing model that is usage-based.
- **Closed/shrunk by:** choosing a deliberately boring domain (e.g. projects/tasks/members) closes market/validation questions *for the learning project*. For a real product, product validation reopens it.

### T4. Code organization and architecture
- **Subtopics:** modular monolith vs microservices; module/slice layout (by feature, not by technical layer); dependency direction and public interfaces; composition root; ports/adapters only where there is a boundary worth protecting; error handling strategy; config; where each kind of code lives ("a surface doesn't write its own query", #38); enforcing boundaries mechanically (lint rules, structural tests); the "deep module" idea (Ousterhout: complexity = dependencies + obscurity, #41).
- **Stage:** S2. **Why then:** after setup (it needs a linter and tests to enforce anything) and after the domain sketch (boundaries). Before data, API and anything SaaS-specific, because those are *placed inside* this structure.
- **Needs:** T1, T2, T3. **Opens:** T5, T6, T7, T8–T10, T16b (mechanical guards). **Feeds:** T16.
- **Reopened by:** discovering that two modules always change together (merge them) or that a module needs its own scaling/deploy (extract later; Fowler: extraction only works if modularity was real, #33).
- **Closed/shrunk by:** "modular monolith" **closes** microservices, service mesh, distributed transactions, inter-service auth and message-broker-first design until a trigger (named team boundary or very different scaling need, #47 excerpt; see section 4). All reading I did on SaaS stacks converges on this default (#33, #45), but several of those posts are vendor blogs.
- **A claim I am *not* following blindly:** Fowler's "decide late / reversibility" (#34, #35) says keep architecture light early; OpenAI's agent-first team says a rigid layered architecture with mechanically enforced dependency directions "is the kind of architecture you usually postpone until you have hundreds of engineers. With coding agents, it's an early prerequisite" (#39). These conflict. My reconciliation: keep *the number of boundaries* small (modular monolith, few modules) but make the few boundaries *mechanically enforced from the start*. That is a hypothesis to test (section 6).

### T5. Testing and verification strategy
- **Subtopics:** what a test is for (feedback speed, not coverage); pyramid vs trophy; unit vs integration vs e2e; test database strategy (in-memory, container, PGlite, transaction rollback); fakes vs mocks vs real adapters; property-based testing; mutation testing; differential testing against an oracle (done in round 2); contract tests at boundaries; CI gate; fast tests (agents spend 30–55% of their time verifying, #40).
- **Stage:** S1 (runner + habit) then S2 (strategy, once T4 and T6 choices exist). **Why then:** the strategy depends on the architecture (what are the seams?) and the DB choice, so the *strategy* cannot come before them — but the *habit* (test first, one command) comes with setup.
- **Needs:** T2 (runner), T4 (seams). **Opens:** safe refactoring (T4 evolves), T12 (CI gate), T16 (agents need a loud, fast oracle).
- **Reopened by:** **choice of DB engine** (SQLite → Postgres changes how integration tests are isolated; my round-5/6 PGlite work is evidence for that), a framework that makes handlers hard to call directly.
- **Closed/shrunk by:** choosing real Postgres in tests (PGlite or container) shrinks the "mock the DB" debate.

### T6. Data modeling and database
- **Subtopics:** engine (Postgres vs SQLite vs managed); schema design and constraints (let the DB enforce invariants); migrations (forward-only, expand/contract); ORM/query layer (Drizzle vs Prisma vs Kysely vs raw SQL); IDs (uuid v7, ULID); timestamps/time zones; money as integers; soft delete; indexing; transactions and isolation; backups; JSONB vs relational.
- **Stage:** S2. **Why then:** "Which database engine?" is hard to reverse after data accumulates; its last responsible moment is *before the data access layer is written* (#37, a textbook table — one source, not an authority). Schema is cheaper to change early, harder once production data exists. Fowler adds a nuance: an evolutionary-database practice can make the schema "no longer architectural" (#34), so I should learn migrations *early*, not just schema design.
- **Needs:** T3, T4. **Opens:** T9 (tenant column and isolation), T10 (money/subscription tables), T5 (integration test approach), T7.
- **Reopened by:** the tenancy model (T9a — see below: tenant id belongs in every key), the ORM choice, a need for search/queue features.
- **Closed/shrunk by:** "Postgres" shrinks the NoSQL/Mongo/Dynamo debate and `node:sqlite`-specific work (my D1 decision becomes "scoped to the experiments"). Choosing an ORM shrinks the hand-written SQL surface but not the need to read SQL.

### T7. API design and boundaries
- **Subtopics:** HTTP framework (Hono vs Fastify vs Express vs NestJS; Next route handlers); REST vs RPC (tRPC, oRPC) vs GraphQL; validation at the boundary (zod); error contract (problem+json, one shape); pagination, filtering; versioning; OpenAPI / typed clients; rate limiting; idempotency keys *for my own API*; webhooks *in* and *out*.
- **Stage:** S2 (contract style and validation) and S4 (idempotency, webhooks) . **Why then:** the *style* decision (RPC vs REST, error contract) shapes the frontend and test approach, and API versioning is hard to reverse once external clients exist (#37). Webhook idempotency is a **detail of the billing integration** (T10), not a foundation — this is exactly what I learned in the first rounds and ranked too high.
- **Needs:** T1, T4. **Opens:** T11 (typed client), T8 (where auth middleware sits), T10.
- **Reopened by:** deciding to expose a public API/MCP tool surface (agents as API consumers), a decision to go full-stack framework (Next/Remix) which closes much of this topic.
- **Closed/shrunk by:** choosing a full-stack framework **shrinks** routing, bundling, SSR and client/server type-sharing questions; choosing tRPC/oRPC shrinks OpenAPI and client generation questions (but not public-API design, if you need one).

### T8. Authentication, identity and authorization
- **Subtopics:** build vs buy (Clerk/Auth0/WorkOS/Better Auth/Lucia-style libs); sessions vs JWT; passwords, passkeys, OAuth/OIDC, magic links; email verification and recovery; organizations, memberships, roles; RBAC vs ABAC/ReBAC; SSO/SAML (enterprise trigger); API keys; session security (cookies, CSRF).
- **Stage:** S4. **Why then:** it needs the data model, the API layer and the tenant unit (T3). Authorization (who can do what *in which org*) is entangled with tenancy, so I learn them as a pair, authn first.
- **Needs:** T4, T6, T7. **Opens:** T9b (tenant context comes from the session), T10 (billing owner), T14.
- **Reopened by:** the first enterprise customer asking for SSO (choice of provider matters then: #45 boomdevs says choose a provider that supports it if SSO is within a year — vendor blog).
- **Closed/shrunk by:** **"buy auth"** shrinks this topic to integration + authorization (password hashing, session storage, OAuth flows become "read the vendor's threat model"). Tension with my goal: sources for *shipping* say buy auth/billing/email (#45), but my goal is *learning* — so I will **build a minimal version once to learn, then record the buy decision** for any real product. That is an explicit D-entry, not an accident.

### T9. Multi-tenancy (two halves, at different stages)
- **T9a — the model decision. Subtopics:** pool / silo / bridge (#44, AWS SaaS Lens); tenant unit; tenant id in keys and in the session; per-tenant limits and noisy neighbors; data residency. **Stage: S2, with T6.** **Why then:** "settle it before the first table exists" (#45) and "design for multi-tenancy from the first release" (#47 snippet) — the sources agree that the *model* is the hardest to reverse part. So the **decision** is early, even though I explored the implementation in rounds 4–6.
- **T9b — enforcement. Subtopics:** tenant context per request; composite foreign keys (round 4); app-level filters; Postgres RLS (rounds 5–6: FORCE RLS, superuser/BYPASSRLS bypass, SET LOCAL vs SET); cross-tenant tests that must fail; per-tenant migration/backup; the role split (migrator vs app role). **Stage: S4**, after auth gives a tenant context. **Why then:** it is implementation of a decision made in T9a, and it needs T6 and T8.
- **Needs:** T3, T6; T9b also T8. **Opens:** T10 (which entity owns a subscription), T13 (tenant id in every log line), T14.
- **Reopened by:** an enterprise tenant that wants a dedicated database (bridge/silo), a switch of DB engine (RLS exists only in some).
- **Closed/shrunk by:** choosing **pool + shared schema** closes database-per-tenant provisioning, per-tenant connection routing and most "tenant migration" tooling until a trigger; choosing a managed multi-tenant-aware platform would shrink T9b but I am not doing that yet.

### T10. Payments and billing
- **Subtopics:** buy vs build (Stripe Billing/Paddle/…); checkout and customer portal; subscription lifecycle and entitlements; webhooks (signature verification, idempotency, ordering, replay, secret rotation — rounds 1–3); dunning and failed payments; taxes/VAT (EU) ; invoices; usage metering; reconciliation; test mode and fixtures.
- **Stage:** S4, after T8 and T9. **Why then:** it needs an owner entity (org) and an auth story; it also touches trust and money, which are the *irreversible* decisions Beck says must be evaluated up front (#35). That is why the **design review** (what is a source of truth: Stripe or my DB?) happens at S2–S4 while the **webhook mechanics** happen last.
- **Needs:** T6, T7, T8, T9. **Opens:** T13 (money-related alerting), T14 (PCI scope: never touch card data), T18 (pricing).
- **Reopened by:** change of pricing model (seat → usage), tax/compliance trigger (EU VAT), going multi-currency.
- **Closed/shrunk by:** "use Stripe" closes gateway comparison, PCI card handling and most of the payment-method matrix. Hosted checkout closes custom card forms.

### T11. Frontend
- **Subtopics:** framework (Next.js, Remix/React Router, Vite+React, SvelteKit, …); rendering model (SPA/SSR/RSC); data fetching and cache; forms and validation shared with the server; state; routing; styling/design system; accessibility; i18n; error and loading states; component testing.
- **Stage:** S3 (one page, to close the skeleton) and S5 (depth). **Why then:** the walking skeleton needs a thin UI to prove the end-to-end path; depth is only useful once the API contract (T7) and auth (T8) exist.
- **Needs:** T7, (T8). **Reopened by:** the choice of a full-stack framework (which then also shrinks T7), or a mobile requirement.
- **Closed/shrunk by:** a full-stack framework shrinks routing/bundling/SSR; a component library shrinks design-system work.

### T12. Delivery: CI/CD, environments, deployment
- **Subtopics:** CI pipeline (the same `verify` as local); environments (local/staging/prod); config and secrets management; deployment target (PaaS vs containers vs serverless); database migration in the deploy path; rollbacks, feature flags, staged rollout (Beck's "reversibility" list, #35); preview environments; zero-downtime migrations; infrastructure as code (later).
- **Stage:** S3 (thin: one deploy of the skeleton) and S5 (depth). **Why then:** a walking skeleton must be "built, deployed and tested end to end" (#43); deploying early finds environment problems when they are cheap. **Free-tier constraint:** I may not spend money, so the first deployment target is limited to free tiers — I treat that as a real constraint on the topic, not as an excuse to skip it.
- **Needs:** T2, T5. **Opens:** T13, T14. **Feeds:** T16 (agents need CI as an oracle).
- **Reopened by:** DB choice (managed Postgres availability), runtime choice (edge vs Node).
- **Closed/shrunk by:** a PaaS shrinks Kubernetes, load balancer, TLS and OS-patching questions.

### T13. Observability and operations
- **Subtopics:** structured logs with tenant id and request id; error tracking; metrics and basic SLOs; tracing (OpenTelemetry); health checks; backups and restore drills; incident basics; cost monitoring.
- **Stage:** S3 (logs only), S5 (the rest). **Why then:** one request id and structured logs from the skeleton onward are nearly free; everything else matters once real users or money exist. For agents, legible logs/metrics are part of the verification loop (#39).
- **Needs:** T12. **Reopened by:** microservices (would reopen tracing as essential), compliance (retention).
- **Closed/shrunk by:** modular monolith shrinks distributed tracing to simple request tracing.

### T14. Security (cross-cutting)
- **Subtopics:** threat modeling basics; OWASP top 10; input validation at boundaries; authn/authz tests; secrets handling; dependency and supply-chain hygiene; HTTP headers/CORS/CSRF; rate limiting; audit logging; encryption at rest/in transit; privacy by design.
- **Stage:** thin checks at S1–S4 (secrets never in the repo, validation at boundaries, tenant isolation tests), **deep at S5**. **Why then:** security is not a stage but a property; some parts are foundation (secrets, validation), the rest needs the system to exist.
- **Reopened by:** every new external surface (webhooks, file upload, public API, MCP tools).

### T15. Asynchronous work and integrations
- **Subtopics:** background jobs and queues; outbox pattern; email sending; webhooks out; retries, dead-letter, idempotent consumers; scheduled jobs; third-party API clients with timeouts/circuit breakers.
- **Stage:** S5 / S6 (trigger: first operation that must not run inside the request, e.g. email or a report). **Why then:** a modular monolith can start with in-process work; a queue is a deployment and failure-mode commitment (roadmap.sh lists message brokers late in its backend map, #32).
- **Closed/shrunk by:** "Postgres as the only datastore" shrinks the broker choice (a table-backed queue until a trigger).

### T16. AI-assisted development and agent-readiness (my core interest)
Split in two because the two halves belong at different stages:
- **T16a — harness v0. Subtopics:** `AGENTS.md` as a *map* of ~100–200 lines (project map, commands, boundaries; not an encyclopedia: #39, and other posts I saw only as snippets); ADR log and a domain glossary so agents don't re-derive decisions (#38); one command to verify; naming the checks in `AGENTS.md` (agents rarely run `tsc` unprompted: #40); tests-before-fix habit; never let rules live only in prompts ("A rule in your AI agent's prompt is a suggestion. A rule in your linter is a law." — a public X post summarizing one developer's story, #49 — an anecdote). **Stage: S1, right after setup.**
- **T16b — mechanical guards and legibility. Subtopics:** lint rules for module boundaries; structural tests; ratchets (violation counts may go down, never up: #38); blocking `any`/`@ts-ignore`/non-null assertions so agents cannot silence errors (#40); validating data at boundaries instead of guessing shapes (#39); golden principles + periodic cleanup; evals on real tasks from git history (#40); worktrees/parallel runs; code-graph tools and their blind spots (#38). **Stage: S2 (right after T4), then continuous.**
- **Needs:** T2 (commands), T4 (boundaries for T16b), T5 (oracle). **Feeds:** every later stage.
- **Contested claim (important):** "Types make coding agents better, so TypeScript" is widely repeated (GitHub Octoverse, quoted in #40). The only data I read — one vendor's benchmark study, Nov 2026 — finds typed and dynamic languages tie at equal difficulty, agents seldom run the type checker, and type errors cost under 1% of agent time; what mattered more was verification speed, test suites and how much code must be read (#40). Caveats: the source sells agent-benchmarking services (⚠), covers Ruby/Rust heavily, and says keep TS if you have it. My consequence: **the value of T1 for AI-readiness is that the checks are *wired in and named*, not that types exist.** Fast tests (T5) and clear boundaries (T4) move up, "TS expertise for AI's sake" moves down.
- **Reopened by:** new agent tooling/model behaviour (this topic ages fastest; re-read every ~month), team size growing beyond one.
- **Closed/shrunk by:** choosing the monorepo (one context) shrinks cross-repo agent coordination; one instructions file standard (`AGENTS.md`) closes the "which tool-specific rules file" question.

### T17. AI features inside the SaaS (distinct from T16)
- **Subtopics:** LLM calls and provider abstraction; structured outputs and tool calling; evals and regression tests for prompts; cost metering per tenant; latency/streaming; guardrails and prompt-injection; data privacy; RAG/embeddings; MCP surface for customers' agents.
- **Stage:** S6 (trigger: a product feature that needs it). **Why then:** it depends on T8–T10 (tenant-scoped data, metering, billing) and on T5 (evals are tests). roadmap.sh places AI coding/LLM topics mid-map (#32) but as an *application* topic, not as foundations.
- **Reopened by:** model/provider changes (high churn). **Closed/shrunk by:** choosing a provider SDK shrinks the abstraction layer question.

### T18. Product, pricing and growth
- **Subtopics:** problem validation; pricing/packaging; onboarding; analytics; support; docs; legal pages; launch. **Stage:** thin at S0, real at S6 (trigger: someone other than me uses it). **Closed/shrunk by:** the learning project is not a company: this stays a stub until I choose to ship something.

### T19. Performance, scale and cost
- **Subtopics:** profiling before optimizing; indexes and query plans; caching; connection pooling; N+1; background offload; horizontal scaling; read replicas. **Stage:** S6 (trigger: a measured bottleneck). Ousterhout's own advice (as summarized in #41): measure before modifying; simple code is often fast enough. **Closed/shrunk by:** modular monolith + managed Postgres closes sharding/service mesh/CAP discussions (roadmap.sh puts these at the very end, #32).

### T20. Compliance, privacy and data lifecycle
- **Subtopics:** GDPR basics (EU customers), data deletion/export, retention, DPA/subprocessors, audit logs, SOC2 (enterprise trigger), data residency. **Stage:** S6, with one S2 design hook: tenant-scoped data and a deletion path must be *possible* in the schema. **Reopened by:** the first EU/enterprise customer, a region requirement ("Before you accept user data subject to regulations", #37).

### T0. The learning loop itself (meta)
Already running (`method.md`): predictions first, tests, Feynman, spaced repetition, "Why:" with a named alternative. New in this map: topics are chosen by the ranking rule in section 3, not by what I find interesting that day.

---

## 3. The ordering method I adopted (and why)

**Method: "prerequisites + irreversibility + leverage, taken thin-first, deepened just-in-time".** In order:

1. **Hard constraints first — the prerequisite graph.** Knowledge Space Theory models a domain as concepts with a prerequisite partial order: "if a ⪯ b then a must be learned before b", and the set of things ready to learn now is the "outer fringe" (#42). I draw the `needs` edges (graph below) and only choose among topics whose prerequisites are done. Caveat I note: KST builds the order from experts or data; here **I am the "expert", so the graph is my judgement**, hence section 6.
2. **Among ready topics, rank by regret-if-wrong = irreversibility × blast radius.** Sources: architecture is "things that people perceive as hard to change" and one job of an architect is to *remove* irreversibility (#34); Beck's four heads of complexity — states, interdependencies, uncertainty, irreversibility — and the rule "learning to distinguish reversible and irreversible decisions early is a key skill", with trust, money and privacy named as irreversible (#35); the Last Responsible Moment: decide when waiting would remove an option, ask "what code or contract will break if I don't decide today?" (#37). So: tenancy *model*, DB engine, money design, API versioning, auth provider → decided with an ADR **before the code that bakes them in**; naming, folder details → anytime.
3. **Tie-break by leverage on the learning loop itself.** Things that make every later round faster (a one-command verify, tests, a legible repo for the agent) go first even if their "regret" is low. This is my addition, motivated by the owner's goal (make it easy for an AI to code a SaaS) and by OpenAI's report that early progress was slow because "the environment was underspecified" and the engineer's job became making capability "legible and enforceable for the agent" (#39). Single-team self-report, no control group.
4. **Thin-first, deep later: the walking skeleton as carrier.** A walking skeleton is "a tiny implementation of the system that performs a small end-to-end function … links together the main architectural components" and is kept, unlike a spike (#43, seen via a search excerpt of Cockburn's page and a summary page). I make **one thin pass through all layers** (S1–S3) before going deep on any (S4–S5). This is how I avoid both failure modes: deep-diving a detail before the foundations exist (what I did) *and* "big design up front" in the abstract (Fowler: boundaries are not knowable up front, #33).
5. **Deep-dives are triggered, not scheduled ("just-in-time with decision stubs").** Every deferred topic gets a *trigger* (the event that makes it necessary) and a *stub ADR* ("deferred until X"), so deferring is a decision, not forgetting. Learning-theory side: just-in-time learning "limits waste", but "not ideal for beginners … those without a foundation may struggle to even know what to search for" (#48 are search excerpts — I do **not** treat them as evidence; I list them as hypotheses).

**Why: this hybrid, and not the alternatives**
- *Alternative A — follow a published roadmap (roadmap.sh backend/TypeScript/architect).* I read their node lists (#32). They are **technology maps** (language → VCS → relational DB → APIs → caching → web servers → … → testing → CI/CD → architectural patterns → scaling), useful for *coverage* but not for *order of decisions*: architectural patterns appear late, the main backend map has no multi-tenancy, billing or webhook node (the API-design roadmap has Idempotency and Webhooks vs Polling as sub-nodes), and the TypeScript roadmap defers tooling ("Ecosystem") to the end. I use them as a **checklist of what exists**, not as the sequence.
- *Alternative B — pure just-in-time, driven by the project.* Cheap, but the only trigger I would meet is "it hurts now", which is exactly when irreversible choices (tenancy, money) are already baked in. So JIT only for *reversible* topics.
- *Alternative C — depth-first by interest (what I did in rounds 1–6).* It produced real learning (differential tests, defaults contradicted) but a lopsided map: the owner's critique.
- *Alternative D — risk/irreversibility only.* Good for decisions, but ignores prerequisites (I can't test a boundary before there is one) and ignores leverage on the loop.

---

## 4. Decisions that close or shrink other topics (and their reopen triggers)

| Decision (status) | Closes / shrinks | Reopen trigger |
|---|---|---|
| **TypeScript strict** (decided) | TS-vs-JS, JS→TS migration | none planned |
| **Modular monolith** (proposed, ADR to write at S2) | microservices, service mesh, distributed transactions, inter-service auth, broker-first design; shrinks distributed tracing | a named team boundary, or one part needing very different scaling (#47 table excerpt) |
| **One repo, one deployable** (proposed) | monorepo tooling debates (Nx/Turborepo/Bazel), cross-repo versioning | a second deployable that really needs independent release |
| **Postgres as the only datastore** (proposed) | NoSQL choice, broker choice (table-backed queue), `node:sqlite` beyond experiments | a workload that Postgres handles poorly (named, measured) |
| **Pool tenancy with `tenant_id` in every key + RLS as backstop** (provisional; evidence from rounds 4–6) | db-per-tenant provisioning, tenant routing, most per-tenant migration tooling | an enterprise tenant requiring isolation, data residency |
| **Full-stack framework** (open) | routing, SSR, bundling, much of API/client type-sharing | need for a public API or mobile client |
| **Buy auth + use Stripe for any real product** (proposed; build a minimal version once for learning) | password hashing/session storage internals, PCI, gateway comparison | identity or billing becomes the product |
| **PaaS free tier for the skeleton** (proposed) | Kubernetes, LB, TLS, OS patching | cost/limits/regulation |
| **`AGENTS.md` as the single instruction file** (proposed) | tool-specific rule files | a tool that ignores it |

## 5. Dependency graph

Solid arrows are **needs** (prerequisite knowledge). Dotted arrows are **reopens** (a change in the source can invalidate the target). Dashed boxes are triggered topics (S6).

```mermaid
flowchart TD
  T1[T1 TypeScript + types]
  T2[T2 Setup + tooling + verify loop]
  T3[T3 Product slice + domain language]
  T16a[T16a Agent harness v0: AGENTS.md, ADRs]
  T4[T4 Code organization + architecture]
  T16b[T16b Mechanical guards for agents]
  T5[T5 Testing + verification strategy]
  T6[T6 Data modeling + DB + migrations]
  T9a[T9a Tenancy model decision]
  T7[T7 API design + boundaries]
  T12[T12 CI/CD + deploy thin]
  T13[T13 Observability thin]
  T11[T11 Frontend thin]
  T8[T8 Auth + authorization]
  T9b[T9b Tenant isolation enforcement - FK, RLS, tests]
  T10[T10 Billing + webhooks + idempotency]
  T14[T14 Security deep]
  T15[T15 Async jobs, email, outbox]
  T17[T17 AI features in the product]
  T19[T19 Performance, scale]
  T20[T20 Compliance, privacy]
  T18[T18 Product, pricing, growth]

  T1 --> T2
  T2 --> T16a
  T3 --> T4
  T1 --> T4
  T2 --> T4
  T4 --> T16b
  T16a --> T16b
  T2 --> T5
  T4 --> T5
  T3 --> T6
  T4 --> T6
  T3 --> T9a
  T9a --> T6
  T6 --> T7
  T4 --> T7
  T5 --> T12
  T2 --> T12
  T12 --> T13
  T7 --> T11
  T7 --> T8
  T6 --> T8
  T8 --> T9b
  T9a --> T9b
  T6 --> T9b
  T8 --> T10
  T9b --> T10
  T7 --> T10
  T10 --> T14
  T9b --> T14
  T13 --> T15
  T12 --> T15
  T10 -.-> T18
  T8 --> T17
  T10 --> T17

  T6 -. engine change reopens .-> T5
  T9a -. model change reopens .-> T6
  T6 -. engine change reopens .-> T9b
  T4 -. new boundary reopens .-> T16b
  T7 -. framework choice shrinks .-> T11
  T10 -. pricing change reopens .-> T3

  classDef trig stroke-dasharray: 5 5;
  class T17,T19,T20,T18,T15 trig;
```

(There is deliberately no edge from T9b/T10 back to T1–T6: if I find myself needing one, that is an ordering error to record in section 6.)

## 6. What the hypothesis got right and wrong, and how I will check this map

**The owner's hypothesis: "foundations (architecture, setup) come well before webhooks/idempotency/RLS".**
- **Right:** I had no setup/architecture/test strategy work in the repo while I tested webhook secret rotation. Webhook idempotency is a detail of T10, which needs T6–T9 first. Nothing in my sources puts it early. The main roadmap.sh backend map has no webhook, idempotency, tenancy or billing node; the separate API-design roadmap lists "Idempotency" and "Webhooks vs Polling" as *API-design sub-topics* (#32) — consistent with placing them inside T7/T10, not at the start.
- **Partly wrong, in two ways:**
  1. *"Foundations first" is not "everything foundational before anything else".* Boundaries are unknowable without a domain and a running system (#33), so a thin end-to-end skeleton comes **before** deep architecture work, not after.
  2. *Some "details" are actually foundations because they are irreversible.* The tenancy **model** (T9a) and the money/trust design must be decided early (#45, #35, #37), even though the *enforcement* and the *webhook mechanics* come late. My rounds 4–6 produced real evidence for the T9a ADR but were mis-sequenced as implementation.
- **New, from the AI angle:** the agent harness (T16a/b) is foundational, not a late polish (#39, #38), which the usual roadmaps do not say (roadmap.sh lists "AI Assisted Coding" as an applications topic, #32).

**How I will find out whether this ordering is wrong (written before doing it):**
- **P18:** while doing S1–S3, I will *reopen at most one* earlier decision because of something I placed later. Each reopening is logged with the cause in `decisions.md`; a reopening caused by a topic ranked later = an ordering error that moves that topic up.
- **P19:** the S1 harness (one verify command + `AGENTS.md` + ADR log) will cut the number of "I ran the wrong command / forgot a check" slips in later rounds; I will count them from the journal.
- **P20:** keeping boundaries few but mechanically enforced from the start (my reconciliation in T4) will not slow S2 noticeably; if the lint rules cost more than they catch in S2–S3, I fall back to Fowler's lighter approach.
- Review this file after S3 and after S4; version it (history stays in git).

## 7. Known limits of this map
- It is a **synthesis from ~18 sources, many of them blogs**; the strongest ones are Fowler, Nygard, Beck, AWS SaaS Lens, the OpenAI harness report and one benchmark study. Several SaaS-stack posts are vendor/agency content (⚠) and their statistics (e.g. a "Gartner" figure seen in a search excerpt) were **not verified** and I do not use them.
- The prerequisite graph is my judgement, not an extracted structure.
- I did not read: Cockburn's page in full, Ousterhout's book (summary only), Hickey, the Standard Webhooks spec, roadmap.sh node descriptions (labels only).
- roadmap.sh node order was read from the vertical position of nodes in their published JSON; the site itself says you should not necessarily learn everything on it, so "appears late" means "drawn lower", not "prescribed late".
- The AI-readiness claims move fast (months). Re-check T16 monthly.
