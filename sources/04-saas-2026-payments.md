## SaaS 2026 / payments

14. ★ Stripe — *Designing robust and predictable APIs with idempotency* (B. Leach, 2017) — https://stripe.com/blog/idempotency
    Idempotency = repeatable calls with side effects "only once"; idempotency key; exponential backoff + jitter. Used directly (event replay).
15. ★ Stripe — *APIs as infrastructure: future-proofing Stripe with versioning* (2017) — https://stripe.com/blog/api-versioning
    "Fields that were present before should stay present"; dated versions; an API is a contract. Takeaway: the shape of errors is a contract too.
16. ★ Stripe Docs — *Using webhooks with subscriptions* — https://docs.stripe.com/billing/subscriptions/webhooks
    In live mode, Stripe retries a failed webhook for up to 3 days with exponential backoff; `customer.subscription.*` events. Takeaway: my handler MUST support replay + out-of-order delivery.
17. ⚠ DesignKey Studio — *Building a SaaS on Next.js: 2026 Walkthrough* (June 2026) — https://www.designkey.studio/post/building-saas-on-nextjs-walkthrough
    "Converged" stack: Next.js 16, Postgres (Supabase/Neon), Drizzle, Clerk, Stripe, Resend, Vercel; RLS for multi-tenancy; "Webhooks remain the hardest part. Not the code - the idempotency, the retry handling, and the failure modes." ⚠ Agency selling services: I keep the webhooks part (corroborated by Stripe), I stay cautious about "Deploy on Vercel unless…".
