-- Keystone accounts: run this once in your Supabase project (SQL Editor -> New query -> Run).
-- Each person's saved info is encrypted on their own device before it arrives here,
-- so this table only ever holds text that Keystone and Supabase cannot read.

create table if not exists public.vaults (
  user_id uuid primary key references auth.users (id) on delete cascade,
  data text not null check (length(data) < 2000000),
  updated_at timestamptz not null default now()
);

-- Row-level security: a signed-in person can only see and change their own row.
alter table public.vaults enable row level security;

drop policy if exists "Read own vault" on public.vaults;
drop policy if exists "Add own vault" on public.vaults;
drop policy if exists "Change own vault" on public.vaults;
drop policy if exists "Remove own vault" on public.vaults;

create policy "Read own vault" on public.vaults
  for select to authenticated using ((select auth.uid()) = user_id);
create policy "Add own vault" on public.vaults
  for insert to authenticated with check ((select auth.uid()) = user_id);
create policy "Change own vault" on public.vaults
  for update to authenticated using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);
create policy "Remove own vault" on public.vaults
  for delete to authenticated using ((select auth.uid()) = user_id);

-- Lets a person delete their own account (and, through the cascade, their saved info).
create or replace function public.delete_my_account()
returns void
language sql
security definer
set search_path = ''
as $$
  delete from auth.users where id = (select auth.uid());
$$;

revoke all on function public.delete_my_account() from public, anon;
grant execute on function public.delete_my_account() to authenticated;
