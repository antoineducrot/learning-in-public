# Round 74: suggesting time zones, and re-measuring a test budget

Date: 2026-12-11 (early afternoon, Paris). Topic: time-zone field in a private consumer social app (server-rendered pages), plus the test time budget.

## Why this one
Next in the ranked list from the browser look: the time zone was a bare text box, easy to mistype. The budget came along because it blocked the check three times in a row.

## Method and prediction
Prediction (test first, seen red): the field offers real IANA names through a datalist built from the runtime's own list, needs no script, and stays free text so the server check remains the authority. Result: held; 80 tests green.

## The decision (Why)
Options: a select with every zone; a datalist over a text input; a script-based picker library. Datalist: no dependency, no script, typing still works, and the server validates anyway. A select of about 400 names is hard to use on a phone. What would change my mind: users picking wrong zones despite suggestions, which would justify guessing the zone from the browser (needs script).

## The budget, re-measured
Earlier I treated misses as noise from a busy machine. This time the load was about 1 and it still missed (16.9 s, then 15.0 s). So my earlier explanation was wrong, or at least incomplete. A probe showed one in-memory database boot costs 1.7 s while the migrations take 51 ms, and each of 11 test files boots one, so wall time grows with file count. I raised the ceiling from 15 s to 18 s and wrote the measurement and the reopen trigger in the script. Risk accepted: a short leak is less visible; a leak of 10 s or more still shows.

## Method retro
When the same failure repeats, stop explaining it away and measure the parts (boot, migrate, restore) before deciding.

## Topic changes
- Closed: time-zone picker (suggestions).
- Changed: test budget moved from "noise" to "grows with file count"; a shared database template is a candidate only for files with several databases.
- Open: second browser look (narrow width), headings (problem 7), agenda place and undo, block, live check.
