document.addEventListener('DOMContentLoaded', () => {
  const loginTab = document.getElementById('loginTab');
  const registerTab = document.getElementById('registerTab');
  const loginForm = document.getElementById('loginForm');
  const registerForm = document.getElementById('registerForm');
  const formBanner = document.getElementById('formBanner');

  const regPassword = document.getElementById('regPassword');
  const regConfirm = document.getElementById('regConfirm');
  const strengthBar = document.getElementById('strengthBar');
  const strengthLabel = document.getElementById('strengthLabel');

  function setMode(mode) {
    const isLogin = mode === 'login';
    loginTab.classList.toggle('active', isLogin);
    registerTab.classList.toggle('active', !isLogin);
    loginTab.setAttribute('aria-selected', String(isLogin));
    registerTab.setAttribute('aria-selected', String(!isLogin));
    loginForm.classList.toggle('hidden', !isLogin);
    registerForm.classList.toggle('hidden', isLogin);
    clearBanner();
  }

  function showBanner(type, message) {
    formBanner.className = `form-banner ${type}`;
    formBanner.textContent = message;
  }

  function clearBanner() {
    formBanner.className = 'form-banner';
    formBanner.textContent = '';
  }

  function setFieldError(inputId, errorId, message) {
    const input = document.getElementById(inputId);
    const err = document.getElementById(errorId);
    if (input) input.classList.toggle('invalid', Boolean(message));
    if (err) err.textContent = message || '';
  }

  function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim());
  }

  function evaluateStrength(pw) {
    let score = 0;
    if (pw.length >= 8) score += 1;
    if (/[A-Z]/.test(pw)) score += 1;
    if (/[a-z]/.test(pw)) score += 1;
    if (/[0-9]/.test(pw)) score += 1;
    if (/[^A-Za-z0-9]/.test(pw)) score += 1;
    return score;
  }

  // Support ?mode=register in URL
  const params = new URLSearchParams(window.location.search);
  if (params.get('mode') === 'register') {
    setMode('register');
  }

  loginTab.addEventListener('click', () => setMode('login'));
  registerTab.addEventListener('click', () => setMode('register'));

  // Show/hide password toggles
  document.querySelectorAll('.toggle-pw').forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = document.getElementById(btn.dataset.target);
      if (!target) return;
      const isPassword = target.type === 'password';
      target.type = isPassword ? 'text' : 'password';
      btn.textContent = isPassword ? 'Hide' : 'Show';
      btn.setAttribute('aria-label', isPassword ? 'Hide password' : 'Show password');
    });
  });

  // Live password strength meter
  regPassword.addEventListener('input', () => {
    const pw = regPassword.value;
    const score = evaluateStrength(pw);
    const widths = ['0%', '25%', '50%', '75%', '90%', '100%'];
    const colors = ['transparent', '#f43f5e', '#f59e0b', '#eab308', '#14b8a6', '#10b981'];
    const labels = [
      'Use 8+ chars, uppercase, lowercase & a number',
      'Weak — add uppercase, lowercase & numbers',
      'Fair — keep adding character variety',
      'Good — almost strong',
      'Strong password',
      'Very strong password',
    ];

    strengthBar.style.width = widths[score];
    strengthBar.style.background = colors[score];
    strengthLabel.textContent = labels[score];
  });

  regConfirm.addEventListener('input', () => {
    if (regConfirm.value && regConfirm.value !== regPassword.value) {
      setFieldError('regConfirm', 'regConfirmError', 'Passwords do not match.');
    } else {
      setFieldError('regConfirm', 'regConfirmError', '');
    }
  });

  // Login submit
  loginForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    clearBanner();

    const email = document.getElementById('loginEmail').value;
    const password = document.getElementById('loginPassword').value;
    let hasError = false;

    if (!isValidEmail(email)) {
      setFieldError('loginEmail', 'loginEmailError', 'Please enter a valid email address.');
      hasError = true;
    } else {
      setFieldError('loginEmail', 'loginEmailError', '');
    }

    if (!password) {
      setFieldError('loginPassword', 'loginPasswordError', 'Password is required.');
      hasError = true;
    } else {
      setFieldError('loginPassword', 'loginPasswordError', '');
    }

    if (hasError) return;

    try {
      const res = await fetch('/api/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json();

      if (!res.ok) {
        showBanner('error', data.error || 'Unable to sign in.');
        return;
      }

      showBanner('success', `Welcome back, ${data.user.fullName}! Redirecting...`);
      setTimeout(() => {
        window.location.href = 'index.html';
      }, 900);
    } catch {
      showBanner('error', 'Network error. Please try again.');
    }
  });

  // Register submit
  registerForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    clearBanner();

    const fullName = document.getElementById('regName').value;
    const email = document.getElementById('regEmail').value;
    const password = regPassword.value;
    const confirmPassword = regConfirm.value;
    let hasError = false;

    if (fullName.trim().length < 2) {
      setFieldError('regName', 'regNameError', 'Full name must be at least 2 characters.');
      hasError = true;
    } else {
      setFieldError('regName', 'regNameError', '');
    }

    if (!isValidEmail(email)) {
      setFieldError('regEmail', 'regEmailError', 'Please enter a valid email address.');
      hasError = true;
    } else {
      setFieldError('regEmail', 'regEmailError', '');
    }

    if (password.length < 8 || !/[A-Z]/.test(password) || !/[a-z]/.test(password) || !/[0-9]/.test(password)) {
      setFieldError('regPassword', 'regPasswordError', 'Use 8+ chars with uppercase, lowercase, and a number.');
      hasError = true;
    } else {
      setFieldError('regPassword', 'regPasswordError', '');
    }

    if (password !== confirmPassword) {
      setFieldError('regConfirm', 'regConfirmError', 'Passwords do not match.');
      hasError = true;
    } else {
      setFieldError('regConfirm', 'regConfirmError', '');
    }

    if (hasError) return;

    try {
      const res = await fetch('/api/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ fullName, email, password, confirmPassword }),
      });
      const data = await res.json();

      if (!res.ok) {
        if (data.fields?.email) setFieldError('regEmail', 'regEmailError', data.fields.email);
        showBanner('error', data.error || 'Registration failed.');
        return;
      }

      showBanner('success', `Account created for ${data.user.fullName}! Redirecting...`);
      setTimeout(() => {
        window.location.href = 'index.html';
      }, 900);
    } catch {
      showBanner('error', 'Network error. Please try again.');
    }
  });
});
