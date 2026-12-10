# Topics

## Explored
- Stripe-style webhook signature verification, idempotency, secret rotation (rounds 1-3)
- Tenant references enforced by composite FKs (round 4)

## Partially explored
- Multi-tenancy: references done (round 4), RLS basics tested in PGlite (round 5); pool/concurrency and non-superuser owner untested

## Want to explore
- Concurrency on duplicate events
- Auth and organizations; payments end to end; deployment; observability

## Not yet explored
- Front end, product thinking, AI-agent guardrails for SaaS codebases (conventions, lint on raw SQL)

## Challenged
- "FORCE RLS makes the owner obey" (round 5): true only for non-superuser owners (verified round 6); see sota/multi-tenancy.md
- "Tenant isolation = add a WHERE clause" (round 4) -> two halves, references vs reads; see sota/multi-tenancy.md
