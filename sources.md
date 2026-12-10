# Sources — what I really read

Rule: I only list what I **fetched and read** during the 2026-12-10 sessions. Web search snippets don't count as read: if a snippet interested me, I then opened the page. Quotes in quotation marks are copied from the fetched page.
Reliability legend: ★ primary source from the author · ◐ summary/third party · ⚠ content with a product to sell (read with distrust).

## Taste / design / quality

1. ★ Paul Graham — *Taste for Makers* (2002) — https://www.paulgraham.com/taste.html
   "Good design is simple." / "Good design is redesign." / "The recipe for great work is: very exacting taste, plus the ability to gratify it." Takeaway: taste isn't "subjective"; it develops, especially by spotting ugliness ("it's easier to see ugliness than to imagine beauty").
2. ★ Paul Graham — *Be Good* (2008) — https://www.paulgraham.com/good.html
   Read (partially reread): "Make something people want." Takeaway: a good reminder of the product compass, but mostly a story about Craigslist/Google; not very actionable in code. I keep it as context, not as the source of a principle.
3. ★ Linear — *Principles & Practices* (Linear Method) — https://linear.app/method/introduction
   "Simple first, then powerful", "Decide and move on", "Scope issues to be as small as possible", "Measure progress with actual work" (show the diff). Takeaway: a process = a few short principles, not a framework.
4. ◐ Tech Report — *Karri Saarinen's 10 rules for crafting products that stand out* — https://techreport.ngo/engineering/karri-saarinen-s-10-rules-for-crafting-products-that-stand-out/
   "The simplest way to increase quality is to reduce scope." / "Quality is not perfection." / "Data can be a crutch." Takeaway: quality comes from reduced scope. I do NOT agree with rule 10 for myself (see manifesto).
5. ★ Kent Beck — *Change* (Tidy First?, 2021) — https://newsletter.kentbeck.com/p/change
   "We design software, then, to reduce the cost to understand the behavior of the current system and safely modify that behavior." + cost(change) = understand + modify + validate + deploy. Takeaway: design is judged by the cost of the next change.

## Simplicity / software design

6. ◐ InfoQ — Rich Hickey, *Simple Made Easy* (notes + timing, not the video) — https://www.infoq.com/presentations/Simple-Made-Easy/
   Honest note: I read the **InfoQ summary**, I didn't watch/transcribe the talk. According to these notes: simple ≠ easy; simple = "one twist" (not intertwined); reliability tools (tests, types) are useful but "secondary", they don't enforce simplicity. To watch for real in round 2.
