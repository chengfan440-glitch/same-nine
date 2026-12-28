# Same Nine — See Why 90% Isn't Always 90%

**A 60-second interactive lesson in conditional probability.**
Live demo: https://chengfan440-glitch.github.io/same-nine/

## Inspiration

Students can recite Bayes' theorem and still pick the wrong denominator. The
classic confusion — P(flagged | spam) vs. P(spam | flagged) — is usually taught
with a formula, and the formula is exactly what gets forgotten. We wanted a
lesson where the mistake happens to you first, and the correction is something
you can count with your own eyes: 1,000 squares, four groups, two denominators.

## What it does

Same Nine is a single-page interactive microlesson built around one puzzle: a
spam filter catches 90% of spam but also flags 10% of legitimate mail. If an
email is flagged, what is the probability it is actually spam?

- **Predict:** answer from intuition (1% / 8.3% / 50% / 90%) and get feedback
  written for the exact answer you chose.
- **Count:** a grid of 1,000 squares shows every email — 9 correctly flagged
  spam, 1 missed, 99 wrongly flagged, 891 correctly passed. Toggle between
  "Of all spam" (9/10 = 90%) and "Of all flagged" (9/108 = 8.3%).
- **Experiment:** change the spam share across five presets (1% / 5% / 10% /
  20% / 50%) and watch the grid, the counts and the answer move together.
- **Transfer:** a factory quality-control quiz with new numbers proves the
  idea transferred, not just the answer (45/140 = 32.1%).

No sign-up, no tracking, no formulas up front. A judge can open the page and
understand the point within sixty seconds.

## How we built it

Plain HTML5, CSS3 and vanilla JavaScript — no frameworks, no build tools, no
CDN, no external fonts or images. The 1,000-square matrix is a CSS grid driven
by one small data table; all probabilities come from five pre-verified presets
so the grid, the counts table and the headline can never disagree. Categories
are distinguished by fill pattern as well as colour, so the lesson works for
colour-blind users. The site runs from a local file or from GitHub Pages with
relative paths throughout.

## Challenges we ran into

The hard part was not the code, it was the pedagogy: making the denominator
visible. An early design showed only the final percentages, and the insight
never landed — so we rebuilt the page around the countable grid, where the 99
false alarms physically outnumber the 9 real catches. We also had to keep every
number a whole email: arbitrary sliders produced fractional emails, so we fixed
the lesson to five discrete, hand-verified presets. Finally, the matrix had to
stay readable on a phone, which meant re-flowing 1,000 squares from 50 columns
to 25 without losing the group structure.

## Accomplishments that we're proud of

A complete teaching loop — predict, confront, visualise, experiment, transfer —
in one static page with zero dependencies. The core insight survives without
reading any instructions: the same nine emails are 90% of one group and 8.3%
of another, and you can see both groups.

## What we learned

That a probability mistake is usually a counting mistake in disguise. When
learners can point at the denominator instead of remembering a formula, the
confusion disappears — and the same design (natural frequencies + a visible
denominator) generalises to any base-rate problem.

## What's next for Same Nine

More base-rate traps in the same format — medical testing, rare-disease
screening, hiring filters — each as a one-minute lesson with the same
predict-count-experiment-transfer loop. We also plan to run a small classroom
pilot to measure learning gains before adding more scenarios.
