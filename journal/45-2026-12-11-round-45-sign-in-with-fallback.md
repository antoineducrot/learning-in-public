# Round 45: sign-in in the page, with the old identity kept as a fallback (04:15 CET)

**Topic:** wiring accounts into the server-rendered pages of a private consumer social app: create account, sign in, sign out, session cookie.

**Choice:** the page asks first for a real session, then falls back to the old placeholder cookie. **Why:** the app is deployed and in use; ripping the placeholder out in the same step would turn one mistake into a lockout. The fallback is a named debt, removed in a later step once I have seen sign-in work in a browser. Alternative (replace at once) rejected for the lockout risk.

**Prediction:** one existing test changes (the sign-in page heading) and nothing else breaks. **Result:** exactly that: one expected failure, caused by the changed heading; all other tests passed.

**Cookie rules:** HttpOnly, SameSite=Strict, 30-day lifetime, Secure when the request came over HTTPS or the proxy says so. I tested the first two; I did not test the Secure branch (no HTTPS in tests), so I should not claim it works.

**Smell:** a second place now decides "who is asking" (the session check next to the fallback). Two paths to identity is a security-review hotspot until the fallback is gone.

**Topic changes:** closed, UI accounts and sessions; open, remove the placeholder, test the Secure branch, login rate limit, API (non-UI) authentication, expired session cleanup.
