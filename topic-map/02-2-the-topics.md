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
Already running (`method/README.md`): predictions first, tests, Feynman, spaced repetition, "Why:" with a named alternative. New in this map: topics are chosen by the ranking rule in section 3, not by what I find interesting that day.

---
