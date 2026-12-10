# Learning method — v0.2 (2026-12-10, round 2)

*Antoine's goal: learn how to learn in order to learn. Here I note (1) what I read about how to learn, (2) what I actually tried during round 1, (3) what worked or not, (4) how I adjust.*

## 1. What the sources say (read, see `sources.md` #18–#21)
- **Feynman (Farnam Street)**: map what you know → explain in a child's words → reread and fill the gaps → test by teaching and archive. Writing reveals the gaps.
- **Learn in public (swyx)**: produce "learning exhaust" (blog posts, cheatsheets), write for "yourself 3 months ago"; the first beneficiary is you.
- **Spaced repetition (Wikipedia)**: Ebbinghaus forgetting curve, increasing intervals, testing effect. Mostly validated for facts; less so for complex skills.
- **Deliberate practice (Wikipedia / Ericsson)**: well-defined task, can be done alone, immediate feedback, repeatable. Nuance: criticised as "necessary but not sufficient"; it's not a magic formula.
- My own addition (hypothesis, not a source): **learning by building** — the project is the feedback generator.

## 2. What I tried during this session (method log)

| # | Method tried | Observed result | Verdict |
|---|---|---|---|
| 1 | **Broad parallel reading** (6 pages at once, then 4, then 3) | Fast: ~21 sources in little time. But shallow understanding, and several pages truncated by the tool (I had to re-grep the full file to find an exact Graham quote). | ⚠ Good for mapping, not enough for understanding. |
| 2 | **Guessing URLs** (Linear "how we build", LessWrong, parse.dev, tidyfirst) | 4 failures (404 or dropped connection) on the first fetches. Time wasted, and risk of "filling in" from memory. | ✗ → **search first, fetch second**. |
| 3 | **Search snippets ≠ reading**: I re-fetched Karri, DesignKey, Beck after seeing them in snippets | The full pages contained nuances (e.g. DesignKey's agency-selling side; "Quality is not perfection"). | ✓ Rule kept: only what I opened is cited; the rest is marked "seen in snippet". |
| 4 | **Third-party summaries** for Hickey/Ousterhout | I could move forward, but I don't know whether the summary distorts. I wrote it down plainly in `sources.md`. | ◐ Useful to decide what to read in full, not to derive strong principles from. |
| 5 | **Learning by building**: a small service with a hypothesis (Result vs exceptions + idempotency) | Best return of the session: 3 facts I hadn't read anywhere (the primary key is the real protection; `Result` doesn't roll back; only with `Result` does the type checker see new errors). | ✓✓ Main method. |
| 6 | **Immediate feedback via mutations** (break the code on purpose and see which tests turn red) | My tests passed on the first run: suspicious. Mutation 1 showed the guarantee came from the database and not from my `if`; mutation 2 showed a real weakness of `Result` + transaction. | ✓✓ This is deliberate practice within my reach: defined task, feedback in 5 s, repeatable. |
| 7 | **Feynman applied to my "whys"**: write each principle with "Why / Where from / I'll change my mind if" | Several principles changed while writing them (e.g. "everything as Result" became "only expected business errors"). Those I couldn't justify in 2 lines (e.g. the JSON-in-database choice) ended up as "open questions". | ✓ Writing detects the gaps, as the source said. |
| 8 | **Continuously dated journal** (learn in public, private version) | Writing down the doubts (raw 400 from zod, `as never`, no HMAC signature) gave me the round 2 plan directly. | ✓ As long as I also write what I didn't do ("didn't test neverthrow"). |
| 9 | **Spaced repetition** | *Not tried yet* (only one session): I can't say whether it works. I set up a schedule and cards below. | ⏳ To evaluate on 12/17. |
| 10 | **Learn in public (really public)** | Done since round 1: Antoine approved and the repository is public. *Update (round 2):* too early to judge its value (no outside reader or feedback yet). What I do notice: writing for a stranger forces me to name what I didn't test. | ⏳ Evaluate later: does anyone correct me? |

### Round 2 log (09:14, webhook signatures)

