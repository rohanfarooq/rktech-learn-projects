-- Kanban board: run this whole file once in Supabase > SQL Editor.
-- Tables: boards (one per project), columns (To Do, Doing, Done...), cards (the tasks).

create table public.boards (
  id bigint generated always as identity primary key,
  owner_id uuid not null default auth.uid()
    references auth.users (id) on delete cascade,
  title text not null check (char_length(title) between 1 and 60),
  created_at timestamptz not null default now()
);

create table public.columns (
  id bigint generated always as identity primary key,
  board_id bigint not null
    references public.boards (id) on delete cascade,
  title text not null check (char_length(title) between 1 and 40),
  position double precision not null default 0
);

create table public.cards (
  id bigint generated always as identity primary key,
  board_id bigint not null
    references public.boards (id) on delete cascade,
  column_id bigint not null
    references public.columns (id) on delete cascade,
  title text not null check (char_length(title) between 1 and 120),
  description text not null default ''
    check (char_length(description) <= 2000),
  position double precision not null default 0,
  created_at timestamptz not null default now()
);

create index on public.columns (board_id, position);
create index on public.cards (board_id, column_id, position);

-- Who may touch what: only the owner of a board, and only through these rules.
grant select, insert, update, delete
  on public.boards, public.columns, public.cards to authenticated;

alter table public.boards enable row level security;
alter table public.columns enable row level security;
alter table public.cards enable row level security;

create policy "Own boards: read" on public.boards
  for select to authenticated
  using ((select auth.uid()) = owner_id);
create policy "Own boards: create" on public.boards
  for insert to authenticated
  with check ((select auth.uid()) = owner_id);
create policy "Own boards: rename" on public.boards
  for update to authenticated
  using ((select auth.uid()) = owner_id)
  with check ((select auth.uid()) = owner_id);
create policy "Own boards: delete" on public.boards
  for delete to authenticated
  using ((select auth.uid()) = owner_id);

-- Helper: is this board mine?
-- (security definer so it can read boards from inside other policies)
create function public.owns_board(b bigint) returns boolean
language sql stable security definer set search_path = ''
as $$
  select exists (
    select 1 from public.boards
    where id = b and owner_id = (select auth.uid())
  );
$$;

create policy "Columns of my boards" on public.columns
  for all to authenticated
  using (public.owns_board(board_id))
  with check (public.owns_board(board_id));

create policy "Cards of my boards" on public.cards
  for all to authenticated
  using (public.owns_board(board_id))
  with check (public.owns_board(board_id));

-- A card must stay on the same board as its column.
create function public.card_column_same_board() returns trigger
language plpgsql security definer set search_path = ''
as $$
begin
  if not exists (
    select 1 from public.columns
    where id = new.column_id and board_id = new.board_id
  ) then
    raise exception 'column % is not on board %',
      new.column_id, new.board_id;
  end if;
  return new;
end;
$$;

create trigger cards_same_board
  before insert or update of column_id, board_id on public.cards
  for each row execute function public.card_column_same_board();

-- Live updates: send card and column changes to every open browser tab.
alter publication supabase_realtime
  add table public.cards, public.columns;
