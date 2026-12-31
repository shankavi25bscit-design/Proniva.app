const AUDIO_CARDS = [
  {
    word: 'Ourselves',
    phonetic: '/ˌaʊərˈsɛlvz/',
    tag: 'Reflexive',
    sentence: 'We prepared the entire presentation by ourselves.',
  },
  {
    word: 'Theirs',
    phonetic: '/ðɛərz/',
    tag: 'Possessive',
    sentence: 'Our report is ready, and theirs will be shared tomorrow.',
  },
  {
    word: 'Whom',
    phonetic: '/huːm/',
    tag: 'Formal Relative',
    sentence: 'The mentor whom we consulted gave us practical advice.',
  },
  {
    word: 'These',
    phonetic: '/ðiːz/',
    tag: 'Demonstrative',
    sentence: 'These are the pronunciation cards I practice every morning.',
  },
  {
    word: 'Herself',
    phonetic: '/hɜːrˈsɛlf/',
    tag: 'Reflexive',
    sentence: 'She taught herself how to speak clearly in meetings.',
  },
  {
    word: 'Between you and me',
    phonetic: '/bɪˈtwiːn juː ænd miː/',
    tag: 'Communication',
    sentence: 'Between you and me, daily practice makes a huge difference.',
  },
];

document.addEventListener('DOMContentLoaded', () => {
  const grid = document.getElementById('audioGrid');
  const statusEl = document.getElementById('audioStatus');
  const speedTabs = document.getElementById('speedTabs');
  let rate = 1;

  function speak(text) {
    if (!('speechSynthesis' in window)) {
      statusEl.textContent = 'Speech synthesis is not supported in this browser.';
      return;
    }
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = 'en-US';
    utter.rate = rate;
    utter.onstart = () => { statusEl.textContent = `🔊 Playing (${rate}x): "${text}"`; };
    utter.onend = () => { statusEl.textContent = ''; };
    window.speechSynthesis.speak(utter);
  }

  speedTabs.querySelectorAll('.filter-tab').forEach((btn) => {
    btn.addEventListener('click', () => {
      rate = parseFloat(btn.dataset.rate);
      speedTabs.querySelectorAll('.filter-tab').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
    });
  });

  AUDIO_CARDS.forEach((item) => {
    const card = document.createElement('article');
    card.className = 'p-card';
    card.innerHTML = `
      <div class="p-card-top">
        <span class="pill">${item.tag}</span>
        <span class="option-tag">${item.phonetic}</span>
      </div>
      <h3>${item.word}</h3>
      <p class="p-card-example">${item.sentence}</p>
      <div style="display:flex; gap:0.5rem; flex-wrap:wrap; margin-top:auto;">
        <button type="button" class="btn btn-outline speak-word">🔊 Word</button>
        <button type="button" class="btn btn-primary speak-sent">▶ Sentence</button>
      </div>
    `;
    card.querySelector('.speak-word').addEventListener('click', () => speak(item.word));
    card.querySelector('.speak-sent').addEventListener('click', () => speak(item.sentence));
    grid.appendChild(card);
  });
});
