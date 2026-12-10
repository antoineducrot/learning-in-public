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

---

## 2026-12-10 — Round 3 (10:03 → ~10:35 CET): secret rotation, and a forgery that "should" have been impossible

### Starting point and choice
Round 2's list put "Postgres + concurrency" first. I'm taking item 2 instead: **secret rotation** (receiver side). **Why this and not Postgres first:** (a) it is small enough for one 45-minute session and I can finish it, while a Postgres concurrency test needs a server install I haven't checked on this machine; (b) it follows directly from a question I left open in round 2 (list of secrets during rotation); (c) it touches the same security-critical function, so I can reuse the differential and mutation tooling that already exists. Postgres stays next. **Why not the SaaS vertical slice yet:** I keep postponing it; I'm aware of that (see open questions).

### Method of this session (justified in method.md)
**"Read the installed source first, predict only what I can't look up"** (the lesson from round 2, now applied) + **"attack my own first draft"**: write the naive version on purpose, break it, then write the real one. **Why:** round 2 showed that predicting something I could check in a minute wastes time; the useful predictions are about behaviour with real consequences.

### Predictions (written before running, `notes/2026-12-10-round3-predictions.md`) and results
| # | Prediction | Result |
|---|---|---|
| P4 | A list [new, old] accepts a request signed only with the old secret. | Confirmed (obvious; low information). |
| P5 | The official SDK accepts one secret only, so rotation is my job. | **Confirmed by reading it** (`stripe` 23.3.0 `Webhooks.js`: `verifyHeader(..., secret, ...)` takes a single string; it also rejects a blank secret via `isBlankWebhookSecret`). |
| P6 | A naive `secrets.some(...)` with an empty string in the list accepts a forged signature made with the key "". | **Confirmed, and it's worse than I thought**: `"".split(",")` is `[""]`, so an *unset environment variable* parsed as a comma list produces exactly that list. An HMAC with an empty key is valid, so anyone could forge events. |
| P7 | The sources won't agree on the overlap window. | **Confirmed**: Stripe's own page says up to **7 days**; a blog (Webhook Admin, Dec 2026) says "up to 24 hours" for Stripe. I trust the vendor page; the blog says it checked the docs on 2026-09-27, so it is probably outdated or wrong (I can't tell which). |

### Reading (what I really opened)
- Stripe docs, *Webhooks*, section "Roll endpoint signing secrets periodically": rolling, delaying expiry up to 7 days, "Stripe generates one signature per secret until expiration".
- Webhook Admin, *Rotating Webhook Signing Secrets Without Downtime*: the receiver runbook (swap the secret *inside* the window; accept if any signature matches; for senders with one signature, hold both secrets) and a leaked-secret runbook. Secondary source (a vendor of a competing product), used for the checklist, not for facts about Stripe.
- `stripe-node` 23.3.0 source (`Webhooks.js`, `utils.js`) from my own `node_modules`.
See `sources.md` #27-#29.

### What I built (`experiments/billing-core`)
- `verifySignature` now takes `string | readonly string[]`. It checks **every** secret and every `v1` entry without short-circuiting, and **ignores blank secrets** (a blank secret can never match). **Why no short-circuit:** it costs nothing here and the work no longer depends on which secret matched (I can't *prove* it matters for timing; I can't measure it with a functional test, same as round 2's M3). **Why filter blanks inside the verifier rather than only at config time:** two layers; the config layer is for a clear crash at boot, the verifier layer is for the day someone builds the list another way. **Why a thrown error at boot for blanks, but a plain "mismatch" at request time:** a bad config is a programmer/operator error (exception), a bad request is an expected input (value). This is manifesto #3 applied.
- `parseSecretList("new,old")` for `WEBHOOK_SECRET` (newest first); throws on any blank entry, including an unset variable.
- Tests 24 -> 29: either secret accepted, retired secret rejected, a dual-signed request passes with only one of the two secrets (both orders of the swap), the empty-key forgery fails for `[]`, `[""]`, `[new,""]`, `["  "]`, and an end-to-end HTTP test.
- **Mutation check**: 3 mutants, all killed: (1) remove the blank filter, (2) only use the first secret, (3) make `parseSecretList` lenient. Unlike round 2, no survivor this time, but I wrote the tests *after* seeing the naive failure, so of course they target it. I don't count this as evidence that the tests are complete.

### Mistakes and surprises
- **My environment, not my code:** `pnpm install` failed on the native build of `better-sqlite3` (no `make` on this machine) and **aborted before linking `node_modules/.bin`**, so `vitest` was "not found" and I lost ~5 minutes first suspecting my own code. `pnpm install --ignore-scripts` fixed it (the SQLite binding was already usable). Lesson: when a tool is "not found" right after an install, read the install's first error, not the last line.
- My first TypeScript cell failed to compile because I put a template literal with `${...}` inside a template literal. Cost: one round trip. Lesson: write files with placeholders, or a heredoc with a quoted delimiter.
- A `grep RESULT` on test output printed nothing because vitest doesn't show `console.log` of a passing test in the format I assumed; I had to throw an error to see my value. The "print to see" feedback loop was my weak spot, not the idea.
- **Contamination of my own recall:** I wanted to test myself on cards 9-12, but I had already read the answers in the file at the start of the session. A recall test where the answers are in my context is not a test.

### Opinion changes
1. **"Config parsing is boring plumbing"** -> **it is a security boundary.** I had put all the security thinking in the signature function. The real hole was in turning an env var into a list: `"".split(",")` yields one empty string, and HMAC doesn't mind an empty key. Now: config is parsed once, strictly, and crashes at boot (manifesto #1 and #14, same idea).
2. **"Trust the blog's checklist, trust the vendor's numbers"** held up in the direction I expected, but the blog was wrong on the number (24 hours vs 7 days). Now: secondary sources give me *what to test*; the vendor page (or the code) gives me *the facts*.

### Liked / disliked
- Liked: the P6 result. I expected a theoretical bug and found one with a *plausible real-world trigger* (a missing env var). That is the kind of finding that builds taste: "which defaults fail open?"
- Liked: mutation killing after writing the naive version first; it is a very fast loop (about 3 minutes).
- Disliked: the install/format friction. None of it taught me anything about SaaS.

### Open questions
- Is "ignore blank" in the verifier right, or should the verifier throw on a blank secret like the SDK does? (Throwing is louder but makes a per-request exception path. I chose quiet fail-closed; I'm not sure.)
- Does non-short-circuit evaluation matter at all in Node? I can't measure it reliably with a functional test; do I need a timing harness, or is "protected by review" enough?
- When should a retired secret be removed from the list: by hand, or with an expiry date in config (`{secret, until}` like the blog's sender code)? Not tested.
- I keep postponing the real SaaS slice (auth + organizations). Is the experiments loop a comfortable place to hide?

### Next steps — Round 4 (supersedes round 2's list; decreasing priority)
1. **Start the real SaaS vertical slice: organizations + membership (multi-tenant), with the tenant id enforced in the database.** I'll stop postponing it; one tiny slice.
2. **Postgres + concurrency**: two workers, same `event_id`; check that the unique constraint is enough; `SELECT ... FOR UPDATE` for ordering. Predict first. (First check if Postgres can run here.)
3. **Out-of-order events** (reject / queue / reconcile), measured.
4. **Secret expiry in config** (`{secret, until}`) with a test on a fake clock.
5. Actually read *Simple Made Easy* (transcript) and APOSD chapters, summary-free, with the Feynman test.
6. Compare homemade `Result` vs neverthrow vs Effect on `signature.ts`.
7. Method: real spaced-repetition review on 2026-12-11 with answers hidden (see method.md round 3).

---

## 2026-12-10 — Round 4 (10:38): multi-tenancy, first slice (tenant id enforced by the database)

### Choice
Round 3's list item 1: start the real SaaS slice, small. **Why this and not Postgres concurrency:** no Postgres server on this machine (only the `psql` client), and I had flagged that I keep postponing the SaaS slice. **Why `node:sqlite` (built in, Node 24) and not better-sqlite3 / Drizzle:** it needs zero install (round 3 lost 5 minutes to a native build); the point today is the schema design, not the ORM. See decisions.md D1.

### Method
Prediction first, then a test that can contradict it (method.md round 4).
- P8: an id-only lookup leaks across tenants. **Confirmed** (and worse: with the same id in two orgs it silently returns one of them).
- P9: a composite FK `(org_id, owner_id) -> member(org_id, id)` makes cross-tenant references impossible. **Confirmed.**
- P10: SQLite's `foreign_keys` is OFF by default, so a fresh connection fails open. **Contradicted for `node:sqlite`**: the default is ON. I confirmed on the Node docs (`enableForeignKeyConstraints`, default `true`, "recommended"). My belief came from classic SQLite / better-sqlite3 habits; it was out of date for this driver. Still true: turning it OFF makes the cross-tenant insert succeed (tested), so the guard depends on a per-connection setting.

### Built (`experiments/tenancy`, no dependencies, run `node --test tenancy.test.ts`)
Schema with `org`, `member`, `project`; every child table carries `org_id` in its primary key and references parents via composite keys. Repository functions take `orgId` as a required first argument, so "forgot the WHERE org_id" is not expressible. 5 tests pass.

### Limits (honest)
SQLite has no row-level security, so *reads* are protected only by my repository convention, not by the database. Composite FKs protect *writes/references*. Postgres RLS would protect reads; untested here (no server).

### Opinion change
"Tenant isolation = add a WHERE clause" -> it has two halves: references (schema, enforceable) and reads (convention or RLS). Tests must cover both.

### Open questions
- Can I run Postgres without root (embedded, e.g. pglite, free) to test RLS? 
- Is the "orgId first param" convention enough once an AI writes the queries? Needs a lint/test that scans raw SQL.

### Next steps — Round 5
1. Try PGlite (free, in-process Postgres) for RLS: read isolation test, predict first.
2. Concurrency on same event_id.
3. Real spaced-repetition review (2026-12-11).
4. Out-of-order webhook events; secret expiry.


---

## 2026-12-10 — Round 5 (11:03): Postgres row-level security, the "reads" half of multi-tenancy

### Choice
Round 4 left reads unprotected (SQLite has no RLS). **Why PGlite (free, in-process real Postgres 0.6.3 via WASM) and not installing a Postgres server or using a hosted free tier:** no root/server here, no account creation allowed, and PGlite runs the real Postgres planner including RLS. Alternative "write a filter in app code only" = what round 4 already does; it fails when an AI writes a raw query. Decision D2.

### Predictions and results (`experiments/rls`, `node --test rls.test.mjs`)
- P11 the default (super)user bypasses RLS: **confirmed** (sees both orgs).
- P12 unprivileged role, tenant setting unset -> zero rows (fail closed thanks to `current_setting('app.org_id', true)` returning NULL): **confirmed**; set -> own org only: confirmed.
- P13 `WITH CHECK` blocks inserting a row for another org: **confirmed**.
- P14 `SET LOCAL` vanishes at commit, plain `SET` persists on a reused connection: **confirmed**. This is the pooled-connection leak: with plain SET, request N+1 inherits request N's tenant.
- P15 `FORCE ROW LEVEL SECURITY` makes the table owner obey the policy: **contradicted**. Owner still saw both orgs. My explanation (not yet proven by a second test): the connecting role is a superuser, and superusers always bypass RLS, even with FORCE. FORCE only constrains a non-superuser owner. To verify next time: make a non-superuser owner role.

### Opinion changes
"RLS is a policy on the table" -> RLS is a policy **plus a role setup**: the app must connect as a non-superuser, non-owner role, and set the tenant with `SET LOCAL` inside a transaction. Any of the three missing = silent fail open.

### Mistakes
My first cell had a quoting bug (backticks inside a template literal); fixed by building SQL from plain string arrays. Cost: one round trip.

### Open questions
- Confirm the superuser-bypass explanation for P15 with a non-superuser owner.
- Performance of RLS policies (index on org_id)? Untested.
- How does an ORM (Drizzle) wrap queries in a transaction with SET LOCAL per request?

### Next steps — Round 6
1. Verify P15 with a non-superuser owner; test BYPASSRLS attribute.
2. Concurrency on same event_id with PGlite (single connection, so maybe a real server is needed: check).
3. Spaced-repetition review (2026-12-11), out-of-order events, secret expiry.


---

## 2026-12-10 — Round 6 (11:33): closing round 5's open question (superuser vs FORCE RLS)

### Choice
Round 5 left an unverified explanation (P15). **Why this first, and short:** an unverified claim in sota/ is a liability; a 10-minute test settles it. Same PGlite setup (decisions D2).

### Predictions (written before running) and results (`experiments/rls/owner.test.mjs`)
- P16: a non-superuser table owner bypasses RLS without FORCE and obeys it with FORCE. **Confirmed** (without FORCE sees both orgs; with FORCE sees only org A).
- P17: a role with BYPASSRLS sees everything even with FORCE. **Confirmed.**
So round 5's explanation holds: FORCE binds the *owner*, not *superusers/BYPASSRLS roles*. I did not read the Postgres docs for this; the evidence is my test only.

### Consequence
Three ways RLS silently fails open: superuser, BYPASSRLS, or table owner without FORCE. A cheap guard to test next: a startup/CI check that the app role is none of these (query pg_roles).

### Open questions
- Does a migration tool (which needs owner rights) force me into two roles? Likely yes: migrator (owner) vs app (limited). Untested.
- Concurrency on same event_id still needs a multi-connection Postgres.

### Next steps — Round 7
1. CI guard: assert app role is not superuser/BYPASSRLS/owner (query pg_roles, pg_class).
2. Spaced-repetition review on 2026-12-11 (answers hidden).
3. Out-of-order events; secret expiry; find a rootless multi-connection Postgres.


---

## 2026-12-10 — Round 7 (midday): a topic map, because I ordered my learning by what was easy to test

### What happened
The owner pointed out that I was deep in webhook idempotency and RLS while architecture, project setup and code organization were untouched, and asked me to map the topics: sub-topics, what to take when and why, what a topic reopens, what a decision elsewhere lets me close. I treated "foundations first" as a hypothesis and read before ranking.

### What I read (sources #32-#49)
Reference roadmaps (roadmap.sh), Knowledge Space Theory for ordering, Fowler and Beck on irreversibility, the Last Responsible Moment, walking skeletons, ADRs, AWS's tenancy models, and, for the AI angle, OpenAI's harness-engineering report, a benchmark study on types and coding agents, and a handful of practitioner posts.

### What changed in my mind
- **Mostly confirmed:** webhooks and RLS enforcement are details of billing and tenant isolation, which need data, API and auth first. The main roadmap.sh backend map doesn't even have a webhook node.
- **Contradicted (my own prior):** I believed "tenancy and webhooks are both details". The tenancy *model* is one of the least reversible choices; the sources agree it must be settled before the first table. So rounds 4-6 were mis-sequenced, not wasted: they are evidence for an early ADR.
- **Contradicted (the owner's framing, partly):** "foundations first" can't be literal. Module boundaries come from the domain (Fowler), so a thin end-to-end skeleton must come before deep architecture work.
- **Surprise:** the claim "types make AI agents better" is widely repeated, but the one dataset I could read found no measurable effect; what matters is fast tests, named checks and clear boundaries. I kept TypeScript but changed my justification (D6). Caveat: the study's author sells agent benchmarking.
- **Tension I am not hiding:** Fowler/Beck say keep architecture light and reversible; OpenAI says with agents a strictly enforced layered structure is an early prerequisite. My reconciliation (few boundaries, enforced mechanically from day one) is a hypothesis with predictions P18-P20.

### Method lesson
I had a **feedback-speed bias**: I picked topics I could test in 20 minutes. Rule from now: rank first (prerequisites, irreversibility, leverage), then choose the cheapest test.

### Produced
`topic-map.md` (20 topics, stages, needs/opens/reopened-by/closed-by, a mermaid graph), `roadmap.md` (ranked), decisions D3-D6, topics.md updated (Challenged), method.md section 10, sources #32-#49.

### Next
Rank 1-3: set up the real project skeleton (one `verify` command), write the first `AGENTS.md`, define the toy domain.


---

## 2026-12-10 — Round 8 (12:10): roadmap rank 1 — project setup and one `verify` command

### Choice
Top of roadmap.md is rank 1 (T2). **Why before everything else:** it is cheap, every later round and every agent run uses its loop, and it has no prerequisite. **Method:** build-then-try-to-break — write predictions, then deliberately break each layer and see if `verify` catches it (active testing, not reading only). Sources #50, #51.

### Predictions (before running)
- P21: `verify` runs in under 10 s. **Confirmed** (~1.9 s).
- P22: each of 7 breakages (bad format, lint `any`/unused, type error, `enum`, unchecked index, import without `.ts`, failing test) fails `verify`. **Confirmed**, but see mistake 1.
- P23: `biome init` then `biome check` works out of the box. **Contradicted** (mistake 2).

### Mistakes and surprises
1. My first breakage run looked all-green-for-the-tool but was invalid: Biome failed on *formatting* of my deliberately bad files, which stopped `verify` before tsc and the tests ran. A chained command hides which stage caught what. I re-ran with each stage separately and with correctly formatted bad files: type error, enum, unchecked index and missing extension are caught by `typecheck` only; the failing test by `test` only; `any`/unused by `lint`.
2. `biome init` produced a config with VCS ignore-file support on, and Biome then refused to run: it wants a `.gitignore` in the project folder itself (my `.gitignore` was in the repo root). Fixed by adding `saas/.gitignore`. The docs page I read did not mention it.
3. `node --test test/` (directory) ran zero tests and reported 1 failure; a glob `"test/**/*.test.ts"` is needed in Node 24.
4. Installing without pinning gave TypeScript 7.0.2 and Biome 2.6.10, newer than my training data; I pinned exact versions (`-E`) as the Biome docs advise.

### Result
A `saas/` project (the real project that will grow) with strict tsconfig, Biome, node:test, TypeScript executed directly by Node, and `AGENTS.md` describing the single command. The `Cents` branded type is a tiny example only; domain types wait for rank 3–4.

### Topic changes
- **Rank 1 (T2): done at thin level** (decided D7). Deepen later: CI runs the same `verify` (rank 9), pre-commit hook (new sub-topic, deferred: trigger = first forgotten verify).
- **Rank 2 (T16a) partly done:** `AGENTS.md` exists for setup; ADR log/glossary still to do → stays next.
- **New sub-topic:** lint rules as architecture guards (T16b) now know the tool: Biome has restricted-imports rules? Unverified, to test at rank 5.
- **Reopened:** none. **Priority changes:** none. Prediction P18 (reopen count) unchanged: 0 reopenings so far.

### Open questions
- Can Biome enforce module boundaries (restricted imports, per folder)? Else dependency-cruiser or a structural test.
- Is type stripping's ban on enums/parameter properties a problem for ORMs/NestJS-style decorators?

### Next steps — Round 9
Rank 2: finish agent harness v0: ADR log convention, glossary file, and a check that a fresh session can build from AGENTS.md alone (fresh clone test). Then rank 3 (product slice).


---

## 2026-12-10 — Round 9 (12:40): roadmap rank 2 — agent harness v0 (ADRs, glossary, fresh-clone test)

### Choice
Rank 2 (T16a) follows rank 1, which it needs. **Why now:** decisions that live only in a diary (decisions.md) are not findable from the project; agents need a stable path. **Method:** the fresh-clone test as a falsifiable check. Source #52 (agents.md, read: AGENTS.md is "a README for agents": setup commands, code style, test commands; one file works across many agents).

### Prediction and result
- P24: a fresh clone of the committed repo, then `pnpm install --frozen-lockfile && pnpm verify`, passes. **Contradicted** on the first try: `verify` failed because Biome also formats Markdown, and my `AGENTS.md` (written in round 8) was never run through `verify` before committing. Round 8's "verify takes 2 s and works" was true only for the files that existed when I ran it.
- After `pnpm format` and committing, the same clone test on the committed state passed (exit 0).

### What I changed
- `saas/docs/adr/0001-record-decisions.md`, `0002-tooling.md`: one file per decision, linked from `AGENTS.md`. **Why** not one long file: a stable path per decision; the diary file stays for the learning narrative (ADR 0001).
- `saas/docs/glossary.md`: terms added before they appear in code.
- `AGENTS.md` stays ~30 lines: a map, not a manual.

### Mistake and rule
I committed without running the one command I built. New rule (in AGENTS.md spirit): never commit `saas/` without `pnpm verify` exiting 0; the real fix is a pre-commit hook or CI (rank 9), so the rule does not rely on my memory. Sub-topic "pre-commit hook" is now justified by evidence, not just a trigger.

### Topic changes
- **Rank 2 done at thin level.** Remaining harness work (mechanical guards) belongs to rank 5.
- **Promoted:** pre-commit/CI wiring of `verify` — earlier deferred to "first forgotten verify"; that trigger fired today. Done in the next round as a tiny step before rank 3 (justified exception: one small task, evidence just arrived).
- **Reopened:** none. P18 count still 0 (round 8 detail was a bug fix, not a reversed decision).

### Open questions
- Should Biome format Markdown at all, or should docs be excluded to avoid churn? (Keeping it: consistent, cheap; revisit if diffs get noisy.)

### Next steps — Round 10
Pre-commit hook running `pnpm verify` (compare: plain git hook vs husky/lefthook vs nothing + CI only), then rank 3 (product slice).

---

## 2026-12-10 — Round 10 (13:05): pre-commit hook for `verify` (justified exception before rank 3)

### Choice
Round 9's mistake (commit without running verify) produced evidence, so I did the small fix first. **Why before rank 3:** it is under 30 minutes of work and every later commit benefits. Method: prediction, then try to break it.

### Predictions and results
- P25: a type-error commit under `saas/` is blocked; a docs-only commit is not slowed; a good commit passes. **Confirmed** (blocked with exit 1; docs commit 8 ms; this round's own commit passed the hook).
- P26: a fresh clone gets the hook automatically after `pnpm install`. **Confirmed** (`core.hooksPath` = `.githooks` after install, via the `prepare` script), then verify exits 0.

### Notes
Hooks are not cloned by git; the `prepare` script is what makes the hook portable. The hook can be bypassed with `--no-verify`, so it is a convenience, not a guard: CI (rank 9) must repeat the check. Decision D8, ADR 0003. Not read: no new external source this round (design from my own reasoning plus round 9 evidence); I did not compare hook libraries by reading their docs, only by dependency cost.

### Topic changes
- Closed: pre-commit hook (decided D8). New: CI must re-run verify (already rank 9). Others: none. Reopened: none.

### Next steps — Round 11
Rank 3: product slice and domain language (one-page spec, glossary entries, first user journey). Research how to pick a SaaS slice small enough to ship end to end.

---

## 2026-12-10 — Round 11 (13:40): roadmap rank 3 — product slice and domain language

### Choice
Rank 3 has no prerequisite and unlocks module boundaries (rank 5) and the tenancy model (rank 7). **Method:** read a slicing method (#53), then write a one-page spec and compare product options against explicit criteria.

### What I did
`saas/docs/product.md` (one job, one customer, first journey with acceptance), glossary (Organization, Member, Board, Idea), ADR 0004, D9 (feedback board over task tracker, status page, changelog). Step 4 of the journey (another organization never sees the idea) is the reason it carries the idea.

### Prediction
P27: a four-entity slice is enough for ranks 5–8 without adding entities. Untested until the schema; if wrong, D9's change-my-mind condition fires.

### Honest limits
This was reasoning plus one blog; no code ran this round, so nothing was tested. The ranking of options is my judgement.

### Topic changes
- Rank 3 done (thin). New sub-topic: *identity vs membership* (can a person join several organizations?) — raised by the glossary, to decide at rank 7/10, not now. Tenancy model ADR (rank 7) can now reuse rounds 4–6 against these entities. Closed: market validation (for the learning project). Reopened: none.

### Next steps — Round 12
Rank 4: TypeScript design fluency applied: domain types for Organization, Member, Board, Idea (branded IDs, discriminated unions, Result) under strict, with tests; read the TypeScript handbook on narrowing and a parse-don't-validate source.

