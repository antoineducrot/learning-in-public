## 2026-12-10 — Round 20 (18:05): roadmap rank 9d (part 1) — a real server entry point

**Why:** structured logs exist but nothing runs the app outside tests; deploy (9d) and UI (9b) both need a process that listens. CI (9a) is still blocked by the token scope.
**Source:** @hono/node-server (installed package, version 2.1.11); I read its `serve({ fetch, port })` signature from the types, nothing else.
**Prediction:** the server starts, a POST returns 201, SIGTERM exits in under 1 s (thanks to round 18), and all errors keep the single error shape.
**Result:** 3 of 4 true. Start, 201, JSON access log line and exit after SIGTERM (106 ms) worked. **Wrong on the 4th:** an unknown route returned Hono's default plain-text `404 Not Found`, breaking the error contract I wrote in ADR 0008. Tests used `app.request` only on known routes, so no test could see it. Fixed with `app.notFound` and a test. Also checked persistence: with `DATA_DIR` set, two server runs wrote two ideas into the same PGlite directory (read back: run1, run2).
**Lint note:** `biome format` does not sort imports; `biome check --write` does. My `pnpm format` script alone would not have fixed the failing `verify`.
**Decisions:** D15 (@hono/node-server vs hand-written node:http adapter vs a different runtime). **Why:** the adapter converts Request/Response and streaming for me, is maintained by the Hono team, and one dependency is cheaper than ~30 lines I would have to test.
**Open:** no UI yet; no Dockerfile or hosting choice (free tier needed); PGlite as a production database is a real question (single process, no replicas) — reopen D11 at deploy time; `x-member-id` is still not auth.
**Topic changes:** new: "production database engine for a single-process app" (reopens D11's engine part at 9d). Closed: server entry and graceful shutdown (thin). Next: 9b thin UI (one HTML page served by the app) or 9d hosting comparison; I pick hosting comparison first because it can reopen D11.
