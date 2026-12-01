-- Fysiikka Supabase schema
-- Run this file once in Supabase Dashboard -> SQL Editor.
-- This migration prepares the database only; it does not enable any login UI.

create table if not exists public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  display_name text,
  avatar_url text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.fysiikka_progress (
  user_id uuid primary key references auth.users (id) on delete cascade,
  payload jsonb not null default '{"format":"fysiikka-progress-snapshot","version":1,"records":{}}'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint fysiikka_progress_payload_is_object check (jsonb_typeof(payload) = 'object')
);

create or replace function public.set_updated_at()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists profiles_set_updated_at on public.profiles;
create trigger profiles_set_updated_at
before update on public.profiles
for each row execute function public.set_updated_at();

drop trigger if exists fysiikka_progress_set_updated_at on public.fysiikka_progress;
create trigger fysiikka_progress_set_updated_at
before update on public.fysiikka_progress
for each row execute function public.set_updated_at();

-- Automatically create a basic profile after a Google (or other Supabase Auth) signup.
create or replace function public.handle_new_auth_user()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  insert into public.profiles (id, display_name, avatar_url)
  values (
    new.id,
    coalesce(new.raw_user_meta_data ->> 'full_name', new.raw_user_meta_data ->> 'name'),
    coalesce(new.raw_user_meta_data ->> 'avatar_url', new.raw_user_meta_data ->> 'picture')
  )
  on conflict (id) do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created_fysiikka_profile on auth.users;
create trigger on_auth_user_created_fysiikka_profile
after insert on auth.users
for each row execute function public.handle_new_auth_user();

alter table public.profiles enable row level security;
alter table public.fysiikka_progress enable row level security;

-- A student can read and edit only their own profile.
drop policy if exists "Students can read their own profile" on public.profiles;
create policy "Students can read their own profile"
on public.profiles for select to authenticated
using (id = (select auth.uid()));

drop policy if exists "Students can insert their own profile" on public.profiles;
create policy "Students can insert their own profile"
on public.profiles for insert to authenticated
with check (id = (select auth.uid()));

drop policy if exists "Students can update their own profile" on public.profiles;
create policy "Students can update their own profile"
on public.profiles for update to authenticated
using (id = (select auth.uid()))
with check (id = (select auth.uid()));

-- A student can read, insert, or update only their own progress record.
drop policy if exists "Students can read their own progress" on public.fysiikka_progress;
create policy "Students can read their own progress"
on public.fysiikka_progress for select to authenticated
using (user_id = (select auth.uid()));

drop policy if exists "Students can insert their own progress" on public.fysiikka_progress;
create policy "Students can insert their own progress"
on public.fysiikka_progress for insert to authenticated
with check (user_id = (select auth.uid()));

drop policy if exists "Students can update their own progress" on public.fysiikka_progress;
create policy "Students can update their own progress"
on public.fysiikka_progress for update to authenticated
using (user_id = (select auth.uid()))
with check (user_id = (select auth.uid()));

-- Keep client privileges limited. RLS still controls which rows each user can access.
grant select, insert, update on public.profiles to authenticated;
grant select, insert, update on public.fysiikka_progress to authenticated;
revoke all on public.profiles from anon;
revoke all on public.fysiikka_progress from anon;
