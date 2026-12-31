document.addEventListener('DOMContentLoaded', () => {
  const mainEl = document.querySelector('main');
  if (mainEl && !mainEl.id) mainEl.id = 'main-content';

  // Skip to content link for keyboard navigation
  if (mainEl && !document.querySelector('.skip-link')) {
    const skip = document.createElement('a');
    skip.href = `#${mainEl.id}`;
    skip.className = 'skip-link';
    skip.textContent = 'Skip to main content';
    document.body.prepend(skip);
  }

  // Screen reader live region
  const announcer = document.createElement('div');
  announcer.className = 'sr-only';
  announcer.setAttribute('aria-live', 'polite');
  document.body.appendChild(announcer);

  const KEY = 'proniva_a11y_v1';
  const prefs = JSON.parse(localStorage.getItem(KEY) || '{"large":false,"contrast":false}');

  function applyPrefs() {
    document.body.classList.toggle('a11y-large', Boolean(prefs.large));
    document.body.classList.toggle('a11y-contrast', Boolean(prefs.contrast));
  }

  const bar = document.createElement('div');
  bar.className = 'a11y-bar';
  bar.setAttribute('role', 'region');
  bar.setAttribute('aria-label', 'Accessibility controls');
  bar.innerHTML = `
    <button type="button" class="a11y-btn" id="a11yTextBtn" aria-pressed="${prefs.large}">A+ Text</button>
    <button type="button" class="a11y-btn" id="a11yContrastBtn" aria-pressed="${prefs.contrast}">Contrast</button>
  `;
  document.body.appendChild(bar);

  const textBtn = document.getElementById('a11yTextBtn');
  const contrastBtn = document.getElementById('a11yContrastBtn');

  textBtn.addEventListener('click', () => {
    prefs.large = !prefs.large;
    textBtn.setAttribute('aria-pressed', String(prefs.large));
    localStorage.setItem(KEY, JSON.stringify(prefs));
    applyPrefs();
    announcer.textContent = prefs.large ? 'Large text enabled' : 'Default text size restored';
  });

  contrastBtn.addEventListener('click', () => {
    prefs.contrast = !prefs.contrast;
    contrastBtn.setAttribute('aria-pressed', String(prefs.contrast));
    localStorage.setItem(KEY, JSON.stringify(prefs));
    applyPrefs();
    announcer.textContent = prefs.contrast ? 'High contrast mode enabled' : 'Standard contrast restored';
  });

  applyPrefs();
});
