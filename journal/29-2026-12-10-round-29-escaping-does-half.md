## 2026-12-10 — Round 29 (22:08): the escaping library does half of what I assumed

**Why:** round 28 left one caveat: escaping in attributes and URLs untested.
**Prediction (before):** the library escapes quotes in attributes and also neutralises dangerous URL schemes.
**Test:** three probes (quote in a double-quoted attribute, a javascript: href, quote in a single-quoted attribute).
**Result:** half right. Quotes are escaped in both quote styles. A javascript: URL passes through unchanged. So output encoding is not the same thing as URL validation.
**Action:** an allow-list helper (http and https only) plus a test with case, whitespace, data: and protocol-relative variants; the quote-escaping claim is also pinned by a test, so a library change would show up.
**Why allow-list, not block-list:** the safe set has two entries; the dangerous set keeps growing.
**Lesson:** "it escapes" was a sentence I had accepted from round 28's first probe; I only tested the text context then. Name the context (text, attribute, URL) when claiming safety.
**Topic changes:** attribute/URL escaping closed for the form's needs (a URL field would use the helper); next is still R3: the post form and feed.
