## D15 — 2026-12-10 — How to serve the Hono app on Node
- **Options:** @hono/node-server, a hand-written node:http to fetch adapter, another runtime (Bun/Deno).
- **Criteria:** dependency weight, correctness on streaming/headers, fits Node 24 with type stripping, free.
- **Verdict:** @hono/node-server. **Why:** it already solves request/response conversion; writing it myself would add code to test for no learning gain at this stage; switching runtime would change the toolchain chosen in D7. Hand-written adapter and Bun were not run.
- **Would change my mind if:** the adapter lags behind Hono/Node versions or breaks the strict TypeScript setup.
