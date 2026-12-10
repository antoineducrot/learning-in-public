# 0001 — Record decisions as ADRs

- **Status:** accepted (2026-12-10)
- **Context:** Agents and future sessions re-derive past choices unless they are written down next to the code.
- **Decision:** One short file per significant decision in `docs/adr/`, numbered, never edited after acceptance except status (superseded by NNNN). Format: Status, Context, Decision, Why (with a named alternative), Consequences.
- **Why:** The alternative, one long decisions file, is what the learning repo uses (`../../../decisions/README.md`); it is fine for a diary but a project needs a stable path per decision so `AGENTS.md` can link to it. The alternative "no ADRs, rely on commit messages" loses the rejected options.
- **Consequences:** Every choice of database, ORM, API style, tenancy model gets an ADR before code depends on it.
