const PRONOUN_TYPES = [
  {
    id: 'personal',
    name: 'Personal Pronouns',
    definition: 'Replace specific people or things in a sentence (subject or object).',
    words: ['I', 'you', 'he', 'she', 'it', 'we', 'they', 'me', 'him', 'her', 'us', 'them'],
    examples: [
      { context: 'At Coffee Shop', sentence: '<mark>I</mark> ordered a latte, and the barista handed <mark>it</mark> to <mark>me</mark>.' },
      { context: 'At Work', sentence: '<mark>She</mark> shared the slides so <mark>we</mark> could review <mark>them</mark>.' },
    ],
  },
  {
    id: 'possessive',
    name: 'Possessive Pronouns',
    definition: 'Show ownership or belonging without repeating the noun.',
    words: ['mine', 'yours', 'his', 'hers', 'ours', 'theirs'],
    examples: [
      { context: 'Lost & Found', sentence: 'Is this umbrella <mark>yours</mark>? No, <mark>mine</mark> is blue.' },
      { context: 'Team Project', sentence: 'Our presentation is ready, and <mark>theirs</mark> is next.' },
    ],
  },
  {
    id: 'reflexive',
    name: 'Reflexive Pronouns',
    definition: 'Refer back to the subject of the sentence when the doer and receiver are the same.',
    words: ['myself', 'yourself', 'himself', 'herself', 'itself', 'ourselves', 'themselves'],
    examples: [
      { context: 'Daily Routine', sentence: 'I taught <mark>myself</mark> how to cook pasta.' },
      { context: 'Encouragement', sentence: 'Be proud of <mark>yourself</mark> for practicing every day!' },
    ],
  },
  {
    id: 'demonstrative',
    name: 'Demonstrative Pronouns',
    definition: 'Point to specific things based on distance (near or far, singular or plural).',
    words: ['this', 'that', 'these', 'those'],
    examples: [
      { context: 'Shopping', sentence: '<mark>This</mark> is my favorite jacket, while <mark>those</mark> on the top shelf are too large.' },
      { context: 'Directions', sentence: '<mark>That</mark> was the best movie we watched all year.' },
    ],
  },
  {
    id: 'interrogative',
    name: 'Interrogative Pronouns',
    definition: 'Used to ask questions about people or things.',
    words: ['who', 'whom', 'whose', 'what', 'which'],
    examples: [
      { context: 'Meeting Someone', sentence: '<mark>Who</mark> is leading today’s pronunciation session?' },
      { context: 'Choosing', sentence: '<mark>Which</mark> of these two books would you recommend?' },
    ],
  },
  {
    id: 'relative',
    name: 'Relative Pronouns',
    definition: 'Connect a descriptive clause to a noun or pronoun.',
    words: ['who', 'whom', 'whose', 'which', 'that'],
    examples: [
      { context: 'Storytelling', sentence: 'The friend <mark>who</mark> helped me practice speaks three languages.' },
      { context: 'Tech', sentence: 'Here is the app <mark>that</mark> improved my speaking confidence.' },
    ],
  },
];

const QUIZ_ITEMS = [
  {
    sentence: 'Priya forgot her notebook, so I lent _____ mine.',
    options: ['her', 'she', 'hers'],
    answer: 'her',
    explanation: '"her" is the object personal pronoun receiving the notebook.',
  },
  {
    sentence: 'The laptop on the desk is _____, not yours.',
    options: ['my', 'mine', 'me'],
    answer: 'mine',
    explanation: '"mine" is a possessive pronoun standing alone without a noun.',
  },
  {
    sentence: 'He fixed the bicycle all by _____.',
    options: ['him', 'himself', 'his'],
    answer: 'himself',
    explanation: '"himself" is a reflexive pronoun referring back to "He".',
  },
];

const CARD_TYPES = [
  { id: 'personal', icon: '👤', badge: 'Card 1' },
  { id: 'possessive', icon: '🏷️', badge: 'Card 2' },
  { id: 'reflexive', icon: '🪞', badge: 'Card 3' },
  { id: 'demonstrative', icon: '👉', badge: 'Card 4' },
  { id: 'relative', icon: '🔗', badge: 'Card 5' },
];

