(() => {
  const pendingKey = 'novix.pendingSavedWork.v1';
  const client = () => window.NOVIX_AUTH && window.NOVIX_AUTH.client;

  async function save(payload, options) {
    const settings = options || {};
    const supabase = client();
    if (!supabase) return { ok: false, message: 'Account saving is not configured yet.' };

    const sessionResult = await supabase.auth.getSession();
    if (sessionResult.error) return { ok: false, message: sessionResult.error.message };
    const user = sessionResult.data.session && sessionResult.data.session.user;
    if (!user) {
      if (settings.redirectIfSignedOut !== false) {
        try { sessionStorage.setItem(pendingKey, JSON.stringify(payload)); } catch (_) {}
        window.location.href = 'account.html?next=save';
        return { ok: false, redirected: true };
      }
      return { ok: false, message: 'Sign in to save this work.' };
    }

    const result = await supabase.from('saved_work').insert({
      user_id: user.id,
      tool_id: String(payload.tool_id || '').slice(0, 100),
      tool_name: String(payload.tool_name || 'Creator tool').slice(0, 160),
      tool_category: String(payload.tool_category || 'Creator tools').slice(0, 120),
      input: payload.input && typeof payload.input === 'object' ? payload.input : {},
      content: Array.isArray(payload.content) ? payload.content.map((item) => String(item)) : []
    });
    if (result.error) return { ok: false, message: result.error.message };
    return { ok: true };
  }

  async function savePending() {
    let payload;
    try {
      const raw = sessionStorage.getItem(pendingKey);
      if (!raw) return { ok: false, empty: true };
      payload = JSON.parse(raw);
    } catch (_) {
      sessionStorage.removeItem(pendingKey);
      return { ok: false, empty: true };
    }
    const result = await save(payload, { redirectIfSignedOut: false });
    if (result.ok) sessionStorage.removeItem(pendingKey);
    return result;
  }

  window.NOVIX_SAVED_WORK = { save, savePending };
})();
