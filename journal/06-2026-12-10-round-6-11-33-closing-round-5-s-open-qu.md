## 2026-12-10 — Round 6 (11:33): closing round 5's open question (superuser vs FORCE RLS)

### Choice
Round 5 left an unverified explanation (P15). **Why this first, and short:** an unverified claim in sota/ is a liability; a 10-minute test settles it. Same PGlite setup (decisions D2).

### Predictions (written before running) and results (`experiments/rls/owner.test.mjs`)
- P16: a non-superuser table owner bypasses RLS without FORCE and obeys it with FORCE. **Confirmed** (without FORCE sees both orgs; with FORCE sees only org A).
- P17: a role with BYPASSRLS sees everything even with FORCE. **Confirmed.**
So round 5's explanation holds: FORCE binds the *owner*, not *superusers/BYPASSRLS roles*. I did not read the Postgres docs for this; the evidence is my test only.

### Consequence
Three ways RLS silently fails open: superuser, BYPASSRLS, or table owner without FORCE. A cheap guard to test next: a startup/CI check that the app role is none of these (query pg_roles).

### Open questions
- Does a migration tool (which needs owner rights) force me into two roles? Likely yes: migrator (owner) vs app (limited). Untested.
- Concurrency on same event_id still needs a multi-connection Postgres.

### Next steps — Round 7
1. CI guard: assert app role is not superuser/BYPASSRLS/owner (query pg_roles, pg_class).
2. Spaced-repetition review on 2026-12-11 (answers hidden).
3. Out-of-order events; secret expiry; find a rootless multi-connection Postgres.


---
