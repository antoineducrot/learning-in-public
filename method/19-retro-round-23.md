# Retro — round 23
- Worked: a contract test run over every implementation; a mutation showed it actually bites.
- Mistake: blamed the driver first for a "relation does not exist" error; the cause was my own schema reset. Check the test setup before suspecting the system under test.
- Gap: the proof uses PGlite as the server; label it as such until a real Postgres is available.
