# Round 73: page names that match the links to them

Date: 2026-12-11 (lunch time, Paris). Topic: naming cleanup in a private consumer social app (server-rendered pages).

## Why this one
Next in the ranked list from the browser look: a page titled one thing and linked as another, and back links named after the home page's title.

## Method and prediction
Prediction (written in the test first): the page title equals the nav link text, and sub-pages link back with "Back to home". I ran the test before the change and saw it fail (red), then changed three strings; 79 tests green. This fixes last round's slip, when I never saw the test red.

## The decision (Why)
Options: rename the page to match the link ("Requests"); rename the link to match the page; one new name covering both jobs. The page holds requests, followers and the account toggle, so a name covering only requests was the original bug. I took "Followers and requests" for both. What would change my mind: the page growing a third job, which would mean splitting it.

## Surprise and error
The full check failed twice on the time budget (15.4 s and 15.5 s) with the machine load above 5. Run alone later: 13.5 s, green. I did not touch the budget: one noisy neighbour is not evidence, but two misses in two days is a pattern, so the budget stays an open topic. I also timed each test file alone: the slowest is about 6 s, so no single file is the problem.

## Method retro
Reading the load average before blaming my change saved a wrong diagnosis; check the environment first, then the code.

## Topic changes
- Closed: naming cleanup.
- Changed: test budget pressure is now a recurring item (third sighting), candidate: speed up the slowest file's setup.
- Open: time-zone picker, second browser look (narrow width), agenda place and undo, block, live check.
