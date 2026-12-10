## 1. How to read this map

Each topic has: **subtopics**, **stage** (when to take it up), **why then**, **needs** (prerequisites), **opens** (what becomes possible or necessary after), **reopened by** (what change elsewhere forces me to revisit it) and **closed / shrunk by** (what decision elsewhere removes questions here).

I use four edge types, because "depends on" hides very different things:

| Edge | Meaning | Example |
|---|---|---|
| **needs** | I cannot learn/do B sensibly before A (knowledge prerequisite) | tests need a runner and a module layout |
| **constrains** | A decision in A narrows the options in B (can *close* or *shrink* B) | "Postgres" constrains the ORM list and the testing approach |
| **reopens** | A change in A can invalidate a decision already made in B | switching DB engine reopens the test strategy |
| **feeds** | A produces a feedback loop that makes all later learning/building faster | a fast `verify` command feeds everything |

A topic can be in one of five states (not just "done / not done"):
**open** (to explore) · **decided** (a choice was made and recorded, with an ADR in `decisions/README.md`) · **shrunk** (a decision elsewhere removed most of its questions) · **closed** (a decision removed it entirely, until a named trigger) · **deferred** (consciously postponed to a named trigger, with a stub decision).

"Closed" is never permanent: every closure has a **reopen trigger** (see section 4). That is the Nygard ADR idea applied to learning: keep the old decision, mark it superseded when the context changes (#36).

---
