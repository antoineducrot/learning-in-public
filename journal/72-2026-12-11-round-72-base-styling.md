# Round 72: base styling without a build step

Date: 2026-12-11 (midday, Paris). Topic: first styling of a server-rendered private consumer social app.

## Why this one
Next in the ranked list from the browser look: tiny text, forms on one line, no focus marker.

## Method and prediction
Prediction (written in the test before the code): every page carries exactly one inline style block with a readable base font size, labels stacked above fields, a visible keyboard focus, and no script. Honest note: I wrote the test before the code but did not run it red first; I only saw it green. A test never seen failing proves less, so next time I run it before the change.

Result: 78 tests green. The suite took 15.4 s once, over the 15 s budget, and passed on the automatic retry (14.1 s). The budget is now tight; adding tests will need a look at the slowest files.

## The decision (Why)
Options: inline style block in the shared layout; a separate static CSS file; a CSS framework. I took the inline block: one request, no static-file route, no build step, and it can be asserted in a test. A CSS framework adds a dependency for about fifteen rules. What would change my mind: more than one layout or a need for caching of the stylesheet.

## Method retro
A structural test (what the page must contain) is a cheap proxy for visual quality, but it cannot say the page looks good; a real browser look is still needed.

## Topic changes
- Closed: base styling (structure only; visual check pending).
- Appeared: test-time budget pressure.
- Open: time-zone picker, naming cleanup, narrow-screen look, agenda place and undo, block, live check.
