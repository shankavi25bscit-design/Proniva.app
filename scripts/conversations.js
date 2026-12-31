const SCENARIOS = [
  {
    id: 'school',
    label: 'School',
    title: 'Group Study at School',
    dialogue: [
      { speaker: 'Maya', text: 'Did <mark>you</mark> bring the biology notes? <mark>I</mark> left <mark>mine</mark> in my locker.', side: 'left' },
      { speaker: 'Liam', text: 'Yes! Mr. Patel shared <mark>them</mark> with <mark>us</mark> earlier.', side: 'right' },
    ],
    prompt: 'Maya: "Thanks! Could you send _____ to my email?"',
    options: ['they', 'them', 'theirs'],
    answer: 'them',
    tip: '"them" is the object pronoun referring to "the notes".',
  },
  {
    id: 'home',
    label: 'Home',
    title: 'Evening Chores at Home',
    dialogue: [
      { speaker: 'Mom', text: 'Who left <mark>these</mark> shoes by the door? Are <mark>they</mark> <mark>yours</mark>?', side: 'left' },
      { speaker: 'Noah', text: 'Those are <mark>mine</mark>, sorry! <mark>I</mark> will put <mark>them</mark> away.', side: 'right' },
    ],
    prompt: 'Mom: "Thank you! Ask your sister if this jacket is _____ too."',
    options: ['her', 'hers', 'she'],
    answer: 'hers',
    tip: '"hers" is a possessive pronoun standing alone without a noun.',
  },
  {
    id: 'workplace',
    label: 'Workplace',
    title: 'Team Stand-up at the Workplace',
    dialogue: [
      { speaker: 'Priya', text: '<mark>We</mark> finished the client deck. Can <mark>you</mark> review <mark>it</mark> before noon?', side: 'left' },
      { speaker: 'Alex', text: 'Sure, send <mark>it</mark> to <mark>me</mark> and <mark>I</mark> will check it <mark>myself</mark>.', side: 'right' },
    ],
    prompt: 'Priya: "Great! Jordan and _____ will update the charts right after."',
    options: ['I', 'me', 'myself'],
    answer: 'I',
    tip: 'Use subject pronoun "I" in "Jordan and I will update...".',
  },
  {
    id: 'social',
    label: 'Social',
    title: 'Coffee Meetup with Friends',
    dialogue: [
      { speaker: 'Sam', text: 'The friend <mark>who</mark> recommended this café said <mark>it</mark> has great pastries.', side: 'left' },
      { speaker: 'Elena', text: 'Look at <mark>those</mark> croissants! Let’s order some for <mark>ourselves</mark>.', side: 'right' },
    ],
    prompt: 'Sam: "Wait, is this table taken, or is it _____?"',
    options: ['our', 'ours', 'us'],
    answer: 'ours',
    tip: '"ours" shows ownership without repeating the noun "table".',
  },
];

document.addEventListener('DOMContentLoaded', () => {
  const tabsEl = document.getElementById('convTabs');
  const titleEl = document.getElementById('convTitle');
  const chatEl = document.getElementById('convChat');
  const promptEl = document.getElementById('convPrompt');
  const optionsEl = document.getElementById('convOptions');
  const feedbackEl = document.getElementById('convFeedback');

  function renderScenario(idx) {
    const s = SCENARIOS[idx];
    tabsEl.querySelectorAll('.filter-tab').forEach((b, i) => {
      b.classList.toggle('active', i === idx);
      b.setAttribute('aria-selected', String(i === idx));
    });

    titleEl.textContent = s.title;
    chatEl.innerHTML = s.dialogue
      .map(
        (m) => `
        <div class="chat-msg ${m.side}">
          <span class="chat-speaker">${m.speaker}</span>
          <p>${m.text}</p>
        </div>`
      )
      .join('');

    promptEl.textContent = s.prompt;
    feedbackEl.textContent = '';
    optionsEl.innerHTML = '';

    s.options.forEach((opt) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'quiz-opt';
      btn.textContent = opt;
      btn.addEventListener('click', () => {
        const ok = opt === s.answer;
        feedbackEl.style.color = ok ? '#5eead4' : '#fda4af';
        feedbackEl.textContent = ok
          ? `✓ Natural reply! ${s.tip}`
          : `✗ Try "${s.answer}". ${s.tip}`;
      });
      optionsEl.appendChild(btn);
    });
  }

  SCENARIOS.forEach((s, i) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `filter-tab ${i === 0 ? 'active' : ''}`;
    btn.setAttribute('role', 'tab');
    btn.textContent = s.label;
    btn.addEventListener('click', () => renderScenario(i));
    tabsEl.appendChild(btn);
  });

  renderScenario(0);
});
