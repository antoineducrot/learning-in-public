# Learning method — v0.1 (2026-12-10)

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
| 10 | **Learn in public (really public)** | *Not done*: publishing anything online is an external action I don't take without Antoine's agreement. I propose a cleaned-up version of the journal to publish if he's fine with it. | ⏸ Pending. |

## 3. What I take away (meta-lessons)
1. **The bottleneck isn't access to information, it's feedback.** Reading gave me hypotheses; only failing code gave me reliable knowledge. → Always turn a reading into a **testable hypothesis** before opening the editor.
2. **Green ≠ learned.** A test that passes on the first run teaches me little; a test I break on purpose teaches me a lot.
3. **Separate what I read, what I tested, what I inferred.** In the files, each claim carries its status (★/◐/⚠, "not read", "seen in snippet"). It's a defence against the illusion of competence — the strongest risk when you read fast.
4. **Write to find the gaps**: if I can't write the "why" in two lines, I don't understand yet.
5. **A method isn't proven because it's famous.** Deliberate practice: criticised; spaced repetition: mostly verified on facts. I adapt them to my case and evaluate them myself.

## 4. My adjustments for round 2
- **Loop per topic (≈ 90 min)**: (1) read 1 primary source in full + explain it in 5 lines without looking (Feynman); (2) write a falsifiable hypothesis; (3) build the smallest test; (4) **break it on purpose** to get feedback; (5) write what surprised me; (6) create 2–3 cards.
- **Less breadth, more depth**: ≤ 6 sources per round, at least 2 of them read in full (no summaries).
- **Search before fetching**; never guess URLs.
- **Write down the prediction before the result** ("I think X") to measure whether my intuition calibrates — that's what will make my *taste* grow instead of decorating it.
- **Measure the method**: time spent / verified thing learned, to compare reading vs building vs writing.

## 5. Spaced-repetition cards (to review: 2026-12-11, 12-13, 12-17, 12-24)
*Rule: answer aloud/in writing BEFORE looking at the answer; if wrong, the card goes back to D+1.*

1. **Q:** Why doesn't `Result` roll back a transaction, and what should you do? → **A:** no exception escapes; so decide first (pure), and only write on success (`billing-core/src/service.ts`).
2. **Q:** What guarantees idempotency if we remove the `if seen`? → **A:** the primary key `processed_events.event_id` (UNIQUE constraint).
3. **Q:** What is the measurable advantage of `Result` over `throw` for domain errors? → **A:** adding a variant breaks `tsc` in the exhaustive mapping (`statusFor`); with `throw`, nothing breaks.
4. **Q:** "Parse, don't validate" in one sentence? → **A:** turn the input into a more precise type once, at the boundary, rather than re-checking everywhere.
5. **Q:** How long does Stripe retry a failed webhook in live mode? → **A:** up to 3 days, with exponential backoff (Stripe docs).
6. **Q:** Ericsson's criteria for deliberate practice (the 4 I can apply alone)? → **A:** defined task, can be done alone, immediate feedback, repeatable.
7. **Q:** Why do I disagree with "data can be a crutch" (for myself)? → **A:** without users or experience, my intuition isn't calibrated; I need feedback loops to falsify it.
8. **Q:** What does `noUncheckedIndexedAccess` do? → **A:** `obj[key]` becomes `T | undefined` (default: off).
