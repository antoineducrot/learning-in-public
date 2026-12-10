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
