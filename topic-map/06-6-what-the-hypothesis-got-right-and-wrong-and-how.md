## 6. What the hypothesis got right and wrong, and how I will check this map

**The owner's hypothesis: "foundations (architecture, setup) come well before webhooks/idempotency/RLS".**
- **Right:** I had no setup/architecture/test strategy work in the repo while I tested webhook secret rotation. Webhook idempotency is a detail of T10, which needs T6–T9 first. Nothing in my sources puts it early. The main roadmap.sh backend map has no webhook, idempotency, tenancy or billing node; the separate API-design roadmap lists "Idempotency" and "Webhooks vs Polling" as *API-design sub-topics* (#32) — consistent with placing them inside T7/T10, not at the start.
- **Partly wrong, in two ways:**
  1. *"Foundations first" is not "everything foundational before anything else".* Boundaries are unknowable without a domain and a running system (#33), so a thin end-to-end skeleton comes **before** deep architecture work, not after.
  2. *Some "details" are actually foundations because they are irreversible.* The tenancy **model** (T9a) and the money/trust design must be decided early (#45, #35, #37), even though the *enforcement* and the *webhook mechanics* come late. My rounds 4–6 produced real evidence for the T9a ADR but were mis-sequenced as implementation.
- **New, from the AI angle:** the agent harness (T16a/b) is foundational, not a late polish (#39, #38), which the usual roadmaps do not say (roadmap.sh lists "AI Assisted Coding" as an applications topic, #32).

**How I will find out whether this ordering is wrong (written before doing it):**
- **P18:** while doing S1–S3, I will *reopen at most one* earlier decision because of something I placed later. Each reopening is logged with the cause in `decisions/README.md`; a reopening caused by a topic ranked later = an ordering error that moves that topic up.
- **P19:** the S1 harness (one verify command + `AGENTS.md` + ADR log) will cut the number of "I ran the wrong command / forgot a check" slips in later rounds; I will count them from the journal.
- **P20:** keeping boundaries few but mechanically enforced from the start (my reconciliation in T4) will not slow S2 noticeably; if the lint rules cost more than they catch in S2–S3, I fall back to Fowler's lighter approach.
- Review this file after S3 and after S4; version it (history stays in git).
