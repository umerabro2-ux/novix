(() => {
  const auth = window.NOVIX_AUTH;
  const client = auth && auth.client;
  const status = document.querySelector('#account-status');
  const savedStatus = document.querySelector('#saved-status');
  const resetStatus = document.querySelector('#reset-status');
  const setupNotice = document.querySelector('#account-setup-notice');
  const authPanel = document.querySelector('#auth-panel');
  const resetPanel = document.querySelector('#reset-panel');
  const savedPanel = document.querySelector('#saved-panel');
  const savedList = document.querySelector('#saved-work-list');
  const emailLabel = document.querySelector('#signed-in-email');
  const modeButtons = [...document.querySelectorAll('[data-auth-mode]')];
  const form = document.querySelector('#account-form');
  const rememberBox = document.querySelector('#remember-me');
  let mode = 'signin';

  function showStatus(message, kind) {
    const target = savedPanel && !savedPanel.hidden
      ? savedStatus
      : resetPanel && !resetPanel.hidden
        ? resetStatus
        : status;
    if (!target) return;
    target.textContent = message || '';
    target.className = 'account-status' + (kind ? ' ' + kind : '');
  }

  function setMode(nextMode) {
    mode = nextMode;
    const signup = mode === 'signup';
    document.querySelector('#account-title').textContent = signup ? 'Create your account' : 'Welcome back';
    document.querySelector('#account-subtitle').textContent = signup
      ? 'A few details and your workspace is ready.'
      : 'Sign in to continue to your saved work.';
    document.querySelector('#full-name-wrap').hidden = !signup;
    document.querySelector('#full-name').required = signup;
    document.querySelector('#confirm-wrap').hidden = !signup;
    document.querySelector('#account-confirm').required = signup;
    document.querySelector('#account-password').autocomplete = signup ? 'new-password' : 'current-password';
    document.querySelector('#account-password').minLength = 8;
    document.querySelector('#login-options').hidden = signup;
    document.querySelector('#forgot-password').hidden = signup;
    document.querySelector('#account-submit').querySelector('span').textContent = signup ? 'Create account' : 'Sign in';
    modeButtons.forEach((button) => {
      const selected = button.dataset.authMode === mode;
      button.classList.toggle('selected', selected);
      button.setAttribute('aria-selected', String(selected));
    });
    const accountForm = document.querySelector('#account-form');
    accountForm.classList.remove('is-entering');
    void accountForm.offsetWidth;
    accountForm.classList.add('is-entering');
    showStatus('');
  }

  function showAuth() {
    authPanel.hidden = false;
    resetPanel.hidden = true;
    savedPanel.hidden = true;
  }

  async function loadSavedWork() {
    savedList.replaceChildren();
    const { data, error } = await client
      .from('saved_work')
      .select('id, tool_id, tool_name, tool_category, input, content, created_at')
      .order('created_at', { ascending: false })
      .limit(100);
    if (error) {
      showStatus('Could not load saved work. ' + error.message, 'error');
      return;
    }
    if (!data.length) {
      const empty = document.createElement('p');
      empty.className = 'saved-empty';
      empty.textContent = 'Nothing saved yet. Open a creator tool and choose Save to account.';
      savedList.append(empty);
      return;
    }
    data.forEach((record) => {
      const card = document.createElement('article');
      card.className = 'saved-work-card';
      const heading = document.createElement('div');
      heading.className = 'saved-work-heading';
      const title = document.createElement('div');
      const name = document.createElement('h3');
      name.textContent = record.tool_name;
      const meta = document.createElement('p');
      meta.className = 'saved-work-meta';
      const date = new Date(record.created_at);
      meta.textContent = record.tool_category + ' · ' + (Number.isNaN(date.getTime()) ? '' : date.toLocaleString());
      title.append(name, meta);
      const actions = document.createElement('div');
      actions.className = 'saved-work-actions';
      const copy = document.createElement('button');
      copy.type = 'button';
      copy.className = 'saved-copy';
      copy.textContent = 'Copy';
      copy.addEventListener('click', async () => {
        const text = (Array.isArray(record.content) ? record.content : []).join('\n\n──────────\n\n');
        try {
          await navigator.clipboard.writeText(text);
          copy.textContent = 'Copied';
          window.setTimeout(() => { copy.textContent = 'Copy'; }, 1400);
        } catch (_) {
          const field = document.createElement('textarea');
          field.value = text; field.style.position = 'fixed'; field.style.opacity = '0';
          document.body.append(field); field.select();
          const ok = document.execCommand('copy');
          field.remove();
          copy.textContent = ok ? 'Copied' : 'Select text';
          window.setTimeout(() => { copy.textContent = 'Copy'; }, 1400);
        }
      });
      const useAgain = document.createElement('a');
      useAgain.className = 'saved-use';
      useAgain.href = 'tools.html?resume=' + encodeURIComponent(record.id);
      useAgain.textContent = 'Use again';
      const remove = document.createElement('button');
      remove.type = 'button';
      remove.className = 'saved-delete';
      remove.textContent = 'Delete';
      remove.addEventListener('click', async () => {
        remove.disabled = true;
        const result = await client.from('saved_work').delete().eq('id', record.id);
        if (result.error) {
          remove.disabled = false;
          showStatus('Could not delete this draft. ' + result.error.message, 'error');
          return;
        }
        await loadSavedWork();
      });
      actions.append(copy, useAgain, remove);
      heading.append(title, actions);
      card.append(heading);
      (Array.isArray(record.content) ? record.content : []).forEach((item) => {
        const paragraph = document.createElement('p');
        paragraph.className = 'saved-work-content';
        paragraph.textContent = String(item);
        card.append(paragraph);
      });
      savedList.append(card);
    });
  }

  async function showSignedIn(user) {
    authPanel.hidden = true;
    resetPanel.hidden = true;
    savedPanel.hidden = false;
    const metadata = user.user_metadata || {};
    emailLabel.textContent = user.email || 'Signed in';
    document.querySelector('#profile-name-display').textContent = metadata.full_name || metadata.name || 'NOVIX creator';
    document.querySelector('#profile-full-name').value = metadata.full_name || metadata.name || '';
    document.querySelector('#profile-bio').value = metadata.bio || '';
    const pending = window.NOVIX_SAVED_WORK
      ? await window.NOVIX_SAVED_WORK.savePending()
      : { ok: false };
    if (pending.ok) showStatus('Your draft is now saved to your account.', 'success');
    await loadSavedWork();
  }

  async function refreshSession() {
    if (!client || new URLSearchParams(window.location.search).get('mode') === 'reset') return;
    const { data, error } = await client.auth.getSession();
    if (error) {
      showStatus('Could not check your session. ' + error.message, 'error');
      return;
    }
    if (data.session) await showSignedIn(data.session.user);
    else showAuth();
  }

  document.querySelectorAll('[data-toggle-password]').forEach((button) => {
    button.addEventListener('click', () => {
      const input = document.getElementById(button.dataset.togglePassword);
      const visible = input.type === 'password';
      input.type = visible ? 'text' : 'password';
      button.textContent = visible ? 'Hide' : 'Show';
      button.setAttribute('aria-label', (visible ? 'Hide ' : 'Show ') + input.labels[0].textContent);
    });
  });

  modeButtons.forEach((button) => button.addEventListener('click', () => setMode(button.dataset.authMode)));
  rememberBox.addEventListener('change', () => {
    if (window.NOVIX_SET_REMEMBER) window.NOVIX_SET_REMEMBER(rememberBox.checked);
  });

  document.querySelector('#forgot-password').addEventListener('click', async () => {
    if (!client) return;
    const email = document.querySelector('#account-email');
    if (!email.value.trim() || !email.checkValidity()) {
      email.focus();
      showStatus('Enter a valid email address first.', 'error');
      return;
    }
    const button = document.querySelector('#forgot-password');
    button.disabled = true;
    showStatus('Sending your password reset link…');
    try {
      const { error } = await client.auth.resetPasswordForEmail(email.value.trim(), {
        redirectTo: window.location.origin + '/account.html?mode=reset'
      });
      button.disabled = false;
      if (error) showStatus(error.message, 'error');
      else showStatus('If an account exists for that address, a reset link is on its way.', 'success');
    } catch (error) {
      button.disabled = false;
      showStatus(error.message || 'Could not send the reset email. Try again.', 'error');
    }
  });

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    if (!client) return showStatus('Account setup is not connected yet.', 'error');
    if (!form.reportValidity()) return;
    const email = document.querySelector('#account-email').value.trim();
    const password = document.querySelector('#account-password').value;
    const submit = document.querySelector('#account-submit');
    if (mode === 'signup') {
      const fullName = document.querySelector('#full-name').value.trim();
      const confirm = document.querySelector('#account-confirm').value;
      if (password.length < 8) return showStatus('Choose a password with at least 8 characters.', 'error');
      if (password !== confirm) return showStatus('Your passwords do not match.', 'error');
      if (!fullName) return showStatus('Enter your full name to create the account.', 'error');
    }
    if (window.NOVIX_SET_REMEMBER) window.NOVIX_SET_REMEMBER(rememberBox.checked);
    submit.disabled = true;
    submit.querySelector('span').textContent = mode === 'signup' ? 'Creating account…' : 'Signing in…';
    showStatus('');
    try {
      const result = mode === 'signup'
        ? await client.auth.signUp({
          email,
          password,
          options: {
            data: { full_name: document.querySelector('#full-name').value.trim() },
            emailRedirectTo: window.location.origin + '/account.html'
          }
        })
        : await client.auth.signInWithPassword({ email, password });
      if (result.error) {
        showStatus(result.error.message, 'error');
      } else if (mode === 'signup' && !result.data.session) {
        showStatus('Account created. Check your email to confirm it, then sign in here.', 'success');
      } else {
        showStatus(mode === 'signup' ? 'Your account is ready.' : 'You are signed in.', 'success');
        await showSignedIn(result.data.user);
      }
    } catch (error) {
      showStatus(error.message || 'Something went wrong. Please try again.', 'error');
    } finally {
      submit.disabled = false;
      submit.querySelector('span').textContent = mode === 'signup' ? 'Create account' : 'Sign in';
    }
  });

  document.querySelector('#reset-form').addEventListener('submit', async (event) => {
    event.preventDefault();
    if (!client) return showStatus('Account setup is not connected yet.', 'error');
    const password = document.querySelector('#new-password').value;
    const confirm = document.querySelector('#new-password-confirm').value;
    if (password.length < 8) return showStatus('Choose a password with at least 8 characters.', 'error');
    if (password !== confirm) return showStatus('Your passwords do not match.', 'error');
    const submit = document.querySelector('#reset-submit');
    submit.disabled = true;
    showStatus('Updating your password…');
    try {
      const { error } = await client.auth.updateUser({ password });
      if (error) {
        showStatus(error.message, 'error');
      } else {
        showStatus('Password updated. Sign in with your new password.', 'success');
        await client.auth.signOut();
        history.replaceState(null, '', 'account.html');
        setMode('signin');
        showAuth();
      }
    } catch (error) {
      showStatus(error.message || 'Could not update the password.', 'error');
    } finally {
      submit.disabled = false;
    }
  });

  document.querySelector('#back-to-signin').addEventListener('click', () => {
    history.replaceState(null, '', 'account.html');
    setMode('signin');
    showAuth();
  });

  const profileForm = document.querySelector('#profile-form');
  const profileToggle = document.querySelector('#profile-edit-toggle');
  profileToggle.addEventListener('click', () => {
    profileForm.hidden = !profileForm.hidden;
    profileToggle.setAttribute('aria-expanded', String(!profileForm.hidden));
    profileToggle.textContent = profileForm.hidden ? 'Edit profile' : 'Close editor';
    document.querySelector('#profile-status').textContent = '';
  });
  document.querySelector('#profile-cancel').addEventListener('click', () => {
    profileForm.hidden = true;
    profileToggle.setAttribute('aria-expanded', 'false');
    profileToggle.textContent = 'Edit profile';
    document.querySelector('#profile-status').textContent = '';
  });
  profileForm.addEventListener('submit', async (event) => {
    event.preventDefault();
    if (!client) return;
    if (!profileForm.reportValidity()) return;
    const name = document.querySelector('#profile-full-name').value.trim();
    const bio = document.querySelector('#profile-bio').value.trim();
    const submit = document.querySelector('#profile-save');
    const profileStatus = document.querySelector('#profile-status');
    if (!name) {
      profileStatus.textContent = 'Enter a name for your profile.';
      profileStatus.className = 'profile-status error';
      return;
    }
    submit.disabled = true;
    submit.querySelector('span').textContent = 'Saving…';
    try {
      const { data, error } = await client.auth.updateUser({ data: { full_name: name, bio } });
      if (error) {
        profileStatus.textContent = error.message;
        profileStatus.className = 'profile-status error';
      } else {
        document.querySelector('#profile-name-display').textContent = data.user.user_metadata.full_name || name;
        profileStatus.textContent = 'Profile updated.';
        profileStatus.className = 'profile-status success';
        profileForm.hidden = true;
        profileToggle.setAttribute('aria-expanded', 'false');
        profileToggle.textContent = 'Edit profile';
      }
    } catch (error) {
      profileStatus.textContent = error.message || 'Could not update your profile.';
      profileStatus.className = 'profile-status error';
    } finally {
      submit.disabled = false;
      submit.querySelector('span').textContent = 'Save profile';
    }
  });

  document.querySelector('#sign-out').addEventListener('click', async () => {
    if (!client) return;
    const { error } = await client.auth.signOut();
    if (error) showStatus(error.message, 'error');
    else {
      showAuth();
      setMode('signin');
      showStatus('You are signed out.', 'success');
    }
  });

  if (!client) {
    setupNotice.hidden = false;
    document.querySelector('#account-submit').disabled = true;
    document.querySelector('#forgot-password').disabled = true;
    showStatus('Connect Supabase to enable accounts and cloud saving.', 'error');
    setMode('signin');
    return;
  }

  client.auth.onAuthStateChange((event) => {
    if (event === 'PASSWORD_RECOVERY') {
      authPanel.hidden = true;
      savedPanel.hidden = true;
      resetPanel.hidden = false;
      showStatus('Choose a new password for your account.', 'info');
      return;
    }
    window.setTimeout(refreshSession, 0);
  });

  if (new URLSearchParams(window.location.search).get('mode') === 'reset') {
    authPanel.hidden = true;
    savedPanel.hidden = true;
    resetPanel.hidden = false;
    showStatus('Enter and confirm your new password.', 'info');
  } else {
    setMode('signin');
    refreshSession();
  }
})();
