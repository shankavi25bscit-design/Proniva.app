const DEFAULT_BOOKMARKS = [
  { id: 'b1', title: 'Subject & Object Pronouns', url: 'personal-pronouns.html', tag: 'important', note: 'Remember: "between you and me"' },
  { id: 'b2', title: 'Advanced Clauses (Who/Whom)', url: 'advanced.html', tag: 'difficult', note: 'Practice object vs subject clauses' },
];

document.addEventListener('DOMContentLoaded', () => {
  const KEY = 'proniva_bookmarks_v1';
  let bookmarks = JSON.parse(localStorage.getItem(KEY) || JSON.stringify(DEFAULT_BOOKMARKS));
  let activeTag = 'all';

  const grid = document.getElementById('bmGrid');
  const form = document.getElementById('bmForm');
  const filters = document.getElementById('bmFilters');

  function save() {
    localStorage.setItem(KEY, JSON.stringify(bookmarks));
  }

  function render() {
    const visible = activeTag === 'all' ? bookmarks : bookmarks.filter((b) => b.tag === activeTag);
    grid.innerHTML = '';

    if (visible.length === 0) {
      grid.innerHTML = '<p style="color:var(--text-muted);">No bookmarks in this category yet.</p>';
      return;
    }

    visible.forEach((b) => {
      const card = document.createElement('article');
      card.className = 'p-card';
      card.innerHTML = `
        <div class="p-card-top">
          <span class="pill">${b.tag === 'difficult' ? '⚠️ Difficult Topic' : '⭐ Important'}</span>
          <button type="button" class="btn btn-ghost" data-del="${b.id}" style="padding:0.2rem 0.5rem; font-size:0.8rem;">Remove</button>
        </div>
        <h3>${b.title}</h3>
        <p class="p-card-def">${b.note || 'Saved for quick review.'}</p>
        <a href="${b.url}" class="p-card-btn">Revisit Lesson →</a>
      `;
      card.querySelector('[data-del]').addEventListener('click', () => {
        bookmarks = bookmarks.filter((item) => item.id !== b.id);
        save();
        render();
      });
      grid.appendChild(card);
    });
  }

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const [title, url] = document.getElementById('bmTopic').value.split('|');
    const tag = document.getElementById('bmTag').value;
    const note = document.getElementById('bmNote').value.trim();

    bookmarks.unshift({ id: `b_${Date.now()}`, title, url, tag, note });
    save();
    document.getElementById('bmNote').value = '';
    render();
  });

  filters.querySelectorAll('.filter-tab').forEach((tab) => {
    tab.addEventListener('click', () => {
      activeTag = tab.dataset.tag;
      filters.querySelectorAll('.filter-tab').forEach((t) => t.classList.remove('active'));
      tab.classList.add('active');
      render();
    });
  });

  render();
});
