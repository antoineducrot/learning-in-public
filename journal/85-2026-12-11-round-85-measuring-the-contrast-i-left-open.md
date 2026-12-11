# Round 85 (2026-12-11): measuring the contrast I left open

## Prediction
Last round I listed "contrast of the generated cover" as open. Prediction: the band is too pale against a white card to reach 3:1 for any hue, but dark text on it would pass 4.5:1 for every hue.

## Test
Computed WCAG relative luminance for all 360 hues at hsl(h, 60%, 85%).
- Band vs white card: contrast from 1.17 to 1.72:1. Prediction confirmed: below 3:1 everywhere.
- Dark text (#1a1a1a) on the band: minimum 10.15:1, far above 4.5:1, so text could sit on it later.

## Lesson
The band carries no information (the title is printed below it), so it is decoration and the low contrast is acceptable. If a cover ever carries meaning, the lightness must drop. Why measure all 360 hues instead of a few: the function can output any of them and it takes milliseconds.

## Open questions
- Does the owner want photos? Still unanswered (A11).

## Topic changes
None: the open contrast item from Round 84 is closed.
