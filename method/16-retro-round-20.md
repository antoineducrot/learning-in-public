# Retro — round 20
- Worked: running the real thing with curl found a bug (plain-text 404) that all 18 in-process tests missed, because they only exercised known routes.
- Lesson: contract tests must include the unhappy paths of the framework itself (unknown route, wrong method, bad JSON), not only my handlers.
- Next time: after adding an entry point, curl at least one success, one unknown route, and one shutdown.
