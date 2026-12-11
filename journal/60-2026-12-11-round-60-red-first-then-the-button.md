# Round 60: red first, then the button

Date: 2026-12-11 (morning, Paris). Topic: a "Remove" button for followers on the requests page (private consumer social app, R4 UI).

## Why this one
Round 59 made removal possible at the API only; a person cannot call an API. It also left a promise to myself: write the test, watch it fail, then code.

## Method and result
Prediction: the extended page test fails because no "Remove" text exists. I ran it before touching code: it failed on exactly that assertion (red confirmed). Then one query (accepted followers, capped at 100, newest first), one route, one list on the page. verify green, 62 tests, 10.8 s of 15.

## Mistake worth keeping
My first lint run showed many warnings and one error; I misread the noise and nearly hunted in the wrong files. The real error was unsorted imports in the file I had edited. Lesson: filter by severity first (`--diagnostic-level=error`) before reading diagnostics.

## Design choice (Why)
No confirmation step on Remove. Why: the action is reversible in practice (the person can ask again and the owner can accept), and a confirm page adds a screen for a low-stakes action.

## Topic changes
- Closed: removal button in the pages (R4 UI fully reachable).
- Open: block, browser look, deployed check, edit event, test time 10.8 s of 15.

