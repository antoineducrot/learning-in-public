# Round 7 — predictions written before looking at the evidence

Written before reading; results added after.

- **P-R7-1:** the main roadmap.sh backend map will have no node for webhooks, idempotency or multi-tenancy, and architectural patterns will sit late. **Result:** confirmed for the main backend map (no webhook/tenancy/billing node; patterns drawn after testing and CI/CD). Surprise: the separate API-design roadmap does list Idempotency and "Webhooks vs Polling".
- **P-R7-2:** the SaaS-stack sources will agree that tenancy is an early decision. **Result:** confirmed in the agency blogs I read (they are not neutral). I found no contradicting source.
- **P-R7-3:** "TypeScript is better for AI agents because of types" will be well supported by data. **Result:** *contradicted* — the one study I could read found no measurable benefit (vendor study, caveats in sources #40).
- **P-R7-4:** the agent-readiness sources will say "keep it light and decide late". **Result:** *mixed* — OpenAI's report says a strictly enforced layered architecture is an early prerequisite with agents; Fowler/Beck say stay reversible. I reconcile them as "few boundaries, mechanically enforced" (to be tested, P18-P20 in `topic-map/README.md`).

Open predictions: P18-P20 (see `topic-map/README.md` section 6).
