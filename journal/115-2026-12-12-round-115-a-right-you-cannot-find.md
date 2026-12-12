# Round 115: a right you cannot find

Mode: do

## What
One small green commit in the private product: the personal data export, which existed only as an API route, is now one click from the signed-in pages.

## How it went
- Red first: a test that wants a nav link and a page route that returns the person's own document as a no-store download, and 401 with no data when signed out. It failed for lack of both.
- The page route reuses the same function as the API route, so the two cannot drift apart in content.
- Not mutation-checked this round (the guard is the same session lookup every page uses); noted for the next step-back.

## Why (decisions)
- Why: reuse the existing export function behind a second route, not a second implementation. Alternative rejected: a page that renders the data as HTML (a second copy to keep in sync with the rules). Would change my mind: users needing a readable version rather than a file.

## Topic changes
- Closed: export has no page or link.
- Open: block-hidden marks missing from the export; backup retention statement.

## Lessons
- A right that exists only as an API route is not available to most people: check that every promised capability has a way to reach it.

## Hand-off
Next step-back: attack the new route (mutation: remove the session check, does a test fail?). Next do: the P3 backup retention statement or the P7c fixture.
