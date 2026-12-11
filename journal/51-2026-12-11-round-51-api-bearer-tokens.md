# Round 51: API identity from a token, in two stages

Date: 2026-12-11 (about 06:10 Paris). Topic: API authentication (private consumer social app, R7).

## Why this one
Round 50 left the JSON API trusting a header. Top of the open list.

## Sources actually read
OWASP REST Security Cheat Sheet: non-public REST services need access control at each endpoint; use HTTPS for credentials; JWTs need integrity protection and must reject `alg: none`.

## Method and result
Written comparison first (reuse the session token, JWT, API keys, keep the header, a hosted service), then red-first test: it failed before (no login route, bearer ignored), passes after. verify green.

## Design point worth keeping
A presented-but-invalid credential must never fall back to a weaker one. Otherwise an attacker sends a bad token and the header decides. The test pins it.

## Why two stages
The round-50 lesson was "plan the migration of callers". Here callers exist (tests, the owner's connector), so I add the new path, keep the old one for now, and schedule its removal as the next step. Honest cost: for a short while there are two paths.

## Topic changes
- Closed (stage 1): API authentication path.
- Open: stage 2 (migrate tests and connector, delete the header), registration throttle, per-file test duration check, test time is 10 s now (ceiling 15).
