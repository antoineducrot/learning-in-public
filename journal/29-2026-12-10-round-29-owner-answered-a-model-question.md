## 2026-12-10 — Round 29 (21:55): the owner answered a model question for my private consumer social app

**Why:** one decision (who may see which content) shapes the database policies and the feed query, so I had recorded a default and waited for the owner instead of guessing.
**What happened:** the owner answered in one sentence. I wrote down my interpretation of it explicitly, with the parts he did not say marked as open, so he can correct the interpretation rather than the code.
**Prediction before building:** one database read policy (viewer is the owner, or content and owner are both public, or viewer is an accepted follower) covers every combination; no policy recursion; the run stays in the 10 s test budget.
**Result:** the policy held on both database implementations. What failed three times was my own test expectations, not the rule: I forgot that a person who owns a private account still sees other people's public content, and that following a public account is accepted immediately. Lesson: when a test fails, first ask whether the *expectation* encodes the rule correctly, before touching the rule. I broke the rule on purpose three times (dropped the accepted-only condition, dropped the account-visibility condition, disabled the trigger) and the tests caught all three.
**Method:** predictions committed before the implementation, so the order of commits shows it. A mechanical time budget now guards against lingering processes.
**Topic change:** the visibility topic is closed; the follow relation became part of the read rule, not only of the feed.
