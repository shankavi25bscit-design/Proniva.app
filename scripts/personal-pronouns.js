const PAIRS = [
  { subject: 'I', object: 'me', example: '<mark>I</mark> called Leo, and he called <mark>me</mark> back.' },
  { subject: 'he', object: 'him', example: '<mark>He</mark> fixed the bug, so we thanked <mark>him</mark>.' },
  { subject: 'she', object: 'her', example: '<mark>She</mark> spoke clearly; everyone listened to <mark>her</mark>.' },
  { subject: 'we', object: 'us', example: '<mark>We</mark> asked a question, and the tutor guided <mark>us</mark>.' },
  { subject: 'they', object: 'them', example: '<mark>They</mark> joined late, so I shared slides with <mark>them</mark>.' },
];

const QUESTIONS = [
  {
    sentence: '_____ am practicing my presentation for tomorrow.',
    options: ['I', 'Me', 'My'],
    answer: 'I',
    tip: '"I" is a subject pronoun doing the action "am practicing".',
  },
  {
    sentence: 'Could you pass the microphone to _____?',
    options: ['she', 'her', 'hers'],
    answer: 'her',
    tip: 'After the preposition "to", use the object pronoun "her".',
  },
  {
    sentence: '_____ invited our neighbors to dinner.',
    options: ['Us', 'We', 'Ours'],
    answer: 'We',
    tip: '"We" is the subject performing the action "invited".',
  },
  {
    sentence: 'The mentor congratulated _____ on winning the debate.',
    options: ['they', 'them', 'their'],
    answer: 'them',
    tip: '"them" receives the action of the verb "congratulated".',
  },
  {
    sentence: 'Between you and _____, that pronunciation tip really works.',
    options: ['I', 'me', 'mine'],
    answer: 'me',
    tip: 'Prepositions like "between" take object pronouns ("you and me").',
  },
];

document.addEventListener('DOMContentLoaded', () => {
  const pairList = document.getElementById('pairList');
  const scorePill = document.getElementById('scorePill');
  const titleEl = document.getElementById('pQuestionTitle');
  const sentenceEl = document.getElementById('pSentence');
  const optionsEl = document.getElementById('pOptions');
  const feedbackEl = document.getElementById('pFeedback');
  const nextBtn = document.getElementById('pNextBtn');
  const resetBtn = document.getElementById('pResetBtn');

  PAIRS.forEach((p) => {
    const row = document.createElement('div');
    row.className = 'example-item';
    row.innerHTML = `<span class="example-context">${p.subject} → ${p.object}</span><p>${p.example}</p>`;
    pairList.appendChild(row);
  });

  let idx = 0;
  let score = 0;
  let answered = false;

  function renderQuestion() {
    const q = QUESTIONS[idx];
    answered = false;
    titleEl.textContent = `Question ${idx + 1} of ${QUESTIONS.length}`;
    scorePill.textContent = `Score: ${score} / ${QUESTIONS.length}`;
    sentenceEl.textContent = q.sentence;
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
        scorePill.textContent = `Score: ${score} / ${QUESTIONS.length}`;
        feedbackEl.style.color = ok ? '#5eead4' : '#fda4af';
        feedbackEl.textContent = ok ? `✓ Correct! ${q.tip}` : `✗ Answer: "${q.answer}". ${q.tip}`;
      });
      optionsEl.appendChild(btn);
    });
  }

  nextBtn.addEventListener('click', () => {
    idx = (idx + 1) % QUESTIONS.length;
    renderQuestion();
  });

  resetBtn.addEventListener('click', () => {
    idx = 0;
    score = 0;
    renderQuestion();
  });

  renderQuestion();
});
