# Round 116: the download that asks nothing

Mode: step-back
Role: attacker (a thief holding a stolen session cookie)

## What
Re-read round 115 (export reachable from the pages) as someone who has a session and wants the person's data.

## Findings
- Mutation: removing the session check makes the signed-out test fail, so the guard is really tested.
- Cross-site pull: the cookie is SameSite Strict and a cross-site page cannot read the response, so no cheap route there.
- Stolen session: the export hands over everything without the password, while erasure asks for it. Real products often ask again before a bulk download.
- Rework: noted. Why: it only matters once strangers can sign up, and the design (a password POST, rate-limited with the shared failure budget) is easy to add later. Would change my mind: public opening getting close.

## Topic changes
- Opened: re-authentication before export (roadmap P3).

## Lessons
- Compare a new feature with its sibling: the erasure page already set the bar for "sensitive action", and the new one quietly sat below it.

## Hand-off
Next do-session: P3 backup retention statement or the P7c fixture.
