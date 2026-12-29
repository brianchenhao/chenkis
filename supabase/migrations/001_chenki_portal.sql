-- Chenki v1 multi-user portal schema with strict Row-Level Security (RLS).
-- Run this manually in the Supabase SQL Editor when ready to enable cloud sync.

create table if not exists public.chenki_portal_state (
  user_id uuid primary key references auth.users(id) on delete cascade,
  widget_ids text[] not null default array['todays-focus', 'quick-tasks', 'daily-habits', 'finance-pulse'],
  focus_items jsonb not null default '[]'::jsonb,
  habits jsonb not null default '[]'::jsonb,
  bills jsonb not null default '[]'::jsonb,
  notes text not null default '',
  updated_at timestamptz not null default now()
);

create table if not exists public.chenki_tasks (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  title text not null,
  status text not null check (status in ('progressing', 'todo', 'review', 'done')),
  area text not null default 'personal' check (area in ('personal', 'work')),
  notes text,
  position integer not null default 0,
  completed_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists idx_chenki_tasks_user_status
  on public.chenki_tasks(user_id, status, position);

alter table public.chenki_portal_state enable row level security;
alter table public.chenki_tasks enable row level security;

drop policy if exists "Users read own portal state" on public.chenki_portal_state;
create policy "Users read own portal state"
  on public.chenki_portal_state for select
  using (auth.uid() = user_id);

drop policy if exists "Users insert own portal state" on public.chenki_portal_state;
create policy "Users insert own portal state"
  on public.chenki_portal_state for insert
  with check (auth.uid() = user_id);

drop policy if exists "Users update own portal state" on public.chenki_portal_state;
create policy "Users update own portal state"
  on public.chenki_portal_state for update
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

drop policy if exists "Users delete own portal state" on public.chenki_portal_state;
create policy "Users delete own portal state"
  on public.chenki_portal_state for delete
  using (auth.uid() = user_id);

drop policy if exists "Users read own tasks" on public.chenki_tasks;
create policy "Users read own tasks"
  on public.chenki_tasks for select
  using (auth.uid() = user_id);

drop policy if exists "Users insert own tasks" on public.chenki_tasks;
create policy "Users insert own tasks"
  on public.chenki_tasks for insert
  with check (auth.uid() = user_id);

drop policy if exists "Users update own tasks" on public.chenki_tasks;
create policy "Users update own tasks"
  on public.chenki_tasks for update
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

drop policy if exists "Users delete own tasks" on public.chenki_tasks;
create policy "Users delete own tasks"
  on public.chenki_tasks for delete
  using (auth.uid() = user_id);
