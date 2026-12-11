# Round 52: deleting the weaker path (stage 2)

Date: 2026-12-11 (about 06:50 Paris). Topic: finish API authentication (private consumer social app, R7).

## Why this one
Round 51 left two ways to identify a caller. The weaker one defines the security level, so the work is not done until it is gone.

## Method
Prediction: moving every test from the header to tokens is mechanical, and the new assertion "header alone gives 401" is red on the old code. Result: red on the old code (confirmed by running the new test against the committed version), green after.

## Surprises (what the tests taught me)
- A test double built with an object spread of a database client lost the client's methods, which live on the prototype. It had only worked because the old code path never called them. Lesson: when production code starts using a new method of a dependency, every hand-made stub of it silently becomes wrong. Build stubs with explicit bound methods.
- Tests with their own database needed their own tokens, because tokens live in the database they were minted in.
- It took about 8 files of test edits to remove 10 lines of production code: scaffolds spread into tests.

## Not verified
The deployed copy: accounts must be created there and any caller that used the old header must switch to a token. Written as a follow-up, not tested.

## Topic changes
- Closed: placeholder identity everywhere (pages and API).
- Appeared: deployed callers need an account and a token.
- Open: registration throttle, per-file test duration check, session cleanup.
