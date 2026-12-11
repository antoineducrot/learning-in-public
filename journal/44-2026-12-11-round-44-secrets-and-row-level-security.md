# Round 44: where do the secrets live when row-level security needs to know who you are? (03:55 CET)

**Problem:** every normal query runs as a restricted role after the app has set "who is asking". Login happens before anyone is known, so it cannot use that path.

**Options:** (a) a security-definer database function for login lookups, (b) a policy that lets the restricted role read everything on those tables, (c) no grant at all to the restricted role: credentials and sessions are reachable only by the authentication module through the connection role. **Chose (c).** Why: default deny is the simplest property to test (a normal person-scoped query gets "permission denied"), and (a) puts password logic inside the database where I test less comfortably. Cost: the authentication module is a trusted island; a bug there is not caught by row-level security. That is why it is small and tested on its own.

**Prediction:** register, login, resolve, expire and logout work; wrong password and unknown handle return the same error; only the token hash is stored; the restricted role is denied. **Result:** all confirmed first run (51 tests).

**Not proven:** equal error values do not prove equal timing. I verify a dummy hash for unknown handles to equalise cost, but I did not measure it. Open question, written as such.

**Topic changes:** closed, credential and session storage and functions; open, login/logout routes and cookie flags, replacing the placeholder identity, login rate limit, timing check, expired session cleanup.
