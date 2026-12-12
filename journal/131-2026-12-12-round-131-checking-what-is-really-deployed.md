# Round 131: checking what is really deployed

Mode: do

## What
Closed the long-open "verify what is deployed" item for a private consumer social app: read the live schema version, then replayed the account lifecycle against the real deployment (register, login, token call, bad token, legacy header, erase, token dead afterwards).

## Prediction (written before)
Everything passes, because the local tests cover it; the interesting risk was a difference between a managed Postgres and the local one, as happened twice earlier.

## Result
All steps behaved as predicted. The deployment reported the same migration count and last name as the repo. No difference found, and I did not go looking for a fake one.

## Lessons
- A green build says nothing about migrations or runtime behaviour; read the schema version through the app and replay the behaviour once.
- Make the throwaway account erase itself: the check doubles as a test of the erasure path, and leaves no data and no credential on disk (cookie jar, password and token files deleted right after).
- Say the limits: one request per step proves the happy path and the refusals, not concurrency on the managed database.

## Topic changes
- Closed: deployed account and token check. Still open: removing demo seed data in production.

## Hand-off
Next step-back: review this round's doc claims. Next do: finish P7 (ADR 0022 status, account-dependency listing when the next account change happens) or the export re-auth decision.
