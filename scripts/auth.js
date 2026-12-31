document.addEventListener('DOMContentLoaded', () => {
  const tabs = document.querySelectorAll('.auth-tab');
  const loginForm = document.getElementById('loginForm');
  const registerForm = document.getElementById('registerForm');
  const formBanner = document.getElementById('formBanner');

  const regName = document.getElementById('regName');
  const regEmail = document.getElementById('regEmail');
  const regPassword = document.getElementById('regPassword');
  const regConfirm = document.getElementById('regConfirm');
  const strengthBar = document.getElementById('strengthBar');
  const strengthLabel = document.getElementById('strengthLabel');

  const loginEmail = document.getElementById('loginEmail');
  const loginPassword = document.getElementById('loginPassword');

  const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  function setBanner(type, message) {
    formBanner.className = `form-banner ${type}`;
    formBanner.textContent = message;
  }

  function clearBanner() {
    formBanner.className = 'form-banner';
    formBanner.textContent = '';
  }

  function setFieldError(input, errorId, message) {
    const errorEl = document.getElementById(errorId);
    if (message) {
      input.classList.add('invalid');
      errorEl.textContent = message;
      return false;
    }
    input.classList.remove('invalid');
    errorEl.textContent = '';
    return true;
  }

  function evaluatePasswordStrength(password) {
    let score = 0;
    if (password.length >= 8) score += 1;
    if (/[A-Z]/.test(password) && /[a-z]/.test(password)) score += 1;
    if (/\d/.test(password)) score += 1;
    if (/[^A-Za-z0-9]/.test(password)) score += 1;

    const levels = [
      { width: '0%', color: 'transparent', text: 'Enter a password' },
      { width: '25%', color: '#f43f5e', text: 'Weak (use 8+ chars, upper, lower & number)' },
      { width: '50%', color: '#f59e0b', text: 'Fair (add a number or symbol)' },
      { width: '75%', color: '#14b8a6', text: 'Good' },
      { width: '100%', color: '#22c55e', text: 'Strong' },
    ];

    const level = password.length === 0 ? levels[0] : levels[score] || levels[1];
    strengthBar.style.width = level.width;
    strengthBar.style.background = level.color;
    strengthLabel.textContent = `Password strength: ${level.text}`;
    return score;
  }

  // Tab switching
  tabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const isLogin = tab.dataset.mode === 'login';
      tabs.forEach((t) => {
        t.classList.toggle('active', t === tab);
        t.setAttribute('aria-selected', String(t === tab));
      });
      loginForm.classList.toggle('hidden', !isLogin);
      registerForm.classList.toggle('hidden', isLogin);
      clearBanner();
    });
  });

  // Open register tab directly when URL has #register
  if (window.location.hash === '#register') {
    document.getElementById('registerTab').click();
  }

  // Password visibility toggles
  document.querySelectorAll('.toggle-pw').forEach((btn) => {
    btn.addEventListener('click', () => {
      const input = document.getElementById(btn.dataset.target);
      const isHidden = input.type === 'password';
      input.type = isHidden ? 'text' : 'password';
      btn.textContent = isHidden ? 'Hide' : 'Show';
    });
  });

  // Live password strength & confirm validation
  regPassword.addEventListener('input', () => {
    evaluatePasswordStrength(regPassword.value);
    if (regConfirm.value) {
      setFieldError(
        regConfirm,
        'regConfirmError',
        regConfirm.value === regPassword.value ? '' : 'Passwords do not match.'
      );
    }
  });

  regConfirm.addEventListener('input', () => {
    setFieldError(
      regConfirm,
      'regConfirmError',
      regConfirm.value === regPassword.value ? '' : 'Passwords do not match.'
    );
  });

  // Login submit
  loginForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    clearBanner();

    const emailOk = setFieldError(
      loginEmail,
      'loginEmailError',
      EMAIL_REGEX.test(loginEmail.value.trim()) ? '' : 'Please enter a valid email address.'
    );
    const pwOk = setFieldError(
      loginPassword,
      'loginPasswordError',
      loginPassword.value.length >= 1 ? '' : 'Password is required.'
    );

    if (!emailOk || !pwOk) return;

    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: loginEmail.value.trim(),
          password: loginPassword.value,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setBanner('error', data.error || 'Unable to sign in.');
        return;
      }
      setBanner('success', `Welcome back, ${data.user.name}! Redirecting to Proniva...`);
      setTimeout(() => {
        window.location.href = 'index.html';
      }, 1200);
    } catch {
      setBanner('error', 'Network error. Please ensure the server is running.');
    }
  });

  // Registration submit
  registerForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    clearBanner();

    const nameVal = regName.value.trim();
    const emailVal = regEmail.value.trim();
    const pwVal = regPassword.value;
    const confirmVal = regConfirm.value;

    const nameOk = setFieldError(
      regName,
      'regNameError',
      nameVal.length >= 2 ? '' : 'Please enter your full name (at least 2 characters).'
    );
    const emailOk = setFieldError(
      regEmail,
      'regEmailError',
      EMAIL_REGEX.test(emailVal) ? '' : 'Please enter a valid email address.'
    );
    const pwStrong =
      pwVal.length >= 8 && /[A-Z]/.test(pwVal) && /[a-z]/.test(pwVal) && /\d/.test(pwVal);
    const pwOk = setFieldError(
      regPassword,
      'regPasswordError',
      pwStrong ? '' : 'Use 8+ characters with uppercase, lowercase, and a number.'
    );
    const confirmOk = setFieldError(
      regConfirm,
      'regConfirmError',
      confirmVal === pwVal ? '' : 'Passwords do not match.'
    );

    if (!nameOk || !emailOk || !pwOk || !confirmOk) return;

    try {
      const res = await fetch('/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: nameVal, email: emailVal, password: pwVal }),
      });
      const data = await res.json();
      if (!res.ok) {
        setBanner('error', data.error || 'Registration failed.');
        return;
      }
      setBanner('success', `Account created for ${data.user.name}! Redirecting to Proniva...`);
      setTimeout(() => {
        window.location.href = 'index.html';
      }, 1200);
    } catch {
      setBanner('error', 'Network error. Please ensure the server is running.');
    }
  });
});
