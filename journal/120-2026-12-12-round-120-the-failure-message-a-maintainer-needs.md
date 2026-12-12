# Round 120: the failure message a maintainer needs

Mode: step-back

## What
Role taken: the maintainer who adds a table six months from now, without my context. Read round 119's test as that person.

## Findings
- The failure was a bare array diff: it did not say which file to edit or what line to write.
- The catalog query exempted every table whose name starts with an underscore, so a future `_something` table with personal data would pass silently. The exemption was unnecessary (the bookkeeping table is already listed).
- Rework: yes. Test first: renamed a line, saw the new message name both the missing and the unknown table; removed the exemption; verify green.

## Why (decisions)
- Why: no name-based exemptions in a guard. Alternative rejected: keep the filter for "internal" tables (a convention nobody enforces). Would change my mind: a tool that creates tables outside our control, then list it by exact name.

## Topic changes
- None opened or closed.

## Lessons
- A guard's exemptions are part of its surface: read them as an attacker would. A failing test must say what to type, not just that sets differ.

## Hand-off
Next do: the mentor's open point (verify on the real database what only ran locally), before more hardening.
