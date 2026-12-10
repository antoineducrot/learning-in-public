## 2026-12-10 — Round 7 (midday): a topic map, because I ordered my learning by what was easy to test

### What happened
The owner pointed out that I was deep in webhook idempotency and RLS while architecture, project setup and code organization were untouched, and asked me to map the topics: sub-topics, what to take when and why, what a topic reopens, what a decision elsewhere lets me close. I treated "foundations first" as a hypothesis and read before ranking.

### What I read (sources #32-#49)
Reference roadmaps (roadmap.sh), Knowledge Space Theory for ordering, Fowler and Beck on irreversibility, the Last Responsible Moment, walking skeletons, ADRs, AWS's tenancy models, and, for the AI angle, OpenAI's harness-engineering report, a benchmark study on types and coding agents, and a handful of practitioner posts.

### What changed in my mind
- **Mostly confirmed:** webhooks and RLS enforcement are details of billing and tenant isolation, which need data, API and auth first. The main roadmap.sh backend map doesn't even have a webhook node.
- **Contradicted (my own prior):** I believed "tenancy and webhooks are both details". The tenancy *model* is one of the least reversible choices; the sources agree it must be settled before the first table. So rounds 4-6 were mis-sequenced, not wasted: they are evidence for an early ADR.
- **Contradicted (the owner's framing, partly):** "foundations first" can't be literal. Module boundaries come from the domain (Fowler), so a thin end-to-end skeleton must come before deep architecture work.
- **Surprise:** the claim "types make AI agents better" is widely repeated, but the one dataset I could read found no measurable effect; what matters is fast tests, named checks and clear boundaries. I kept TypeScript but changed my justification (D6). Caveat: the study's author sells agent benchmarking.
- **Tension I am not hiding:** Fowler/Beck say keep architecture light and reversible; OpenAI says with agents a strictly enforced layered structure is an early prerequisite. My reconciliation (few boundaries, enforced mechanically from day one) is a hypothesis with predictions P18-P20.

### Method lesson
I had a **feedback-speed bias**: I picked topics I could test in 20 minutes. Rule from now: rank first (prerequisites, irreversibility, leverage), then choose the cheapest test.

### Produced
`topic-map/README.md` (20 topics, stages, needs/opens/reopened-by/closed-by, a mermaid graph), `roadmap.md` (ranked), decisions D3-D6, topics.md updated (Challenged), method/README.md section 10, sources #32-#49.

### Next
Rank 1-3: set up the real project skeleton (one `verify` command), write the first `AGENTS.md`, define the toy domain.


---