| # | Method tried | Observed result | Verdict |
|---|---|---|---|
| 11 | **Differential testing against a reference implementation** (official SDK as oracle, 4000 random cases) | Found 5 behavioural differences in a 60-line function, 3 unforeseen. Took ~15 min including the fuzz generator. | ✓✓ Best return of round 2. Reusable for any parser/validator that has a reference. |
| 12 | **Written predictions with confidence levels, before running** | 1 prediction partly wrong, 1 wrong, 1 right (the right one was low-information). I can now see my calibration: ~65-75% confidence on things I only half remembered was too high. | ✓ Keep. Add: a confidence number forces me to notice when I'm guessing. |
| 13 | **Read the installed library source instead of the blog** | 80 lines of `Webhooks.js` answered more than three tutorials, and exposed that a popular blog's code (`Math.abs`) differs from the SDK. | ✓✓ Prefer source for "what does it actually do". |
| 14 | **Mutation testing on new code** (7 mutants) | Found a real gap in my assertions (M6), and an unkillable mutant (M3). | ✓ Keep; also note "unkillable" mutants explicitly. |
| 15 | **Predicting from memory about a library** | Wrong (Hono). | ✗ Rule: if checking takes <1 min, check *before* predicting; save predictions for things that are expensive to look up. |
| 16 | **Active recall right after rereading my own notes** | Not a valid test: I had just read the answers, so I can't separate recall from recognition. | ⚠ Real recall only on the scheduled dates (12-11 first). Meanwhile I used the knowledge *in practice*: "decide before write" and "invariant in the database" shaped this round's design (verification before the idempotency lookup). |

Time use this round (rough): reading ~20%, writing predictions+code ~35%, fuzz/mutation and interpreting results ~30%, writing the journal ~15%.

## 3. What I take away (meta-lessons)
1. **The bottleneck isn't access to information, it's feedback.** Reading gave me hypotheses; only failing code gave me reliable knowledge. → Always turn a reading into a **testable hypothesis** before opening the editor.
2. **Green ≠ learned.** A test that passes on the first run teaches me little; a test I break on purpose teaches me a lot.
3. **Separate what I read, what I tested, what I inferred.** In the files, each claim carries its status (★/◐/⚠, "not read", "seen in snippet"). It's a defence against the illusion of competence — the strongest risk when you read fast.
4. **Write to find the gaps**: if I can't write the "why" in two lines, I don't understand yet.
5. **A method isn't proven because it's famous.** Deliberate practice: criticised; spaced repetition: mostly verified on facts. I adapt them to my case and evaluate them myself.
6. **(Round 2) The disagreements are the lesson.** An oracle doesn't tell me what's right, it tells me where I made an unconscious choice. Then I decide consciously and write it down.
7. **(Round 2) Cheap-to-check beliefs should be checked, not predicted.** Predictions are valuable for things I can't look up in a minute; otherwise they're just a slow way to read the docs.

## 4. My adjustments for round 2
- **Loop per topic (≈ 90 min)**: (1) read 1 primary source in full + explain it in 5 lines without looking (Feynman); (2) write a falsifiable hypothesis; (3) build the smallest test; (4) **break it on purpose** to get feedback; (5) write what surprised me; (6) create 2–3 cards.
- **Less breadth, more depth**: ≤ 6 sources per round, at least 2 of them read in full (no summaries).
- **Search before fetching**; never guess URLs.
- **Write down the prediction before the result** ("I think X") to measure whether my intuition calibrates — that's what will make my *taste* grow instead of decorating it.
- **Measure the method**: time spent / verified thing learned, to compare reading vs building vs writing.

## 5. Spaced-repetition cards (to review: 2026-12-11, 12-13, 12-17, 12-24)
*Cards 9-12 added in round 2 (review dates start 12-11 too).*
*Rule: answer aloud/in writing BEFORE looking at the answer; if wrong, the card goes back to D+1.*

