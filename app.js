/* Same Nine — page flow, quizzes, grid rendering, experiment.
 * Depends on probability.js (PRESETS, TRANSFER, helpers).
 */
'use strict';

var $ = function (id) { return document.getElementById(id); };

/* ---------- grid rendering ---------- */
function renderGrid(el, counts, highlight) {
  // Grouped layout: TP, FN, FP, TN in order, so groups are countable.
  var order = [['tp', counts.tp], ['fn', counts.fn], ['fp', counts.fp], ['tn', counts.tn]];
  var html = '';
  order.forEach(function (pair) {
    var cls = pair[0], n = pair[1];
    var dim = highlight && highlight.indexOf(cls) === -1 ? ' dim' : '';
    for (var i = 0; i < n; i++) {
      html += '<div class="cell ' + cls + dim + '"></div>';
    }
  });
  el.innerHTML = html;
}

/* ---------- Step 1: intuition quiz ---------- */
var QUIZ_FEEDBACK = {
  '90': {
    correct: false,
    html: '<p class="answer-line">Not quite &mdash; 90% is the filter&rsquo;s catch rate, not the answer.</p>' +
      '<p>90% answers a different question: &ldquo;Of all <em>spam</em>, how much gets flagged?&rdquo; ' +
      'The puzzle asks the reverse: &ldquo;Of all <em>flagged</em> mail, how much is spam?&rdquo; ' +
      'That denominator is much bigger &mdash; scroll down and count it.</p>'
  },
  '50': {
    correct: false,
    html: '<p class="answer-line">Not 50% &mdash; a flagged email is far more likely to be legitimate.</p>' +
      '<p>There are only 10 spam emails in the whole inbox, but the filter&rsquo;s 10% mistake rate ' +
      'on 990 legitimate emails creates 99 false alarms. 9 real catches against 99 false alarms ' +
      'is nowhere near a coin flip.</p>'
  },
  '1': {
    correct: false,
    html: '<p class="answer-line">Close in spirit, but 1% is the wrong fraction.</p>' +
      '<p>1% is the share of spam in the whole inbox (10 of 1,000). The question is narrower: ' +
      'among the 108 emails the filter actually flagged, how many are spam? That is 9 of 108.</p>'
  },
  '8.3': {
    correct: true,
    html: '<p class="answer-line">Correct &mdash; 8.3%.</p>' +
      '<p>Only 9 of the 108 flagged emails are really spam: 9 / 108 = 8.3%. ' +
      'You picked the right denominator. Below, see exactly where those 108 flags come from.</p>'
  }
};

var quizAnswered = false;
document.querySelectorAll('#quiz .option').forEach(function (btn) {
  btn.addEventListener('click', function () {
    if (quizAnswered) return;
    quizAnswered = true;
    var value = btn.getAttribute('data-value');
    var fb = QUIZ_FEEDBACK[value];
    document.querySelectorAll('#quiz .option').forEach(function (b) {
      b.disabled = true;
      if (b.getAttribute('data-value') === '8.3') b.classList.add('is-correct');
      else if (b === btn) b.classList.add('is-wrong');
    });
    btn.classList.add('is-selected');
    var box = $('quiz-feedback');
    box.innerHTML = fb.html;
    box.classList.toggle('wrong', !fb.correct);
    box.hidden = false;
    $('quiz-hint').hidden = true;
    $('quiz-reveal').hidden = false;
  });
});

/* Reveal Step 2. Registered once at init (not inside the answer handler),
 * so restarting the lesson never stacks duplicate listeners. */
function revealMatrix() {
  $('matrix').hidden = false;
  setPerspective('spam');
  $('matrix').scrollIntoView({ behavior: 'smooth' });
}
$('quiz-reveal').addEventListener('click', revealMatrix);

/* ---------- Step 2: perspective toggle ---------- */
function setPerspective(which) {
  var counts = PRESETS[1];
  var result = $('perspective-result');
  var note = $('perspective-note');
  var caption = $('grid-caption');
  if (which === 'spam') {
    $('view-spam').classList.add('is-active');
    $('view-flagged').classList.remove('is-active');
    result.innerHTML = '<span class="fraction">9 / 10</span> = <span class="pct">90%</span>';
    note.textContent = 'Out of the 10 spam emails, the filter caught 9. That is the filter\u2019s catch rate.';
    caption.textContent = 'Highlighted: all 10 spam emails. 9 of them were flagged.';
    renderGrid($('grid'), counts, ['tp', 'fn']);
  } else {
    $('view-flagged').classList.add('is-active');
    $('view-spam').classList.remove('is-active');
    result.innerHTML = '<span class="fraction">9 / 108</span> = <span class="pct">8.3%</span>';
    note.textContent = 'Out of the 108 flagged emails, only 9 are really spam. Same nine emails \u2014 a different denominator.';
    caption.textContent = 'Highlighted: all 108 flagged emails. Only 9 of them are spam.';
    renderGrid($('grid'), counts, ['tp', 'fp']);
  }
}
$('view-spam').addEventListener('click', function () { setPerspective('spam'); });
$('view-flagged').addEventListener('click', function () { setPerspective('flagged'); });

/* Reveal the lab section once the matrix has been seen. */
var matrixSeen = new IntersectionObserver(function (entries) {
  entries.forEach(function (e) {
    if (e.isIntersecting) {
      $('lab').hidden = false;
      $('transfer').hidden = false;
      matrixSeen.disconnect();
    }
  });
}, { threshold: 0.2 });
matrixSeen.observe($('matrix'));

