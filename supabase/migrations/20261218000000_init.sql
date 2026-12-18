-- LAMP initial schema (spec §6). The database stores user activity only; content lives in /content.
-- Every table is owned by a user and locked down with row-level security: user_id = auth.uid().

create extension if not exists pgcrypto;

-- Keeps updated_at current on tables that have it.
create or replace function public.set_updated_at() returns trigger
language plpgsql set search_path = '' as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

-- Practice sessions: full tests, single sections, drills, SRS re-dos
create table public.sessions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users on delete cascade,
  mode text not null check (mode in ('test','section','drill','srs')),
  test_id text,
  config jsonb not null default '{}',
  state jsonb,
  status text not null default 'in_progress' check (status in ('in_progress','completed','abandoned')),
  raw_correct int,
  raw_total int,
  scaled_estimate int,
  started_at timestamptz default now(),
  completed_at timestamptz
);
create index on public.sessions (user_id, status);

create table public.section_results (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users on delete cascade,
  session_id uuid not null references public.sessions on delete cascade,
  section_index int not null,
  kind text not null,
  time_limit_ms int,
  time_used_ms int,
  correct int,
  total int
);
create index on public.section_results (session_id);

create table public.attempts (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users on delete cascade,
  session_id uuid references public.sessions on delete cascade,
  question_id text not null,
  question_version int not null,
  section_index int,
  position int,
  selected text,
  is_correct boolean,
  confidence text check (confidence in ('sure','unsure','guess')),
  time_ms int,
  flagged boolean default false,
  eliminated text[] default '{}',
  highlights jsonb default '[]',
  answered_at timestamptz default now()
);
create index on public.attempts (user_id, question_id);
create index on public.attempts (user_id, answered_at);
create index on public.attempts (session_id);

create table public.mistake_entries (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users on delete cascade,
  question_id text not null,
  attempt_id uuid references public.attempts on delete set null,
  reasons text[] not null default '{}',
  note text,
  takeaway text,
  resolved boolean default false,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);
create index on public.mistake_entries (user_id, created_at);
create trigger mistake_entries_updated_at before update on public.mistake_entries
  for each row execute function public.set_updated_at();

create table public.srs_cards (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users on delete cascade,
  item_kind text not null check (item_kind in ('question','flashcard')),
  item_id text not null,
  due timestamptz not null,
  stability double precision,
  difficulty double precision,
  elapsed_days int,
  scheduled_days int,
  reps int default 0,
  lapses int default 0,
  state int default 0,
  last_review timestamptz,
  suspended boolean default false,
  unique (user_id, item_kind, item_id)
);
create index on public.srs_cards (user_id, due);

create table public.srs_reviews (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users on delete cascade,
  card_id uuid not null references public.srs_cards on delete cascade,
  rating int not null check (rating between 1 and 4),
  was_correct boolean,
  time_ms int,
  reviewed_at timestamptz default now()
);
create index on public.srs_reviews (card_id);
create index on public.srs_reviews (user_id, reviewed_at);

create table public.writing_sessions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users on delete cascade,
  prompt_id text not null,
  prewriting text default '',
  essay text default '',
  word_count int default 0,
  prewriting_ms int,
  writing_ms int,
  self_assessment jsonb,
  status text default 'in_progress',
  started_at timestamptz default now(),
  submitted_at timestamptz
);
create index on public.writing_sessions (user_id, started_at);

create table public.drill_presets (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users on delete cascade,
  name text not null,
  config jsonb not null,
  created_at timestamptz default now()
);

create table public.settings (
  user_id uuid primary key default auth.uid() references auth.users on delete cascade,
  prefs jsonb not null default '{}',
  updated_at timestamptz default now()
);
create trigger settings_updated_at before update on public.settings
  for each row execute function public.set_updated_at();

-- Row-level security: owner-only access on every table.
do $$
declare t text;
begin
  foreach t in array array[
    'sessions','section_results','attempts','mistake_entries','srs_cards',
    'srs_reviews','writing_sessions','drill_presets','settings'
  ] loop
    execute format('alter table public.%I enable row level security', t);
    execute format(
      'create policy "owner_all" on public.%I for all to authenticated '
      'using (user_id = (select auth.uid())) with check (user_id = (select auth.uid()))', t);
  end loop;
end $$;
