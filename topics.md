# Topics

## Explored
- Stripe-style webhook signature verification, idempotency, secret rotation (rounds 1-3)
- Tenant references enforced by composite FKs (round 4)

## Partially explored
- Multi-tenancy: writes done, reads/RLS untested (round 4)

## Want to explore
- Postgres RLS via PGlite (read isolation, the missing half)
- Concurrency on duplicate events
- Auth and organizations; payments end to end; deployment; observability

## Not yet explored
- Front end, product thinking, AI-agent guardrails for SaaS codebases (conventions, lint on raw SQL)

## Challenged
- "Tenant isolation = add a WHERE clause" (round 4) -> two halves, references vs reads; see sota/multi-tenancy.md
