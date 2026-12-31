const DAILY_GOALS = [
  { id: 'g1', text: 'Review 2 pronoun cards for 5 minutes' },
  { id: 'g2', text: 'Complete today’s 5 daily pronoun questions' },
  { id: 'g3', text: 'Solve the Daily Challenge for +50 XP' },
];

const DAILY_QUESTIONS = [
  {
    prompt: '_____ of the two speakers will present first?',
    options: ['Who', 'Which', 'Whom'],
    answer: 'Which',
    tip: 'Use "Which" when choosing from a known, limited set.',
  },
  {
    prompt: 'The cat groomed _____ in the afternoon sun.',
    options: ['it', 'its', 'itself'],
    answer: 'itself',
    tip: '"itself" is the reflexive pronoun for "The cat".',
  },
  {
    prompt: 'If anyone calls, tell _____ I will be right back.',
    options: ['them', 'they', 'theirs'],
    answer: 'them',
    tip: '"them" is the object pronoun after the verb "tell".',
  },
  {
    prompt: 'Those tickets on the counter are _____.',
    options: ['our', 'ours', 'us'],
    answer: 'ours',
    tip: '"ours" is a possessive pronoun standing alone without a noun.',
  },
  {
    prompt: 'To _____ should I address this thank-you note?',
    options: ['who', 'whom', 'whose'],
    answer: 'whom',
    tip: 'After the preposition "To", use the object form "whom".',
  },
];

document.addEventListener('DOMContentLoaded', () => {
  const goalsList = document.getElementById('goalsList');
  const goalsCount = document.getElementById('goalsCount');
  const goalsBar = document.getElementById('goalsBar');
  const challengeOpts = document.getElementById('challengeOpts');
  const challengeFeedback = document.getElementById('challengeFeedback');
  const xpBadge = document.getElementById('xpBadge');

  const todayKey = `proniva_goals_${new Date().toISOString().slice(0, 10)}`;
  let savedGoals = JSON.parse(localStorage.getItem(todayKey) || '{}');

  function renderGoals() {
    goalsList.innerHTML = '';
    let done = 0;
    DAILY_GOALS.forEach((g) => {
      const isDone = Boolean(savedGoals[g.id]);
      if (isDone) done += 1;
      const label = document.createElement('label');
      label.className = `goal-item ${isDone ? 'done' : ''}`;
      label.innerHTML = `<input type="checkbox" ${isDone ? 'checked' : ''} /><span>${g.text}</span>`;
      label.querySelector('input').addEventListener('change', (e) => {
        savedGoals[g.id] = e.target.checked;
        localStorage.setItem(todayKey, JSON.stringify(savedGoals));
        renderGoals();
      });
      goalsList.appendChild(label);
    });
    goalsCount.textContent = `${done} / ${DAILY_GOALS.length} Done`;
    goalsBar.style.width = `${(done / DAILY_GOALS.length) * 100}%`;
  }

  ['their', 'its', 'they'].forEach((opt) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'quiz-opt';
    btn.textContent = opt;
    btn.addEventListener('click', () => {
      const ok = opt === 'their';
      challengeFeedback.style.color = ok ? '#5eead4' : '#fda4af';
      challengeFeedback.textContent = ok
        ? '✓ Challenge Complete! "their" fits naturally as a gender-neutral singular possessive.'
        : '✗ Try "their" to match "each student" naturally.';
      if (ok) {
        xpBadge.textContent = '✓ +50 XP Earned';
        savedGoals.g3 = true;
        localStorage.setItem(todayKey, JSON.stringify(savedGoals));
        renderGoals();
      }
    });
    challengeOpts.appendChild(btn);
  });

  const counterEl = document.getElementById('dpCounter');
  const scoreEl = document.getElementById('dpScore');
  const promptEl = document.getElementById('dpPrompt');
  const optionsEl = document.getElementById('dpOptions');
  const feedbackEl = document.getElementById('dpFeedback');
  const nextBtn = document.getElementById('dpNextBtn');
  const resetBtn = document.getElementById('dpResetBtn');

  let idx = 0;
  let score = 0;
  let answered = false;

  function renderQuestion() {
    const q = DAILY_QUESTIONS[idx];
    answered = false;
    counterEl.textContent = `Daily Question ${idx + 1} of ${DAILY_QUESTIONS.length}`;
    scoreEl.textContent = `Score: ${score} / ${DAILY_QUESTIONS.length}`;
    promptEl.textContent = q.prompt;
    feedbackEl.textContent = '';
    optionsEl.innerHTML = '';

    q.options.forEach((opt) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'quiz-opt';
      btn.textContent = opt;
      btn.addEventListener('click', () => {
        if (answered) return;
        answered = true;
        const ok = opt === q.answer;
        if (ok) score += 1;
        scoreEl.textContent = `Score: ${score} / ${DAILY_QUESTIONS.length}`;
        feedbackEl.style.color = ok ? '#5eead4' : '#fda4af';
        feedbackEl.textContent = ok ? `✓ Correct! ${q.tip}` : `✗ Answer: "${q.answer}". ${q.tip}`;
      });
      optionsEl.appendChild(btn);
    });
  }

  nextBtn.addEventListener('click', () => {
    idx = (idx + 1) % DAILY_QUESTIONS.length;
    renderQuestion();
  });

  resetBtn.addEventListener('click', () => {
    idx = 0;
    score = 0;
    renderQuestion();
  });

  renderGoals();
  renderQuestion();
});