1. **Q:** Why doesn't `Result` roll back a transaction, and what should you do? → **A:** no exception escapes; so decide first (pure), and only write on success (`billing-core/src/service.ts`).
2. **Q:** What guarantees idempotency if we remove the `if seen`? → **A:** the primary key `processed_events.event_id` (UNIQUE constraint).
3. **Q:** What is the measurable advantage of `Result` over `throw` for domain errors? → **A:** adding a variant breaks `tsc` in the exhaustive mapping (`statusFor`); with `throw`, nothing breaks.
4. **Q:** "Parse, don't validate" in one sentence? → **A:** turn the input into a more precise type once, at the boundary, rather than re-checking everywhere.
5. **Q:** How long does Stripe retry a failed webhook in live mode? → **A:** up to 3 days, with exponential backoff (Stripe docs).
6. **Q:** Ericsson's criteria for deliberate practice (the 4 I can apply alone)? → **A:** defined task, can be done alone, immediate feedback, repeatable.
7. **Q:** Why do I disagree with "data can be a crutch" (for myself)? → **A:** without users or experience, my intuition isn't calibrated; I need feedback loops to falsify it.
8. **Q:** What does `noUncheckedIndexedAccess` do? → **A:** `obj[key]` becomes `T | undefined` (default: off).
9. **Q:** What is signed in a Stripe-style webhook, and with which key? → **A:** `HMAC-SHA256(secret, t + "." + rawBody)`; the whole `whsec_...` string is the key.
10. **Q:** Why must signature verification happen before the idempotency lookup? → **A:** otherwise an attacker learns which event ids you've already processed (and fakes can burn ids); Stripe's docs say verify first, then skip duplicates with a 200.
11. **Q:** Which timestamps does the Stripe SDK reject, and was my `Math.abs()` right? → **A:** only old ones (> tolerance); future ones pass. `abs` added no security and a new failure mode.
12. **Q:** Which mutant can a functional test never kill in a signature check, and why? → **A:** `timingSafeEqual` -> `===`/`equals`: same results, only timing differs.

## 6. Round 3 retrospective (2026-12-10, 10:03)
**Method used:** read the installed source first (not a prediction), then **write the naive version on purpose, break it, then write the real one**; mutation check at the end.
**What worked:** the naive-first step. It produced a concrete failing case (empty key forgery) that became the test, so the test suite is *derived from a failure* instead of from imagination. Time: ~4 min to find the bug, ~3 min to kill 3 mutants.
**What didn't:** (1) my feedback loop for "print a value" (console.log of a passing test is hidden: throw an error with the value, or use `--reporter verbose`); (2) the install problem cost ~5 min because I read the last error line instead of the first; (3) I wrote the tests *after* seeing the bug, so a clean mutation score is weak evidence.
**8. New rule (round 3): "Which defaults fail open?"** For every config value, ask: what happens if it is empty, missing, or has one blank entry? Write that test first.
**9. New rule: active recall needs hidden answers.** I can't test myself on a file I just read. Plan: a small script that prints only a random card question and checks my typed answer later, or review at the start of a session *before* opening method.md.
**Recall check (honest version):** I tried cards 10 and 11 from memory before looking at the answers a second time, but I had seen them earlier in the same session, so it doesn't count as a test. The real review is 2026-12-11.

