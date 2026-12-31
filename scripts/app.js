document.addEventListener('DOMContentLoaded', () => {
  const navToggle = document.getElementById('navToggle');
  const navLinks = document.getElementById('navLinks');
  const filterTabs = document.querySelectorAll('.filter-tab');
  const optionCards = document.querySelectorAll('.option-card');
  const optionButtons = document.querySelectorAll('.option-btn');
  const demoBtn = document.getElementById('demoBtn');
  const welcomePreviewBtn = document.getElementById('welcomePreviewBtn');
  const toast = document.getElementById('toast');

  let toastTimer = null;

  function showToast(message) {
    toast.textContent = message;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.classList.remove('show');
    }, 3000);
  }

  // Mobile navigation toggle
  if (navToggle && navLinks) {
    navToggle.addEventListener('click', () => {
      const isOpen = navLinks.classList.toggle('open');
      navToggle.setAttribute('aria-expanded', String(isOpen));
    });

    navLinks.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('open');
        navToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // Learning options category filter
  filterTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const filter = tab.dataset.filter;

      filterTabs.forEach((t) => {
        t.classList.remove('active');
        t.setAttribute('aria-selected', 'false');
      });
      tab.classList.add('active');
      tab.setAttribute('aria-selected', 'true');

      optionCards.forEach((card) => {
        const matches = filter === 'all' || card.dataset.category === filter;
        card.classList.toggle('hidden', !matches);
      });
    });
  });

  // Learning option selection feedback
  optionButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const optionName = btn.dataset.option;
      showToast(`Selected "${optionName}" — ready to start your session!`);
    });
  });

  if (demoBtn) {
    demoBtn.addEventListener('click', () => {
      showToast('Welcome to Proniva! Pick any learning option below to begin.');
    });
  }

  if (welcomePreviewBtn) {
    welcomePreviewBtn.addEventListener('click', () => {
      showToast('Daily Lesson Preview: Practice "Ar-tic-u-late" (/ɑːrˈtɪk.jə.leɪt/).');
    });
  }

  // Sync auth state in navbar
  const signInLink = document.getElementById('signInLink');
  const registerLink = document.getElementById('registerLink');
  const userBadge = document.getElementById('userBadge');
  const logoutBtn = document.getElementById('logoutBtn');

  async function syncAuthState() {
    try {
      const res = await fetch('/api/me');
      if (!res.ok) return;
      const data = await res.json();
      if (data.user) {
        signInLink?.classList.add('hidden');
        registerLink?.classList.add('hidden');
        if (userBadge) {
          userBadge.textContent = `Hi, ${data.user.fullName}`;
          userBadge.classList.remove('hidden');
        }
        logoutBtn?.classList.remove('hidden');
      }
    } catch {
      // Ignore network errors on initial check
    }
  }

  logoutBtn?.addEventListener('click', async () => {
    await fetch('/api/logout', { method: 'POST' });
    signInLink?.classList.remove('hidden');
    registerLink?.classList.remove('hidden');
    userBadge?.classList.add('hidden');
    logoutBtn?.classList.add('hidden');
    showToast('Signed out of Proniva.');
  });

  syncAuthState();
});
