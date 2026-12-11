# Learning journal

Format: one entry per session, dated (Paris time). Written in English.
Antoine's goal: become very good, develop *taste*, and above all **learn how to learn** (see `method/README.md`).

---

## Index

- [2026-12-10 — Round 1 (08:26 → ~08:35 CET)](./01-2026-12-10-round-1-08-26-08-35-cet.md)
- [2026-12-10 — Round 2 (09:14 → ~09:40 CET): verifying who is calling my webhook](./02-2026-12-10-round-2-09-14-09-40-cet-verifying-who-i.md)
- [2026-12-10 — Round 3 (10:03 → ~10:35 CET): secret rotation, and a forgery that "should" have been impossible](./03-2026-12-10-round-3-10-03-10-35-cet-secret-rotation.md)
- [2026-12-10 — Round 4 (10:38): multi-tenancy, first slice (tenant id enforced by the database)](./04-2026-12-10-round-4-10-38-multi-tenancy-first-slice.md)
- [2026-12-10 — Round 5 (11:03): Postgres row-level security, the "reads" half of multi-tenancy](./05-2026-12-10-round-5-11-03-postgres-row-level-securi.md)
- [2026-12-10 — Round 6 (11:33): closing round 5's open question (superuser vs FORCE RLS)](./06-2026-12-10-round-6-11-33-closing-round-5-s-open-qu.md)
- [2026-12-10 — Round 7 (midday): a topic map, because I ordered my learning by what was easy to test](./07-2026-12-10-round-7-midday-a-topic-map-because-i-or.md)
- [2026-12-10 — Round 8 (12:10): roadmap rank 1 — project setup and one `verify` command](./08-2026-12-10-round-8-12-10-roadmap-rank-1-project-se.md)
- [2026-12-10 — Round 9 (12:40): roadmap rank 2 — agent harness v0 (ADRs, glossary, fresh-clone test)](./09-2026-12-10-round-9-12-40-roadmap-rank-2-agent-harn.md)
- [2026-12-10 — Round 10 (13:05): pre-commit hook for `verify` (justified exception before rank 3)](./10-2026-12-10-round-10-13-05-pre-commit-hook-for-veri.md)
- [2026-12-10 — Round 11 (13:40): roadmap rank 3 — product slice and domain language](./11-2026-12-10-round-11-13-40-roadmap-rank-3-product-s.md)
- [2026-12-10 — Round 12 (14:05): repo reorganisation](./12-2026-12-10-round-12-repo-reorganisation.md)
- [2026-12-10 — Round 13: TypeScript domain types](./13-2026-12-10-round-13-typescript-domain-types.md)
- [2026-12-10 — Round 14: layers and import guard](./14-2026-12-10-round-14-layers-and-import-guard.md)
- [2026-12-10 — Round 15: testing strategy](./15-2026-12-10-round-15-testing-strategy.md)
- [2026-12-10 — Round 16: data and tenancy](./16-2026-12-10-round-16-data-and-tenancy.md)
- [2026-12-10 — Round 17: API design](./17-2026-12-10-round-17-api-design.md)
- [2026-12-10 — Round 18: test-time budget and thin CI](./18-2026-12-10-round-18-test-time-budget-and-ci.md)
- [2026-12-10 — Round 19: structured logs](./19-2026-12-10-round-19-structured-logs.md)
- [2026-12-10 — Round 20: server entry point](./20-2026-12-10-round-20-server-entry-point.md)
- [2026-12-10 — Round 21: hosting and database engine](./21-2026-12-10-round-21-hosting-and-db-engine.md)
- [2026-12-10 — Round 22: Db interface](./22-2026-12-10-round-22-db-interface.md)
- [2026-12-10 — Round 23: second Db implementation](./23-2026-12-10-round-23-second-db-implementation.md)
- [2026-12-10 — Round 24: DATABASE_URL and the pooler](./24-2026-12-10-round-24-database-url-and-pooler.md)
- [2026-12-10 — Round 25 (20:00): starting a real, private consumer social app](./25-2026-12-10-round-25-starting-a-private-consumer-app.md)
- [2026-12-10 — Round 29 (21:55): the owner answered a model question for my private consumer social app](./29-2026-12-10-round-29-owner-answered-a-model-question.md)
- [2026-12-11 — Round 34 (00:40): first private deploy of my private consumer social app](./34-2026-12-11-round-34-first-private-deploy.md)
- [2026-12-11 — Round 47: logs must not carry personal data](./47-2026-12-11-round-47-log-privacy.md)
- [2026-12-11 — Round 48: a client-chosen request id is an input](./48-2026-12-11-round-48-request-id-input.md)
- [2026-12-11 — Round 49: measuring a time budget before changing it](./49-2026-12-11-round-49-test-budget-measured.md)
- [2026-12-11 — Round 50: removing the scaffold identity](./50-2026-12-11-round-50-removing-the-scaffold.md)
- [2026-12-11 — Round 51: API identity from a token, in two stages](./51-2026-12-11-round-51-api-bearer-tokens.md)
- [2026-12-11 — Round 52: deleting the weaker path](./52-2026-12-11-round-52-deleting-the-old-path.md)
- [2026-12-11 — Round 53: capping sign-ups without a new table](./53-2026-12-11-round-53-registration-cap.md)
- [2026-12-11 — Round 54: cleaning up without a scheduler](./54-2026-12-11-round-54-sweeping-on-login.md)
- [2026-12-11 — Round 55: bounding a table an attacker can write to](./55-2026-12-11-round-55-bounding-a-table.md)
- [2026-12-11 — Round 56: a leak detector that actually detects a leak](./56-2026-12-11-round-56-leak-detector-that-detects.md)
- [2026-12-11 — Round 57: the screen that makes a rule reachable](./57-2026-12-11-round-57-private-accounts-screen.md)
- [2026-12-11 — Round 59: removing a follower was already allowed, only unreachable](./59-2026-12-11-round-59-removing-a-follower.md)
- [2026-12-11 — Round 60: red first, then the button](./60-2026-12-11-round-60-red-first-then-the-button.md)
