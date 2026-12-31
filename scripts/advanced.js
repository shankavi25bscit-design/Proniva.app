const CLAUSE_PAIRS = [
  {
    simple: 'I met a researcher. Her work focuses on phonetics.',
    complex: 'I met a researcher <mark>whose</mark> work focuses on phonetics.',
  },
  {
    simple: 'The candidate is highly qualified. We interviewed him yesterday.',
    complex: 'The candidate <mark>whom</mark> we interviewed yesterday is highly qualified.',
  },
  {
    simple: 'She solved the puzzle. That surprised everyone in the room.',
    complex: 'She solved the puzzle, <mark>which</mark> surprised everyone in the room.',
  },
];

const ADV_EXERCISES = [
  {
    prompt: 'The committee selected the applicant _____ they believed had the strongest portfolio.',
    options: ['who', 'whom', 'whose'],
    answer: 'who',
    tip: '"who" is the subject of "had the strongest portfolio" (they believed she/he had...).',
  },
  {
    prompt: 'Each of the participants must submit _____ recording before Friday.',
    options: ['their', 'its', 'his or her'],
    answer: 'his or her',
    tip: 'In formal standard grammar, singular "Each" pairs with singular "his or her".',
  },
  {
    prompt: 'The award was shared between the lead designer and _____.',
    options: ['I', 'me', 'myself'],
    answer: 'me',
    tip: '"between" is a preposition requiring the object pronoun "me".',
  },
  {
    prompt: 'Dr. Nair, _____ we consulted last week, approved the curriculum.',
    options: ['who', 'whom', 'which'],
    answer: 'whom',
    tip: '"whom" is the object of the verb "consulted" (we consulted her/him).',
  },
  {
    prompt: 'No one in the debate club spoke more persuasively than _____.',
    options: ['her', 'she', 'herself'],
    answer: 'she',
    tip: 'Complete the implied verb: "...than she [spoke]."',
  },
];

document.addEventListener('DOMContentLoaded', () => {
  const combineList = document.getElementById('advCombineList');
  const counterEl = document.getElementById('advCounter');
  const scoreEl = document.getElementById('advScore');
  const promptEl = document.getElementById('advPrompt');
  const optionsEl = document.getElementById('advOptions');
  const feedbackEl = document.getElementById('advFeedback');
  const nextBtn = document.getElementById('advNextBtn');
  const resetBtn = document.getElementById('advResetBtn');

  CLAUSE_PAIRS.forEach((p) => {
    const row = document.createElement('div');
    row.className = 'example-item';
    row.style.cursor = 'pointer';
    let merged = false;
    const render = () => {
      row.innerHTML = merged
        ? `<span class="example-context">Complex Sentence (Click to split)</span><p>${p.complex}</p>`
        : `<span class="example-context">Click to combine clauses</span><p>${p.simple}</p>`;
    };
    row.addEventListener('click', () => {
      merged = !merged;
      render();
    });
    render();
    combineList.appendChild(row);
  });

  let idx = 0;
  let score = 0;
  let answered = false;

  function renderExercise() {
    const q = ADV_EXERCISES[idx];
    answered = false;
    counterEl.textContent = `Challenge ${idx + 1} of ${ADV_EXERCISES.length}`;
    scoreEl.textContent = `Score: ${score} / ${ADV_EXERCISES.length}`;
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
        scoreEl.textContent = `Score: ${score} / ${ADV_EXERCISES.length}`;
        feedbackEl.style.color = ok ? '#5eead4' : '#fda4af';
        feedbackEl.textContent = ok ? `✓ Excellent! ${q.tip}` : `✗ Best choice: "${q.answer}". ${q.tip}`;
      });
      optionsEl.appendChild(btn);
    });
  }

  nextBtn.addEventListener('click', () => {
    idx = (idx + 1) % ADV_EXERCISES.length;
    renderExercise();
  });

  resetBtn.addEventListener('click', () => {
    idx = 0;
    score = 0;
    renderExercise();
  });

  renderExercise();
});
