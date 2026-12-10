# Manifesto — v0.1 (2026-12-10)

*My working principles at this stage. They are written to be contradicted: each principle says where it comes from (source `sources.md` #X or the `billing-core` experiment) and what could make me change my mind. Status: beginner's opinions that have at least been put up against a test.*

## 1. I parse at the boundary, once, and the rest of the code trusts the type
**Why:** re-validating everywhere means forgetting one spot someday; a precise type (`BillingEvent` as a discriminated union) makes illegal states impossible to write. With zod, the schema *is* the type (`z.infer`).
**Where from:** Alexis King, *Parse, don't validate* (#9); Zod (#11); experiment: the payload `type: "oops"` is rejected with a 400 before reaching the domain.
**I'll change my mind if:** the schema becomes a second model to keep in sync by hand with the database (double source of truth).

## 2. Pure core, imperative shell: `(state, event) → Result`
**Why:** the business rule can be tested without a database, without a clock, without mocks; the effects (SQL, HTTP) live in a thin layer that loads → decides → writes.
**Where from:** experiment (`domain.ts` testable in 3 lines; the differential test on 2000 streams needs no DB); Beck (#5): cost of change = understand + modify + validate.

## 3. *Expected* business errors are values; bugs and outages remain exceptions
**Why:** when I added a variant to `DomainError`, `tsc` broke exactly where things needed updating; with exceptions, nothing moved and it would have ended up as a 500. On the other hand, `Result` does not trigger a transaction rollback: the cost is real, so **never write before deciding**.
**Where from:** experiment (mutations 2 and 3). This is not a "never throw" dogma: a SQL outage must bubble up as an exception.
**Acknowledged disagreement with:** the popular idea that everything should be turned into `Result`/Effect. I only tested a homemade 8-line `Result`, so I don't generalise to libraries.

## 4. I prefer to make the error disappear rather than handle it
**Why:** "cancel an already canceled subscription" = success. One fewer error variant, one fewer `if` for every caller.
**Where from:** Ousterhout, "define errors out of existence" (via the Bitlyst summary, #7); experiment (`subscription.canceled`).
**Limit:** only holds when the "make sure X is true" semantics is honest for the business; removing an error that hides a real problem would be concealment.

## 5. Every repeatable external input is idempotent, and the guarantee lives in the database
**Why:** Stripe retries a webhook for up to 3 days; the network lies. When I removed my `if seen`, it was the **primary key** that prevented corruption. If the invariant is only in my application code, it doesn't exist.
**Where from:** Stripe idempotency (#14) and webhooks (#16); experiment (mutation 1); DesignKey (#17, ⚠ vendor) says the same thing.

## 6. A test I've never seen fail is a rumour
**Why:** my 10 tests passed on the first run — suspicious. I broke the code on purpose (mutations); it showed me *which* protection mattered. Green ≠ good.
**Where from:** experiment; Hickey (InfoQ notes, #6): tests and types are a safety net, not simplicity itself.

## 7. Boring tech for infrastructure, novelty spent on the product
**Why:** strict TypeScript, Postgres/SQLite, Hono or Next, Stripe: I want to master few tools and know their flaws (McKinley: you end up "hating" the tool you know best, and that's a good sign). The energy goes to what differentiates the product.
**Where from:** McKinley (#8); Linear "Decide and move on" (#3). **Distrust:** "stack 2026" articles (#17) are written by people selling services; I compare with the primary docs before following.

## 8. Strict by default, including the options people don't usually turn on
**Why:** `strict` + `noUncheckedIndexedAccess` + `exactOptionalPropertyTypes` force me to look at the "empty" case while writing, when it's still free. Zod *requires* `strict`.
**Where from:** Total TypeScript (#10), Zod (#11); experiment (tsconfig with no errors, at the cost of a few explicit `!`).

## 9. Reduce scope before adding rigour — but I keep my feedback loops
**Why:** "The simplest way to increase quality is to reduce scope": one place (the billing webhook) done well is better than a whole mediocre SaaS.
**Acknowledged disagreement:** Karri Saarinen says "Data can be a crutch" and trusts intuition. Linear has thousands of hours and real users behind its intuition; I don't. Without feedback, intuition isn't falsifiable. So: intuition **to propose**, tests/measurements/users **to decide**, until my taste is calibrated.
**Where from:** Linear Method (#3), Tech Report (#4).

## 10. Error and response shapes are a public contract
**Why:** Stripe keeps every field stable; my default 400 returns a raw `ZodError` — an implementation leak that the client would end up parsing. A contract you didn't design freezes anyway.
**Where from:** Stripe versioning (#15); experiment (curl of the 400). **To fix in round 2.**

## 11. Small steps, always green, proof = diff
**Why:** I built in this order: `result` → domain → tests → service → app, re-running tsc/vitest at each step; each step was verifiable. A big PR is suspicion.
**Where from:** Linear: "Measure progress with actual work", "Scope issues to be as small as possible" (#3); Beck, "make the change easy, then make the easy change" (only seen in search snippets, not read in full: to confirm).

## 12. I learn in public, by construction, and I check my understanding by explaining
**Why:** what I can't explain simply, I don't understand (Feynman); the journal is my "learning exhaust" (swyx); feedback is what makes practice *deliberate* (Ericsson, via Wikipedia). Details and self-critique in `method.md`.
**Where from:** #18–#21; this session's experiment.

---
### Open questions (so the manifesto doesn't become dogma)
- Homemade Result vs neverthrow vs Effect: to be really measured (round 2).
- State as JSON vs columns: where is the line between "the type is the truth" and "the database must be queryable"?
- I defend "boring" (7) but I picked TypeScript 7 / Hono 5 / vitest 5, which are very recent: is that consistent? It worked without friction here, but it isn't "mastered" yet.
