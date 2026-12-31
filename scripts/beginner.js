const BEGINNER_LESSONS = [
  {
    step: 'Step 1',
    title: 'I vs. Me',
    rule: 'Use "I" at the start when you do the action. Use "me" after a verb when you receive the action.',
    examples: ['<mark>I</mark> drink tea every morning.', 'Please pass the cup to <mark>me</mark>.'],
    tryPrompt: '_____ like reading books.',
    options: ['I', 'Me'],
    answer: 'I',
  },
  {
    step: 'Step 2',
    title: 'He, She & They',
    rule: 'Use "he" for one boy/man, "she" for one girl/woman, and "they" for two or more people.',
    examples: ['<mark>She</mark> is my classmate.', '<mark>They</mark> play soccer after school.'],
    tryPrompt: 'Ben is kind. _____ helps everyone.',
    options: ['He', 'They'],
    answer: 'He',
  },
  {
    step: 'Step 3',
    title: 'Using "It"',
    rule: 'Use "it" for one object, place, weather, or animal.',
    examples: ['This phone is new. <mark>It</mark> is very fast.', 'Look at the dog! <mark>It</mark> is happy.'],
    tryPrompt: 'I bought a new bag. _____ is blue.',
    options: ['It', 'He'],
    answer: 'It',
  },
  {
    step: 'Step 4',
    title: 'My vs. Mine',
    rule: 'Use "my" before a noun ("my book"). Use "mine" alone at the end ("is mine").',
    examples: ['This is <mark>my</mark> pen.', 'This pen is <mark>mine</mark>.'],
    tryPrompt: 'That red umbrella is _____.',
    options: ['my', 'mine'],
    answer: 'mine',
  },
];

document.addEventListener('DOMContentLoaded', () => {
  const grid = document.getElementById('beginnerGrid');

  BEGINNER_LESSONS.forEach((lesson) => {
    const card = document.createElement('article');
    card.className = 'p-card';
    card.innerHTML = `
      <div class="p-card-top">
        <span class="pill">${lesson.step}</span>
        <span class="option-tag">Beginner</span>
      </div>
      <h3>${lesson.title}</h3>
      <p class="p-card-def">${lesson.rule}</p>
      <div class="examples-list">
        ${lesson.examples.map((ex) => `<div class="p-card-example">${ex}</div>`).join('')}
      </div>
      <div style="margin-top:0.5rem; padding-top:0.75rem; border-top:1px solid var(--border);">
        <p style="font-weight:600; margin-bottom:0.5rem;">Try it: ${lesson.tryPrompt}</p>
        <div class="quiz-options"></div>
        <p class="quiz-feedback" style="margin-top:0.45rem; font-size:0.9rem;"></p>
      </div>
    `;

    const optsEl = card.querySelector('.quiz-options');
    const fbEl = card.querySelector('.quiz-feedback');
    lesson.options.forEach((opt) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'quiz-opt';
      btn.textContent = opt;
      btn.addEventListener('click', () => {
        const ok = opt === lesson.answer;
        fbEl.style.color = ok ? '#5eead4' : '#fda4af';
        fbEl.textContent = ok ? `✓ Great job! "${lesson.answer}" is right.` : `✗ Try "${lesson.answer}".`;
      });
      optsEl.appendChild(btn);
    });

    grid.appendChild(card);
  });
});
