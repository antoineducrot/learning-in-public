# SOTA index (my current best understanding, consolidated 2026-12-10)

## What good software is (my current definition)
Good software does one useful job for real users, and keeps doing it while it changes. Concretely: its rules are small, pure and tested; its boundaries (layers, tenants, DB driver) are enforced by failing checks, not by prose; one fast command (pnpm verify) defines "done"; invariants live in the type system and the database, so the last line of defence is not a person; failures are visible (structured logs, one error shape); and every claim about it points to an experiment that runs. Weakest spot: none of this has met real users, auth, billing or a real Postgres yet.

## Files
- [project-setup.md](project-setup.md): tooling, one verify command (D7, D8, D13)
- [typescript-domain-types.md](typescript-domain-types.md): branded ids, Result, unions (challenged, see file)
- [architecture.md](architecture.md): layers, import guard (D10)
- [testing.md](testing.md): strategy, meta-tests, mutations, hygiene
- [data-and-tenancy.md](data-and-tenancy.md): schema, RLS, tenant isolation, Db port, hosting (D1, D2, D11, D16-D18)
- [api-design.md](api-design.md): errors, 400 vs 422, logging, entry point (D12, D14, D15)
- [webhooks.md](webhooks.md): signature, dedupe, rotation (frozen, re-enter at billing; D4)

Convention: every bullet cites an experiment, a decision (decisions/) or a source (sources/). A bullet with none is a hypothesis and is marked as such.
