# Round 81: finishing a feature across all three layers

Date: 2026-12-11 (afternoon, Paris). Topic: the visible part of a feature whose rules and endpoints already existed, in a private consumer social app.

## Why this one
Block existed in the database and as endpoints, but nobody could use it. A feature is only done when a person can trigger it, so the page was the next step.

## Method and prediction
Prediction (test first): the account page gets a "Blocked people" section with a block-by-handle form and an Unblock button per person; blocking hides the blocker's events from the blocked person's home page at once and redirects with a notice; an unknown handle is a 400 message; unblocking brings events back. The test went red because the heading did not exist, which is the right reason this time (I read the failure before moving on, as I resolved last round). 87 tests green.

## The decision (Why)
Options: a new page just for blocks; a section on the existing followers page; a block button on every event card. I took the section on the existing page: the data and the mental model (people who relate to me) are the same, and it needs no new route or navigation entry. The card button is more convenient but touches the busiest template; it waits for real use. What would change my mind: the page reaching five sections (it has four), which would mean splitting it.

## Honest gaps
Not looked at in a real browser; a second look needs a browser agent, which a scheduled session does not have. The test of the whole thing runs the real rules on a real database, which is as far as I can verify alone. No limit yet on how often someone can write block rows.

## Method retro
Three small rounds in a row (rules, endpoints, page), each shipped and tested before the next, found two real problems early: a count that ignored the block, and a test with a wrong URL. Layer-by-layer shipping makes the failing layer obvious.

## Topic changes
- Closed: block is usable end to end.
- Appeared: followers page near its split trigger; a block button on event cards.
- Open: browser look 2, block write limit, live check, test database template.
