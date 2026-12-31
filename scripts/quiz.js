const QUIZ_DATA = [
  {
    prompt: 'Which pronoun correctly completes: "_____ finished the project ahead of schedule."',
    options: ['Them', 'They', 'Their', 'Theirs'],
    answer: 1,
    explanation: '"They" is the subject personal pronoun performing the action.',
  },
  {
    prompt: 'Choose the correct object pronoun: "The mentor gave _____ clear feedback."',
    options: ['we', 'our', 'us', 'ours'],
    answer: 2,
    explanation: '"us" is the object pronoun receiving the action "gave".',
  },
  {
    prompt: 'Select the possessive pronoun: "You forgot your pen, so you can borrow _____."',
    options: ['my', 'me', 'mine', 'I'],
    answer: 2,
    explanation: '"mine" stands alone without a noun to show ownership.',
  },
  {
    prompt: 'Pick the reflexive pronoun: "She taught _____ how to speak Spanish."',
    options: ['her', 'hers', 'she', 'herself'],
    answer: 3,
    explanation: '"herself" refers back to the subject "She".',
  },
  {
    prompt: 'Choose the demonstrative pronoun for nearby plural items: "_____ are my favorite flashcards."',
    options: ['This', 'That', 'These', 'Those'],
    answer: 2,
    explanation: '"These" points to plural items that are near.',
  },
  {
    prompt: 'Select the relative pronoun: "The tutor _____ helped me was very patient."',
    options: ['which', 'who', 'what', 'whom'],
    answer: 1,
    explanation: '"who" introduces a relative clause referring to a person ("The tutor").',
  },
  {
    prompt: 'Pick the correct pronoun: "Between you and _____, this lesson is super helpful."',
    options: ['I', 'me', 'mine', 'myself'],
    answer: 1,
    explanation: 'Prepositions like "between" require the object pronoun "me".',
  },
  {
    prompt: 'Which sentence uses a possessive pronoun correctly?',
    options: ['That seat is your\'s.', 'That seat is your.', 'That seat is yours.', 'That seat is you.'],
    answer: 2,
    explanation: '"yours" never takes an apostrophe and stands alone without a noun.',
  },
];

document.addEventListener('DOMContentLoaded', () => {
  const counterEl = document.getElementById('qCounter');
  const scoreEl = document.getElementById('qScore');
  const progressEl = document.getElementById('qProgress');
  const promptEl = document.getElementById('qPrompt');
  const optionsEl = document.getElementById('qOptions');
  const feedbackEl = document.getElementById('qFeedback');
  const nextBtn = document.getElementById('qNextBtn');
  const restartBtn = document.getElementById('qRestartBtn');

  let index = 0;
  let score = 0;
  let answeredCount = 0;

  function updateScore() {
    const pct = Math.round((score / QUIZ_DATA.length) * 100);
    scoreEl.textContent = `Score: ${score} / ${QUIZ_DATA.length} (${pct}%)`;
  }

  function renderQuestion() {
    const q = QUIZ_DATA[index];
    counterEl.textContent = `Question ${index + 1} of ${QUIZ_DATA.length}`;
    progressEl.style.width = `${((index + 1) / QUIZ_DATA.length) * 100}%`;
    promptEl.textContent = q.prompt;
    feedbackEl.textContent = '';
    nextBtn.disabled = true;
    nextBtn.textContent = index === QUIZ_DATA.length - 1 ? 'View Final Score' : 'Next Question →';
    optionsEl.innerHTML = '';

    const labels = ['A', 'B', 'C', 'D'];
    q.options.forEach((opt, i) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'mcq-opt';
      btn.textContent = `${labels[i]}. ${opt}`;
      btn.addEventListener('click', () => {
        const allBtns = optionsEl.querySelectorAll('.mcq-opt');
        allBtns.forEach((b) => { b.disabled = true; });

        answeredCount += 1;
        const isCorrect = i === q.answer;
        if (isCorrect) score += 1;

        btn.classList.add(isCorrect ? 'correct' : 'wrong');
        if (!isCorrect) allBtns[q.answer].classList.add('correct');

        feedbackEl.style.color = isCorrect ? '#5eead4' : '#fda4af';
        feedbackEl.textContent = isCorrect
          ? `✓ Correct! ${q.explanation}`
          : `✗ Incorrect. Correct answer: ${labels[q.answer]}. ${q.explanation}`;

        updateScore();
        nextBtn.disabled = false;
      });
      optionsEl.appendChild(btn);
    });
  }

  function showSummary() {
    const pct = Math.round((score / QUIZ_DATA.length) * 100);
    counterEl.textContent = 'Quiz Complete!';
    promptEl.textContent = `You scored ${score} out of ${QUIZ_DATA.length} (${pct}%).`;
    optionsEl.innerHTML = '';
    feedbackEl.style.color = pct >= 75 ? '#5eead4' : '#fbbf24';
    feedbackEl.textContent = pct >= 75
      ? 'Great job! You have a strong command of pronouns.'
      : 'Good effort! Review the pronoun cards and try again.';
    nextBtn.disabled = true;
  }

  nextBtn.addEventListener('click', () => {
    if (index < QUIZ_DATA.length - 1) {
      index += 1;
      renderQuestion();
    } else {
      showSummary();
    }
  });

  restartBtn.addEventListener('click', () => {
    index = 0;
    score = 0;
    answeredCount = 0;
    updateScore();
    renderQuestion();
  });

  updateScore();
  renderQuestion();
});
