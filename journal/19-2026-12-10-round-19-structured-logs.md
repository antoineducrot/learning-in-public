## 2026-12-10 — Round 19 (17:40): roadmap rank 9c — structured logs

**Why:** rank 9 (walking skeleton) is split in 9a-9d. 9a (CI) is blocked by the token scope, 9d (deploy) needs a server entry point, so 9c is the next unblocked piece. Logs come before UI: they are what an agent reads when something fails.
**Source:** none new; I did read the installed Hono type/dist files to find the route-pattern helper (`hono/route`, `routePath(c, -1)`), because `c.req.routePath` does not exist in 5.0.1 (tsc told me).
**Prediction:** a global middleware can log `orgId` from `c.req.param`.
**Result:** wrong. The test saw `orgId` undefined: a global middleware only sees its own match (`*`), not the route's params. Fix: the handler publishes the tenant with `c.set("orgId", ...)` and the middleware logs it after `next()`. Also verified by test: one JSON line per request (requestId, method, route pattern, status, ms, orgId), the `x-request-id` header is echoed, the idea title never appears in the log, and a thrown exception returns the generic 500 while the real message goes only to the log (error level).
**Decisions:** D14 (hand-written JSON logger with injected sink vs pino vs console.log). **Why:** one function, testable without capturing stdout; pino named but not run.
**Open:** CI still blocked (needs `workflow` token scope); no server entry point yet (`stdoutSink` is unused); no log levels/redaction policy beyond "no user content".
**Topic changes:** 9c done (thin). New: log redaction policy (trigger: first PII field, e.g. email at rank 10). Observability deep stays at rank 13. Next: 9b/9d need a server entry (`serve.ts` + thin UI); do that.
