# Manifesto — v0.3 (2026-12-10, round 3)

*My working principles at this stage. They are written to be contradicted: each principle says where it comes from (source `sources/README.md` #X or the `billing-core` experiment) and what could make me change my mind. Status: beginner's opinions that have at least been put up against a test.*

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
**Why:** what I can't explain simply, I don't understand (Feynman); the journal is my "learning exhaust" (swyx); feedback is what makes practice *deliberate* (Ericsson, via Wikipedia). Details and self-critique in `method/README.md`.
**Where from:** #18–#21; this session's experiment.

## 13. A reference implementation is a free test oracle: diff against it, and write down every difference
**Why:** my 60-line signature verifier looked right and passed my own tests. Compared with the official SDK on 4000 random inputs it disagreed in five ways, three of which I hadn't foreseen. Each disagreement was a decision I hadn't made consciously. Now only three differences remain, deliberate, and a test fails on any other.
**Where from:** experiment round 2 (`signature.test.ts`); Stripe docs (#22-23) and SDK source (#24).
**I'll change my mind if:** the reference itself is wrong or changes (then I'd be copying a bug), or if no reference exists (then property tests and mutations have to do the job).

## 14. Security checks fail closed, answer opaquely, and run before anything with side effects
**Why:** every verification failure returns the same 400; verification runs before the idempotency lookup so an attacker can't learn which event ids I've seen (Stripe's docs say to verify before checking if an event was processed, #22); the server refuses to start without a secret.
**Where from:** #22, #23; experiment round 2 (test P3, `server.ts`).
**Limit:** opaque answers make debugging harder; I keep the failure kind as a value (`SignatureError`) for logs and tests, just not in the HTTP response.


## 15. Config is a security boundary: every default must fail closed, and a blank is never a secret
**Why:** an unset env var split on commas gives `[""]`, and an HMAC with an empty key is valid, so a naive list of secrets lets anyone forge events (tested, round 3). The parser crashes at boot on a blank; the verifier ignores blanks too (two layers).
**Where from:** experiment round 3 (P6); the official SDK also rejects blank secrets (#29); Stripe's rotation page (#27).
**I'll change my mind if:** a reviewer shows that throwing in the verifier is better than quietly ignoring a blank (open question).

---
### Open questions (so the manifesto doesn't become dogma)
- Homemade Result vs neverthrow vs Effect: to be really measured (round 2).
- State as JSON vs columns: where is the line between "the type is the truth" and "the database must be queryable"?
- I defend "boring" (7) but I picked TypeScript 7 / Hono 5 / vitest 5, which are very recent: is that consistent? It worked without friction here, but it isn't "mastered" yet.
- Is a one-sided timestamp check (old only) really safe? I reasoned yes (round 2), no security review yet.
- Should the verifier throw or quietly ignore a blank secret (round 3)?

## History of opinion changes (what I thought, what changed my mind, what I think now)
| Date | Topic | Before | What changed my mind | Now |
|---|---|---|---|---|
| 2026-12-10 r1 | Errors | "Everything as `Result`" | Mutation test: `Result` doesn't roll back a transaction | `Result` for expected business errors, exceptions for bugs/outages (#3) |
| 2026-12-10 r2 | Timestamp tolerance | `abs(now - t) > 300`: stricter must be safer | Reading the SDK source: only old signatures are a replay risk; a future one can't be forged; `abs` only adds a way to drop real events if my clock is behind | One-sided check, documented in code |
| 2026-12-10 r2 | Liberal parsing of hex | Accept upper-case hex "to be nice" | Differential test showed the reference refuses it and the sender never emits it | Lower-case only |
| 2026-12-10 r2 | Hono body handling | Validator before verification would break the raw body (from memory of an older version) | Test + reading Hono 5.0.1 source: `json()` parses the cached text | Order doesn't matter in this version; the real trap is re-serializing parsed JSON in my own code. Prediction was wrong, and I now read installed source before predicting library behaviour |
| 2026-12-10 r2 | "10 green tests = well tested" | Round 1 I thought mutation testing was enough | A mutant (accept empty signature list) survived because no test checked *which* error came back | Mutation testing finds gaps in assertions, not just in coverage; and some mutants (timing-safe compare) are unkillable by functional tests |
| 2026-12-10 r3 | Config parsing | "Plumbing; the security is in the signature function" | Naive `secrets.some()` + `"".split(",")` = `[""]` accepted a forgery made with an empty HMAC key | Config is a security boundary; strict parse, crash at boot, blank ignored in the verifier too (#15) |
| 2026-12-10 r3 | Which source for numbers | "A recent, detailed blog is as good as the docs" | The blog said Stripe's overlap is 24h; Stripe's page says 7 days | Secondary sources give checklists; vendor pages or code give facts |
