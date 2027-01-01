-- Ascendia: notify both players when the match deadline expires and when it is auto-closed.
-- Existing public.send_match_reminders() already sends 24h and 6h reminders.
-- This migration adds the final 15-minute warning and the 0-0 closure notification.

create or replace function public.notify_match_deadline_windows()
returns integer
language plpgsql
security definer
set search_path = public
as $$
declare
  r record;
  sent integer := 0;
begin
  for r in
    select m.id, m.player_a, m.player_b
    from public.matches m
    where m.status = 'scheduled'
      and m.deadline_at <= now()
      and m.deadline_at > now() - interval '15 minutes'
      and not exists (
        select 1 from public.match_reminders mr
        where mr.match_id = m.id and mr.kind = 'deadline_expired'
      )
    for update skip locked
  loop
    insert into public.match_reminders (match_id, kind)
    values (r.id, 'deadline_expired')
    on conflict (match_id, kind) do nothing;

    if found then
      perform public.notify(r.player_a, 'match_deadline_expired',
        'Délai de match expiré',
        'Le délai est terminé. Tu as 15 minutes pour transmettre une preuve de refus si ton adversaire n’a pas coopéré.',
        true);
      perform public.notify(r.player_b, 'match_deadline_expired',
        'Délai de match expiré',
        'Le délai est terminé. Tu as 15 minutes pour transmettre une preuve de refus si ton adversaire n’a pas coopéré.',
        true);
      sent := sent + 1;
    end if;
  end loop;
  return sent;
end;
$$;

create or replace function public.settle_expired_matches()
returns integer
language plpgsql
security definer
set search_path = public
as $$
declare
  r record;
  settled integer := 0;
begin
  for r in
    select m.id, m.player_a, m.player_b
    from public.matches m
    where m.status = 'scheduled'
      and m.deadline_at + interval '15 minutes' <= now()
    for update skip locked
  loop
    update public.matches
    set status = 'confirmed',
        score_a = 0,
        score_b = 0,
        confirmed_at = now(),
        entered_by = null,
        entered_at = null,
        proof_path = null,
        proof_path_b = null
    where id = r.id and status = 'scheduled';

    if found then
      perform public.notify(r.player_a, 'match_deadline_draw',
        'Match clôturé automatiquement',
        'Aucune preuve de refus n’a été transmise dans les 15 minutes. Le match est clôturé sur un score de 0–0.',
        true);
      perform public.notify(r.player_b, 'match_deadline_draw',
        'Match clôturé automatiquement',
        'Aucune preuve de refus n’a été transmise dans les 15 minutes. Le match est clôturé sur un score de 0–0.',
        true);
      settled := settled + 1;
    end if;
  end loop;
  return settled;
end;
$$;

revoke all on function public.notify_match_deadline_windows() from public;
revoke all on function public.notify_match_deadline_windows() from anon;
revoke all on function public.notify_match_deadline_windows() from authenticated;
revoke all on function public.settle_expired_matches() from public;
revoke all on function public.settle_expired_matches() from anon;
revoke all on function public.settle_expired_matches() from authenticated;

select cron.unschedule(jobid)
from cron.job
where jobname = 'ascendia-match-deadline-alerts';

select cron.schedule(
  'ascendia-match-deadline-alerts',
  '* * * * *',
  'select public.notify_match_deadline_windows();'
);
