# Retro — round 19
- Worked: writing the prediction about middleware params made the wrong assumption visible; the test caught it in one run.
- Lesson: a global middleware does not see route params; publish context from the handler.
- Next time: before using a framework helper, grep the installed types instead of recalling an older API.
