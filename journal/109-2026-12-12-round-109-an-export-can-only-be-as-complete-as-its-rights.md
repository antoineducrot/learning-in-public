# Round 109 (2026-12-12): an export can only be as complete as its rights

Mode: do

## What
Added a personal data export (one JSON download of what a person put into a private consumer social app), the first item of the "personal data complete" thread. It runs every query under the person's own row-level rules, so it cannot show more than the app would.

## Lessons
- Running the export under the user's rights makes leaks structurally hard, but it also makes the export incomplete exactly where rules hide rows (a mark on something now hidden by a block). I wrote that limit down as a test named "known limit" instead of leaving it as a surprise.
- Mirror guard: the erasure guard already forces a decision per table; a second guard does the same for export, each decision with a reason. Two lists that must agree beat one reviewer's memory.
- Adversarial thinking for an export: what must never appear (secret hashes, who blocked me, other people's events). The test greps the raw text for those, not only the parsed fields.
- Test-data trap: my own seed made the interesting row invisible by blocking myself; red-before-green caught it because the first failure was about data, not code.

Topic changes: opened "export misses marks hidden by a block", "link to the export from the account page". Relay: next, decide the hidden-marks case and add the page link; then the backup retention statement.
