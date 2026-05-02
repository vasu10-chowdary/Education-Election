/**
 * quiz.js — Quiz engine for ElectBot
 * Handles loading questions, rendering UI, timing, scoring, and badges
 */
'use strict';

var _quizQuestions = [];
var _quizIndex = 0;
var _quizScore = 0;
var _quizLevel = 'beginner';
var _quizActive = false;
var _quizTimer = null;
var _quizTimeLeft = 20;
var TIMER_SECONDS = 20;

function initQuiz(questionsData) {
  if (questionsData) window._allQuestions = questionsData;
}

function startQuiz(level) {
  _quizLevel = level || lsGet('user_level') || 'beginner';
  var allQ = window._allQuestions;
  if (!allQ) { _renderQuizError(); return; }
  _quizQuestions = shuffle(allQ[_quizLevel] || allQ.beginner).slice(0, 10);
  _quizIndex = 0;
  _quizScore = 0;
  _quizActive = true;
  _renderQuizQuestion();
}

function _renderQuizQuestion() {
  var container = $id('quiz-content');
  if (!container) return;
  if (_quizIndex >= _quizQuestions.length) { _renderQuizResults(); return; }

  var q = _quizQuestions[_quizIndex];
  var progress = Math.round((_quizIndex / _quizQuestions.length) * 100);

  container.innerHTML =
    '<div class="quiz-header">' +
      '<div class="quiz-meta">' +
        '<span class="quiz-level-tag">' + capitalize(_quizLevel) + '</span>' +
        '<span class="quiz-counter">Question ' + (_quizIndex + 1) + ' of ' + _quizQuestions.length + '</span>' +
      '</div>' +
      '<div class="quiz-timer-wrap">' +
        '<div class="quiz-timer" id="quiz-timer">' + TIMER_SECONDS + '</div>' +
        '<div class="timer-label">secs</div>' +
      '</div>' +
    '</div>' +
    '<div class="progress-bar"><div class="progress-fill" id="quiz-progress" style="width:' + progress + '%"></div></div>' +
    '<div class="quiz-card card">' +
      '<p class="quiz-question" id="quiz-question">' + q.question + '</p>' +
      '<div class="quiz-options" id="quiz-options">' +
        q.options.map(function(opt, i) {
          return '<button class="quiz-option btn-ripple" data-index="' + i + '" id="opt-' + i + '">' +
            '<span class="opt-letter">' + String.fromCharCode(65 + i) + '</span>' +
            '<span class="opt-text">' + opt + '</span>' +
          '</button>';
        }).join('') +
      '</div>' +
    '</div>' +
    '<div class="quiz-explanation hidden" id="quiz-explanation">' +
      '<div class="explanation-icon" id="exp-icon"></div>' +
      '<p id="exp-text"></p>' +
      '<button class="btn btn-accent" id="quiz-next-btn">' +
        (_quizIndex + 1 < _quizQuestions.length ? 'Next Question →' : 'See Results 🏆') +
      '</button>' +
    '</div>';

  container.querySelectorAll('.quiz-option').forEach(function(btn) {
    btn.addEventListener('click', function() { _handleQuizAnswer(parseInt(btn.dataset.index)); });
  });
  $id('quiz-next-btn').addEventListener('click', function() { _quizIndex++; _renderQuizQuestion(); });
  _startQuizTimer();
}

function _startQuizTimer() {
  clearInterval(_quizTimer);
  _quizTimeLeft = TIMER_SECONDS;
  _updateTimerDisplay();
  _quizTimer = setInterval(function() {
    _quizTimeLeft--;
    _updateTimerDisplay();
    if (_quizTimeLeft <= 0) { clearInterval(_quizTimer); _handleQuizAnswer(-1); }
  }, 1000);
}

function _updateTimerDisplay() {
  var el = $id('quiz-timer');
  if (!el) return;
  el.textContent = _quizTimeLeft;
  el.className = 'quiz-timer' + (_quizTimeLeft <= 5 ? ' timer-urgent' : '');
}

function _handleQuizAnswer(selectedIdx) {
  if (!_quizActive) return;
  clearInterval(_quizTimer);
  var q = _quizQuestions[_quizIndex];
  var isCorrect = selectedIdx === q.correct;
  if (isCorrect) _quizScore++;

  document.querySelectorAll('.quiz-option').forEach(function(btn) {
    btn.disabled = true;
    btn.classList.add('disabled');
    var idx = parseInt(btn.dataset.index);
    if (idx === q.correct) btn.classList.add('correct');
    else if (idx === selectedIdx && !isCorrect) btn.classList.add('wrong');
  });

  var expEl = $id('quiz-explanation');
  if (expEl) expEl.classList.remove('hidden');
  var icon = $id('exp-icon');
  var text = $id('exp-text');
  if (icon) icon.textContent = selectedIdx === -1 ? '⏰ Time Up!' : isCorrect ? '✅ Correct!' : '❌ Incorrect';
  if (text) text.textContent = q.explanation;
}

