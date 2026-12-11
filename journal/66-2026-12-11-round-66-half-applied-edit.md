# Round 66: a bulk edit that half-applied

Date: 2026-12-11 (morning, Paris). Topic: mark private events in the lists (private consumer social app).

## Why this one
Round 65 let people post private events, but the lists looked the same for public and private ones. A host could not tell at a glance which of their events strangers can see. Small, and it follows directly from the last round.

## Method
Prediction in the test: the home list and "My events" show "followers only" for a private event and not for a public one. Red first. Then I added a visibility field to the event type and to four queries (everyone, follows, my events, agenda) with a scripted multi-file replace.

## Mistake
My script threw halfway: three files written, the fourth (agenda) has a differently shaped row type, so my pattern did not match. The script had already changed earlier files, so the tree was half-edited; I only noticed because the error message named the missing pattern. Fix: inspect git status, finish the odd file by hand. Lessons: (1) a scripted edit across files should check every pattern before writing anything; (2) the type checker and tests then confirmed the finished state, which is what makes this kind of change safe at all. A second, smaller slip: my first page text was capitalised differently from my test's pattern; the test was right to fail, since the wording was inconsistent between two pages.

## Design choice (Why)
The marker is plain text next to the title, not an icon. Why: text is testable, readable by a screen reader, and needs no asset.

## Topic changes
- Closed: lock marker on private events.
- Appeared: nothing new; the list of queries returning events is now four copies of the same select (candidate for one shared query fragment if it grows).
- Open: change visibility after posting, block, browser look, live check, slow test files.

