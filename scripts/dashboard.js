const LESSONS = [
  { id: 'l1', name: 'Pronoun Foundations', url: 'pronouns.html' },
  { id: 'l2', name: 'Personal Pronouns', url: 'personal-pronouns.html' },
  { id: 'l3', name: 'Possessive Pronouns', url: 'possessive-pronouns.html' },
  { id: 'l4', name: 'Beginner Mode', url: 'beginner.html' },
  { id: 'l5', name: 'Advanced Mode', url: 'advanced.html' },
  { id: 'l6', name: 'Real-Life Conversations', url: 'conversations.html' },
];

const QUIZ_HISTORY = [
  { title: 'Pronoun Mastery Quiz', score: '7 / 8', pct: 88 },
  { title: 'Fill in the Blanks', score: '7 / 8', pct: 88 },
  { title: 'Sentence Correction', score: '6 / 7', pct: 86 },
];

document.addEventListener('DOMContentLoaded', async () => {
  const greetingEl = document.getElementById('dashGreeting');
  const lessonsList = document.getElementById('lessonsList');
  const scoresList = document.getElementById('scoresList');
  const achGrid = document.getElementById('achGrid');

  try {
    const res = await fetch('/api/me');
    if (res.ok) {
      const data = await res.json();
      if (data.user?.fullName) {
        greetingEl.innerHTML = `Welcome back, <span class="gradient-text">${data.user.fullName}</span>`;
      }
    }
  } catch { /* fallback to default greeting */ }

  const key = 'proniva_completed_lessons';
  let completed = JSON.parse(localStorage.getItem(key) || '{"l1":true,"l2":true}');

  function render() {
    lessonsList.innerHTML = '';
    let doneCount = 0;

    LESSONS.forEach((l) => {
      const isDone = Boolean(completed[l.id]);
      if (isDone) doneCount += 1;
      const row = document.createElement('div');
      row.className = 'example-item';
      row.style.cssText = 'display:flex; justify-content:space-between; align-items:center; gap:0.75rem;';
      row.innerHTML = `
        <label style="display:flex; align-items:center; gap:0.6rem; cursor:pointer;">
          <input type="checkbox" ${isDone ? 'checked' : ''} style="accent-color:var(--primary); width:17px; height:17px;" />
          <span>${l.name}</span>
        </label>
        <a href="${l.url}" style="color:#a5b4fc; font-size:0.85rem; font-weight:600;">Open →</a>
      `;
      row.querySelector('input').addEventListener('change', (e) => {
        completed[l.id] = e.target.checked;
        localStorage.setItem(key, JSON.stringify(completed));
        render();
      });
      lessonsList.appendChild(row);
    });

    const pct = Math.round((doneCount / LESSONS.length) * 100);
    const avg = Math.round(QUIZ_HISTORY.reduce((s, q) => s + q.pct, 0) / QUIZ_HISTORY.length);

    const achievements = [
      { title: 'First Steps', desc: 'Complete 2+ lessons', unlocked: doneCount >= 2 },
      { title: 'Quiz Whiz', desc: 'Average 80%+ on quizzes', unlocked: avg >= 80 },
      { title: 'Pronoun Master', desc: 'Complete all 6 lessons', unlocked: doneCount === LESSONS.length },
    ];
    const unlockedCount = achievements.filter((a) => a.unlocked).length;

    document.getElementById('statLessons').textContent = `${doneCount} / ${LESSONS.length}`;
    document.getElementById('statAvg').textContent = `${avg}%`;
    document.getElementById('statAch').textContent = `${unlockedCount} / ${achievements.length}`;
    document.getElementById('statProgress').textContent = `${pct}%`;
    document.getElementById('dashBar').style.width = `${pct}%`;

    achGrid.innerHTML = achievements
      .map(
        (a) => `
      <div class="ach-card ${a.unlocked ? 'unlocked' : ''}">
        <strong>${a.unlocked ? '🏆' : '🔒'} ${a.title}</strong>
        <p style="color:var(--text-muted); font-size:0.88rem; margin-top:0.25rem;">${a.desc}</p>
      </div>`
      )
      .join('');
  }

  scoresList.innerHTML = QUIZ_HISTORY.map(
    (q) => `
    <div class="example-item" style="display:flex; justify-content:space-between; align-items:center;">
      <span>${q.title}</span>
      <span class="pill">${q.score} (${q.pct}%)</span>
    </div>`
  ).join('');

  // Visual weekly bar chart
  const weeklyData = [
    { day: 'Mon', val: 72 }, { day: 'Tue', val: 80 }, { day: 'Wed', val: 65 },
    { day: 'Thu', val: 88 }, { day: 'Fri', val: 92 }, { day: 'Sat', val: 85 }, { day: 'Sun', val: 94 },
  ];
  const weeklyChart = document.getElementById('weeklyChart');
  if (weeklyChart) {
    weeklyChart.innerHTML = weeklyData.map((d) => `
      <div style="flex:1; display:flex; flex-direction:column; align-items:center; gap:0.35rem; height:100%; justify-content:flex-end;">
        <span style="font-size:0.75rem; color:#a5b4fc; font-weight:600;">${d.val}%</span>
        <div style="width:100%; height:${d.val}%; border-radius:8px 8px 4px 4px; background:linear-gradient(180deg, var(--primary), var(--accent));"></div>
        <span style="font-size:0.78rem; color:var(--text-muted);">${d.day}</span>
      </div>`
    ).join('');
  }

  // Performance report skill bars
  const skills = [
    { name: 'Personal Pronouns', pct: 92 },
    { name: 'Possessive Pronouns', pct: 88 },
    { name: 'Reflexive & Demonstrative', pct: 81 },
    { name: 'Relative Clauses', pct: 76 },
  ];
  const reportBars = document.getElementById('reportBars');
  if (reportBars) {
    reportBars.innerHTML = skills.map((s) => `
      <div>
        <div class="progress-row"><span>${s.name}</span><strong>${s.pct}%</strong></div>
        <div class="progress-bar"><div class="progress-fill" style="width:${s.pct}%"></div></div>
      </div>`
    ).join('');
  }

  document.getElementById('exportReportBtn')?.addEventListener('click', () => {
    const lines = [
      'Proniva.app Performance Report',
      `Generated: ${new Date().toLocaleDateString()}`,
      '',
      ...skills.map((s) => `${s.name}: ${s.pct}%`),
      '',
      ...QUIZ_HISTORY.map((q) => `${q.title}: ${q.score} (${q.pct}%)`),
    ].join('\n');
    const blob = new Blob([lines], { type: 'text/plain' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'proniva-performance-report.txt';
    a.click();
  });

  // Personalized lesson recommendations based on skill scores
  const recMap = {
    'Relative Clauses': { title: 'Advanced Clauses (Who/Whom)', url: 'advanced.html', reason: 'Boost your lowest skill area.' },
    'Reflexive & Demonstrative': { title: 'Sentence Correction Practice', url: 'sentence-correction.html', reason: 'Eliminate common reflexive errors.' },
    'Possessive Pronouns': { title: 'Possessive Pronoun Lab', url: 'possessive-pronouns.html', reason: 'Sharpen ownership rules.' },
    'Personal Pronouns': { title: 'Real-Life Conversations', url: 'conversations.html', reason: 'Apply strong basics in dialogue.' },
  };
  const recGrid = document.getElementById('recGrid');
  if (recGrid) {
    const sorted = [...skills].sort((a, b) => a.pct - b.pct).slice(0, 3);
    recGrid.innerHTML = sorted.map((s, idx) => {
      const rec = recMap[s.name];
      const priority = idx === 0 ? '🔥 Top Priority' : s.pct < 85 ? '⚡ Recommended' : '✨ Next Step';
      return `
        <article class="p-card">
          <div class="p-card-top">
            <span class="pill">${priority}</span>
            <span class="option-tag">${s.pct}% Score</span>
          </div>
          <h3>${rec.title}</h3>
          <p class="p-card-def">${rec.reason} (${s.name})</p>
          <a href="${rec.url}" class="p-card-btn">Start Recommended Lesson →</a>
        </article>`;
    }).join('');
  }

  render();
});
