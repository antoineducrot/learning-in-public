# Retro — round 18
- Worked: measuring by phase (import, boot, migrate, tests, exit) found the real cause in 5 small probes; my prediction (boot x instances) was wrong, and I only saw it because I printed timestamps at end-of-file and at process exit.
- Lesson: "slow tests" can be slow *exit*, not slow tests. Compare the runner's own test durations with wall time first.
- Next time: time the whole run and the sum of test durations before hypothesizing.
