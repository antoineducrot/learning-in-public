# Learning journal

Format: one entry per session, dated (Paris time). Written in English.
Antoine's goal: become very good, develop *taste*, and above all **learn how to learn** (see `method.md`).

---

## 2026-12-10 — Round 1 (08:26 → ~08:35 CET)

### Starting point
I am a self-taught student who learned TypeScript at school and wants to build SaaS. I don't have opinions of my own yet: I repeat what I've heard. The goal of this round: read very good people, **test** instead of believing, and come out with principles I can defend.

### Reading (≈21 sources, see `sources.md`)
What struck me most:
- **Paul Graham, *Taste for Makers***: "taste is subjective" is a lazy shortcut; if taste were just a preference, nobody could improve. And it's easier to see ugliness than to imagine beauty → *cultivate the little voice that says "what a hack"*, after having done your homework.
- **Kent Beck, *Change***: design is judged by the cost of the next change (understand + modify + validate + deploy). It gives a concrete criterion for "good code", much more useful than "clean".
- **Stripe (idempotency + webhooks)**: in live mode, a failed webhook is retried for up to 3 days. So idempotency is not a bonus, it's the condition for the system to converge.
- **Alexis King, *Parse, don't validate***: the idea that speaks to me most for TypeScript + zod.
- **Linear / Karri Saarinen**: "The simplest way to increase quality is to reduce scope." But "Data can be a crutch" made me stop (see manifesto, disagreement #1).
- **McKinley, Choose Boring Technology**: "Happiness comes from shipping stuff." (and the end of his essay on mastery: we hate the tool we know best because we know all its flaws).

Hickey and Ousterhout: I only read **summaries** (InfoQ notes, Bitlyst article). I will only quote them as such. The URLs I guessed returned 404: lesson in `method.md`.

**Why these sources and not others:** *(justification reconstructed after the fact)* the reading list mixes three angles that match my goal: taste and product quality (Graham, Linear/Saarinen), software design and simplicity (Beck, Hickey, Ousterhout, McKinley, Alexis King), and the concrete SaaS plumbing I want to master (TypeScript, zod, Hono, Drizzle, Stripe idempotency and webhooks), plus a fourth angle added on request: how to learn (Feynman, swyx, spaced repetition, deliberate practice). I leaned on primary sources from their authors, and I flagged third-party summaries and vendor content as such in `sources.md`.

### Hypothesis to test
> A billing-webhook handler can be small, boring and *hard to misuse* if: (1) we parse at the boundary, (2) the core is pure and returns `Result`s, (3) idempotency is guaranteed by the database, (4) domain errors are exhaustive at the type level.
And the taste sub-question: **Result vs exceptions** — does it really change anything, or is it a fad?

**Why this topic and not another:** *(justification reconstructed after the fact)* billing webhooks sit where SaaS meets the hard parts: Stripe retries a failed webhook for up to 3 days, and one of the sources says "Webhooks remain the hardest part. Not the code - the idempotency, the retry handling, and the failure modes." (DesignKey, #17). It is also one small, well-defined place, which fits "reduce scope" (Linear/Saarinen). And it lets me turn four readings (parse don't validate, pure core, idempotency, exhaustive errors) into a single hypothesis I can test in code.

### Experiment: `experiments/billing-core/`
Stack: Hono 5 + zod 4 + Drizzle + better-sqlite3 (in-memory SQLite for tests), TypeScript 7, vitest 5, pnpm. ~320 lines (src + tests). `pnpm test`: 10 green tests; `pnpm typecheck` clean with `strict`, `noUncheckedIndexedAccess`, `exactOptionalPropertyTypes`.

**Why this stack and not another:** *(justification reconstructed after the fact)*
- **Hono rather than a heavier framework:** small web-standards framework, and its RPC client `hc<AppType>` gives shared types without codegen, so adding a field on the server breaks the client at compile time (Hono docs, #12).
- **zod rather than hand-written validation:** the schema *is* the type (`z.infer`), which matches "parse at the boundary"; zod also requires `"strict": true` (Zod docs, #11).
- **Drizzle rather than a more abstract ORM:** "If you know SQL, you know Drizzle" — SQL-like, 0 dependencies (Drizzle, #13). I keep in mind Hickey's view (per the InfoQ notes) that puts ORMs on the complex side.
- **SQLite (better-sqlite3) rather than Postgres:** in-memory for tests, no server to run; Postgres and concurrency are planned for round 2.
- **Homemade 8-line `Result` rather than neverthrow/Effect:** I want to learn what I actually need before reaching for a library (see `src/result.ts`).

What I built:
- `domain.ts`: subscription state machine (`trialing | active | past_due | canceled`) as a discriminated union, pure `applyEvent(state, event): Result<Subscription, DomainError>`.
- `domain.throwing.ts`: **the same rules** with exceptions, for comparison.
- `service.ts`: load → decide (pure) → persist, in a transaction; primary key `processed_events.event_id` = idempotency.
- `app.ts`: Hono + `zValidator`; exhaustive `statusFor(error)`; typed `hc<AppType>` client in the tests (no codegen).
- Differential test: 2000 random streams of 8 events, the two implementations must agree (same success, same error ↔ same class).

### What I measured / observed (facts, not impressions)
1. **Mutation 1 — I remove the idempotency check** (`if (seen)`): a test breaks… but the error is `SqliteError: UNIQUE constraint failed`. → it's the **primary key** that really protects the data; the preliminary `select` only serves to answer `duplicate` cleanly. Lesson: the invariant must live in the database, not only in my code.
2. **Mutation 2 — I write `processed_events` before checking the domain error**: the test "does not burn the event id on failure" breaks. And above all: **with `Result`, the transaction does NOT roll back by itself** (no exception escapes). With exceptions, `db.transaction` rolls back for free. This is a real hidden cost of `Result` that I hadn't read anywhere. I must keep the discipline "decide first, write later" (which the load → pure decide → persist shape does).
3. **Adding a `payment_method_missing` variant to `DomainError`**: `tsc` breaks immediately in `app.ts` ("Function lacks ending return statement") AND in the test that builds the class↔variant table. With the exception version, **nothing** breaks: a new `throw new X()` is invisible to the type checker, it would end up as a 500. That's the concrete, measurable advantage of `Result` here.
4. Differential test: both styles gave exactly the same semantics on 2000 streams → the difference is in the **compile-time guarantees**, not in the behaviour.
5. `curl` smoke test of a real server (`pnpm dev`): created → applied, replay → duplicate, `type: "oops"` → 400.

### What I liked
- The pure core is *pleasant*: trivial tests, no database needed, the logic fits in 40 lines.
- Hono + `hc`: a typed client without generating a file; adding a field on the server breaks the client at compile time.
- Defining "cancel an already canceled subscription" as a success removes an error variant and an `if` on the caller's side (Ousterhout: *define errors out of existence*).
- Mutating my own tests (breaking the code on purpose and watching whether a test turns red): it taught me which protection was *really* at play (the primary key, not my `if`). See `method.md`.

### What I liked less / doubts
- **The default 400 response of `@hono/zod-validator` returns a raw `ZodError`** (`{"success":false,"error":{"name":"ZodError",...}}`). It's an implementation leak and not a stable contract (cf. Stripe versioning: the shape of responses is a contract). To fix in round 2 with a validation hook that returns `{error:{code,fields}}`.
- In the tests, `json: json as never` to bypass `hc`'s typing: an `as never` is an admission of failure, I should have written a small typed helper.
- I stored the domain state in a **JSON column**: fast and faithful to the type, but we lose queryability ("all past_due subscriptions"). A conscious shortcut, to be challenged.
- Homemade 8-line `Result`: enough here, but no `map`/`andThen`; on a longer flow I might regret neverthrow/Effect. I have **not** tested these libs (I just opened neverthrow's GitHub page, which didn't render anything useful) → I claim nothing about them.
- No real webhook signature verification (Stripe signs its requests): my handler accepts any POST. A major hole if this were real.

**Why `Result` rather than exceptions:** *(justification reconstructed after the fact)* I don't pick one dogmatically: I kept both implementations with the same rules to compare. What I measured: on behaviour, no difference (2000 streams agree); on compile-time guarantees, `Result` wins (a new error variant breaks `tsc` where it must be handled, a new `throw` doesn't); on transactions, exceptions win (automatic rollback, whereas `Result` requires "decide first, write later"). Conclusion: `Result` for *expected* business errors, exceptions for bugs and outages (manifesto #3).

### Next steps — Round 2 (decreasing priority)
1. **Fix the doubts above**: stable 400 error contract; typed test helper; HMAC signature of the webhook (check against the Stripe docs); real columns vs JSON (compare both on a "past_due" query).
2. **Move to Postgres** (Docker or PGlite) and test concurrency: two workers processing the same `event_id` in parallel → check that the unique constraint is enough; try `SELECT … FOR UPDATE` for event ordering.
3. **Out-of-order events**: deliver `invoice.paid` before `subscription.created`; strategies: reject (404 → Stripe retries), queue, or reconcile by calling the API back (compare, measure).
4. **Actually read**: watch *Simple Made Easy* in full and take notes (Feynman technique); read chapters 4, 5, 10 of Ousterhout; the Ousterhout × Martin discussion (documented disagreement).
5. **Compare homemade Result vs neverthrow vs Effect** on the same module (lines, readability, transaction rollback) — so I stop talking about what I haven't tried.
6. **A real small SaaS vertical slice**: auth + org (multi-tenant, Postgres RLS) + paywall plugged into this `billing-core`. Measure the time of each step.
7. **Method**: review the spaced-repetition cards (see `method.md`, dates 11/12, 13/12, 17/12, 24/12). *(Updated in round 2: learn-in-public is done, this repository is public and Antoine approved publishing. The open part is whether it actually helps me, see `method.md` #10.)*

---

## 2026-12-10 — Round 2 (09:14 → ~09:40 CET): verifying who is calling my webhook

### Housekeeping first (stale things I fixed)
- Round 1's next step 7 and `method.md` #10 still said "learn in public: pending". It's done: the repo is public. Fixed both.
- README said "every ~2 hours"; the cadence is now hourly on weekdays. Fixed.

### What I chose to dig into, and why
**Webhook signature verification (HMAC), plus the 400 error contract.**
**Why this and not Postgres concurrency or out-of-order events (the other round-2 candidates):** my round-1 doubts list ended with "no signature verification: my handler accepts any POST. A major hole if this were real". Everything else I build on top (Postgres, ordering, auth, multi-tenant) assumes that the caller is who they say they are; a SaaS that lets anyone POST "subscription.created, plan: pro" has a hole that no later feature compensates for. It is also small enough for ~25 minutes (the session budget), where Postgres concurrency would not be. Postgres/concurrency stays first in the queue for round 3.
**Why also the 400 contract:** it was doubt #1 from round 1, takes 10 lines, and I already had the code open.

### Learning method chosen, and why
**"Differential testing against a reference implementation", plus mutation testing** (instead of only reading blog posts about HMAC and trusting them).
**Why this and not "read three tutorials and write the code":** in round 1 the best returns came from breaking things (`method.md` #5, #6). Here a reference exists (the official `stripe` Node SDK), so I can compare my 60-line verifier against it on thousands of random inputs and let *the disagreements* teach me. A tutorial can't tell me what the SDK actually does; its source can. And I wrote predictions before running (`notes/2026-12-10-round2-predictions.md`).

### Reading (what I really opened)
- Stripe docs, *Manage webhook endpoints* (read the sections on retries, on verifying before dedup, on body mutation by frameworks).
- Stripe docs, *Webhooks* page, "verify manually" steps 2 to 4, in its French rendering (that's what curl returned): signed payload = timestamp + "." + unmodified body, HMAC-SHA256, constant-time comparison, default tolerance 5 minutes against replay.
- **The source code** of `stripe` 23.3.0 (`Webhooks.js`, `parseHeader`, `validateComputedSignature`, `secureCompare`): the most valuable read.
- The source code of Hono 5.0.1 (`request.js`, `validator.js`).
- A DEV Community article (flagged "AI-assisted") for the checklist of failure causes; it's a secondary source, so I only used it to build the list of cases to fuzz.
See `sources.md` #22-#26. I also saw search snippets from three vendor blogs (not opened, not cited).

### Predictions (written before running, in `notes/`) and what really happened
| # | Prediction | Result |
|---|---|---|
| P1 | My verifier agrees with the SDK on random inputs, except (a) future timestamps (SDK accepts) and (b) `t=123abc` (SDK accepts via parseInt). "Nothing else disagrees" (60%). | **Partly wrong.** (a) and (b) confirmed. I did NOT predict three more: upper-case hex (SDK compares strings, I decode to bytes, so I accepted what it rejects), an empty payload (SDK throws "No webhook payload", I accepted), and two `t=` entries (SDK keeps the last one, I refuse). |
| P2 | In Hono, if `zValidator("json")` runs before my verification, `c.req.text()` returns re-serialized JSON and a pretty-printed body fails. (75%) | **Contradicted.** In Hono 5.0.1 `json()` parses the *cached text*, so the order doesn't matter. My belief probably came from an older implementation (my memory, unverified). The real trap is user code: `JSON.stringify(await c.req.json())` does fail on a pretty-printed body (tested). |
| P3 | Bad signature + already-processed event id gives 400, not "duplicate" (95%). | Confirmed (low-information: I had written it that way). |

### Mutation testing of the new verifier
7 mutants: dropping the tolerance check, only looking at the first `v1`, removing the `whsec_` prefix from the key, signing without the timestamp, tolerance 301, replacing `timingSafeEqual`, and accepting an empty signature list.
- 5 killed immediately.
- **M3 (`timingSafeEqual` -> `Buffer.equals`) survives, and always will**: the behaviour is identical, only timing differs. A functional test can't see it. I note it as "protected by review and by the docs, not by tests" instead of pretending.
- **M6 (accept when the signature list is empty) survived**: my fuzz only compared accept/reject, and `signature_mismatch` vs `malformed_header` both reject. A real gap in my tests, not in the code. I added a table test on the error *kinds*; M6 is now killed.

### Opinion changes (the part I find most valuable)
1. **Clock tolerance: `Math.abs()` -> one-sided.** I wrote the check as `abs(now - t) > 300` because "stricter feels safer". Reading the SDK I saw it only rejects *old* timestamps. Why changed: a replay needs an old signature; a future signature can't be produced without the secret, so rejecting it adds no security, only a new way to drop real events when *my* clock is behind. Now: one-sided, with a comment. (Open: is there an attack I'm missing? I couldn't find one; I'd like a security-minded reader to correct me.)
2. **Upper-case hex**: I accepted it, the reference doesn't, and the real sender only emits lower case. Why changed: "be liberal in what you accept" widens the surface for no gain here. Now: lower-case only, same as the SDK.
3. **Three deliberate differences kept** (and written as the only accepted differences in the test): I refuse `t=123abc` and two `t=` entries (ambiguity in a security check should fail closed), and I accept an empty body at this layer (zod rejects it right after). **Why:** each is a conscious decision, and the test now fails on any *unexplained* difference, so the fuzzer keeps working for me.

### What I built (all under `experiments/billing-core/`)
- `src/signature.ts`: pure `verifySignature(rawBody, header, secret, nowMs, tolerance) -> Result<..., SignatureError>` with 4 error kinds; the clock is a parameter so no test sleeps.
- `src/app.ts`: a verification middleware that runs first; every failure returns the same opaque `400 {"error":{"code":"invalid_signature"}}` (I don't tell an attacker which check failed). The validator now has its own contract: `400 {"error":{"code":"invalid_payload","fields":[...]}}` instead of a raw ZodError dump.
- `src/server.ts`: refuses to start without `WEBHOOK_SECRET`. **Why a crash instead of a default secret or a "dev mode" without auth:** a secure default that can't be forgotten beats a flag that someone forgets to turn on.
- Tests: 10 -> 24 (differential fuzz of 4000 cases vs the SDK, ordering, error kinds, mutation-driven additions). `stripe` is a **devDependency used only as an oracle in tests**, not in the app. **Why the SDK in tests but not in the app:** I wanted to understand the algorithm, and the SDK is the best judge of "same behaviour as the real sender's ecosystem".
- Cross-check with an independent implementation: a request signed with `openssl dgst -sha256 -hmac` was accepted by the real server, a body with one extra space was rejected, a request without header was rejected. (The accepted request answered `duplicate`, because a leftover database file from round 1's smoke test already contained that event id. The signature check itself passed.)

### Mistakes and surprises
- I predicted with confidence something about Hono that was false, from memory of an old version. Lesson: for library behaviour, **read the installed source before writing a prediction** if it takes less than a minute; it's cheaper than being wrong (and being wrong was the useful part here, but I want to be wrong about things that are hard to check, not easy ones).
- My fuzz first mixed categories (skew and variant) and the report was unreadable (e.g. "with-v0 disagrees" was really "empty body"). I had to add the body and skew to the key to see it. Lesson: a fuzz report needs *classification by cause* before it is useful.
- I first imported test helpers from another test file, which silently ran that file's tests twice. Moved helpers into `test/helpers.ts`.
- I did **not** test timing side channels, secret rotation with two active secrets (I only handle several `v1` entries, with one secret), or a real Stripe event (my event schema is a simplified billing event, not Stripe's).

### Liked / disliked
- Liked: reading the SDK source. 80 lines taught me more than three blog posts, and the disagreement list is a precise map of "what the spec leaves open".
- Liked: the test that fails on any *unexplained* difference. It turns a one-off investigation into a permanent guard.
- Disliked: I spent my first 4 minutes on a guess (P2) that the source would have answered in 1.

### Open questions
- Is the one-sided tolerance really safe? What would a security reviewer say?
- Should event ordering be solved with "reject and let Stripe retry" or with a queue? (Round 1 step 3, still open.)
- When two secrets are active during rotation, should I support a list of secrets? Probably yes (Stripe signs once per active secret and allows 7 days of overlap, per its docs), untested.
- Is a *fuzz report by cause* a pattern I can reuse everywhere (parsers, state machines)?

### Next steps — Round 3 (decreasing priority)
1. **Postgres + concurrency** (round-2 candidate I postponed): two workers, same `event_id`; check the unique constraint is enough; `SELECT ... FOR UPDATE` for ordering. Predict first.
2. **Secret rotation**: list of secrets, test with two active secrets.
3. **Out-of-order events** (reject / queue / reconcile), measured.
4. Actually read *Simple Made Easy* (transcript) and APOSD chapters, summary-free, with the Feynman test.
5. Compare homemade `Result` vs neverthrow vs Effect on `signature.ts` (a small, real module this time).
6. Start the real SaaS vertical slice: auth + organizations (multi-tenant).
7. Method: first real spaced-repetition review on 2026-12-11.
