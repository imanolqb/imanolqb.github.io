create table if not exists public.planning_poker_rooms (
  code text primary key,
  story text not null default '',
  revealed boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.planning_poker_participants (
  room_code text not null references public.planning_poker_rooms(code) on delete cascade,
  participant_id text not null,
  name text not null,
  role text not null check (role in ('facilitator', 'participant')),
  vote text check (vote in ('1', '2', '3', '5', '8', '13', '21', '?')),
  joined_at timestamptz not null default now(),
  primary key (room_code, participant_id)
);

create or replace function public.set_planning_poker_room_updated_at()
returns trigger as $$
begin
  new.updated_at = now();
  return new;
end;
$$ language plpgsql;

drop trigger if exists set_planning_poker_room_updated_at on public.planning_poker_rooms;
create trigger set_planning_poker_room_updated_at
before update on public.planning_poker_rooms
for each row
execute function public.set_planning_poker_room_updated_at();

alter table public.planning_poker_rooms enable row level security;
alter table public.planning_poker_participants enable row level security;

drop policy if exists "Planning Poker rooms are public for MVP" on public.planning_poker_rooms;
create policy "Planning Poker rooms are public for MVP"
on public.planning_poker_rooms
for all
to anon
using (true)
with check (true);

drop policy if exists "Planning Poker participants are public for MVP" on public.planning_poker_participants;
create policy "Planning Poker participants are public for MVP"
on public.planning_poker_participants
for all
to anon
using (true)
with check (true);
