# Predictions written BEFORE running anything (round 2, 2026-12-10 morning)

P1 (differential, vs the official `stripe` SDK's `webhooks.signature.verifyHeader`): on random
   headers/bodies/secrets/clocks my verifier and the SDK agree EXCEPT in these categories:
   a. future timestamps (t > now + 300): SDK accepts (I read `timestampAge > tolerance` with no abs()), mine rejects;
   b. timestamps like `123abc`: SDK accepts via parseInt, mine rejects;
   c. whitespace after the comma (`t=1, v1=...`): SDK rejects (key becomes " v1"), mine rejects too -> agree.
   Confidence: a 65%, b 70%, "no other category disagrees" 60%.
P2 (ordering trap, Hono): if `zValidator('json')` runs BEFORE my verification middleware, `c.req.text()`
   returns re-serialized JSON, so a pretty-printed signed body is rejected (400). Verify-first works.
   Confidence 75%.
P3: an invalid signature on an already-processed event id returns 400, not 200 `duplicate` (verification
   before idempotency, as Stripe's docs recommend). Confidence 95% (I wrote it that way) - low-information test.

## What actually happened (filled in after the runs)
- P1: partly wrong. (a) future timestamps: SDK accepts, mine rejected -> as predicted (and I then changed MY code, see journal).
  (b) `t=123abc`: as predicted. Not predicted at all: (c) upper-case hex (SDK compares strings, I decoded bytes), (d) empty payload
  (SDK throws, mine accepted), (e) two `t=` entries (SDK takes the last). So "no other category disagrees" was FALSE.
- P2: CONTRADICTED. Hono 5.0.1 `req.json()` parses the cached text, so body order is harmless. The trap is in user code.
- P3: confirmed (low information, as I admitted beforehand).
