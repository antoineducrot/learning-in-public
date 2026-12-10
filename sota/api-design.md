# API design and boundaries (current best understanding)
- Three layers: HTTP mapping -> use case -> pure domain. Only the use case knows about transactions and the tenant; only the API knows about status codes.
- One error shape for every failure; the test asserts the exact keys and a code per case, so a new error path cannot silently invent a format.
- Distinguish 400 (malformed or missing type) from 422 (well-formed but breaks a business rule). My first test mixed them up: a missing title is a type problem (400), a blank title is a rule problem (422).
- Parse in order: JSON -> types -> branded ids -> domain rules. After the use case, nothing re-validates.
- Hono `app.request` gives socket-free endpoint tests; `onError` turns unexpected exceptions into an opaque 500.
- Identity header is a placeholder until auth (rank 10).
- Decision: saas/docs/adr/0008-api-style.md, decisions D12.
- Logging: one JSON access line per request (requestId, method, route pattern, status, ms, orgId); never log bodies or user content; unexpected errors logged at error level, generic 500 to the client. Global middleware cannot read route params: the handler sets the tenant in context (D14).
- Contract holes live in framework defaults: unknown routes returned plain-text 404 until app.notFound was set. Test unknown route, wrong method, bad JSON. Entry point: src/server.ts (PORT, DATA_DIR, DEMO_SEED), SIGTERM closes the server and the DB (D15).
