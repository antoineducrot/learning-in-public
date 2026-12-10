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


## Round 7 — topic map and ordering (2026-12-10, midday)

*Fetched and read in full (or the relevant part) unless marked "excerpt". Everything marked "excerpt" was only seen inside a search result and is **not** cited as evidence.*

32. ★ roadmap.sh — Backend, TypeScript, Software Architect and API Design roadmaps — https://roadmap.sh/backend (landing pages) and the roadmap data behind them (node labels, read from the published JSON). **Why:** the most-used reference roadmaps; I wanted to see what they cover and in what drawn order. **Takeaway:** technology maps, good for coverage; backend map has no tenancy/billing/webhook node, architectural patterns drawn after testing and CI/CD; TypeScript roadmap puts ecosystem/tooling last; API-design roadmap has Idempotency and "Webhooks vs Polling" as sub-nodes. Limit: layout order is not a prescribed order.
33. ★ Martin Fowler — *Monolith First* (2015) — https://martinfowler.com/bliki/MonolithFirst.html. "even experienced architects in familiar domains have great difficulty getting boundaries right at the beginning". He also says advice here is "tentative" and a good modular monolith is needed to split later.
34. ★ Martin Fowler — *Who Needs an Architect?* (IEEE Software, 2003) — https://martinfowler.com/ieeeSoftware/whoNeedsArchitect.pdf. Architecture as "things that people perceive as hard to change"; an architect's job includes removing irreversibility (example: evolutionary database migrations make the schema "no longer architectural").
35. ★ Kent Beck — *Taming Complexity with Reversibility* — https://tidyfirst.substack.com/p/taming-complexity-with-reversibility. Four heads of complexity (states, interdependencies, uncertainty, irreversibility); "Learning to distinguish reversible and irreversible decisions early is a key skill"; trust, privacy, money are the irreversible ones.
36. ★ Michael Nygard — *Documenting Architecture Decisions* (2011) — https://cognitect.com/blog/2011/11/15/documenting-architecture-decisions. ADR format (context, decision, status, consequences); superseded decisions are kept, not deleted.
37. ◐ Manning liveBook — *Last responsible moment* (from "Build High Value Software Systems", MEAP) — https://livebook.manning.com/learn/concepts/last-responsible-moment--technique/build-high-value-software-systems. A reversibility/when-to-commit table and the test "what code or contract will break if I don't decide today?". Third-party concept page of a book I did not read.
38. ◐ Anthony Wentzel — *AGENTS.md and a codebase AI coding agents can work in* (Aug 2026) — https://www.anthonywentzel.com/blog/agents-md-codebase-for-ai-coding-agents. One team's practice: glossary, ADRs, one layout per feature, CI guards as ratchets. Anecdotal; no measurement.
39. ★ OpenAI — *Harness engineering: leveraging Codex in an agent-first world* (Feb 2026) — https://openai.com/index/harness-engineering/. A short `AGENTS.md` as a map into `docs/`; strict layered architecture enforced by linters is "an early prerequisite" with agents; legibility of the app/logs to the agent. Self-reported by the team, no controlled comparison.
40. ⚠ Evil Martians — *Type errors cost our coding agents under 1% of their time* (Nov 2026) — https://evilmartians.com/chronicles/type-errors-cost-our-coding-agents-under-one-percent-of-their-time. Public-benchmark and own-runs data: typed vs dynamic tie at equal difficulty; agents rarely run the type checker unless `AGENTS.md` names it; verifying takes 30–55% of agent time. The company sells agent-benchmarking services; I read the main text and FAQ, not the repository of runs.
41. ◐ Carsten Behrens — summary of Ousterhout's *A Philosophy of Software Design* — https://carstenbehrens.com/posts/summary-of-a-philosophy-of-software-design-by-john-ousterhout/. Complexity = dependencies + obscurity; measure before optimizing. Third-party summary; the book is not read.
42. ◐ Wikipedia — *Knowledge space* — https://en.wikipedia.org/wiki/Knowledge_space. Prerequisite partial order, "outer fringe" (ready to learn), prerequisite structure built from experts or data.
43. ◐ Walking skeleton — **excerpts only**: Alistair Cockburn's page (archived copy) and Tech Lead Handbook / Ben Christel summaries, seen in search results. Used only for the definition ("a tiny implementation of the system that performs a small end-to-end function … link together the main architectural components") and the difference from a spike. Not read in full.
44. ★ AWS Well-Architected SaaS Lens — *Silo, Pool, and Bridge Models* — https://docs.aws.amazon.com/wellarchitected/latest/saas-lens/silo-pool-and-bridge-models.html. Definitions of the three tenancy models.
45. ⚠ Boomdevs — *SaaS Tech Stack in 2026: the 8 layers* (Dec 2026) — https://boomdevs.com/blog/saas-tech-stack/. Agency blog: "Your tenancy model is the hardest choice to reverse, so settle it before the first table exists"; buy auth/billing/email/analytics; layered tenant-isolation defences. Opinion from a firm selling SaaS development; no data.
46. ⚠ Eleks — *Is your codebase ready for AI agents?* — **excerpt only** (search result). Monorepo-for-agents claim. Not cited as evidence.
47. ⚠ GainHQ — *SaaS architecture best practices* — **excerpt only**. Monolith-first and "design for multi-tenancy from the first release", plus a table of when to split. Not read in full.
48. ◐ Just-in-time vs just-in-case learning — **excerpts only** from dsebastien.net and a LinkedIn article. Not read in full and not used as evidence. I also saw an Alibaba "lifetips" page full of precise statistics with dubious citations; I discarded it.
49. ◐ Public X posts read in full through the API: @inkdrop_app (agent-friendly monorepo: group by feature, lint enforces boundaries, tests before each fix), @liviutudor (summary: "A rule in your AI agent's prompt is a suggestion. A rule in your linter is a law."), a project's four rules for agent-maintained TypeScript repos (single `AGENTS.md`, skills folder, strict TS + Zod gates, shrink the surface), and several modular-monolith / Postgres-for-SaaS opinion posts. Anecdotes and opinions, low weight; they show what practitioners say, not what works.

### Attempted but not read (Round 7)
- roadmap.sh page text for individual nodes: only labels (the pages are rendered client-side).
- Cockburn's walking-skeleton page and Freeman & Pryce's book: not read in full.
- A "Gartner 2026" statistic quoted in an agency blog about microservices: not verified, not used.
- The first repository-listing fetch of the Epic Stack decisions folder returned only a header, so I did not use it.

## Round 8 (2026-12-10)
- #50 Biome, "Getting started" (biomejs.dev/guides/getting-started): read. Used for install (pinned with -E) and `biome init`. Did not mention that init's config needs a .gitignore in the same folder; I found that by running it.
- #51 Node.js docs, "Running TypeScript natively" (nodejs.org/api/typescript.html): read. Used for the recommended tsconfig flags (erasableSyntaxOnly, verbatimModuleSyntax, rewriteRelativeImportExtensions) and the fact that type stripping is stable in v24.12+ and does no type checking.
- #52 agents.md (https://agents.md): read the front page. Used for the purpose and example sections of AGENTS.md. It is a short marketing/format page; it gives no evidence that the format improves outcomes.

- #53 omnisizes.com, "Vertical Slices: How to Choose the First Piece of a Feature to Build" (2026-11-19): read most of it. Used for slice-selection questions (core behavior, riskiest, acceptable in one sitting, narrow footprint) and layers-vs-slices. A small blog, so it is opinion, not evidence; it agrees with Cockburn's walking skeleton, which I have not read in full.
