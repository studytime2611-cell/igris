-- IGRIS server-timed focus score. Safe to run more than once.
create table if not exists public.igris_focus_sessions (
  id bigint generated always as identity primary key,
  user_id uuid not null references auth.users(id) on delete cascade,
  started_at timestamptz not null default now(),
  ended_at timestamptz,
  seconds int not null default 0
);
-- No policies on purpose: only the functions below can read or write this table.
alter table public.igris_focus_sessions enable row level security;
revoke all on public.igris_focus_sessions from anon, authenticated;

create or replace function public.igris_focus(action text)
returns timestamptz language plpgsql security definer set search_path = '' as $$
declare uid uuid := auth.uid(); s public.igris_focus_sessions; used bigint;
begin
  if uid is null then raise exception 'Log in first'; end if;
  perform pg_advisory_xact_lock(hashtext(uid::text));
  select * into s from public.igris_focus_sessions where user_id = uid and ended_at is null limit 1;
  if action = 'start' and s.id is null then
    insert into public.igris_focus_sessions (user_id) values (uid) returning * into s;
  elsif action = 'stop' and s.id is not null then
    select coalesce(sum(seconds), 0) into used from public.igris_focus_sessions
      where user_id = uid and ended_at > now() - interval '24 hours';
    -- max 2 hours per session, 14 hours per 24 hours
    update public.igris_focus_sessions set ended_at = now(),
      seconds = greatest(0, least(extract(epoch from now() - s.started_at)::bigint, 7200, 50400 - used))
      where id = s.id;
    return null;
  end if;
  return s.started_at;
end $$;

create or replace function public.igris_focus_board()
returns table (name text, minutes bigint, place bigint, is_me boolean)
language sql stable security definer set search_path = '' as $$
  select * from (
    select p.display_name, coalesce(sum(f.seconds), 0)::bigint / 60,
      rank() over (order by coalesce(sum(f.seconds), 0)::bigint / 60 desc) as place,
      p.id = auth.uid() as is_me
    from public.igris_profiles p
    left join public.igris_focus_sessions f
      on f.user_id = p.id and f.ended_at > now() - interval '7 days'
    where auth.uid() is not null
    group by p.id, p.display_name
  ) t where t.place <= 100 or t.is_me order by t.place, 1;
$$;

revoke all on function public.igris_focus(text), public.igris_focus_board() from public, anon;
grant execute on function public.igris_focus(text), public.igris_focus_board() to authenticated;
