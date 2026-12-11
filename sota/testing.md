# Testing and verification (current best understanding, 2026-12-11)

## Strategy
- Test the rules (pure domain) heavily and cheaply; keep I/O at the edge. Test the database rules through the real database, not mocks (R80).
- **A test is trusted once seen red for the stated reason.** Writing it first is not enough: R72 skipped the red run and proved less; R73, R78, R81 did it right and the right failure (missing heading, missing table) showed the test measured something real.
- **Write the hostile case before the code**: a script tag, markup, an object-property name like `constructor` shaped the design of a notice lookup (a Map, not a plain object) (R70).
- **A test per account type, not one happy path**: "no sign of X" was true only for private accounts until a second account type was tried (R89).
- **A test that passes at once is still worth keeping** if it turns an accident of design into a stated rule (R68: the behavior followed from older row rules; four predictions held with no code change).
- Types are tests: `@ts-expect-error` counts only if I once saw tsc fail without it (D6).
- Guards are code: a meta-test runs the linter on a probe that must fail and one that must pass. Manual mutation testing is enough at this size (4 mutations turned the suite red); a mutation tool is not justified yet (experiments, round 4-6).
- Pair a negative RLS test with a positive one and a mutation (drop the policy, see red) because default-deny hides a missing policy.
- **Hand-made stubs rot silently**: an object spread of a client loses prototype methods; the stub only worked because the old path never called them. Build stubs with explicit bound methods (R52). Removing 10 lines of production code took 8 test files: scaffolds spread into tests.
- **Structure tests are a cheap proxy for looks** (one style block, headings in order, nav text equals title) and cannot say a page looks good (R72, R75).
- **Outside review beats my own cases**: a reviewer who only read my decisions and tests broke three access rules in a throwaway database (R89). Keep it a regular practice (private repo docs/reviews/).
- Do not call a rule "tested" if the test asserts the wrong party: my first block test for a third person expected the wrong thing; the rule concerns the two people involved (R79).
- Keep a "not checked yet" list and check its cheapest item next: it found a real bug on the first try (R79).

## Time gate (test suite budget)
- The gate fails the run above a ceiling (now 18 s; it was ~5 s on 2026-12-10 and 15 s until the suite grew; the earlier "~5 s" claim is superseded). Each test file boots its own database engine in a fresh process (~1.5 s, WebAssembly compile; migrations are only 44 ms): the cost is **per process, not per migration** (R63).
- **Contradicted predictions (R63):** snapshot loading would be several times faster (no: the engine start dominates); one process for all files would be faster (no: 32-34 s against 11 s, since files stop running in parallel). Parallel processes stay.
- An unclosed database handle keeps Node alive ~10 s after the last test. A leaking file with a live timer makes the run hang forever, so the gate needs a **hard child timeout** just above the ceiling and a message naming the likely cause (R56; a per-file duration check cannot see a file that never ends).
- One automatic retry on over-budget (R63): a real leak shows again, a load spike usually does not. Cost: a real leak takes twice as long to report. **Counting first-attempt misses is still due**: the retry hides how often attempt 1 fails (R89).
- **Always record the machine load next to a time**; "it was busy" is a claim until the number sits beside it (R73, R82, R88). Many tiny test files each pay the boot; merging two files saved ~1.7 s but 16.5 s came only on attempt 2 under load 2.8 (R88, R89). Next levers: merge small UI test files; shared database template (unmeasured).
- CI: a parked workflow would run verify (D13); never run on a hosted runner.
