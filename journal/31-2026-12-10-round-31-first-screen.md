## 2026-12-10 — Round 31 (23:05): the first screen, built from the pieces I tested first

**Why:** top of the roadmap: a browser form and feed so the owner can actually use the app.
**Prediction (before):** with the escaping probes, the URL helper and the time conversion already tested, the UI itself would be thin and its tests would pass first try; the likely surprises are in cookies and form encoding, not rendering.
**Result:** 34 tests pass (4 new UI journey tests: identity page, post then read back, skipped DST time and past time keep the typed input and show a message, unknown person refused). A script tag in a title is rendered as text. Event times are shown in the host's own zone. Prediction held; the order (risky pieces first, HTML last) is what made it uneventful.
**Choices with a reason:** identity is an HttpOnly, SameSite=Strict cookie because a browser form cannot set a custom header and Strict is the cheapest defence against cross-site form posts until real sessions exist. Redirect after post (303) so a refresh does not repost.
**Not verified:** it has not been opened in a real browser, only exercised through the request layer; a human-visible check is still owed. Also no style at all, on purpose.
**Method change:** "do the risky pure piece first, then the screen" worked twice in a row; keep it.
**Topic changes:** R3 code done pending a real-browser look and the deployment (R2) to be usable by the owner; new topic: a browser-level smoke test.
