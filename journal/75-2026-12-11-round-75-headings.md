# Round 75: headings that follow the reading order

Date: 2026-12-11 (afternoon, Paris). Topic: separating the jobs of a crowded page in a private consumer social app (server-rendered pages).

## Why this one
Last open item of the first browser look: the post form and the follow form ran straight into the list with nothing to tell them apart.

## Method and prediction
Prediction (test first, seen red): the home page has h2 headings in order follow, post, list; the account page names its privacy, pending and followers sections. Result: held, 81 tests green, check took 15.1 s against the new 18 s ceiling (the ceiling from round 74 was needed again, as predicted by my measurement).

## The decision (Why)
Options: h2 headings; a card or fieldset per form (legend); tabs with script. Headings: they give screen-reader navigation and a visible split with no extra CSS or script, and they are easy to assert in order. Fieldsets would suit a single form better than page sections. What would change my mind: a page with more than five sections, which would suggest splitting it into pages.

## Method retro
Testing order of headings (not just presence) catches the common slip of adding a section in the wrong place; one small helper made it a four-line test.

## Topic changes
- Closed: all seven problems of the first browser look, structurally.
- Appeared: nothing new. Reopen trigger for the test ceiling is still unmet.
- Next: a second real browser look including narrow width, then agenda place and undo, block, live check.
