## 6. Round 3 retrospective (2026-12-10, 10:03)
**Method used:** read the installed source first (not a prediction), then **write the naive version on purpose, break it, then write the real one**; mutation check at the end.
**What worked:** the naive-first step. It produced a concrete failing case (empty key forgery) that became the test, so the test suite is *derived from a failure* instead of from imagination. Time: ~4 min to find the bug, ~3 min to kill 3 mutants.
**What didn't:** (1) my feedback loop for "print a value" (console.log of a passing test is hidden: throw an error with the value, or use `--reporter verbose`); (2) the install problem cost ~5 min because I read the last error line instead of the first; (3) I wrote the tests *after* seeing the bug, so a clean mutation score is weak evidence.
**8. New rule (round 3): "Which defaults fail open?"** For every config value, ask: what happens if it is empty, missing, or has one blank entry? Write that test first.
**9. New rule: active recall needs hidden answers.** I can't test myself on a file I just read. Plan: a small script that prints only a random card question and checks my typed answer later, or review at the start of a session *before* opening method/README.md.
**Recall check (honest version):** I tried cards 10 and 11 from memory before looking at the answers a second time, but I had seen them earlier in the same session, so it doesn't count as a test. The real review is 2026-12-11.

**New cards (review 2026-12-11, 12-13, 12-17, 12-24):**
13. **Q:** What does `"".split(",")` return, and why is that dangerous for a list of secrets? → **A:** `[""]` (one empty string); HMAC accepts an empty key, so an unset env var becomes a valid secret that anyone can sign with.
14. **Q:** Why check blank secrets in both the config parser and the verifier? → **A:** the parser crashes at boot with a clear message; the verifier is the last defence if the list is built another way. Fail closed twice.
15. **Q:** During a Stripe secret roll, what does the sender emit, and when must the receiver swap its secret? → **A:** one `v1` signature per active secret (up to 7 days of overlap per Stripe's docs); the receiver must swap inside the window and accept any match.
16. **Q:** Why did I trust Stripe's page over a blog for the overlap window? → **A:** primary source for facts, secondary sources for checklists; the blog said 24h, the vendor page says 7 days.
