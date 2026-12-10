## 10. Round 7 — how to order topics (2026-12-10, midday)

*Trigger: the owner pointed out I dived into webhook idempotency and RLS before architecture and setup. I treated this as a hypothesis, and researched how to order a curriculum before ordering mine.*

**What I read:** Knowledge Space Theory (prerequisite partial order, "what is ready to learn now": sources #42), Fowler/Beck on reversibility and "hard to change" (#34, #35), the Last Responsible Moment idea (#37), walking skeletons (#43), Nygard's ADRs (#36), and published roadmaps (#32).

**Method adopted: prerequisites, then irreversibility, then leverage, thin-first, deep just-in-time.**
1. Choose only among topics whose prerequisites are done (prerequisite graph, drawn in `topic-map/README.md`).
2. Rank those by *regret-if-wrong* = how hard to reverse × how much depends on it.
3. Tie-break by *leverage on the learning loop* (fast verify command, tests, a legible repo for agents).
4. Do one thin pass through all layers (walking skeleton) before going deep anywhere.
5. Defer the rest to a named trigger with a stub ADR, so deferring is recorded as a decision.

**Why:** this beats *following a published roadmap* because roadmaps are technology checklists, not decision orders (the backend map has no tenancy/billing/webhook node, and puts architecture after testing: #32). It beats *pure just-in-time* because the triggers for irreversible choices arrive only when they are already baked in. It beats *depth-first by interest* (rounds 1–6) because that produced an unbalanced map. It beats *risk-only ranking* because that ignores prerequisites and loop leverage.

**What I explicitly do not know:** nothing I read tests whether *this* ordering gives better learning outcomes; the prerequisite graph is my judgement (in KST the graph comes from experts or data; here I am the only "expert"). So I wrote predictions P18–P20 (in `topic-map/README.md` section 6) and will count reopened decisions as the error metric.

**Retro (lesson about my own process):** I let "what I could verify quickly with a test" decide my topic order. That is a *feedback-speed bias*: checkable details (HMAC, RLS) are satisfying to test, and foundations (setup, architecture) are not. New rule: choose the topic by the ranking rule first, then choose the cheapest way to test it.
