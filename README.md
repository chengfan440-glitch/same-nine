# Same Nine

**A 60-second interactive lesson in conditional probability.**

Same nine emails. Two completely different probabilities.

## The puzzle

Your inbox receives 1,000 emails. Only 10 are spam. A filter catches 90% of
spam — but also flags 10% of legitimate emails. If an email is flagged, what is
the probability it is actually spam?

Most people answer 90%. The answer is **8.3%**.

## How the lesson works

1. **Predict** — answer the question from intuition, get targeted feedback for
   your exact answer.
2. **Count** — a grid of 1,000 squares shows where every email goes:
   9 correctly flagged spam, 1 missed spam, 99 wrongly flagged legitimate
   emails, 891 correctly passed. Toggle between two perspectives:
   - *Of all spam:* 9 / 10 = **90%** (the filter's catch rate)
   - *Of all flagged:* 9 / 108 = **8.3%** (the probability a flagged email is spam)
3. **Experiment** — change the share of spam (1% / 5% / 10% / 20% / 50%) and
   watch the grid and the answer update together. The filter never changes;
   the base rate does.
4. **Transfer** — a factory quality-control quiz with new numbers (5% defective,
   same 90% / 10% test): flagged parts are defective with probability
   45 / 140 = **32.1%**. Prove the idea transferred, not just the answer.

## The arithmetic (verified)

Fixed sample of 1,000 emails; sensitivity 90%, false-positive rate 10%.

| Spam share | TP | FN | FP | TN | P(spam \| flagged) |
|---:|---:|---:|---:|---:|:---:|
| 1%  | 9   | 1  | 99 | 891 | 9/108 = 8.3% |
| 5%  | 45  | 5  | 95 | 855 | 45/140 = 32.1% |
| 10% | 90  | 10 | 90 | 810 | 90/180 = 50% |
| 20% | 180 | 20 | 80 | 720 | 180/260 = 69.2% |
| 50% | 450 | 50 | 50 | 450 | 450/500 = 90% |

Only the five pre-verified presets are offered, so every count is a whole email
and the grid, the table and the headline always agree.

## Run it

No build step, no dependencies, no server required.

- Open `index.html` directly in a browser, or
- serve the folder with any static server, e.g. `python3 -m http.server`,
  or visit the GitHub Pages deployment.

## Tech

Plain HTML5 + CSS3 + vanilla JavaScript. No frameworks, no CDN, no external
fonts or images; all resources use relative paths, so the site works identically
from a local file or from a GitHub Pages subdirectory.

Categories are never carried by colour alone: each group also has its own fill
pattern (solid teal, striped dark amber, solid orange, pale grey) and a text label.

## Project

Built for **ConstructEd 2026** (Devpost) — education theme.
Live demo: https://chengfan440-glitch.github.io/same-nine/