function _renderQuizResults() {
  _quizActive = false;
  var pct = Math.round((_quizScore / _quizQuestions.length) * 100);
  var badge = scoreBadge(pct);
  var container = $id('quiz-content');

  container.innerHTML =
    '<div class="quiz-results">' +
      '<div class="score-badge ' + badge.cls + '">' + badge.label + '</div>' +
      '<div class="score-circle"><span class="score-num">' + _quizScore + '</span><span class="score-den">/ ' + _quizQuestions.length + '</span></div>' +
      '<p class="score-pct">' + pct + '% correct</p>' +
      '<p class="score-msg">' + _getScoreMessage(pct) + '</p>' +
      '<div class="quiz-result-actions">' +
        '<button class="btn btn-accent btn-ripple" id="quiz-retry-btn">🔄 Try Again</button>' +
        '<button class="btn btn-outline btn-ripple" id="quiz-harder-btn">' +
          (_quizLevel === 'advanced' ? '🏠 Back to Home' : '⬆️ Try Harder Level') +
        '</button>' +
      '</div>' +
    '</div>';

  var key = 'quiz_best_' + _quizLevel;
  var prev = lsGet(key, 0);
  if (pct > prev) lsSet(key, pct);

  $id('quiz-retry-btn').addEventListener('click', function() { startQuiz(_quizLevel); });
  $id('quiz-harder-btn').addEventListener('click', function() {
    if (_quizLevel === 'advanced') { switchView('home'); }
    else { startQuiz(_quizLevel === 'beginner' ? 'intermediate' : 'advanced'); }
  });
}

function _renderQuizError() {
  var container = $id('quiz-content');
  if (container) container.innerHTML = '<div class="error-msg">⚠️ Could not load quiz questions. Please refresh the page.</div>';
}

function _getScoreMessage(pct) {
  if (pct === 100) return "Perfect score! You're an election expert! 🇮🇳";
  if (pct >= 80) return "Excellent! You have a strong understanding of elections.";
  if (pct >= 60) return "Good job! A bit more study and you'll be an expert.";
  if (pct >= 40) return "Not bad! Keep learning — every vote matters.";
  return "Keep going! The election process has a lot to learn. Try again!";
}

function renderQuizLevelSelect() {
  var container = $id('quiz-content');
  if (!container) return;
  var bestB = lsGet('quiz_best_beginner', null);
  var bestI = lsGet('quiz_best_intermediate', null);
  var bestA = lsGet('quiz_best_advanced', null);

  container.innerHTML =
    '<div class="quiz-level-select">' +
      '<h2 class="quiz-heading">🧠 Election Knowledge Quiz</h2>' +
      '<p class="quiz-subheading">Test your knowledge across 3 difficulty levels. 10 questions, 20 seconds each.</p>' +
      '<div class="level-cards">' +
        '<div class="level-card card" id="level-beginner">' +
          '<div class="level-icon">🌱</div><h3>Beginner</h3>' +
          '<p>Basic election facts — perfect for first-time voters</p>' +
          (bestB !== null ? '<div class="best-score">Best: ' + bestB + '%</div>' : '') +
          '<button class="btn btn-accent btn-ripple" id="start-beginner">Start →</button>' +
        '</div>' +
        '<div class="level-card card" id="level-intermediate">' +
          '<div class="level-icon">📘</div><h3>Intermediate</h3>' +
          '<p>Dive deeper into electoral rules, forms, and systems</p>' +
          (bestI !== null ? '<div class="best-score">Best: ' + bestI + '%</div>' : '') +
          '<button class="btn btn-accent btn-ripple" id="start-intermediate">Start →</button>' +
        '</div>' +
        '<div class="level-card card" id="level-advanced">' +
          '<div class="level-icon">🎓</div><h3>Advanced</h3>' +
          '<p>Constitutional provisions, court judgments & legal aspects</p>' +
          (bestA !== null ? '<div class="best-score">Best: ' + bestA + '%</div>' : '') +
          '<button class="btn btn-accent btn-ripple" id="start-advanced">Start →</button>' +
        '</div>' +
      '</div>' +
    '</div>';

  $id('start-beginner').addEventListener('click', function() { startQuiz('beginner'); });
  $id('start-intermediate').addEventListener('click', function() { startQuiz('intermediate'); });
  $id('start-advanced').addEventListener('click', function() { startQuiz('advanced'); });
}
