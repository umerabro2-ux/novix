# NOVIX account setup

The account page uses Supabase Auth for email/password sign-in and a Supabase Postgres table for saved drafts. The browser only uses the project URL and public publishable/anon key. Row Level Security limits each signed-in user to their own rows.

## Connect the backend

1. Create a Supabase project that you control.
2. In the Supabase SQL Editor, run the full contents of supabase/schema.sql.
3. In Project Settings → API, copy the Project URL and the public publishable key (or legacy anon key).
4. Put those two values in assets/js/supabase-config.js, replacing the YOUR_... placeholders.
5. In Authentication → URL Configuration, set the Site URL to your Netlify site URL and add https://YOUR-SITE.netlify.app/account.html to the allowed redirect URLs. Add your custom domain redirect too if you use one.
6. Keep email/password sign-up enabled. Email confirmation can stay enabled; the account page tells new users to check their inbox.
7. Commit and push the changed files. Netlify should deploy from the connected repository.

Never put a Supabase secret key or service_role key in this website. The public key is safe to expose only because the database table has row-level policies.

## User data

Supabase Auth handles account credentials. NOVIX stores a user's email with Supabase Auth and stores only the saved tool name, category, output drafts, and creation time in saved_work. The user can delete individual saved items from the account page. Do not use this setup to collect sensitive personal information.
