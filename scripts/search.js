const SEARCH_INDEX = [
  { kind: 'category', title: 'Personal Pronouns', desc: 'I, you, he, she, it, we, they, me, him, her, us, them', url: 'pronouns.html#pronoun-cards' },
  { kind: 'category', title: 'Possessive Pronouns', desc: 'mine, yours, his, hers, ours, theirs — show ownership', url: 'pronouns.html#pronoun-cards' },
  { kind: 'category', title: 'Reflexive Pronouns', desc: 'myself, yourself, himself, herself, itself, ourselves', url: 'pronouns.html#pronoun-cards' },
  { kind: 'category', title: 'Demonstrative Pronouns', desc: 'this, that, these, those — point to specific items', url: 'pronouns.html#pronoun-cards' },
  { kind: 'category', title: 'Relative Pronouns', desc: 'who, whom, whose, which, that — connect clauses', url: 'pronouns.html#pronoun-cards' },
  { kind: 'lesson', title: 'Subject & Object Pronouns Lesson', desc: 'Doer vs receiver of an action with side-by-side pairs', url: 'personal-pronouns.html' },
  { kind: 'lesson', title: 'Possessive Pronouns Lesson', desc: 'Sentence transformer and ownership rules without apostrophes', url: 'possessive-pronouns.html' },
  { kind: 'lesson', title: 'Beginner Learning Mode', desc: 'Simple rules: I vs Me, He/She/They, It, My vs Mine', url: 'beginner.html' },
  { kind: 'lesson', title: 'Advanced Learning Mode', desc: 'Who vs Whom, formal agreement, and complex clauses', url: 'advanced.html' },
  { kind: 'lesson', title: 'Real-Life Conversations', desc: 'School, home, workplace, and social dialogue practice', url: 'conversations.html' },
  { kind: 'example', title: 'Coffee Shop Example', desc: 'I ordered a latte, and the barista handed it to me.', url: 'pronouns.html' },
  { kind: 'example', title: 'Workplace Stand-up Example', desc: 'Send it to me and I will check it myself.', url: 'conversations.html' },
  { kind: 'example', title: 'Formal Clause Example', desc: 'The linguist whom the university invited spoke brilliantly.', url: 'advanced.html' },
  { kind: 'question', title: '4-Option Pronoun Mastery Quiz', desc: '8 multiple-choice questions with auto scoring and feedback', url: 'quiz.html' },
  { kind: 'question', title: 'Fill in the Blanks Exercises', desc: '8 sentence-completion questions with hints and word bank', url: 'fill-blanks.html' },
  { kind: 'question', title: 'Sentence Correction Exercises', desc: 'Spot and fix 7 common pronoun grammar mistakes', url: 'sentence-correction.html' },
  { kind: 'question', title: 'Daily Pronoun Practice', desc: '5 new daily questions, goals, and +50 XP challenge', url: 'daily-practice.html' },
];

document.addEventListener('DOMContentLoaded', () => {
  const inputEl = document.getElementById('searchInput');
  const tabsEl = document.getElementById('searchTabs');
  const countEl = document.getElementById('searchCount');
  const resultsEl = document.getElementById('searchResults');
  let activeKind = 'all';

  function render() {
    const q = inputEl.value.trim().toLowerCase();
    const matches = SEARCH_INDEX.filter((item) => {
      const kindOk = activeKind === 'all' || item.kind === activeKind;
      const textOk = !q || item.title.toLowerCase().includes(q) || item.desc.toLowerCase().includes(q);
      return kindOk && textOk;
    });

    countEl.textContent = `${matches.length} result${matches.length === 1 ? '' : 's'} found`;
    resultsEl.innerHTML = matches.length
      ? matches.map((m) => `
        <article class="p-card">
          <div class="p-card-top">
            <span class="pill">${m.kind}</span>
          </div>
          <h3>${m.title}</h3>
          <p class="p-card-def">${m.desc}</p>
          <a href="${m.url}" class="p-card-btn">Open →</a>
        </article>`).join('')
      : '<p style="color:var(--text-muted);">No matching lessons, examples, or questions found.</p>';
  }

  inputEl.addEventListener('input', render);
  tabsEl.querySelectorAll('.filter-tab').forEach((tab) => {
    tab.addEventListener('click', () => {
      activeKind = tab.dataset.kind;
      tabsEl.querySelectorAll('.filter-tab').forEach((t) => t.classList.remove('active'));
      tab.classList.add('active');
      render();
    });
  });

  render();
});
