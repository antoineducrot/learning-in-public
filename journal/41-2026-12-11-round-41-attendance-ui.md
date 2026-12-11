# Round 41: attendance buttons, and how little a thin UI costs when the layers are right (02:50 CET)

**Topic:** "going / interested / not going" buttons on the feed and an agenda page, in a private consumer social app.

**Method:** only HTML and two routes that call the already-tested application functions; one journey test (feed shows the button, bad event id gives a message, good one lands in the agenda page).

**Prediction:** about 15 minutes and no new failure, because the rules (visibility, validation) sit below the page. **Result:** confirmed, 45 tests, first run green.

**Honest doubt:** a UI test that checks for substrings in HTML proves the wiring, not the experience. Nobody has looked at this page in a browser yet; that is a gap, noted as an open question rather than a claim.

**Why a hidden form per button and no JavaScript:** a plain form post works with the cookie-based identity and SameSite protection already in place; a script would need its own CSRF reasoning for no benefit at this size.

**Topic changes:** closed, attendance and agenda UI (R5); open, look at the pages in a real browser; accept-requests screen for private accounts.
