# Round 70: telling the user that the action worked

Date: 2026-12-11 (midday, Paris). Topic: feedback after actions and keeping the user's place (private consumer social app, server-rendered pages).

## Why this one
It was the top-ranked problem from the browser look in round 69: after Save or Going the page reloaded with nothing said, and Going jumped to another page.

## Method and prediction
Prediction (written before the code): after an action, the redirect carries a short known code, the target page shows fixed text for it, unknown or hostile codes show nothing, and Going returns to the page it came from. I wrote three tests first and saw them fail (4 red, one of them an old test whose expected redirect had to change on purpose). Then green: 74 tests, full verify clean.

Result: the prediction held. One surprise: the lint step failed on import order after the change, which the formatter fixed; a reminder to run the formatter before reading a lint failure as a real problem.

## The decision (Why)
Options for the message: a code in the redirect URL mapped to fixed text on the server; a flash cookie; the text itself in the URL; client-side script. I took the code: stateless, testable by reading the redirect, and nothing from the request is ever written into the page. The text-in-URL option is a reflected-input hole. Going's return page uses the same idea: a hidden field limited to a closed list of pages, never a URL given by the client, so there is no open redirect. Cost accepted: a page refresh shows the notice again. What would change my mind: messages with parameters, or several at once.

## Method retro
Writing the hostile-input case in the test first (a script tag, a markup string, an object-property name like `constructor`) shaped the design: a plain object lookup would have failed the last one, so the list is a Map. Writing the attack case before the code is cheaper than finding it afterwards.

## Topic changes
- Closed: feedback after actions; Going stays on its page.
- Appeared: the agenda still shows no place and offers no undo; a refresh repeats a notice.
- Open: confirm before cancel, base styling, time-zone picker, naming cleanup, narrow-screen look, block, live check.
