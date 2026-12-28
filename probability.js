/* Same Nine — probability data.
 * All figures are pre-verified by hand (see README.md).
 * Fixed sample: 1,000 emails. Sensitivity 90%, false-positive rate 10%.
 * Five discrete prevalence presets only, so every count is a whole email.
 */
'use strict';

/* Pre-verified counts for each spam share.
 * tp = correctly flagged spam, fn = missed spam,
 * fp = wrongly flagged legitimate, tn = correctly passed legitimate. */
var PRESETS = {
  1:  { tp: 9,   fn: 1,  fp: 99, tn: 891 },
  5:  { tp: 45,  fn: 5,  fp: 95, tn: 855 },
  10: { tp: 90,  fn: 10, fp: 90, tn: 810 },
  20: { tp: 180, fn: 20, fp: 80, tn: 720 },
  50: { tp: 450, fn: 50, fp: 50, tn: 450 }
};

/* P(spam | flagged) = tp / (tp + fp), as a percentage rounded to 1 decimal. */
function flaggedIsSpamPct(counts) {
  return Math.round(counts.tp / (counts.tp + counts.fp) * 1000) / 10;
}

/* P(flagged | spam) — the filter's catch rate. Always 90% in this lesson. */
function catchRatePct(counts) {
  return Math.round(counts.tp / (counts.tp + counts.fn) * 1000) / 10;
}

function totalFlagged(counts) {
  return counts.tp + counts.fp;
}

function totalSpam(counts) {
  return counts.tp + counts.fn;
}

/* The transfer quiz (factory QC): 5% defective, same 90% / 10% test. */
var TRANSFER = {
  total: 1000,
  defective: 50,
  tp: 45, fn: 5, fp: 95, tn: 855,
  answerPct: 32.1,               /* 45 / 140 */
  flaggedTotal: 140
};
