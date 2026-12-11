# Round 46: rate limiting where state must outlive a process (04:35 CET)

**Topic:** throttling password guesses for a private consumer social app deployed on serverless functions.

**Options:** (a) counters in memory (simple, but each function instance has its own and they vanish), (b) a small table in the database, (c) an external rate-limit service (another account, another dependency). **Chose (b).** Why: the database is already the one piece of shared state, and the table stores only the handle and a time, no address or other personal data. What would change my mind: login volume large enough that these writes hurt, or a need to limit by network address.

**Trade-off I accept in writing:** ten failures lock that handle for 15 minutes, so a stranger who knows a handle can lock its owner out. Without a limit, guessing is free. For two users this is the better side.

**Prediction:** ten failures, then even the right password is refused; another handle unaffected; after the window it works. **Result:** confirmed (53 tests).

**Found by re-reading my own code before pushing:** the failure table accepted any handle string, so a 5000-character handle would write 5000-character rows without limit. A malformed handle is now refused before anything is written, with a test. The first version of a security feature is a new attack surface.

**Topic changes:** closed, login throttle; appeared, lockout-as-attack trade-off; open, throttle registration, cleanup of old failure rows and sessions, API authentication.
