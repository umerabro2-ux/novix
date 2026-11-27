(() => {
  const config = window.NOVIX_SUPABASE_CONFIG || {};
  const ready = typeof config.url === 'string'
    && /^https:\/\/[a-z0-9-]+\.supabase\.co$/i.test(config.url)
    && typeof config.anonKey === 'string'
    && config.anonKey.length > 20
    && !config.anonKey.includes('YOUR_')
    && window.supabase
    && typeof window.supabase.createClient === 'function';

  if (!ready) {
    window.NOVIX_AUTH = { configured: false, client: null };
    return;
  }

  const storageKey = 'novix-auth-token';
  window.NOVIX_REMEMBER_ME = true;
  const authStorage = {
    async getItem(key) {
      try {
        return window.localStorage.getItem(key) || window.sessionStorage.getItem(key);
      } catch (_) {
        try { return window.sessionStorage.getItem(key); } catch (_) { return null; }
      }
    },
    async setItem(key, value) {
      const preferred = window.NOVIX_REMEMBER_ME ? window.localStorage : window.sessionStorage;
      const other = window.NOVIX_REMEMBER_ME ? window.sessionStorage : window.localStorage;
      try {
        preferred.setItem(key, value);
        other.removeItem(key);
      } catch (_) {
        try { other.setItem(key, value); } catch (error) { throw error; }
      }
    },
    async removeItem(key) {
      try { window.localStorage.removeItem(key); } catch (_) {}
      try { window.sessionStorage.removeItem(key); } catch (_) {}
    }
  };

  window.NOVIX_SET_REMEMBER = (remember) => {
    window.NOVIX_REMEMBER_ME = Boolean(remember);
    try {
      const from = remember ? window.sessionStorage : window.localStorage;
      const to = remember ? window.localStorage : window.sessionStorage;
      const current = from.getItem(storageKey);
      if (current) {
        to.setItem(storageKey, current);
        from.removeItem(storageKey);
      }
    } catch (_) {}
  };

  window.NOVIX_AUTH = {
    configured: true,
    client: window.supabase.createClient(config.url, config.anonKey, {
      auth: {
        persistSession: true,
        autoRefreshToken: true,
        detectSessionInUrl: true,
        storageKey,
        storage: authStorage
      }
    })
  };
})();
