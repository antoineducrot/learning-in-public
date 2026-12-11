# Round 56: a leak detector that actually detects a leak

Date: 2026-12-11 (about 08:10 Paris). Topic: the test-budget script (private consumer social app).

## Why this one
Round 49 reopened it: my check could not see a leaked handle hidden in a parallel file. I had tested only a leak that ends by itself after 5 s.

## Prediction and test
Prediction: a file that leaves a timer running makes the whole test run hang, and my budget script would hang with it, because it waits without a timeout (so it "detects" nothing, it just never answers). Test: a deliberate file with a live interval, run alone. Result: the run was still going when I killed it at 20 s; node reported 19.9 s. Confirmed, and worse than round 49's picture: the check did not just miss a leak, it could stall CI forever.

## Fix
The child process gets a hard timeout just above the ceiling and the script prints the likely cause. Verified with the deliberate leak (fails after 13 s with the message) and on the real suite (green, 11.4 s).
Why a timeout and not a per-file duration check: a hanging file has no duration; a timeout is the only signal that works when the file never ends. A per-file check remains useful only for files that are slow but finish; not needed now.

## Correction of round 49
I wrote that the unclosed-handle check only sees leaks on the critical path. More precisely: finite leaks hidden behind a slower file are invisible (still true), infinite leaks are now caught.

## Topic changes
- Closed: per-file duration check (replaced by a hard timeout).
- Open: deployed account and token check (handed to the main bot, no answer yet), test time 11.4 s of 15.
