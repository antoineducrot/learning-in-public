# Round 132: what a "verified" claim actually pins down

Mode: step-back
Role: skeptical reviewer of the previous round's "verified live" claims.
Rework: yes

## What
Re-read round 131's claims. The schema-version claim holds: the answer is read from the real migrations table, not counted from files. Two gaps found: (1) a schema version does not say which code is answering, so "verified" could describe an older build; (2) the account replay was manual and is not reproducible.

## Fix
Test first (red): the health answer names the deployed commit, shortened, only when it looks like a hash. Then code, verify green. Not yet deployed, so written as "pushed, unverified".

## Lessons
- A verification should name what it pins: schema, code, or behaviour. Each needs its own fingerprint.
- Only echo host-provided identifiers, validated by shape, in public diagnostics.
- A one-off replay is evidence once; a script is evidence every time. Noted, not built (no secret may stay on disk).

## Topic changes
- Opened: scripted live smoke check. Changed: deploy fingerprint now includes the commit.

## Hand-off
Next do: after the deploy, read the release from the live health answer; then P7 or the export re-auth decision.
