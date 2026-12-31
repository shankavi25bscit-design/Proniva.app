const TRANSFORMS = [
  { base: 'This is my water bottle.', converted: 'This water bottle is <mark>mine</mark>.' },
  { base: 'Is that your umbrella?', converted: 'Is that umbrella <mark>yours</mark>?' },
  { base: 'The red car is her car.', converted: 'The red car is <mark>hers</mark>.' },
  { base: 'Those seats are our seats.', converted: 'Those seats are <mark>ours</mark>.' },
  { base: 'The winning idea was their idea.', converted: 'The winning idea was <mark>theirs</mark>.' },
];

const POS_QUESTIONS = [
  {
    sentence: 'I brought my charger, and Maya brought _____.',
    options: ['her', 'hers', 'she'],
    answer: 'hers',
    tip: '"hers" stands alone at the end of the sentence without a noun.',
  },
  {
    sentence: 'That backpack on the chair is _____.',
    options: ['my', 'me', 'mine'],
    answer: 'mine',
    tip: 'Use "mine" when no noun follows the possessive word.',
  },
  {
    sentence: 'Our project is complete; what about _____?',
    options: ['yours', 'your', "your's"],
    answer: 'yours',
    tip: 'Possessive pronouns never use an apostrophe ("yours").',
  },
  {
    sentence: 'We parked in our spot, and they parked in _____.',
    options: ['their', 'theirs', 'them'],
    answer: 'theirs',
    tip: '"theirs" replaces "their spot".',
  },
  {
    sentence: 'Is this jacket _____ or mine?',
    options: ['his', 'him', 'he'],
    answer: 'his',
    tip: '"his" works as both a possessive adjective and possessive pronoun.',
  },
];

document.addEventListener('DOMContentLoaded', () => {
  const transformList = document.getElementById('transformList');
  const scoreEl = document.getElementById('posScore');
  const titleEl = document.getElementById('posTitle');
  const sentenceEl = document.getElementById('posSentence');
  const optionsEl = document.getElementById('posOptions');
  const feedbackEl = document.getElementById('posFeedback');
  const nextBtn = document.getElementById('posNextBtn');
  const resetBtn = document.getElementById('posResetBtn');

  TRANSFORMS.forEach((item) => {
    const row = document.createElement('div');
    row.className = 'example-item';
    row.style.cursor = 'pointer';
    let flipped = false;
    const render = () => {
      row.innerHTML = flipped
        ? `<span class="example-context">Possessive Pronoun (Click to reset)</span><p>${item.converted}</p>`
        : `<span class="example-context">Click to transform</span><p>${item.base}</p>`;
    };
    row.addEventListener('click', () => {
      flipped = !flipped;
      render();
    });
    render();
    transformList.appendChild(row);
  });

  let idx = 0;
  let score = 0;
  let answered = false;

  function renderQuestion() {
    const q = POS_QUESTIONS[idx];
    answered = false;
    titleEl.textContent = `Question ${idx + 1} of ${POS_QUESTIONS.length}`;
    scoreEl.textContent = `Score: ${score} / ${POS_QUESTIONS.length}`;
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
        scoreEl.textContent = `Score: ${score} / ${POS_QUESTIONS.length}`;
        feedbackEl.style.color = ok ? '#5eead4' : '#fda4af';
        feedbackEl.textContent = ok ? `✓ Correct! ${q.tip}` : `✗ Answer: "${q.answer}". ${q.tip}`;
      });
      optionsEl.appendChild(btn);
    });
  }

  nextBtn.addEventListener('click', () => {
    idx = (idx + 1) % POS_QUESTIONS.length;
    renderQuestion();
  });

  resetBtn.addEventListener('click', () => {
    idx = 0;
    score = 0;
    renderQuestion();
  });

  renderQuestion();
});
