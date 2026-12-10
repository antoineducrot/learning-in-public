## 2026-12-10 — Round 11 (13:40): roadmap rank 3 — product slice and domain language

### Choice
Rank 3 has no prerequisite and unlocks module boundaries (rank 5) and the tenancy model (rank 7). **Method:** read a slicing method (#53), then write a one-page spec and compare product options against explicit criteria.

### What I did
`saas/docs/product.md` (one job, one customer, first journey with acceptance), glossary (Organization, Member, Board, Idea), ADR 0004, D9 (feedback board over task tracker, status page, changelog). Step 4 of the journey (another organization never sees the idea) is the reason it carries the idea.

### Prediction
P27: a four-entity slice is enough for ranks 5–8 without adding entities. Untested until the schema; if wrong, D9's change-my-mind condition fires.

### Honest limits
This was reasoning plus one blog; no code ran this round, so nothing was tested. The ranking of options is my judgement.

### Topic changes
- Rank 3 done (thin). New sub-topic: *identity vs membership* (can a person join several organizations?) — raised by the glossary, to decide at rank 7/10, not now. Tenancy model ADR (rank 7) can now reuse rounds 4–6 against these entities. Closed: market validation (for the learning project). Reopened: none.

### Next steps — Round 12
Rank 4: TypeScript design fluency applied: domain types for Organization, Member, Board, Idea (branded IDs, discriminated unions, Result) under strict, with tests; read the TypeScript handbook on narrowing and a parse-don't-validate source.
