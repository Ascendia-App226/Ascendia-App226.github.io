-- Ascendia: strict match deadlines and 15-minute evidence window.
-- Review and apply only after validation in an isolated staging project.

create or replace function public.claim_match_deadline(p_match bigint, p_proof text)
returns void
language plpgsql
security definer
set search_path = public
as $$
declare
  me uuid := auth.uid();
  m public.matches%rowtype;
  opponent uuid;
begin
  if me is null then raise exception 'NOT_AUTHENTICATED'; end if;
  if coalesce(btrim(p_proof), '') = '' then raise exception 'PROOF_REQUIRED'; end if;

  select * into m from public.matches where id = p_match for update;
  if m.id is null or me not in (m.player_a, m.player_b) then raise exception 'MATCH_NOT_FOUND'; end if;
  if m.status <> 'scheduled' then raise exception 'MATCH_NOT_OPEN'; end if;
  if now() < m.deadline_at or now() > m.deadline_at + interval '15 minutes' then
    raise exception 'PROOF_WINDOW_CLOSED';
  end if;
  if p_proof not like me::text || '/matches/' || p_match::text || '-deadline.jpg' then
    raise exception 'INVALID_PROOF_PATH';
  end if;

  opponent := case when me = m.player_a then m.player_b else m.player_a end;
  update public.matches
  set status = 'disputed', proof_path_b = p_proof
  where id = p_match;

  insert into public.disputes (match_id, opened_by, reason)
  values (p_match, me, 'Refus de jouer signalé après expiration du délai.');

  perform public.notify(opponent, 'match_deadline_claim', 'Refus de jouer signalé',
    'Ton adversaire a transmis une preuve. L’organisateur va examiner la situation.', true);
  perform public.log_action('claim_match_deadline',
    jsonb_build_object('match', p_match, 'claimant', me));
end;
$$;

create or replace function public.settle_match_deadline(p_match bigint)
returns void
language plpgsql
security definer
set search_path = public
as $$
declare
  me uuid := auth.uid();
  m public.matches%rowtype;
  sid bigint;
  season_number integer;
begin
  if me is null then raise exception 'NOT_AUTHENTICATED'; end if;

  select * into m from public.matches where id = p_match for update;
  if m.id is null or (me not in (m.player_a, m.player_b) and not public.is_organizer()) then
    raise exception 'MATCH_NOT_FOUND';
  end if;
  if m.status <> 'scheduled' then return; end if;
  if now() < m.deadline_at + interval '15 minutes' then raise exception 'PROOF_WINDOW_STILL_OPEN'; end if;

  update public.matches
  set status = 'confirmed', score_a = 0, score_b = 0, confirmed_at = now(),
      entered_by = null, entered_at = null, proof_path = null, proof_path_b = null
  where id = p_match and status = 'scheduled';

  perform public.log_action('match_deadline_draw',
    jsonb_build_object('match', p_match, 'result', '0-0'));
end;
$$;

-- Background settlement: the database closes expired matches even when
-- neither player has the app open. A one-minute schedule is sufficient.
create or replace function public.settle_expired_matches()
returns integer
language plpgsql
security definer
set search_path = public
as $
declare
  settled integer;
begin
  with expired as (
    select id
    from public.matches
    where status = 'scheduled'
      and deadline_at + interval '15 minutes' <= now()
    for update skip locked
  )
  update public.matches m
  set status = 'confirmed',
      score_a = 0,
      score_b = 0,
      confirmed_at = now(),
      entered_by = null,
      entered_at = null,
      proof_path = null,
      proof_path_b = null
  from expired e
  where m.id = e.id and m.status = 'scheduled';

  get diagnostics settled = row_count;
  return settled;
end;
$;

revoke all on function public.settle_expired_matches() from public;
revoke all on function public.settle_expired_matches() from anon;
revoke all on function public.settle_expired_matches() from authenticated;

select cron.unschedule(jobid)
from cron.job
where jobname = 'ascendia-settle-expired-matches';

select cron.schedule(
  'ascendia-settle-expired-matches',
  '* * * * *',
  'select public.settle_expired_matches();'
);

-- Season 0 deadlines are 24 hours per round, regardless of the normal
-- match_deadline_hours setting (48 hours for Season 1 and later).
create or replace function public.apply_season_zero_match_deadline()
returns trigger
language plpgsql
set search_path = public
as $$
declare
  season_number integer;
begin
  select s.number into season_number
  from public.pools p join public.seasons s on s.id = p.season_id
  where p.id = new.pool_id;

  if season_number = 0 then
    new.deadline_at := date_trunc('second', now()) + make_interval(hours => 24 * new.round);
  end if;
  return new;
end;
$$;

drop trigger if exists matches_season_zero_deadline on public.matches;
create trigger matches_season_zero_deadline
before insert on public.matches
for each row execute function public.apply_season_zero_match_deadline();

revoke all on function public.claim_match_deadline(bigint, text) from public;
revoke all on function public.settle_match_deadline(bigint) from public;
grant execute on function public.claim_match_deadline(bigint, text) to authenticated;
grant execute on function public.settle_match_deadline(bigint) to authenticated;
