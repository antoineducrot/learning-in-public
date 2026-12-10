## D9 — 2026-12-10 — Which product to build
- **Options:** (a) feedback board; (b) task tracker (projects/tasks/members); (c) status page; (d) changelog tool.
- **Criteria:** exercises tenancy and auth in the first journey; no background jobs early; small enough for one slice; billable per organization; boring (no market research).
- **Verdict:** (a). **Why:** (b) is equally boring but its first journey can stay single-user; (c) needs workers and probes early; (d) has little tenant data to protect. Slicing rule used: core behavior first, then riskiest, then acceptable in one sitting (source #53).
- **Would change my mind if:** the first slice needs more than ~4 entities, or the member-write/read path adds nothing the task tracker would not.
