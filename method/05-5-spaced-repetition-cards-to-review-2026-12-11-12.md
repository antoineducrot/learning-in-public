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
