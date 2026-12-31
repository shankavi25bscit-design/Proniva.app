const REWARDS = [
  { id: 'r1', title: 'Golden Speaker Frame', cost: 100, desc: 'Highlight your profile badge across Proniva.' },
  { id: 'r2', title: '2x Daily XP Boost', cost: 150, desc: 'Double your next daily challenge XP.' },
  { id: 'r3', title: 'Pronoun Mastery Certificate', cost: 250, desc: 'Unlock a downloadable completion badge.' },
];

document.addEventListener('DOMContentLoaded', () => {
  const KEY = 'proniva_gamification_v1';
  let state = JSON.parse(localStorage.getItem(KEY) || '{"xp":150,"streak":3,"checkedIn":false,"claimed":[]}');

  const xpTotalEl = document.getElementById('xpTotal');
  const levelPill = document.getElementById('levelPill');
  const xpBar = document.getElementById('xpBar');
  const streakText = document.getElementById('streakText');
  const badgesGrid = document.getElementById('badgesGrid');
  const rewardsGrid = document.getElementById('rewardsGrid');
  const checkInBtn = document.getElementById('checkInBtn');

  function save() {
    localStorage.setItem(KEY, JSON.stringify(state));
  }

  function render() {
    const level = Math.floor(state.xp / 100) + 1;
    const progress = state.xp % 100;
    xpTotalEl.textContent = `${state.xp} XP`;
    levelPill.textContent = `Level ${level}`;
    xpBar.style.width = `${progress}%`;
    streakText.textContent = `🔥 ${state.streak}-Day Streak`;

    if (state.checkedIn) {
      checkInBtn.textContent = '✓ Checked In Today';
      checkInBtn.disabled = true;
    }

    const badges = [
      { icon: '🌟', name: 'Starter', req: 'Earn 100+ XP', ok: state.xp >= 100 },
      { icon: '🔥', name: 'On Fire', req: '3+ Day Streak', ok: state.streak >= 3 },
      { icon: '⚡', name: 'XP Hunter', req: 'Earn 200+ XP', ok: state.xp >= 200 },
      { icon: '👑', name: 'Grammar Pro', req: 'Claim a Reward', ok: state.claimed.length >= 1 },
    ];

    badgesGrid.innerHTML = badges.map((b) => `
      <div class="p-card" style="padding:1rem; ${b.ok ? 'border-color:#14b8a6;' : 'opacity:0.65;'}">
        <div style="font-size:1.5rem;">${b.ok ? b.icon : '🔒'}</div>
        <strong>${b.name}</strong>
        <span style="font-size:0.82rem; color:var(--text-muted);">${b.req}</span>
      </div>`
    ).join('');

    rewardsGrid.innerHTML = '';
    REWARDS.forEach((r) => {
      const owned = state.claimed.includes(r.id);
      const card = document.createElement('article');
      card.className = 'p-card';
      card.innerHTML = `
        <div class="p-card-top">
          <span class="pill">${r.cost} XP</span>
          <span class="option-tag">${owned ? 'Claimed' : 'Reward'}</span>
        </div>
        <h3>${r.title}</h3>
        <p class="p-card-def">${r.desc}</p>
        <button type="button" class="btn ${owned ? 'btn-outline' : 'btn-primary'}" ${owned || state.xp < r.cost ? 'disabled' : ''}>
          ${owned ? '✓ Redeemed' : state.xp >= r.cost ? 'Redeem Reward' : `Need ${r.cost - state.xp} more XP`}
        </button>
      `;
      card.querySelector('button').addEventListener('click', () => {
        if (owned || state.xp < r.cost) return;
        state.xp -= r.cost;
        state.claimed.push(r.id);
        save();
        render();
      });
      rewardsGrid.appendChild(card);
    });
  }

  document.getElementById('practiceXpBtn').addEventListener('click', () => {
    state.xp += 20;
    save();
    render();
  });

  checkInBtn.addEventListener('click', () => {
    if (state.checkedIn) return;
    state.checkedIn = true;
    state.streak += 1;
    state.xp += 25;
    save();
    render();
  });

  render();
});