document.addEventListener('DOMContentLoaded', () => {
  const cardsGridEl = document.getElementById('pronounCardsGrid');
  const tabsEl = document.getElementById('pronounTabs');
  const detailEl = document.getElementById('pronounDetail');
  const quizSentenceEl = document.getElementById('quizSentence');
  const quizOptionsEl = document.getElementById('quizOptions');
  const quizFeedbackEl = document.getElementById('quizFeedback');
  const nextQuizBtn = document.getElementById('nextQuizBtn');

  let activeIndex = 0;
  let quizIndex = 0;

  function renderType(idx) {
    activeIndex = idx;
    const item = PRONOUN_TYPES[idx];

    tabsEl.querySelectorAll('.filter-tab').forEach((btn, i) => {
      btn.classList.toggle('active', i === idx);
      btn.setAttribute('aria-selected', String(i === idx));
    });

    detailEl.innerHTML = `
      <div class="detail-header">
        <div>
          <h3>${item.name}</h3>
          <p style="color: var(--text-muted); margin-top: 0.35rem;">${item.definition}</p>
        </div>
      </div>
      <div class="word-chips">
        ${item.words.map((w) => `<span class="word-chip">${w}</span>`).join('')}
      </div>
      <div class="examples-list">
        ${item.examples
          .map(
            (ex) => `
          <div class="example-item">
            <span class="example-context">${ex.context}</span>
            <p>${ex.sentence}</p>
          </div>`
          )
          .join('')}
      </div>
    `;
  }

  PRONOUN_TYPES.forEach((type, i) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `filter-tab ${i === 0 ? 'active' : ''}`;
    btn.setAttribute('role', 'tab');
    btn.textContent = type.name.replace(' Pronouns', '');
    btn.addEventListener('click', () => renderType(i));
    tabsEl.appendChild(btn);
  });

  function renderQuiz() {
    const q = QUIZ_ITEMS[quizIndex];
    quizSentenceEl.textContent = q.sentence;
    quizFeedbackEl.textContent = '';
    quizOptionsEl.innerHTML = '';

    q.options.forEach((opt) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'quiz-opt';
      btn.textContent = opt;
      btn.addEventListener('click', () => {
        const correct = opt === q.answer;
        quizFeedbackEl.style.color = correct ? '#5eead4' : '#fda4af';
        quizFeedbackEl.textContent = correct
          ? `✓ Correct! ${q.explanation}`
          : `✗ Not quite — try "${q.answer}". ${q.explanation}`;
      });
      quizOptionsEl.appendChild(btn);
    });
  }

  nextQuizBtn.addEventListener('click', () => {
    quizIndex = (quizIndex + 1) % QUIZ_ITEMS.length;
    renderQuiz();
  });

  renderType(0);
  renderQuiz();

  if (cardsGridEl) {
    CARD_TYPES.forEach((meta) => {
      const idx = PRONOUN_TYPES.findIndex((t) => t.id === meta.id);
      if (idx === -1) return;
      const item = PRONOUN_TYPES[idx];
      const card = document.createElement('article');
      card.className = 'p-card';
      card.innerHTML = `
        <div class="p-card-top">
          <span class="p-card-icon" aria-hidden="true">${meta.icon}</span>
          <span class="option-tag">${meta.badge}</span>
        </div>
        <h3>${item.name}</h3>
        <p class="p-card-def">${item.definition}</p>
        <div class="word-chips">
          ${item.words.slice(0, 5).map((w) => `<span class="word-chip">${w}</span>`).join('')}
        </div>
        <div class="p-card-example">${item.examples[0].sentence}</div>
        <button type="button" class="p-card-btn">Explore ${item.name.replace(' Pronouns', '')} →</button>
      `;
      card.querySelector('.p-card-btn').addEventListener('click', () => {
        renderType(idx);
        detailEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
      });
      cardsGridEl.appendChild(card);
    });
  }
});
