-- Supabase schema for FinShorts MVP
-- Run this in the SQL editor of your Supabase project.

-- Enable required extensions
create extension if not exists "uuid-ossp";

-- USERS TABLE
create table if not exists public.users (
  id uuid primary key references auth.users (id) on delete cascade,
  email text not null,
  name text,
  points integer not null default 0,
  streak integer not null default 0,
  last_active_at timestamptz,
  created_at timestamptz not null default now()
);

alter table public.users enable row level security;

drop policy if exists "Users: manage own profile" on public.users;
create policy "Users: manage own profile"
  on public.users
  for all
  using (auth.uid() = id)
  with check (auth.uid() = id);

-- LESSONS TABLE
create type if not exists lesson_category as enum (
  'budgeting',
  'saving',
  'investing',
  'debt',
  'crypto',
  'mindset'
);

create table if not exists public.lessons (
  id uuid primary key default uuid_generate_v4(),
  title text not null,
  content jsonb not null, -- { explanation, example, quiz }
  category lesson_category not null,
  difficulty smallint not null check (difficulty between 1 and 3),
  duration_sec integer not null check (duration_sec between 30 and 90),
  image_url text,
  is_premium boolean not null default false,
  created_at timestamptz not null default now()
);

alter table public.lessons enable row level security;

drop policy if exists "Lessons: read all" on public.lessons;
create policy "Lessons: read all"
  on public.lessons
  for select
  using (true);

-- PROGRESS TABLE
create table if not exists public.progress (
  id uuid primary key default uuid_generate_v4(),
  user_id uuid not null references public.users (id) on delete cascade,
  lesson_id uuid not null references public.lessons (id) on delete cascade,
  completed boolean not null default false,
  quiz_correct boolean,
  points_earned integer not null default 0,
  completed_at timestamptz,
  created_at timestamptz not null default now(),
  unique (user_id, lesson_id)
);

alter table public.progress enable row level security;

drop policy if exists "Progress: manage own" on public.progress;
create policy "Progress: manage own"
  on public.progress
  for all
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

-- BOOKMARKS TABLE
create table if not exists public.bookmarks (
  id uuid primary key default uuid_generate_v4(),
  user_id uuid not null references public.users (id) on delete cascade,
  lesson_id uuid not null references public.lessons (id) on delete cascade,
  created_at timestamptz not null default now(),
  unique (user_id, lesson_id)
);

alter table public.bookmarks enable row level security;

drop policy if exists "Bookmarks: manage own" on public.bookmarks;
create policy "Bookmarks: manage own"
  on public.bookmarks
  for all
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

-- USER SETTINGS TABLE
create table if not exists public.user_settings (
  user_id uuid primary key references public.users (id) on delete cascade,
  preferred_categories text[] default array[]::text[],
  notifications_enabled boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.user_settings enable row level security;

drop policy if exists "UserSettings: manage own" on public.user_settings;
create policy "UserSettings: manage own"
  on public.user_settings
  for all
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

-- SUBSCRIPTIONS TABLE
create table if not exists public.subscriptions (
  id uuid primary key default uuid_generate_v4(),
  user_id uuid not null references public.users (id) on delete cascade,
  provider text not null check (provider in ('google', 'apple', 'test')),
  status text not null check (status in ('active', 'canceled', 'trial')),
  expires_at timestamptz,
  created_at timestamptz not null default now()
);

alter table public.subscriptions enable row level security;

drop policy if exists "Subscriptions: manage own" on public.subscriptions;
create policy "Subscriptions: manage own"
  on public.subscriptions
  for all
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

-- HELPER INDEXES
create index if not exists idx_lessons_category_created_at
  on public.lessons (category, created_at desc);

create index if not exists idx_lessons_title_trgm
  on public.lessons using gin (title gin_trgm_ops);

create index if not exists idx_progress_user_completed_at
  on public.progress (user_id, completed_at desc);

create index if not exists idx_bookmarks_user_created_at
  on public.bookmarks (user_id, created_at desc);

-- FUNCTION: complete_lesson
-- Handles progress upsert, points, and streak updates in a single transaction.
create or replace function public.complete_lesson(p_lesson_id uuid, p_quiz_correct boolean)
returns jsonb
language plpgsql
security definer
as $$
declare
  v_user_id uuid := auth.uid();
  v_user record;
  v_today date := (now() at time zone 'utc')::date;
  v_last_active_date date;
  v_new_streak integer;
  v_daily_streak_points integer := 0;
  v_base_points integer := 5;
  v_quiz_points integer := case when p_quiz_correct then 10 else 0 end;
  v_total_points_delta integer;
  v_progress record;
begin
  if v_user_id is null then
    raise exception 'Not authenticated';
  end if;

  select * into v_user
  from public.users
  where id = v_user_id
  for update;

  if not found then
    insert into public.users (id, email)
    values (v_user_id, coalesce((select email from auth.users where id = v_user_id), ''))
    returning * into v_user;
  end if;

  if v_user.last_active_at is null then
    v_new_streak := 1;
    v_daily_streak_points := 20;
  else
    v_last_active_date := (v_user.last_active_at at time zone 'utc')::date;
    if v_last_active_date = v_today then
      v_new_streak := v_user.streak;
      v_daily_streak_points := 0;
    elsif v_last_active_date = v_today - 1 then
      v_new_streak := v_user.streak + 1;
      v_daily_streak_points := 20;
    else
      v_new_streak := 1;
      v_daily_streak_points := 20;
    end if;
  end if;

  v_total_points_delta := v_base_points + v_quiz_points + v_daily_streak_points;

  update public.users
  set
    points = points + v_total_points_delta,
    streak = v_new_streak,
    last_active_at = now()
  where id = v_user_id
  returning * into v_user;

  insert into public.progress (user_id, lesson_id, completed, quiz_correct, points_earned, completed_at)
  values (v_user_id, p_lesson_id, true, p_quiz_correct, v_total_points_delta, now())
  on conflict (user_id, lesson_id) do update
    set completed = true,
        quiz_correct = excluded.quiz_correct,
        points_earned = excluded.points_earned,
        completed_at = excluded.completed_at
  returning * into v_progress;

  return jsonb_build_object(
    'user', jsonb_build_object(
      'id', v_user.id,
      'email', v_user.email,
      'name', v_user.name,
      'points', v_user.points,
      'streak', v_user.streak
    ),
    'progress', to_jsonb(v_progress)
  );
end;
$$;

