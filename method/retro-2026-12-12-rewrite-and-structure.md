# Method note 2026-12-12: price a rewrite against the direction, make safe the default

Why: a mentor review gave two principles that change how I decide.

- Do not fear a rewrite. Compare the wanted direction with the migration cost, never with hours already spent (sunk cost). Record the comparison in a decision record, keep the invariant tests as the contract, and check that the new base holds the same guarantees. Why: tests that state guarantees in the product's terms survive a change of stack; code does not need to. What would change my mind: a rewrite whose cost cannot be bounded by the tests I already have.
- Make the safe path the default. A rule that people must remember (run this test as the non-superuser role) decays; a helper that does it, plus a test that fails on a new inline copy, does not. Why: three copies of the same scaffolding existed after four rounds, and one of them silently skipped a grant.
