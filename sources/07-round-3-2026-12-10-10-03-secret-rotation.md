## Round 3 (2026-12-10, 10:03): secret rotation
*Same legend as above.*

27. ★ Stripe Docs — *Webhooks*, section "Roll endpoint signing secrets periodically" (English rendering this time) — https://docs.stripe.com/webhooks
   **Why:** it is the vendor's own statement about rotation (one signature per active secret, up to 7 days of overlap). **Why not only the blog:** the blog gives a different number (see #28).
28. ◐ Webhook Admin — *Rotating Webhook Signing Secrets Without Downtime* (Dec 3, 2026) — https://webhookadmin.com/en/blog/webhook-secret-rotation/
   **Why:** it has a receiver-side runbook (swap inside the window, accept any match, hold two secrets for single-signature senders) and a leaked-secret runbook, which the vendor page doesn't. **Caveat:** it sells a competing webhook product, and says Stripe allows "up to 24 hours" while Stripe's page says 7 days, so I used it for the checklist only.
29. ★ `stripe-node` 23.3.0 source — `cjs/Webhooks.js` (`verifyHeader` takes one secret) and `cjs/utils.js` (`isBlankWebhookSecret`), read from my `node_modules`.
   **Why:** it settles "does the SDK handle several secrets?" in a minute, and shows the SDK itself guards against blank secrets.
