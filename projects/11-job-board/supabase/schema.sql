-- HireBoard job board: run this once in Supabase > SQL Editor

-- 1. Jobs: anyone can read, only the poster can change
create table public.jobs (
  id bigint generated always as identity primary key,
  user_id uuid not null default auth.uid() references auth.users on delete cascade,
  title text not null check (char_length(title) between 3 and 100),
  company text not null check (char_length(company) between 2 and 80),
  location text not null check (char_length(location) between 2 and 80),
  type text not null check (type in ('Full-time', 'Part-time', 'Contract', 'Internship')),
  remote boolean not null default false,
  salary text check (char_length(salary) <= 50),
  description text not null check (char_length(description) between 20 and 5000),
  apply_url text not null check (apply_url ~ '^(https://|mailto:)'),
  created_at timestamptz not null default now(),
  -- one lowercase column to search title + company + location at once
  search text generated always as (lower(title || ' ' || company || ' ' || location)) stored
);

create index jobs_created_at_idx on public.jobs (created_at desc);
create index jobs_user_id_idx on public.jobs (user_id);

-- 2. Saved jobs: a private bookmark list per user
create table public.saved_jobs (
  user_id uuid not null default auth.uid() references auth.users on delete cascade,
  job_id bigint not null references public.jobs on delete cascade,
  created_at timestamptz not null default now(),
  primary key (user_id, job_id)
);

-- 3. Who may touch the tables at all
grant select on public.jobs to anon, authenticated;
grant insert, update, delete on public.jobs to authenticated;
grant select, insert, delete on public.saved_jobs to authenticated;

-- 4. Row Level Security: the rules for each row
alter table public.jobs enable row level security;
alter table public.saved_jobs enable row level security;

create policy "Anyone can read jobs" on public.jobs
  for select to anon, authenticated using (true);

create policy "Post jobs as yourself" on public.jobs
  for insert to authenticated with check ((select auth.uid()) = user_id);

create policy "Edit own jobs" on public.jobs
  for update to authenticated
  using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);

create policy "Delete own jobs" on public.jobs
  for delete to authenticated using ((select auth.uid()) = user_id);

create policy "Read own saved jobs" on public.saved_jobs
  for select to authenticated using ((select auth.uid()) = user_id);

create policy "Save jobs as yourself" on public.saved_jobs
  for insert to authenticated with check ((select auth.uid()) = user_id);

create policy "Unsave own saved jobs" on public.saved_jobs
  for delete to authenticated using ((select auth.uid()) = user_id);
