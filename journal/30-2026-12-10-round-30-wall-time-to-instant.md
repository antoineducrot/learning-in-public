## 2026-12-10 — Round 30 (22:35): the form sends a wall-clock time, the API wants an instant

**Why:** the thin UI's form (datetime-local input) has no offset, but the API accepts only instants. The conversion is the real risk in this step, so I did it before any HTML.
**Prediction (before):** a two-pass fix using Intl (guess, measure the zone's offset, correct once) gets regular times right, refuses times skipped by a DST jump, and picks one of the two instants for the repeated autumn hour.
**Tests:** summer/winter Paris, New York, a half-hour zone (Kolkata), the DST-start evening from an earlier decision, a skipped 02:30, impossible dates, and the repeated hour.
**Result:** all as predicted. For the repeated hour my code picks the later instant (standard time); I did not predict which one, so I pinned it in a test instead of assuming. Whether that is the right product behaviour is open (most calendars choose the earlier).
**Why hand-written and not a date library:** one function, no new dependency, the platform ships the zone database; I would switch if I needed recurrence.
**Lesson:** when two behaviours are both defensible, observe first, then assert, then decide deliberately. Open question: should the form show the resulting UTC time back to the user to catch zone mistakes?
**Topic changes:** new: ambiguous local time policy (open), echo of the interpreted time in the form; the post form and feed remain next.
