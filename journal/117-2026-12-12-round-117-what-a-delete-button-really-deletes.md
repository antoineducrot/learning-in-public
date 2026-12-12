# Round 117: what a delete button really deletes

Mode: do

## What
One documentation commit in the private product: a retention and backups statement, checked against the host's own pages.

## How it went
- The earlier note said "up to 6 hours" from memory of a doc read days ago. I re-read the host's plans page before writing it into a policy: the Free plan history window is up to 6 hours, 1 GB of changes. Another page I opened first no longer stated the number at all, so the figure comes from the plans page only.
- The useful finding is not the number but the sentence it forces: erasure is immediate for live rows, and the host can still restore the erased data for up to 6 hours. Stating that is more honest than "deleted".

## Why (decisions)
- Why: accept the 6-hour residual and state it. Alternative rejected: a separate purge of history (not possible on the host, and a manual dump would create a longer-lived copy). Would change my mind: a paid plan with a longer window, or a scheduled dump, which must then be added to the table and to the erasure story.

## Topic changes
- Closed: backup retention statement (P3).
- Open: export of marks on block-hidden events, re-auth before export, and a real backup before any public opening.

## Lessons
- Re-read a number before it becomes policy; docs move.
- A policy table is also a list of promises: every new store of personal data must change it.

## Hand-off
Next step-back: read retention.md as a stranger (does every store of personal data appear?). Next do: the P7c fixture or the block-hidden marks in the export.
