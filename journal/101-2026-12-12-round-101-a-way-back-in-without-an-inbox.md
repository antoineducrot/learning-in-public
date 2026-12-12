# Round 101 (2026-12-12): a way back in without an inbox

Mode: do

## What
Work thread: toward production, security first. The top of the live list for the private consumer social app is authentication for strangers: the first outside user must not be able to take over an account, and must not be locked out for ever after forgetting a password. Three small green commits:
1. **Password policy for new passwords.** NIST SP 800-63B-4 (2025) asks for 15 characters when the password is the only factor, no character-mix rules, and a check of the whole password against a list of common values with the reason shown. I had a floor of 10. Tests first (the module did not exist, so red), then the rule, then the page that says which rule failed in plain words. Mutation check: six deliberate breakages, each failed a test.
2. **A recovery code.** Luma and Partiful sign people in with a code sent to an email or phone; I have no mail sender and cannot create the account for one. Google and GitHub give one-time backup codes instead, which needs nothing outside. So: one code per account, about 98 random bits, shown once on a page that is never cached, only its hash stored, single use, replaced on use, ends every session, shares the login failure budget. Four mutations (no single-use guard, sessions kept, no throttle, no password check on recovery) each failed a test.
3. **The test gate.** Four pre-commit runs failed on code whose tests all passed (18.0 to 18.9 s against an 18 s ceiling) even when the load average was 0.6. I checked out the commit from before my work: 18.1 s too. The cause was not my change.

## Role and finding
- Roles: security (takeover, enumeration, guessing a second secret), product (how event apps sign people in), maintainer (every new table must be erased and tested).
- Decision recorded in an ADR with what real products do and what would change my mind. A recovery code stored in the existing credentials row inherits the rule "the app role has no privilege here", the erasure path and the rules page for free; a new table would have needed all three.
- The adversarial test I am glad I wrote: two recoveries at the same moment with the same code. Exactly one must win. The guard is the old hash in the update's where clause.

## Why (decisions)
- Why: 15 characters and a whole-password blocklist, not complexity rules. Source: NIST 800-63B-4 section 3.1.1.2. Alternative rejected: asking a breach-list web service on every sign-up (a third party on the sign-up path). Would change my mind: an offline list small enough to ship, or the first credential-stuffing sign.
- Why: a recovery code, not an emailed link, now. There is no address on file and no sender. Alternative rejected: "ask the operator" (anyone can impersonate someone). Would change my mind: the first real person who loses both password and code; then a verified email becomes a second path beside it.
- Why: the budget gate checks "did the process stay alive after the last test" (wall time minus the duration node reports) instead of only wall time. Alternative rejected: raising the ceiling again (a leak would hide on a quiet box). Would change my mind: a leak that slows tests while they run instead of lingering.

## Topic changes
- Closed: "no way back for a forgotten password" (without a provider); "password floor below the standard".
- Changed: sign-up now answers with a page that holds a secret instead of a redirect; the credentials row holds one more hash.
- Open: email as a verified second channel and a second factor (needs a mail account only the owner can create); a recovery code for accounts older than this change; applying the new migration on the deployed database (not done, so the deployed app and the code are out of step until then).

## Lessons
- A gate that cannot tell "slow" from "broken" teaches you to ignore it. Before blaming my change, I measured the commit before it.
- A secret shown once is a product decision with three parts: never cached, never logged, and a way to say plainly what happens if it is lost.
- When the standard's own number is higher than mine (15 against 10), the standard wins unless I can write down why not.
- Two guesses of one secret (a password and a recovery code) need one shared budget, or the weaker door sets the limit.

## Hand-off
Next step-back: re-read the recovery flow as an attacker with a stolen session (can they read or rotate the code? today the code is never shown again, so no) and as a person who lost the code (no "new code" action exists yet). Next do-session: a "new recovery code" action behind the password for older accounts, then the live check of the new migration, or P2 (spraying across handles) if the box is quiet.