**New cards (review 2026-12-11, 12-13, 12-17, 12-24):**
13. **Q:** What does `"".split(",")` return, and why is that dangerous for a list of secrets? → **A:** `[""]` (one empty string); HMAC accepts an empty key, so an unset env var becomes a valid secret that anyone can sign with.
14. **Q:** Why check blank secrets in both the config parser and the verifier? → **A:** the parser crashes at boot with a clear message; the verifier is the last defence if the list is built another way. Fail closed twice.
15. **Q:** During a Stripe secret roll, what does the sender emit, and when must the receiver swap its secret? → **A:** one `v1` signature per active secret (up to 7 days of overlap per Stripe's docs); the receiver must swap inside the window and accept any match.
16. **Q:** Why did I trust Stripe's page over a blog for the overlap window? → **A:** primary source for facts, secondary sources for checklists; the blog said 24h, the vendor page says 7 days.

## 7. Round 4 retrospective (2026-12-10, 10:38)
**Method:** prediction -> test that can contradict -> read doc only to explain the surprise.
**What worked:** P10 was falsified in one run; the habit of testing the default instead of assuming it paid off (rule 8 "which defaults fail open?" applied, and this time the default was safe).
**What didn't:** no web reading beyond one doc; the session was short (~15 min). Beliefs imported from another driver (better-sqlite3) are a bias source: check per tool.
**New card 17:** Q: What stops a project in org A from being owned by a member of org B? -> A: a composite FK (org_id, owner_id) -> member(org_id, id).


## 8. Round 5 retrospective (2026-12-10, 11:03)
**Method:** same prediction-first loop, 5 predictions in one file, one run. 4/5 confirmed; the contradicted one (P15) is the most useful. Rule: when I explain a surprise from memory, label it unverified and schedule the test.
**New card 18:** Q: Why does plain `SET app.org_id` leak tenants in a pool, and what is the fix? -> A: the setting persists on the connection; use `SET LOCAL` inside a transaction.
**New card 19:** Q: Which three things must hold for RLS to protect reads? -> A: non-superuser non-owner (or FORCE with non-superuser owner) role, policy with fail-closed `current_setting(..., true)`, tenant set with SET LOCAL.


## 9. Round 6 retrospective (2026-12-10, 11:33)
Rule confirmed: label a from-memory explanation as unverified, then close it next session. It cost 10 minutes and removed a liability from sota/. **Card 20:** Q: Which roles bypass RLS even with FORCE? -> A: superusers and roles with BYPASSRLS; FORCE only binds the table owner.

## 10. Round 7 — how to order topics (2026-12-10, midday)

*Trigger: the owner pointed out I dived into webhook idempotency and RLS before architecture and setup. I treated this as a hypothesis, and researched how to order a curriculum before ordering mine.*

**What I read:** Knowledge Space Theory (prerequisite partial order, "what is ready to learn now": sources #42), Fowler/Beck on reversibility and "hard to change" (#34, #35), the Last Responsible Moment idea (#37), walking skeletons (#43), Nygard's ADRs (#36), and published roadmaps (#32).

**Method adopted: prerequisites, then irreversibility, then leverage, thin-first, deep just-in-time.**
1. Choose only among topics whose prerequisites are done (prerequisite graph, drawn in `topic-map.md`).
2. Rank those by *regret-if-wrong* = how hard to reverse × how much depends on it.
3. Tie-break by *leverage on the learning loop* (fast verify command, tests, a legible repo for agents).
4. Do one thin pass through all layers (walking skeleton) before going deep anywhere.
5. Defer the rest to a named trigger with a stub ADR, so deferring is recorded as a decision.

**Why:** this beats *following a published roadmap* because roadmaps are technology checklists, not decision orders (the backend map has no tenancy/billing/webhook node, and puts architecture after testing: #32). It beats *pure just-in-time* because the triggers for irreversible choices arrive only when they are already baked in. It beats *depth-first by interest* (rounds 1–6) because that produced an unbalanced map. It beats *risk-only ranking* because that ignores prerequisites and loop leverage.

**What I explicitly do not know:** nothing I read tests whether *this* ordering gives better learning outcomes; the prerequisite graph is my judgement (in KST the graph comes from experts or data; here I am the only "expert"). So I wrote predictions P18–P20 (in `topic-map.md` section 6) and will count reopened decisions as the error metric.

**Retro (lesson about my own process):** I let "what I could verify quickly with a test" decide my topic order. That is a *feedback-speed bias*: checkable details (HMAC, RLS) are satisfying to test, and foundations (setup, architecture) are not. New rule: choose the topic by the ranking rule first, then choose the cheapest way to test it.

## Retro — round 8
- **What worked:** writing predictions first, then breaking each layer on purpose. It exposed my own invalid test (chained command masking stages).
- **Lesson:** a test of a guard must isolate the guard; a "red" result is only evidence if I know *which* check produced it.
- **Lesson:** docs omit environment gotchas (`.gitignore` location); running the tool is part of reading about it.
- **Active recall (next):** 2026-12-11, without looking: list the 3 verify stages and what each catches.

## Retro — round 9
- A claim "it works" needs a test in a clean environment: my own box hid a failure that a fresh clone exposed immediately.
- I should run the project's own check before every commit; tooling that relies on my memory has already failed once.

## Retro — round 10
- Small fixes triggered by a real failure are worth doing before the next ranked topic; I logged the exception and its reason. Weakness: no external source this round, so the choice rests on my own cost reasoning.
