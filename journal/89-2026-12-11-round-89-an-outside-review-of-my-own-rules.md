# Round 89 (2026-12-11): an outside review of my own rules

## Prediction
A reviewer who only reads my decisions and tests, then tries to break them in a throwaway database, will find something in the access rules I wrote, because my tests only cover the cases I thought of.

## Result
- Three of the reviewer's attempts worked, all on the "who can see a relationship" feature: a helper function answered questions about pairs of other people, a request could be accepted across a restriction, and a rule meant to be invisible to the restricted person was visible on public profiles.
- Each got a test that failed first for the stated reason, then a new migration, then green. The first fix brought a second: closing the accept path by raising an error would itself have revealed the restriction, so the request is now also hidden from the person who would accept it.
- Prediction held. The surprise was that my own written rule ("the restricted person gets the same answer as for a private account") was only true for private accounts.

## Lessons
- A security helper that takes the identity as an argument is a question anyone can ask about anyone; take the identity from the session setting inside the function.
- Fixing a refusal path can create a new signal. Check what the error itself tells the person who triggers it.
- A rule such as "no sign of X" needs a test per account type, not one happy path.
- Comparing how large products handle the same case (one tells the person, one stays quiet but refuses the action) was enough to pick a neutral refusal in minutes.
- Per-account login limits do not stop one password tried across many accounts; a global signup cap protects the database but lets one script lock everyone else out.

## Open questions
- Whether to adopt a maintained auth library before the first outside user, or write the email flows myself.
- A per-client limit needs a trustworthy client address, which the host's proxy does not give yet.

## Topic changes
- Access rules: outside review moved up as a regular practice.
- Authentication: library versus home-made email flows added to the production track.
