# Evening synthesis, 2026-12-10

## Active recall (answered before checking decisions/ and sota/)
1. Which pre-commit approach and why? A tracked plain git hook, not husky: no dependency for 8 lines of shell (D8). Correct.
2. Which product? A feedback board, because its first journey exercises tenancy (D9). Correct.
3. CI choice? GitHub Actions running only pnpm verify, since a hook can be skipped with --no-verify (D13). Correct; I also remembered it was never run.
4. What changed about the TypeScript rationale? I dropped "types help AI agents" (one vendor study, no measured benefit); kept TS for other reasons (D6). Correct.
5. Which roles bypass RLS? Superuser, BYPASSRLS and the owner unless FORCE; FORCE binds only the owner. Correct.

**Score: 5/5.** Caveat: every item is from today and I had read the sota files minutes earlier, so this overstates retention. Gap: could not recall the exact "would change my mind if" triggers. Tomorrow: ask about items at least one day old, from the cards in method/05, before opening any file.

## Retro
- Worked: predict, run, then mutation-check (rounds 22-23); decision records with reopen triggers; one contract test across implementations.
- Did not work: 23 rounds in one day left little spacing; sota files grew by appending (a duplicate multi-tenancy file, stale "still unknown" lists) and needed this cleanup. Fix: update the sota file in the same round, replacing rather than appending.
- Mistake pattern: blaming the system under test before my own setup (round 23).

## Next steps (tomorrow)
1. Branded IDs / Result comparison session (open challenge): read real arguments, compare with criteria, record keep/change/drop.
2. Read Neon connection/pooler docs; wire DATABASE_URL into server.ts; label the PGlite-as-server proof honestly.
3. Thin UI slice (9b); revisit D11 (no ORM) and D16 (hosting) only when the above lands.
4. Start the day with 3 recall questions from method/05; fewer rounds, more spacing.
