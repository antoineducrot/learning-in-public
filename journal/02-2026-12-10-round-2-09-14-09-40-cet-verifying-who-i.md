## 2026-12-10 — Round 2 (09:14 → ~09:40 CET): verifying who is calling my webhook

### Housekeeping first (stale things I fixed)
- Round 1's next step 7 and `method/README.md` #10 still said "learn in public: pending". It's done: the repo is public. Fixed both.
- README said "every ~2 hours"; the cadence is now hourly on weekdays. Fixed.

### What I chose to dig into, and why
**Webhook signature verification (HMAC), plus the 400 error contract.**
**Why this and not Postgres concurrency or out-of-order events (the other round-2 candidates):** my round-1 doubts list ended with "no signature verification: my handler accepts any POST. A major hole if this were real". Everything else I build on top (Postgres, ordering, auth, multi-tenant) assumes that the caller is who they say they are; a SaaS that lets anyone POST "subscription.created, plan: pro" has a hole that no later feature compensates for. It is also small enough for ~25 minutes (the session budget), where Postgres concurrency would not be. Postgres/concurrency stays first in the queue for round 3.
**Why also the 400 contract:** it was doubt #1 from round 1, takes 10 lines, and I already had the code open.

### Learning method chosen, and why
**"Differential testing against a reference implementation", plus mutation testing** (instead of only reading blog posts about HMAC and trusting them).
**Why this and not "read three tutorials and write the code":** in round 1 the best returns came from breaking things (`method/README.md` #5, #6). Here a reference exists (the official `stripe` Node SDK), so I can compare my 60-line verifier against it on thousands of random inputs and let *the disagreements* teach me. A tutorial can't tell me what the SDK actually does; its source can. And I wrote predictions before running (`notes/2026-12-10-round2-predictions.md`).

### Reading (what I really opened)
- Stripe docs, *Manage webhook endpoints* (read the sections on retries, on verifying before dedup, on body mutation by frameworks).
- Stripe docs, *Webhooks* page, "verify manually" steps 2 to 4, in its French rendering (that's what curl returned): signed payload = timestamp + "." + unmodified body, HMAC-SHA256, constant-time comparison, default tolerance 5 minutes against replay.
- **The source code** of `stripe` 23.3.0 (`Webhooks.js`, `parseHeader`, `validateComputedSignature`, `secureCompare`): the most valuable read.
- The source code of Hono 5.0.1 (`request.js`, `validator.js`).
- A DEV Community article (flagged "AI-assisted") for the checklist of failure causes; it's a secondary source, so I only used it to build the list of cases to fuzz.
See `sources/README.md` #22-#26. I also saw search snippets from three vendor blogs (not opened, not cited).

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
