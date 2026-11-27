create table if not exists public.saved_work (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  tool_id text not null check (char_length(tool_id) <= 100),
  tool_name text not null check (char_length(tool_name) <= 160),
  tool_category text not null check (char_length(tool_category) <= 120),
  input jsonb not null default '{}'::jsonb,
  content jsonb not null check (jsonb_typeof(content) = 'array'),
  created_at timestamptz not null default now()
);

create index if not exists saved_work_user_created_idx
  on public.saved_work (user_id, created_at desc);

alter table public.saved_work enable row level security;
revoke all on table public.saved_work from anon, authenticated;
grant select, insert, delete on table public.saved_work to authenticated;

drop policy if exists "Users can read their saved work" on public.saved_work;
create policy "Users can read their saved work"
  on public.saved_work for select to authenticated
  using ((select auth.uid()) = user_id);

drop policy if exists "Users can save their own work" on public.saved_work;
create policy "Users can save their own work"
  on public.saved_work for insert to authenticated
  with check ((select auth.uid()) = user_id);

drop policy if exists "Users can delete their own work" on public.saved_work;
create policy "Users can delete their own work"
  on public.saved_work for delete to authenticated
  using ((select auth.uid()) = user_id);


-- Upgrade existing NOVIX installations so saved prompts can reopen in their original tool.
alter table public.saved_work
  add column if not exists input jsonb not null default '{}'::jsonb;
