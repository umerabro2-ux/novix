(() => {
  const auth = window.NOVIX_AUTH;
  const client = auth && auth.client;
  const status = document.querySelector('#account-status');
  const setupNotice = document.querySelector('#account-setup-notice');
  const authPanel = document.querySelector('#auth-panel');
  const savedPanel = document.querySelector('#saved-panel');
  const savedList = document.querySelector('#saved-work-list');
  const emailLabel = document.querySelector('#signed-in-email');
  const modeButtons = [...document.querySelectorAll('[data-auth-mode]')];
  const form = document.querySelector('#account-form');
  let mode = 'signin';

  function showStatus(message, kind) {
    if (!status) return;
    status.textContent = message || '';
    status.className = 'account-status' + (kind ? ' ' + kind : '');
  }

  function setMode(nextMode) {
    mode = nextMode;
    const signup = mode === 'signup';
    document.querySelector('#account-title').textContent = signup ? 'Create your account' : 'Welcome back';
    document.querySelector('#account-submit').textContent = signup ? 'Create account' : 'Sign in';
    document.querySelector('#account-password').autocomplete = signup ? 'new-password' : 'current-password';
    document.querySelector('#account-password').minLength = signup ? 8 : 1;
    document.querySelector('#account-confirm-wrap').hidden = !signup;
    document.querySelector('#account-confirm').required = signup;
    modeButtons.forEach((button) => {
      const selected = button.dataset.authMode === mode;
      button.classList.toggle('selected', selected);
      button.setAttribute('aria-pressed', String(selected));
    });
    showStatus('');
  }

  async function loadSavedWork() {
    savedList.replaceChildren();
    const { data, error } = await client
      .from('saved_work')
      .select('id, tool_name, tool_category, content, created_at')
      .order('created_at', { ascending: false })
      .limit(100);
    if (error) {
      showStatus('Could not load saved work: ' + error.message, 'error');
      return;
    }
    if (!data.length) {
      const empty = document.createElement('p');
      empty.className = 'saved-empty';
      empty.textContent = 'No saved drafts yet. Open a tool and press “Save to account”.';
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
      const remove = document.createElement('button');
      remove.type = 'button';
      remove.className = 'copy-button';
      remove.textContent = 'Delete';
      remove.addEventListener('click', async () => {
        remove.disabled = true;
        const result = await client.from('saved_work').delete().eq('id', record.id);
        if (result.error) {
          remove.disabled = false;
          showStatus('Could not delete this item: ' + result.error.message, 'error');
          return;
        }
        await loadSavedWork();
      });
      heading.append(title, remove);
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
    savedPanel.hidden = false;
    emailLabel.textContent = user.email || 'Signed in';
    const pending = window.NOVIX_SAVED_WORK
      ? await window.NOVIX_SAVED_WORK.savePending()
      : { ok: false, empty: true };
    if (pending.ok) showStatus('Your draft is now saved to your account.', 'success');
    await loadSavedWork();
  }

  async function refreshSession() {
    if (!client) return;
    const { data, error } = await client.auth.getSession();
    if (error) {
      showStatus(error.message, 'error');
      return;
    }
    if (data.session) await showSignedIn(data.session.user);
    else {
      authPanel.hidden = false;
      savedPanel.hidden = true;
    }
  }

  if (!client) {
    setupNotice.hidden = false;
    authPanel.querySelectorAll('input, button').forEach((element) => { element.disabled = true; });
    showStatus('Connect Supabase to enable accounts and cloud saving.', 'error');
    setMode('signin');
    return;
  }

  modeButtons.forEach((button) => button.addEventListener('click', () => setMode(button.dataset.authMode)));
  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    const email = document.querySelector('#account-email').value.trim();
    const password = document.querySelector('#account-password').value;
    const confirm = document.querySelector('#account-confirm').value;
    if (mode === 'signup' && password !== confirm) {
      showStatus('Passwords do not match.', 'error');
      return;
    }
    const submit = document.querySelector('#account-submit');
    submit.disabled = true;
    showStatus(mode === 'signup' ? 'Creating your account…' : 'Signing in…');
    const result = mode === 'signup'
      ? await client.auth.signUp({
        email,
        password,
        options: { emailRedirectTo: window.location.origin + '/account.html' }
      })
      : await client.auth.signInWithPassword({ email, password });
    submit.disabled = false;
    if (result.error) {
      showStatus(result.error.message, 'error');
      return;
    }
    if (mode === 'signup' && !result.data.session) {
      showStatus('Check your email for the confirmation link, then sign in here.', 'success');
      return;
    }
    showStatus('Signed in successfully.', 'success');
    await showSignedIn(result.data.user);
  });

  document.querySelector('#sign-out').addEventListener('click', async () => {
    const { error } = await client.auth.signOut();
    if (error) showStatus(error.message, 'error');
    else {
      authPanel.hidden = false;
      savedPanel.hidden = true;
      showStatus('You are signed out.', 'success');
    }
  });

  client.auth.onAuthStateChange(() => {
    window.setTimeout(refreshSession, 0);
  });
  setMode('signin');
  refreshSession();
})();
