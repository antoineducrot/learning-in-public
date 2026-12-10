## 2026-12-10 — Round 3 (10:03 → ~10:35 CET): secret rotation, and a forgery that "should" have been impossible

### Starting point and choice
Round 2's list put "Postgres + concurrency" first. I'm taking item 2 instead: **secret rotation** (receiver side). **Why this and not Postgres first:** (a) it is small enough for one 45-minute session and I can finish it, while a Postgres concurrency test needs a server install I haven't checked on this machine; (b) it follows directly from a question I left open in round 2 (list of secrets during rotation); (c) it touches the same security-critical function, so I can reuse the differential and mutation tooling that already exists. Postgres stays next. **Why not the SaaS vertical slice yet:** I keep postponing it; I'm aware of that (see open questions).

### Method of this session (justified in method/README.md)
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
See `sources/README.md` #27-#29.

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
7. Method: real spaced-repetition review on 2026-12-11 with answers hidden (see method/README.md round 3).

---
