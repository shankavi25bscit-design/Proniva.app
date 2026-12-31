const EXERCISES = [
  { before: 'Alex lost his keys, so ', after: ' searched the whole room.', answer: 'he', bank: ['he', 'him', 'his'], hint: 'Subject pronoun for a male person.' },
  { before: 'Please give the microphone to ', after: ' when you finish.', answer: 'me', bank: ['I', 'me', 'mine'], hint: 'Object pronoun after the preposition "to".' },
  { before: 'That blue notebook on the desk is ', after: '.', answer: 'hers', bank: ['her', 'hers', 'she'], hint: 'Possessive pronoun standing alone.' },
  { before: 'We prepared the entire presentation by ', after: '.', answer: 'ourselves', bank: ['us', 'ours', 'ourselves'], hint: 'Reflexive pronoun matching "We".' },
  { before: '', after: ' are the flashcards I made yesterday.', answer: 'these', bank: ['this', 'these', 'that'], hint: 'Demonstrative pronoun for nearby plural items.' },
  { before: 'The mentor ', after: ' guided us is a speech coach.', answer: 'who', bank: ['who', 'which', 'whom'], hint: 'Relative pronoun referring to a person.' },
  { before: 'My sister and ', after: ' practice speaking every morning.', answer: 'i', bank: ['I', 'me', 'my'], hint: 'Subject pronoun paired with "My sister".' },
  { before: 'Our seats are in row B, and ', after: ' are in row C.', answer: 'theirs', bank: ['their', 'theirs', 'them'], hint: 'Possessive pronoun replacing "their seats".' },
];

document.addEventListener('DOMContentLoaded', () => {
  const counterEl = document.getElementById('fbCounter');
  const scoreEl = document.getElementById('fbScore');
  const sentenceEl = document.getElementById('fbSentence');
  const bankEl = document.getElementById('fbBank');
  const hintEl = document.getElementById('fbHint');
  const feedbackEl = document.getElementById('fbFeedback');
  const checkBtn = document.getElementById('fbCheckBtn');
  const hintBtn = document.getElementById('fbHintBtn');
  const nextBtn = document.getElementById('fbNextBtn');
  const resetBtn = document.getElementById('fbResetBtn');

  let idx = 0;
  let score = 0;
  let checked = false;

  function render() {
    const ex = EXERCISES[idx];
    checked = false;
    counterEl.textContent = `Exercise ${idx + 1} of ${EXERCISES.length}`;
    scoreEl.textContent = `Score: ${score} / ${EXERCISES.length}`;
    hintEl.textContent = '';
    feedbackEl.textContent = '';

    sentenceEl.innerHTML = `${ex.before}<input type="text" class="blank-input" id="blankInput" autocomplete="off" placeholder="..." aria-label="Missing pronoun" />${ex.after}`;

    const input = document.getElementById('blankInput');
    input.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') checkAnswer();
    });
    input.focus();

    bankEl.innerHTML = '';
    ex.bank.forEach((word) => {
      const chip = document.createElement('button');
      chip.type = 'button';
      chip.className = 'bank-chip';
      chip.textContent = word;
      chip.addEventListener('click', () => {
        if (!checked) input.value = word;
      });
      bankEl.appendChild(chip);
    });
  }

  function checkAnswer() {
    if (checked) return;
    const input = document.getElementById('blankInput');
    const val = input.value.trim().toLowerCase();
    if (!val) {
      feedbackEl.style.color = '#fbbf24';
      feedbackEl.textContent = 'Please type a pronoun or tap a word-bank option.';
      return;
    }

    checked = true;
    const ex = EXERCISES[idx];
    const ok = val === ex.answer.toLowerCase();
    if (ok) score += 1;

    input.classList.add(ok ? 'ok' : 'bad');
    input.disabled = true;
    scoreEl.textContent = `Score: ${score} / ${EXERCISES.length}`;
    feedbackEl.style.color = ok ? '#5eead4' : '#fda4af';
    feedbackEl.textContent = ok
      ? `✓ Correct! "${ex.answer}" fits this sentence.`
      : `✗ Expected "${ex.answer}". ${ex.hint}`;
  }

  checkBtn.addEventListener('click', checkAnswer);
  hintBtn.addEventListener('click', () => {
    hintEl.textContent = `💡 Hint: ${EXERCISES[idx].hint}`;
  });
  nextBtn.addEventListener('click', () => {
    idx = (idx + 1) % EXERCISES.length;
    render();
  });
  resetBtn.addEventListener('click', () => {
    idx = 0;
    score = 0;
    render();
  });

  render();
});
