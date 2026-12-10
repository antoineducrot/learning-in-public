## 8. Round 5 retrospective (2026-12-10, 11:03)
**Method:** same prediction-first loop, 5 predictions in one file, one run. 4/5 confirmed; the contradicted one (P15) is the most useful. Rule: when I explain a surprise from memory, label it unverified and schedule the test.
**New card 18:** Q: Why does plain `SET app.org_id` leak tenants in a pool, and what is the fix? -> A: the setting persists on the connection; use `SET LOCAL` inside a transaction.
**New card 19:** Q: Which three things must hold for RLS to protect reads? -> A: non-superuser non-owner (or FORCE with non-superuser owner) role, policy with fail-closed `current_setting(..., true)`, tenant set with SET LOCAL.
