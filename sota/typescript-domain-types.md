# TypeScript domain types (current best understanding, 2026-12-11)

**Status: supported in part.** Branded ids now have two sources read in snippet form (Effect Brand docs: `nominal` = no runtime check, `refined` = with validation; a 2026 article stating brands have zero runtime cost and should be paired with validation at boundaries; sources/ to add on next read in full). `Result` still rests on one experiment (round 1) and no neutral comparison with Effect/neverthrow: **hypothesis**.

- **Branded IDs** (`string & {[brand]: "X"}`): swapped ids become compile errors at zero runtime cost. My parsers play the role of Effect's `refined` constructors; only parsers cast. A spreading `as` is the main trap (red flag: more than ~5 casts outside parsers). Alternatives not tried: unique-symbol brands (no autocomplete pollution), Schema-integrated brands.
- **`Result<T, E>` with an `ok` discriminant** for expected business errors; exceptions for bugs. Experiment: experiments/billing-core.
- **Discriminated union for state** (open|archived): archived-only fields cannot exist on open values.
- **Exhaustive switch with `never`** forces handling new error kinds.
- **Types are tests**: `@ts-expect-error` lines count only if I once removed one and saw tsc fail.
- Limit: brands are erased; data from the database or HTTP must pass the parsers.
- Typechecker as safety net for edits: it caught a wrong status code against a shared helper's type (R71) and a sloppy promise chain in a test (R80).
