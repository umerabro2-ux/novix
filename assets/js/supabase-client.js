(() => {
  const config = window.NOVIX_SUPABASE_CONFIG || {};
  const ready = typeof config.url === 'string'
    && /^https:\/\/[a-z0-9-]+\.supabase\.co$/i.test(config.url)
    && typeof config.anonKey === 'string'
    && config.anonKey.length > 20
    && !config.anonKey.includes('YOUR_')
    && window.supabase
    && typeof window.supabase.createClient === 'function';

  window.NOVIX_AUTH = {
    configured: Boolean(ready),
    client: ready
      ? window.supabase.createClient(config.url, config.anonKey, {
        auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true }
      })
      : null
  };
})();
