## 2026-12-10 — Round 17 (16:35): roadmap rank 8 — one typed endpoint, one error shape

**Why:** rank 8; the data model and tenancy seam (`asTenant`) exist, so an endpoint can be built on a real transaction.
**Source read:** Hono testing guide (hono.dev/docs/guides/testing): `app.request` calls the app with a Request, no server. I did not read Hono's validator docs.
**Prediction:** 8 failure cases would all return the same error shape on first run.
**Result:** wrong, two ways. (1) types: the case list needed `Response | Promise<Response>` (tsc caught it). (2) my own test mislabeled a missing title as 422; the code returns 400, because a missing field is a type error. The code was right, the test was wrong, which forced me to write the 400 vs 422 rule down. A mutation test: changing a status and renaming the error envelope key each turned the suite red.
**Also fixed my own wart:** the first draft cast the generated id with `as never`; now it goes through `parseIdeaId`.
**Decisions:** ADR 0008, D12 (Hono + hand-written validation; Fastify, zod, valibot named but not run).
**Open:** the `x-member-id` header is not authentication; the test-time budget (verify ~15 s) is still broken (rank 6 reopened).
**Topic changes:** rank 8 done (thin). Closed: API style and error contract, framework. New: shared validation helper (trigger in D12), OpenAPI/generated client (deferred). Next: rank 9 walking skeleton (thin UI + CI + logs); first fix the test-time budget since CI will run it.
