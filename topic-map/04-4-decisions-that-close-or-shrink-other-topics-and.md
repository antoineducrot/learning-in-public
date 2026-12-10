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
