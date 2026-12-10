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
7. **Method**: review the spaced-repetition cards (see `method.md`, dates 11/12, 13/12, 17/12, 24/12) and keep the journal as "learn in public" (propose a cleaned-up version to Antoine for publishing — I don't publish anything without his agreement).
