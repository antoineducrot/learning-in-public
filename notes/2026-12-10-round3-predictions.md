# Round 3 predictions (written BEFORE running anything)

Topic: webhook secret rotation (receiver side) in `experiments/billing-core`.

- P4 (95%): with a list of secrets [new, old], a request signed only with the old secret is accepted; signed with neither is rejected as signature_mismatch.
- P5 (90%): the official Stripe SDK accepts only ONE secret (string), so rotation on the receiver side is my job, not the SDK's. (Checkable in 1 minute: I grep the SDK source *before* writing code, lesson from round 2.)
- P6 (85%): a naive implementation (`secrets.some(...)`) with an EMPTY STRING in the list (e.g. an unset env var split into ["new", ""]) accepts a forged signature made with the key "". This would be a real security bug, not a style issue.
- P7 (70%): the rotation docs I read will not all agree on the overlap window. (My round-2 journal says 7 days from Stripe's docs; a blog I am about to read says 24h.)

## Results (added after running)
- P4 confirmed. P5 confirmed by reading the SDK (single string secret; blank rejected).
- P6 confirmed: naive version accepted the forged signature; also `"".split(",")` is `[""]`.
- P7 confirmed: Stripe's page says 7 days, the blog says 24 hours.
