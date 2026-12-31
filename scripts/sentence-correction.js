const CORRECTIONS = [
  {
    words: ['Me', 'and', 'Sam', 'are', 'practicing', 'pronunciation.'],
    errorIndex: 0,
    fixes: ['I', 'Mine', 'Myself'],
    correctFix: 'I',
    rule: 'Use subject pronoun "I" (Sam and I) as the subject of the sentence.',
  },
  {
    words: ['The', 'teacher', 'praised', 'she', 'for', 'speaking', 'clearly.'],
    errorIndex: 3,
    fixes: ['her', 'hers', 'herself'],
    correctFix: 'her',
    rule: 'After the verb "praised", use the object pronoun "her".',
  },
  {
    words: ['That', 'green', 'notebook', 'is', "your's."],
    errorIndex: 4,
    fixes: ['yours.', 'your.', 'you.'],
    correctFix: 'yours.',
    rule: 'Possessive pronouns like "yours" never take an apostrophe.',
  },
  {
    words: ['He', 'completed', 'the', 'entire', 'assignment', 'by', 'hisself.'],
    errorIndex: 6,
    fixes: ['himself.', 'him.', 'his.'],
    correctFix: 'himself.',
    rule: 'The standard reflexive pronoun for "he" is "himself", not "hisself".',
  },
  {
    words: ['Between', 'you', 'and', 'I,', 'this', 'app', 'helps.'],
    errorIndex: 3,
    fixes: ['me,', 'mine,', 'myself,'],
    correctFix: 'me,',
    rule: 'Use object pronoun "me" after the preposition "between".',
  },
  {
    words: ['The', 'student', 'which', 'won', 'the', 'prize', 'smiled.'],
    errorIndex: 2,
    fixes: ['who', 'whom', 'whose'],
    correctFix: 'who',
    rule: 'Use "who" (not "which") as a relative pronoun for people.',
  },
  {
    words: ['Us', 'will', 'review', 'the', 'lesson', 'tonight.'],
    errorIndex: 0,
    fixes: ['We', 'Our', 'Ours'],
    correctFix: 'We',
    rule: 'Use subject pronoun "We" before the verb "will review".',
  },
];

document.addEventListener('DOMContentLoaded', () => {
  const counterEl = document.getElementById('scCounter');
  const scoreEl = document.getElementById('scScore');
  const stepEl = document.getElementById('scStep');
  const tokensEl = document.getElementById('scTokens');
  const fixesEl = document.getElementById('scFixes');
  const feedbackEl = document.getElementById('scFeedback');
  const nextBtn = document.getElementById('scNextBtn');
  const restartBtn = document.getElementById('scResetBtn');

  let idx = 0;
  let score = 0;

  function render() {
    const item = CORRECTIONS[idx];
    counterEl.textContent = `Exercise ${idx + 1} of ${CORRECTIONS.length}`;
    scoreEl.textContent = `Score: ${score} / ${CORRECTIONS.length}`;
    stepEl.textContent = 'Step 1: Tap the incorrect word in the sentence:';
    tokensEl.innerHTML = '';
    fixesEl.innerHTML = '';
    fixesEl.classList.add('hidden');
    feedbackEl.textContent = '';
    nextBtn.disabled = true;

    item.words.forEach((word, wIdx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'word-btn';
      btn.textContent = word;
      btn.addEventListener('click', () => {
        if (wIdx === item.errorIndex) {
          btn.classList.add('spotted');
          tokensEl.querySelectorAll('.word-btn').forEach((b) => { b.disabled = true; });
          stepEl.textContent = `Step 2: Replace "${word}" with the correct pronoun:`;
          feedbackEl.style.color = '#5eead4';
          feedbackEl.textContent = 'Good eye! Now choose the correct replacement.';
          showFixes(btn);
        } else {
          btn.classList.add('miss');
          feedbackEl.style.color = '#fda4af';
          feedbackEl.textContent = `"${word}" is fine — look for the pronoun mistake.`;
        }
      });
      tokensEl.appendChild(btn);
    });
  }

  function showFixes(errorBtn) {
    const item = CORRECTIONS[idx];
    fixesEl.classList.remove('hidden');
    item.fixes.forEach((fix) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'quiz-opt';
      btn.textContent = fix;
      btn.addEventListener('click', () => {
        fixesEl.querySelectorAll('.quiz-opt').forEach((b) => { b.disabled = true; });
        const ok = fix === item.correctFix;
        if (ok) score += 1;
        errorBtn.textContent = item.correctFix;
        scoreEl.textContent = `Score: ${score} / ${CORRECTIONS.length}`;
        feedbackEl.style.color = ok ? '#5eead4' : '#fda4af';
        feedbackEl.textContent = ok
          ? `✓ Fixed! ${item.rule}`
          : `✗ Correct fix is "${item.correctFix}". ${item.rule}`;
        nextBtn.disabled = false;
      });
      fixesEl.appendChild(btn);
    });
  }

  nextBtn.addEventListener('click', () => {
    idx = (idx + 1) % CORRECTIONS.length;
    render();
  });

  restartBtn.addEventListener('click', () => {
    idx = 0;
    score = 0;
    render();
  });

  render();
});
