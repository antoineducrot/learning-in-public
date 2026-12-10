## D12 — 2026-12-10 — HTTP framework and input validation
- **Options:** framework: Hono, bare `node:http`, Fastify. Validation: hand-written parsers, zod, valibot.
- **Criteria:** dependency weight, testability without a socket, agent readability, fit with Node type stripping and branded ids.
- **Verdict:** Hono + hand-written validation. **Why:** `app.request` makes endpoint tests fast and socket-free; the hand-written path reuses `Result` and the branded-id parsers, and one endpoint with three fields does not justify a schema library. Fastify and zod/valibot were not run, only judged from their documented scope.
- **Would change my mind if:** I repeat the same field checks in more than 3 endpoints, or I need request/response types generated from one schema (then a bake-off of zod vs valibot with the same endpoint).
