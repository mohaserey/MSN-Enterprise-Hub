const MSNAuth = (() => {
  const API_BASE = window.MSN_API_BASE || '';
  let currentUser = null;
  let currentState = {};
  let saveTimer = null;

  function getInitials(name) {
    const clean = String(name || 'MSN').trim();
    const parts = clean.split(/\s+/).filter(Boolean);
    if (parts.length >= 2) {
      return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
    }
    return clean.slice(0, 2).toUpperCase();
  }

  function updateHeaderUserUI() {
    const guestBox = document.getElementById('authGuestActions');
    const userBox = document.getElementById('authUserBadge');
    const nameEl = document.getElementById('authUserName');
    const codeEl = document.getElementById('authUserCode');
    const avatarEl = document.getElementById('authUserAvatar');
    const sidebarName = document.getElementById('sidebarMemberName');
    const sidebarCode = document.getElementById('sidebarMemberCode');
    const qrCodeEl = document.getElementById('qrMemberCodeText');

    if (currentUser) {
      if (guestBox) guestBox.classList.add('hidden');
      if (userBox) {
        userBox.classList.remove('hidden');
        userBox.classList.add('flex');
      }
      if (nameEl) nameEl.textContent = currentUser.full_name;
      if (codeEl) codeEl.textContent = currentUser.member_code;
      if (avatarEl) avatarEl.textContent = getInitials(currentUser.full_name);
      if (sidebarName) sidebarName.textContent = currentUser.full_name;
      if (sidebarCode) sidebarCode.textContent = currentUser.member_code;
      if (qrCodeEl) qrCodeEl.textContent = currentUser.member_code;
    } else {
      if (guestBox) guestBox.classList.remove('hidden');
      if (userBox) {
        userBox.classList.add('hidden');
        userBox.classList.remove('flex');
      }
      if (sidebarName) sidebarName.textContent = 'ហួកាំង ថារ៉ា';
      if (sidebarCode) sidebarCode.textContent = 'MSN-000168';
      if (qrCodeEl) qrCodeEl.textContent = 'MSN-000168';
    }
  }

  function applyLoadedState(state) {
    currentState = state && typeof state === 'object' ? state : {};
    if (currentState.theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else if (currentState.theme === 'light') {
      document.documentElement.classList.remove('dark');
    }
    if (currentState.preferredLang && typeof setLanguage === 'function') {
      setLanguage(currentState.preferredLang, true);
    }
    if (currentState.academyForm && typeof hydrateAcademyForm === 'function') {
      hydrateAcademyForm(currentState.academyForm);
    }
    const calcAmountEl = document.getElementById('calcAmount');
    const calcEduEl = document.getElementById('calcEduPercent');
    if (calcAmountEl && currentState.calcAmount !== undefined) calcAmountEl.value = currentState.calcAmount;
    if (calcEduEl && currentState.calcEduPercent !== undefined) calcEduEl.value = currentState.calcEduPercent;
    if (typeof calculateMSN === 'function') calculateMSN();
  }

  async function apiRequest(endpoint, method = 'GET', body = null) {
    const opts = {
      method,
      headers: { 'Content-Type': 'application/json' },
      credentials: 'include'
    };
    if (body) opts.body = JSON.stringify(body);
    const res = await fetch(`${API_BASE}${endpoint}`, opts);
    const data = await res.json().catch(() => ({}));
    if (!res.ok || data.ok === false) {
      throw new Error(data.error || `Request failed (${res.status})`);
    }
    return data;
  }

  function showAuthMessage(msg, isError = false) {
    const el = document.getElementById('authModalMessage');
    if (!el) return;
    el.textContent = msg;
    el.className = `text-xs font-semibold px-3 py-2 rounded-xl ${
      isError
        ? 'bg-rose-50 text-rose-700 border border-rose-200 dark:bg-rose-950/50 dark:text-rose-300 dark:border-rose-800'
        : 'bg-emerald-50 text-emerald-700 border border-emerald-200 dark:bg-emerald-950/50 dark:text-emerald-300 dark:border-emerald-800'
    }`;
    el.classList.remove('hidden');
  }

  function switchAuthMode(mode) {
    ['login', 'register', 'forgot', 'reset'].forEach((m) => {
      const form = document.getElementById(`authForm-${m}`);
      const tab = document.getElementById(`authTab-${m}`);
      if (form) form.classList.toggle('hidden', m !== mode);
      if (tab) {
        tab.classList.toggle('bg-blue-600', m === mode);
        tab.classList.toggle('text-white', m === mode);
      }
    });
    const msg = document.getElementById('authModalMessage');
    if (msg) msg.classList.add('hidden');
  }

  function openModal(mode = 'login') {
    const modal = document.getElementById('authModal');
    if (!modal) return;
    switchAuthMode(mode);
    modal.classList.remove('hidden');
    modal.classList.add('flex');
  }

  function closeModal() {
    const modal = document.getElementById('authModal');
    if (!modal) return;
    modal.classList.add('hidden');
    modal.classList.remove('flex');
  }

  async function refreshSession() {
    try {
      const data = await apiRequest('/api/auth/me');
      if (data.authenticated && data.user) {
        currentUser = data.user;
        applyLoadedState(data.state || {});
      } else {
        currentUser = null;
      }
    } catch {
      currentUser = null;
    }
    updateHeaderUserUI();
  }

  async function handleLogin(e) {
    e.preventDefault();
    const email = document.getElementById('loginEmail')?.value || '';
    const password = document.getElementById('loginPassword')?.value || '';
    try {
      const data = await apiRequest('/api/auth/login', 'POST', { email, password });
      currentUser = data.user;
      applyLoadedState(data.state || {});
      updateHeaderUserUI();
      closeModal();
      showToast(`សូមស្វាគមន៍ ${currentUser.full_name}`);
    } catch (err) {
      showAuthMessage(err.message, true);
    }
  }

  async function handleRegister(e) {
    e.preventDefault();
    const fullName = document.getElementById('regFullName')?.value || '';
    const email = document.getElementById('regEmail')?.value || '';
    const phone = document.getElementById('regPhone')?.value || '';
    const provinceCode = document.getElementById('regProvince')?.value || '12';
    const password = document.getElementById('regPassword')?.value || '';
    try {
      const data = await apiRequest('/api/auth/register', 'POST', {
        fullName, email, phone, provinceCode, password
      });
      currentUser = data.user;
      applyLoadedState(data.state || {});
      updateHeaderUserUI();
      closeModal();
      showToast(`បានបង្កើតគណនីសម្រាប់ ${currentUser.full_name}`);
    } catch (err) {
      showAuthMessage(err.message, true);
    }
  }

  async function handleForgotPassword(e) {
    e.preventDefault();
    const email = document.getElementById('forgotEmail')?.value || '';
    try {
      const data = await apiRequest('/api/auth/forgot-password', 'POST', { email });
      const tokenBox = document.getElementById('resetToken');
      if (data.devResetToken && tokenBox) {
        tokenBox.value = data.devResetToken;
      }
      showAuthMessage(`${data.message}${data.devResetToken ? ` (Dev Token: ${data.devResetToken})` : ''}`, false);
      if (data.devResetToken) {
        switchAuthMode('reset');
        showAuthMessage(`Dev Token ត្រូវបានបំពេញស្វ័យប្រវត្តិ។ បញ្ចូលពាក្យសម្ងាត់ថ្មី។`, false);
      }
    } catch (err) {
      showAuthMessage(err.message, true);
    }
  }

  async function handleResetPassword(e) {
    e.preventDefault();
    const token = document.getElementById('resetToken')?.value || '';
    const newPassword = document.getElementById('resetNewPassword')?.value || '';
    try {
      const data = await apiRequest('/api/auth/reset-password', 'POST', { token, newPassword });
      showAuthMessage(data.message, false);
      switchAuthMode('login');
      showAuthMessage(data.message, false);
    } catch (err) {
      showAuthMessage(err.message, true);
    }
  }

  async function logout() {
    try {
      await apiRequest('/api/auth/logout', 'POST');
    } catch {}
    currentUser = null;
    currentState = {};
    updateHeaderUserUI();
    showToast('បានចាកចេញពីប្រព័ន្ធ');
  }

  function saveUserState(partial) {
    currentState = { ...currentState, ...partial };
    if (!currentUser) return;
    clearTimeout(saveTimer);
    saveTimer = setTimeout(() => {
      apiRequest('/api/user/state', 'PUT', { state: currentState }).catch(() => {});
    }, 350);
  }

  function populateRegisterProvinces() {
    const sel = document.getElementById('regProvince');
    if (!sel || typeof CAMBODIA_25_PROVINCES === 'undefined') return;
    sel.innerHTML = CAMBODIA_25_PROVINCES.map((p) =>
      `<option value="${p.code}">${p.code} · ${p.name}</option>`
    ).join('');
  }

  return {
    openModal,
    closeModal,
    switchAuthMode,
    refreshSession,
    handleLogin,
    handleRegister,
    handleForgotPassword,
    handleResetPassword,
    logout,
    saveUserState,
    populateRegisterProvinces,
    getUser: () => currentUser
  };
})();
