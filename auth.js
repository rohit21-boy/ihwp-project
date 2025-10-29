// IHWP - simple client-side auth & profile storage using localStorage
(function () {
  const USERS_KEY = 'ihwp_users';
  const SESSION_KEY = 'ihwp_session_email';
  const PROFILE_KEY_PREFIX = 'ihwp_profile:'; // PROFILE_KEY_PREFIX + email

  function loadUsers() {
    try { return JSON.parse(localStorage.getItem(USERS_KEY)) || []; } catch { return []; }
  }

  function saveUsers(users) {
    localStorage.setItem(USERS_KEY, JSON.stringify(users));
  }

  function saveProfile(email, profile) {
    localStorage.setItem(PROFILE_KEY_PREFIX + email, JSON.stringify(profile));
  }

  function loadProfile(email) {
    try { return JSON.parse(localStorage.getItem(PROFILE_KEY_PREFIX + email)) || null; } catch { return null; }
  }

  function setSession(email) { localStorage.setItem(SESSION_KEY, email); }
  function getSession() { return localStorage.getItem(SESSION_KEY); }
  function clearSession() { localStorage.removeItem(SESSION_KEY); }

  // Expose minimal API globally
  window.IHWPAuth = {
    register({ name, email, password, age, gender }) {
      const users = loadUsers();
      if (users.find(u => u.email === email)) {
        throw new Error('Email already registered');
      }
      users.push({ name, email, password, age, gender, createdAt: Date.now() });
      saveUsers(users);
      // Initialize blank profile
      saveProfile(email, {
        name, email, age, gender,
        heightCm: '', weightKg: '', goal: 'General Wellness',
        prakritiPhysical: null, prakritiMental: null,
        assessment: null,
      });
      setSession(email);
      return true;
    },
    login({ email, password }) {
      const users = loadUsers();
      const user = users.find(u => u.email === email && u.password === password);
      if (!user) throw new Error('Invalid credentials');
      setSession(email);
      return true;
    },
    logout() { clearSession(); },
    getSessionEmail() { return getSession(); },
    getProfile(email) { return loadProfile(email || getSession()); },
    updateProfile(patch) {
      const email = getSession();
      if (!email) throw new Error('Not authenticated');
      const current = loadProfile(email) || {};
      const updated = { ...current, ...patch };
      saveProfile(email, updated);
      return updated;
    },
    requireAuth(redirectTo = 'index.html') {
      if (!getSession()) { window.location.href = redirectTo; }
    }
  };

  // Wire up index.html forms if present
  document.addEventListener('DOMContentLoaded', () => {
    const loginForm = document.getElementById('loginForm');
    const registerForm = document.getElementById('registerForm');

    if (loginForm) {
      loginForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const email = document.getElementById('loginEmail').value.trim();
        const password = document.getElementById('loginPassword').value;
        const error = document.getElementById('loginError');
        error.textContent = '';
        try {
          IHWPAuth.login({ email, password });
          window.location.href = 'dashboard.html';
        } catch (err) {
          error.textContent = err.message;
        }
      });
    }

    if (registerForm) {
      registerForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const name = document.getElementById('regName').value.trim();
        const email = document.getElementById('regEmail').value.trim();
        const password = document.getElementById('regPassword').value;
        const age = Number(document.getElementById('regAge').value);
        const gender = document.getElementById('regGender').value;
        const error = document.getElementById('registerError');
        error.textContent = '';
        if (!name || !email || !password || !age || !gender) {
          error.textContent = 'Please fill all fields';
          return;
        }
        try {
          IHWPAuth.register({ name, email, password, age, gender });
          window.location.href = 'dashboard.html';
        } catch (err) {
          error.textContent = err.message;
        }
      });
    }
  });
})();


