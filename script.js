(() => {
  'use strict';

  // Elements
  const startBtn = document.getElementById('startBtn');
  const themeToggle = document.getElementById('themeToggle');
  const intro = document.getElementById('intro');
  const quiz = document.getElementById('quiz');
  const summary = document.getElementById('summary');

  const questionText = document.getElementById('questionText');
  const answersWrap = document.getElementById('answers');
  const feedback = document.getElementById('feedback');
  const nextBtn = document.getElementById('nextBtn');
  const skipBtn = document.getElementById('skipBtn');
  const progressBar = document.getElementById('progressBar');
  const questionIndexEl = document.getElementById('questionIndex');
  const questionTotalEl = document.getElementById('questionTotal');

  const scoreLine = document.getElementById('scoreLine');
  const timeLine = document.getElementById('timeLine');
  const restartBtn = document.getElementById('restartBtn');
  const reviewBtn = document.getElementById('reviewBtn');
  const reviewList = document.getElementById('reviewList');

  // State
  let state = {
    questions: [],
    index: 0,
    score: 0,
    startedAt: 0,
    finishedAt: 0,
    selectedIndex: null,
    answers: [] // {questionIndex, selected, correctIndex, isCorrect}
  };

  // Theme
  const savedTheme = localStorage.getItem('theme') || (matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark');
  applyTheme(savedTheme);

  themeToggle.addEventListener('click', () => {
    const current = document.documentElement.getAttribute('data-theme') || 'dark';
    const next = current === 'dark' ? 'light' : 'dark';
    applyTheme(next);
    localStorage.setItem('theme', next);
    themeToggle.setAttribute('aria-pressed', String(next === 'light'));
    themeToggle.textContent = next === 'light' ? '🌙' : '☀️';
  });

  function applyTheme(theme) {
    if (theme === 'light') {
      document.documentElement.setAttribute('data-theme', 'light');
      themeToggle.textContent = '🌙';
      themeToggle.setAttribute('aria-pressed', 'true');
    } else {
      document.documentElement.setAttribute('data-theme', 'dark');
      themeToggle.textContent = '☀️';
      themeToggle.setAttribute('aria-pressed', 'false');
    }
  }

  // Initialize
  function init() {
    // Load questions from QUESTIONS constant provided by questions.js
    let source;
    if (Array.isArray(window.QUESTIONS) && window.QUESTIONS.length > 0) {
      source = [...window.QUESTIONS];
    } else {
      console.warn('QUESTIONS not found or empty. Falling back to random questions.');
      source = buildRandomQuestions(10);
    }
    state.questions = shuffle(source);
    questionTotalEl.textContent = String(state.questions.length);

    // Attach handlers
    startBtn.addEventListener('click', startQuiz);
    nextBtn.addEventListener('click', nextQuestion);
    skipBtn.addEventListener('click', skipQuestion);
    restartBtn.addEventListener('click', restart);
    reviewBtn.addEventListener('click', toggleReview);

    // Keyboard accessibility: Enter to proceed when Next enabled
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' && !nextBtn.disabled && !quiz.classList.contains('hidden')) {
        nextQuestion();
      }
    });
  }

  function startQuiz() {
    state.index = 0;
    state.score = 0;
    state.answers = [];
    state.startedAt = Date.now();
    state.finishedAt = 0;
    state.selectedIndex = null;

    intro.classList.add('hidden');
    summary.classList.add('hidden');
    quiz.classList.remove('hidden');

    questionTotalEl.textContent = String(state.questions.length);
    renderQuestion();
    updateProgress();
  }

  function renderQuestion() {
    const q = state.questions[state.index];
    questionText.textContent = q.text;
    answersWrap.innerHTML = '';
    feedback.textContent = '';
    feedback.className = 'quiz__feedback';
    nextBtn.disabled = true;

    q.choices.forEach((choice, idx) => {
      const btn = document.createElement('button');
      btn.className = 'answer';
      btn.type = 'button';
      btn.setAttribute('role', 'radio');
      btn.setAttribute('aria-checked', 'false');
      btn.innerHTML = `<span class="answer__radio" aria-hidden="true"></span><span>${escapeHtml(choice)}</span>`;
      btn.addEventListener('click', () => selectAnswer(idx));
      answersWrap.appendChild(btn);
    });

    questionIndexEl.textContent = String(state.index + 1);
  }

  function selectAnswer(idx) {
    const q = state.questions[state.index];
    const correct = q.answer;
    const isCorrect = idx === correct;

    // Mark selection visually and lock options
    [...answersWrap.children].forEach((btn, i) => {
      btn.setAttribute('disabled', 'true');
      btn.setAttribute('aria-checked', String(i === idx));
      if (i === correct) btn.classList.add('correct');
      if (i === idx && !isCorrect) btn.classList.add('wrong');
    });

    // Feedback
    if (isCorrect) {
      feedback.textContent = 'Correct! ' + (q.explanation ? q.explanation : '');
      feedback.classList.add('quiz__feedback--good');
      state.score += 1;
    } else {
      const correctText = q.choices[correct];
      feedback.textContent = `Incorrect. Correct answer: ${correctText}. ${q.explanation || ''}`;
      feedback.classList.add('quiz__feedback--bad');
    }

    // Store answer for review
    state.answers.push({
      questionIndex: state.index,
      selected: idx,
      correctIndex: correct,
      isCorrect
    });

    nextBtn.disabled = false;
  }

  function nextQuestion() {
    if (state.index < state.questions.length - 1) {
      state.index += 1;
      renderQuestion();
      updateProgress();
    } else {
      finishQuiz();
    }
  }

  function skipQuestion() {
    // Record as skipped with selected = null
    const q = state.questions[state.index];
    state.answers.push({
      questionIndex: state.index,
      selected: null,
      correctIndex: q.answer,
      isCorrect: false
    });
    nextQuestion();
  }

  function updateProgress() {
    const pct = Math.round((state.index) / state.questions.length * 100);
    progressBar.style.width = `${pct}%`;
  }

  function finishQuiz() {
    state.finishedAt = Date.now();
    progressBar.style.width = '100%';

    const total = state.questions.length;
    const correct = state.score;
    const percent = Math.round((correct / total) * 100);
    const seconds = Math.max(1, Math.round((state.finishedAt - state.startedAt) / 1000));

    scoreLine.textContent = `You scored ${correct} out of ${total} (${percent}%).`;
    timeLine.textContent = `Time taken: ${formatTime(seconds)}.`;

    quiz.classList.add('hidden');
    summary.classList.remove('hidden');

    // Prepare review
    buildReview();
  }

  function buildReview() {
    reviewList.innerHTML = '';
    state.questions.forEach((q, i) => {
      const ans = state.answers.find(a => a.questionIndex === i);
      const li = document.createElement('li');
      const user = ans ? ans.selected : null;
      const isCorrect = ans ? ans.isCorrect : false;

      const userText = user === null || user === undefined ? 'Skipped' : q.choices[user];
      li.innerHTML = `
        <div><strong>Q${i + 1}:</strong> ${escapeHtml(q.text)}</div>
        <div><strong>Your answer:</strong> ${escapeHtml(String(userText))}</div>
        <div><strong>Correct:</strong> ${escapeHtml(q.choices[q.answer])}</div>
        ${q.explanation ? `<div class="muted">${escapeHtml(q.explanation)}</div>` : ''}
      `;
      li.style.borderLeft = `6px solid ${isCorrect ? '#10b981' : '#ef4444'}`;
      reviewList.appendChild(li);
    });
  }

  function toggleReview() {
    reviewList.classList.toggle('hidden');
    reviewBtn.textContent = reviewList.classList.contains('hidden') ? 'Review Answers' : 'Hide Review';
  }

  function restart() {
    // Shuffle again for variety
    const source = Array.isArray(window.QUESTIONS) && window.QUESTIONS.length ? [...window.QUESTIONS] : buildRandomQuestions(10);
    state.questions = shuffle(source);
    startQuiz();
  }

  // Utilities
  function buildRandomQuestions(n = 10) {
    const ops = ['+', '-', '×'];
    const qs = [];
    for (let i = 0; i < n; i++) {
      const a = Math.floor(Math.random() * 20) + 1;
      const b = Math.floor(Math.random() * 20) + 1;
      const op = ops[Math.floor(Math.random() * ops.length)];
      let text, correct;
      if (op === '+') { correct = a + b; text = `${a} + ${b} = ?`; }
      else if (op === '-') { correct = a - b; text = `${a} - ${b} = ?`; }
      else { correct = a * b; text = `${a} × ${b} = ?`; }
      // Build distractors near the correct answer
      const deltas = new Set();
      while (deltas.size < 3) {
        const d = Math.floor(Math.random() * 5) + 1; // 1..5
        deltas.add(d);
      }
      const distractors = [...deltas].map((d, idx) => idx % 2 === 0 ? correct + d : correct - d).filter(v => v !== correct);
      const unique = new Set(distractors);
      while (unique.size < 3) {
        unique.add(correct + Math.floor(Math.random() * 9) + 2);
      }
      const choices = [String(correct), ...[...unique].slice(0, 3).map(String)];
      // Shuffle choices and determine answer index
      for (let j = choices.length - 1; j > 0; j--) {
        const k = Math.floor(Math.random() * (j + 1));
        [choices[j], choices[k]] = [choices[k], choices[j]];
      }
      const answer = choices.indexOf(String(correct));
      qs.push({ text, choices, answer, explanation: 'Basic arithmetic' });
    }
    return qs;
  }
  function shuffle(arr) {
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  }

  function escapeHtml(str) {
    return String(str)
      .replaceAll('&', '&amp;')
      .replaceAll('<', '&lt;')
      .replaceAll('>', '&gt;');
  }

  function formatTime(totalSeconds) {
    const m = Math.floor(totalSeconds / 60);
    const s = totalSeconds % 60;
    if (m === 0) return `${s}s`;
    return `${m}m ${s}s`;
  }

  // Boot
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
