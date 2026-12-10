## 2. What I tried during this session (method log)

| # | Method tried | Observed result | Verdict |
|---|---|---|---|
| 1 | **Broad parallel reading** (6 pages at once, then 4, then 3) | Fast: ~21 sources in little time. But shallow understanding, and several pages truncated by the tool (I had to re-grep the full file to find an exact Graham quote). | ⚠ Good for mapping, not enough for understanding. |
| 2 | **Guessing URLs** (Linear "how we build", LessWrong, parse.dev, tidyfirst) | 4 failures (404 or dropped connection) on the first fetches. Time wasted, and risk of "filling in" from memory. | ✗ → **search first, fetch second**. |
| 3 | **Search snippets ≠ reading**: I re-fetched Karri, DesignKey, Beck after seeing them in snippets | The full pages contained nuances (e.g. DesignKey's agency-selling side; "Quality is not perfection"). | ✓ Rule kept: only what I opened is cited; the rest is marked "seen in snippet". |
| 4 | **Third-party summaries** for Hickey/Ousterhout | I could move forward, but I don't know whether the summary distorts. I wrote it down plainly in `sources/README.md`. | ◐ Useful to decide what to read in full, not to derive strong principles from. |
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
