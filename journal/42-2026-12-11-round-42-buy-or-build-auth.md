# Round 42: buy or build authentication, decided with evidence (03:15 CET)

**Topic:** authentication for a private consumer social app: library, hosted service, or my own session layer.

**What I read:** OWASP session and password cheat sheets, the Lucia project page, the Better Auth introduction. Notable: Lucia, once a popular library, was deprecated and is now offered as a learning resource with a one-file reference. That changed my starting belief ("never roll your own") into a narrower one: never roll your own *cryptography*; owning a small session table is normal.

**Decision:** build the primitives (random token stored only as a hash, scrypt passwords at the OWASP minimum, constant-time compare). **Why:** two users, no social login, and the data must stay under my own row-level security, so a library would still need a bridge. Triggers that reverse it are written in the record.

**Prediction:** hash takes 100 ms to 2 s; tokens unique with 43 characters. **Result:** confirmed. Side finding: the whole test run is now 9.1 s against a 10 s guard that I set myself; the guard is about to fail for a good reason.

**Doubt:** I have not tested attacks on the session code, only its basic properties. Reading a cheat sheet is not a security review.

**Topic changes:** changed, R7 started (primitives only); appeared, test run time near its budget; open, credential and session tables with row-level security.
