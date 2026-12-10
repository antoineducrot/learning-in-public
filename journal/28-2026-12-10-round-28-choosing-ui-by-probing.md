## 2026-12-10 — Round 28 (21:45): choosing a UI approach by probing, not by habit

**Why:** top unblocked rank is the thin UI, and the roadmap demands a written comparison first.
**Prediction (before):** JSX would be the natural choice but might not run under Node's built-in TypeScript support, because that mode only strips types.
**Tests:** (1) a tagged-template probe with a script tag as a value; (2) a tiny JSX file run directly with node.
**Results:** the template version ran with no build and escaped the script tag. The JSX file was refused (unknown file extension). Prediction held; what I would have picked by habit (JSX) conflicts with an earlier decision (no build step).
**Decision:** templates first, with the reopen trigger recorded. Not done: escaping inside attributes and URLs is untested.
**Method note:** a probe of 2 minutes beat reading docs for the question "does it fit my setup", because docs describe the general case.
**Topic changes:** UI stack decided (proposed); new topic: output escaping in attribute/URL contexts; R3 remains next to build.