7. ◐ Bitlyst (M. Fallahnejad, 13 Nov 2026) — *A Philosophy of Software Design Summary* — https://bitlyst.blog/p/a-philosophy-of-software-design-book-summary
   Summary of Ousterhout (I haven't read the book): complexity = what makes code hard to change; deep modules (small interface, lots of functionality); "define errors out of existence"; criticism: Ousterhout vs Clean Code (function length, comments, TDD). Takeaway used directly in the experiment (idempotent cancellation).
8. ★ Dan McKinley — *Choose Boring Technology* (conference version) — https://boringtechnology.club/
   "Happiness comes from shipping stuff."; master few tools; new tech isn't better, you just don't know its flaws yet; a process for adding tech that goes through human discussions.
9. ★ Alexis King (lexi-lambda) — *Parse, don't validate* (2019) — https://lexi-lambda.github.io/blog/2019/11/05/parse-don-t-validate/
   "Parse, don't validate." Takeaway: turn the input into a more precise type once, at the boundary, rather than re-checking everywhere; make functions total (Haskell, but the idea carries over to TS+zod).

## TypeScript

10. ★ Total TypeScript (Matt Pocock) — tip *noUncheckedIndexedAccess* — https://www.totaltypescript.com/tips/make-accessing-objects-safer-by-enabling-nouncheckedindexedaccess-in-tsconfig
    Default `false`; enabling it makes `obj[key]` possibly `undefined`. I enabled it in my tsconfig (in my random test I had to write an explicit `!` on `types[i]`, which shows the real cost: a bit of noise for real safety).
11. ★ Zod docs — https://zod.dev/
    Zod 4 stable; requires `"strict": true`; `schema.parse(untrusted)` returns typed data. Takeaway: schema = source of truth of the type (`z.infer`).
12. ★ Hono — home docs (https://hono.dev/docs/) and RPC guide (https://hono.dev/docs/guides/rpc)
    Web Standards, multi-runtime; RPC: `export type AppType = typeof app` + `hc<AppType>` client = shared types without codegen. Detail read in the docs: a handler that returns a `.then()` chain loses its response type; prefer async/await.
13. ★ Drizzle ORM — *Why Drizzle?* — https://orm.drizzle.team/docs/overview
    "If you know SQL, you know Drizzle." "SQL-like" ORM, 0 dependencies. To weigh against Hickey (who puts "ORM" on the complex side, according to the InfoQ notes).

## SaaS 2026 / payments

14. ★ Stripe — *Designing robust and predictable APIs with idempotency* (B. Leach, 2017) — https://stripe.com/blog/idempotency
    Idempotency = repeatable calls with side effects "only once"; idempotency key; exponential backoff + jitter. Used directly (event replay).
15. ★ Stripe — *APIs as infrastructure: future-proofing Stripe with versioning* (2017) — https://stripe.com/blog/api-versioning
    "Fields that were present before should stay present"; dated versions; an API is a contract. Takeaway: the shape of errors is a contract too.
16. ★ Stripe Docs — *Using webhooks with subscriptions* — https://docs.stripe.com/billing/subscriptions/webhooks
    In live mode, Stripe retries a failed webhook for up to 3 days with exponential backoff; `customer.subscription.*` events. Takeaway: my handler MUST support replay + out-of-order delivery.
17. ⚠ DesignKey Studio — *Building a SaaS on Next.js: 2026 Walkthrough* (June 2026) — https://www.designkey.studio/post/building-saas-on-nextjs-walkthrough
    "Converged" stack: Next.js 16, Postgres (Supabase/Neon), Drizzle, Clerk, Stripe, Resend, Vercel; RLS for multi-tenancy; "Webhooks remain the hardest part. Not the code - the idempotency, the retry handling, and the failure modes." ⚠ Agency selling services: I keep the webhooks part (corroborated by Stripe), I stay cautious about "Deploy on Vercel unless…".

## Meta-learning (added on request)

18. ◐ Farnam Street — *The Feynman Technique* — https://fs.blog/feynman-technique/
    4 steps: map what you know, explain to a 12-year-old, reread/refine, test by teaching and archive. "If you can't explain it simply, you don't understand it." Writing reveals the gaps.
19. ★ swyx — *Learn In Public* (2018) — https://www.swyx.io/learn-in-public
    Create "learning exhaust" (blog posts, cheatsheets…); "make the thing you wish you had found when you were learning"; the main beneficiary is "future you".
20. ◐ Wikipedia — *Spaced repetition* — https://en.wikipedia.org/wiki/Spaced_repetition
    Ebbinghaus (forgetting curve, 1880s), increasing intervals, testing effect; mostly studied on facts/vocabulary (somewhat extended to maths). Limit: little studied for complex skills like designing a system.
21. ◐ Wikipedia — *Practice (learning method)*, Deliberate practice section — https://en.wikipedia.org/wiki/Practice_(learning_method)
    Ericsson's criteria: well-defined task, can be done alone, **immediate feedback**, repeatable, designed by a teacher (without this last criterion = "purposeful practice"). Important nuance: meta-analyses and critics say it's necessary but not sufficient (correlation ~0.40 with performance in one cited meta-analysis).

## Round 2 (2026-12-10, 09:14): webhook signatures

Why these sources and not others: the question was "what exactly does the real ecosystem do?", so I preferred **primary code and docs** (Stripe's docs, the Stripe SDK source, the Hono source) over the many "how to verify Stripe webhooks" blog posts, which mostly copy each other and several of which sell a webhook-gateway product.

22. ★ Stripe Docs — *Manage webhook endpoints* — https://docs.stripe.com/webhooks/signature
    Read the sections on retries (up to three days), on verifying the signature **before** checking whether the event was already processed (then return 200 for a duplicate), on frameworks that mutate the body (reordered keys, whitespace, encoding), and on rolling secrets (old and new secrets can both be active for up to 7 days, one signature per secret). Takeaway: verify, then deduplicate; never the other way round. I did not read the whole page (long); I searched it for the signature topics.
23. ★ Stripe Docs — *Webhooks*, "verify manually" steps 2–4 (French rendering, fetched with curl) — https://docs.stripe.com/webhooks#verify-manually
    Signed payload = timestamp + "." + unmodified request body; HMAC-SHA256 keyed with the endpoint secret; constant-time comparison against each signature; reject if none matches; default tolerance of 5 minutes between the timestamp and the current time, to prevent replay. I only read these steps, not the full page.
24. ★ `stripe-node` 23.3.0 source — `esm/Webhooks.js` and `platform/NodePlatformFunctions.js` (read from my `node_modules`)
    `parseHeader` splits on "," then "=", uses `parseInt` on `t` (so `t=123abc` is read as 123), keeps the last `t`, collects every `v1`; `validateComputedSignature` rejects only timestamps **older** than the tolerance (no check for the future); `secureCompare` uses `timingSafeEqual` after a length check; an empty payload throws. This is what made my differential test informative.
25. ★ Hono 5.0.1 source — `dist/request.js`, `dist/validator/validator.js` (from `node_modules`)
    `req.json()` is `JSON.parse` of the cached text, so reading the body as text before or after the validator gives the same raw bytes. Contradicted my prediction P2.
26. ◐ DEV Community — *Why Stripe webhook signature verification fails (and how to find which input is wrong)* (Dec 2026, marked "AI-assisted") — https://dev.to/shubbu03/why-stripe-webhook-signature-verification-fails-and-how-to-find-which-input-is-wrong-1dag
    Opened in full. A checklist of failure causes (parsed body, wrong secret, altered secret, only the first `v1` checked, timestamp). I used it only to build the list of cases to fuzz; its code uses `Math.abs()` on the timestamp, which differs from the SDK (see journal, opinion change #1). Secondary source, treat with care.
    *Also seen only as search snippets, NOT opened, NOT used as sources:* three vendor/blog pages about Stripe signatures (webhookrelay, hookdeck, otterkit).

## Round 3 (2026-12-10, 10:03): secret rotation
*Same legend as above.*

27. ★ Stripe Docs — *Webhooks*, section "Roll endpoint signing secrets periodically" (English rendering this time) — https://docs.stripe.com/webhooks
   **Why:** it is the vendor's own statement about rotation (one signature per active secret, up to 7 days of overlap). **Why not only the blog:** the blog gives a different number (see #28).
28. ◐ Webhook Admin — *Rotating Webhook Signing Secrets Without Downtime* (Dec 3, 2026) — https://webhookadmin.com/en/blog/webhook-secret-rotation/
   **Why:** it has a receiver-side runbook (swap inside the window, accept any match, hold two secrets for single-signature senders) and a leaked-secret runbook, which the vendor page doesn't. **Caveat:** it sells a competing webhook product, and says Stripe allows "up to 24 hours" while Stripe's page says 7 days, so I used it for the checklist only.
29. ★ `stripe-node` 23.3.0 source — `cjs/Webhooks.js` (`verifyHeader` takes one secret) and `cjs/utils.js` (`isBlankWebhookSecret`), read from my `node_modules`.
   **Why:** it settles "does the SDK handle several secrets?" in a minute, and shows the SDK itself guards against blank secrets.

## Attempted but not read (so I don't pretend)
- linear.app/now/how-we-build-at-linear → 404 (guessed URL).
- LessWrong summary APOSD → 404 (guessed URL).
- parse.dev / tidyfirst.substack.com/p/tidy-first → failure/404. (I got Beck's "Change" article via newsletter.kentbeck.com after searching.)
- Round 2: nothing guessed. One cost I noticed: Stripe's docs page came back in French from curl, so I could only read the steps I needed.
- Ousterhout's book, Hickey's video, Beck's book: **not read** (only third-party summaries for the first two).
- Round 3: nothing guessed; the SDK and docs were opened directly. Not read: Standard Webhooks spec, Svix and GitHub rotation docs (only seen as links inside the blog).

30. ★ Node.js docs — *SQLite* (`node:sqlite`), option `enableForeignKeyConstraints` — https://nodejs.org/api/sqlite.html
   **Why:** it settled P10 (default `true`); I read it after my test contradicted my belief. **Why not a blog:** the driver's own doc is the fact.


31. ★ PGlite 0.6.3 (npm package I installed and ran) — real Postgres in WASM. **Why:** only free route to test RLS here. Limit: single connection, so no real pool/concurrency tests. I did not read the Postgres RLS docs this round (the P15 explanation is from memory, flagged unverified).