/* ---------- Step 3: experiment ---------- */
var currentRate = 1;
function setRate(rate) {
  currentRate = rate;
  var counts = PRESETS[rate];
  document.querySelectorAll('.btn-preset').forEach(function (b) {
    b.classList.toggle('is-active', Number(b.getAttribute('data-rate')) === rate);
  });
  $('lab-fraction').textContent = counts.tp + ' / ' + totalFlagged(counts);
  $('lab-pct').textContent = flaggedIsSpamPct(counts) + '%';
  $('lab-note').textContent = 'With ' + rate + '% spam: ' + counts.tp +
    ' real catches among ' + totalFlagged(counts) + ' flagged emails.';
  $('lab-rate-label').textContent = rate + '% spam';
  $('c-tp').textContent = counts.tp;
  $('c-fn').textContent = counts.fn;
  $('c-fp').textContent = counts.fp;
  $('c-tn').textContent = counts.tn;
  $('c-flagged').textContent = totalFlagged(counts);
  renderGrid($('lab-grid'), counts, ['tp', 'fp']);
  $('lab-grid').setAttribute('aria-label',
    'Grid of 1000 squares at ' + rate + '% spam: ' + counts.tp +
    ' correctly flagged spam, ' + counts.fn + ' missed spam, ' + counts.fp +
    ' wrongly flagged legitimate emails, ' + counts.tn + ' correctly passed legitimate emails.');
}
document.querySelectorAll('.btn-preset').forEach(function (b) {
  b.addEventListener('click', function () { setRate(Number(b.getAttribute('data-rate'))); });
});
setRate(1);

/* ---------- Step 4: transfer quiz ---------- */
var TRANSFER_FEEDBACK = {
  '90': {
    correct: false,
    html: '<p class="answer-line">That is the scanner&rsquo;s catch rate again &mdash; not the answer.</p>' +
      '<p>90% of the 50 defective parts get flagged (45 parts). But the question asks about the ' +
      'flagged pile: 45 real defects plus 95 false alarms from good parts. 45 out of 140.</p>'
  },
  '5': {
    correct: false,
    html: '<p class="answer-line">5% is the base rate of defects, not the answer.</p>' +
      '<p>5% of all 1,000 parts are defective. But once a part is flagged, you already know ' +
      'something &mdash; it passed a test that catches 90% of defects. That information moves ' +
      'the probability up to 45 / 140.</p>'
  },
  '45': {
    correct: false,
    html: '<p class="answer-line">45 is a count, not a probability.</p>' +
      '<p>45 defective parts are correctly flagged &mdash; but 95 good parts are flagged too. ' +
      'The probability is 45 out of all 140 flagged parts: 45 / 140 = 32.1%.</p>'
  },
  '32.1': {
    correct: true,
    html: '<p class="answer-line">Correct &mdash; 32.1%.</p>' +
      '<p>45 real defects among 140 flagged parts: 45 / 140 = 32.1%. You chose the flagged ' +
      'pile as the denominator, not the defective pile. That is the whole lesson.</p>'
  }
};

var transferAnswered = false;
document.querySelectorAll('#transfer .option').forEach(function (btn) {
  btn.addEventListener('click', function () {
    if (transferAnswered) return;
    transferAnswered = true;
    var value = btn.getAttribute('data-value');
    var fb = TRANSFER_FEEDBACK[value];
    document.querySelectorAll('#transfer .option').forEach(function (b) {
      b.disabled = true;
      if (b.getAttribute('data-value') === '32.1') b.classList.add('is-correct');
      else if (b === btn) b.classList.add('is-wrong');
    });
    btn.classList.add('is-selected');
    var box = $('transfer-feedback');
    box.innerHTML = fb.html;
    box.classList.toggle('wrong', !fb.correct);
    box.hidden = false;
    $('transfer-hint').hidden = true;
    if (fb.correct) $('transfer-done').hidden = false;
  });
});

/* Restart the lesson: reset every piece of state, then scroll to Step 1.
 * Sections stay visible (the matrix observer already disconnected after the
 * first run); what resets is the answers, the views and the feedback. */
function resetLesson() {
  /* Step 1: un-answer the quiz. */
  quizAnswered = false;
  document.querySelectorAll('#quiz .option').forEach(function (b) {
    b.disabled = false;
    b.classList.remove('is-correct', 'is-wrong', 'is-selected');
  });
  var qbox = $('quiz-feedback');
  qbox.innerHTML = '';
  qbox.classList.remove('wrong');
  qbox.hidden = true;
  $('quiz-hint').hidden = false;
  $('quiz-reveal').hidden = true;

  /* Step 2: back to the default "of all spam" view. */
  setPerspective('spam');

  /* Step 3: back to the default 1% preset. */
  setRate(1);

  /* Step 4: un-answer the transfer quiz. */
  transferAnswered = false;
  document.querySelectorAll('#transfer .option').forEach(function (b) {
    b.disabled = false;
    b.classList.remove('is-correct', 'is-wrong', 'is-selected');
  });
  var tbox = $('transfer-feedback');
  tbox.innerHTML = '';
  tbox.classList.remove('wrong');
  tbox.hidden = true;
  $('transfer-hint').hidden = false;
  $('transfer-done').hidden = true;

  $('quiz').scrollIntoView({ behavior: 'smooth' });
}
$('restart').addEventListener('click', resetLesson);
