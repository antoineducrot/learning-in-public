## D17 — 2026-12-10 — How the app depends on the database
- **Options:** (A) a minimal hand-written `Db` interface (query, exec, transaction, close); (B) keep using PGlite types everywhere; (C) a query builder / ORM layer (Drizzle, Kysely) as the abstraction.
- **Criteria:** change size, testability, honesty (does it hide engine differences?), consistency with D11 (raw SQL).
- **Verdict:** (A). **Why:** PGlite satisfied it with zero adapter code and the app uses only these methods; (B) would force PGlite into production; (C) changes the whole data style and is not needed to swap a driver. Drizzle and Kysely not run.
- **Would change my mind if:** the second driver cannot fit the interface without quirks leaking, or I write the same SQL shapes in many places (then compare a builder).
