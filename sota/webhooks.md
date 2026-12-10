# Webhooks (current version, 2026-12-10)
- Verify signature first on the raw body, then dedupe by event id. Signature = HMAC-SHA256(secret, t + "." + body).
- Rotation: accept any of several secrets; blank secrets must never match; parse the env list strictly (`"".split(",")` is `[""]`, an empty HMAC key forges).
- Secondary sources give checklists; vendor docs give facts (Stripe overlap up to 7 days).
- Experiment: experiments/billing-core. Sources #27-#29.
