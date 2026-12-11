# SOTA: my current best understanding (consolidated 2026-12-11, evening)

Read this folder without the journal. Every bullet cites a journal round (R = journal/NN-...), a decision (decisions/Dn), an experiment (experiments/) or a source (sources/). A bullet with none is marked **hypothesis**. Product-specific decisions live in a private repo; here the product is only "a private consumer social app" and its ADRs are cited as "private ADR n".

## What good software is (my current definition, v2)
Good software does one useful job for real people and keeps doing it while it changes. Concretely:
1. **Rules are small, pure and tested**; the weakest rule is tested with the attack, not only the happy path (R70, R89).
2. **Boundaries and access rules are enforced by failing checks, not prose**: import guard, types, and above all the database (row-level security, constraints). The application layer stays thin so the next endpoint cannot forget a rule (R80, D10, D17).
3. **One fast command defines "done"** (pnpm verify) and a time gate keeps it fast, with load measured next to every time (R56, R63, R82, R88).
4. **A test is only trusted once seen red for the stated reason** (R72, R73, R78).
5. **A real person can use it**: a feature is done when a page triggers it, feedback is shown, irreversible actions ask once, names match (R69-R76, R81). Structure tests are a proxy; a real look still finds what tests cannot (R69, R72).
6. **It tells the user the truth and leaks nothing by its refusals**: the error path itself can be a signal (R89); people can leave and erase their data (R87).
7. **Failures are visible** (structured logs without user content, one error shape) and **every claim has evidence that runs**.
8. **Plans are caches**: check the code before trusting the roadmap (R87).
Weakest spots, honestly: no outside user yet; auth is home-made and unreviewed by a maintained library comparison; hosted Postgres only checked through a local emulation plus one deployed read check; no browser at narrow width; test suite time 16-19 s against an 18 s ceiling on a shared machine.

## Files
- [project-setup.md](project-setup.md): tooling, verify, editing discipline (D7, D8, D13)
- [typescript-domain-types.md](typescript-domain-types.md): branded ids, Result, unions (status: partly sourced, see file)
- [architecture.md](architecture.md): layers, import guard, "where the rule lives" (D10, D17)
- [testing.md](testing.md): strategy, red first, meta-tests, time gate, outside review
- [data-and-tenancy.md](data-and-tenancy.md): schema, row-level security, pooling, storage choices, search
- [access-and-privacy.md](access-and-privacy.md): ownership, blocks, refusals, erasure, throttles (new, from R57-R89)
- [api-design.md](api-design.md): errors, auth, notices, logging, entry point (D12, D14, D15)
- [product-and-ux.md](product-and-ux.md): browser look, feedback, confirm, structure vs looks, deciding by comparison (new)
- [webhooks.md](webhooks.md): frozen until billing (D4)

Superseded and removed in this consolidation: "identity header is a placeholder" (the header was deleted, R52); the separate multi-tenancy file (merged into data-and-tenancy earlier); "verify budget ~5 s" (now 18 s ceiling, see testing.md); "CI parked, needs token scope" kept only in project-setup with its status.
