const FINAL_QUESTIONS = [
  { cat: 'Personal', prompt: '_____ submitted the final report before 5 PM.', options: ['We', 'Us', 'Ours'], answer: 'We' },
  { cat: 'Personal', prompt: 'The manager thanked _____ for staying late.', options: ['they', 'them', 'theirs'], answer: 'them' },
  { cat: 'Possessive', prompt: 'My headphones are black; _____ are white.', options: ['your', 'yours', 'you'], answer: 'yours' },
  { cat: 'Possessive', prompt: 'We finished our slides, and now it is time for _____.', options: ['their', 'theirs', 'them'], answer: 'theirs' },
  { cat: 'Reflexive', prompt: 'She recorded _____ to check her pronunciation.', options: ['her', 'herself', 'hers'], answer: 'herself' },
  { cat: 'Reflexive', prompt: 'Please make _____ comfortable while we begin.', options: ['yourself', 'you', 'yours'], answer: 'yourself' },
  { cat: 'Demonstrative', prompt: '_____ are the exact notes I was looking for.', options: ['This', 'That', 'These'], answer: 'These' },
  { cat: 'Interrogative', prompt: '_____ of these three study plans fits your schedule?', options: ['Who', 'Which', 'Whom'], answer: 'Which' },
  { cat: 'Relative', prompt: 'The speaker _____ inspired the audience is a linguist.', options: ['who', 'which', 'what'], answer: 'who' },
  { cat: 'Relative', prompt: 'The colleague _____ we consulted gave great advice.', options: ['who', 'whom', 'whose'], answer: 'whom' },
];

document.addEventListener('DOMContentLoaded', () => {
  const counterEl = document.getElementById('faCounter');
  const scoreEl = document.getElementById('faScore');
  const progressEl = document.getElementById('faProgress');
  const catEl = document.getElementById('faCategory');
  const promptEl = document.getElementById('faPrompt');
  const optionsEl = document.getElementById('faOptions');
  const feedbackEl = document.getElementById('faFeedback');
  const reportEl = document.getElementById('faReport');
  const nextBtn = document.getElementById('faNextBtn');
  const resetBtn = document.getElementById('faResetBtn');

  let idx = 0;
  let score = 0;
  let catStats = {};

  function render() {
    const q = FINAL_QUESTIONS[idx];
    counterEl.textContent = `Question ${idx + 1} of ${FINAL_QUESTIONS.length}`;
    scoreEl.textContent = `Score: ${score} / ${FINAL_QUESTIONS.length}`;
    progressEl.style.width = `${((idx + 1) / FINAL_QUESTIONS.length) * 100}%`;
    catEl.textContent = `Category: ${q.cat} Pronouns`;
    promptEl.textContent = q.prompt;
    feedbackEl.textContent = '';
    reportEl.classList.add('hidden');
    reportEl.innerHTML = '';
    nextBtn.disabled = true;
    nextBtn.textContent = idx === FINAL_QUESTIONS.length - 1 ? 'Finish & View Report' : 'Next →';
    optionsEl.innerHTML = '';

    q.options.forEach((opt) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'quiz-opt';
      btn.textContent = opt;
      btn.addEventListener('click', () => {
        optionsEl.querySelectorAll('.quiz-opt').forEach((b) => { b.disabled = true; });
        const ok = opt === q.answer;
        if (ok) score += 1;
        catStats[q.cat] = catStats[q.cat] || { ok: 0, total: 0 };
        catStats[q.cat].total += 1;
        if (ok) catStats[q.cat].ok += 1;

        scoreEl.textContent = `Score: ${score} / ${FINAL_QUESTIONS.length}`;
        feedbackEl.style.color = ok ? '#5eead4' : '#fda4af';
        feedbackEl.textContent = ok ? `✓ Correct! "${q.answer}"` : `✗ Correct answer: "${q.answer}"`;
        nextBtn.disabled = false;
      });
      optionsEl.appendChild(btn);
    });
  }

  function showReport() {
    const pct = Math.round((score / FINAL_QUESTIONS.length) * 100);
    const grade = pct >= 90 ? 'A (Mastery)' : pct >= 75 ? 'B (Proficient)' : 'C (Keep Practicing)';
    counterEl.textContent = 'Final Assessment Complete';
    catEl.textContent = `Grade: ${grade}`;
    promptEl.textContent = `Final Score: ${score} / ${FINAL_QUESTIONS.length} (${pct}%)`;
    optionsEl.innerHTML = '';
    feedbackEl.textContent = '';
    nextBtn.disabled = true;

    reportEl.classList.remove('hidden');
    reportEl.innerHTML = Object.entries(catStats).map(([cat, st]) => {
      const cPct = Math.round((st.ok / st.total) * 100);
      return `
        <div>
          <div class="progress-row"><span>${cat} Pronouns</span><strong>${st.ok}/${st.total} (${cPct}%)</strong></div>
          <div class="progress-bar"><div class="progress-fill" style="width:${cPct}%"></div></div>
        </div>`;
    }).join('');
  }

  nextBtn.addEventListener('click', () => {
    if (idx < FINAL_QUESTIONS.length - 1) {
      idx += 1;
      render();
    } else {
      showReport();
    }
  });

  resetBtn.addEventListener('click', () => {
    idx = 0;
    score = 0;
    catStats = {};
    render();
  });

  render();
});
