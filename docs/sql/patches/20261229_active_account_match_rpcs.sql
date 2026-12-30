-- Ascendia SQL patch draft
-- Goal: reject match actions from suspended, banned, or otherwise inactive accounts.
-- This file is intentionally stored as a review patch, not an auto-applied migration:
-- the repository does not yet contain the complete historical Supabase migration chain.
-- Apply only after review in a disposable Supabase environment and after adding the full
-- schema history to version control.

create or replace function public.accept_extension(p_match bigint)
returns void
language plpgsql
security definer
set search_path to 'public'
as $function$
declare
  me uuid := auth.uid();
  m public.matches%rowtype;
  hrs int;
begin
  if me is null then raise exception 'NOT_AUTHENTICATED'; end if;
  if not exists (select 1 from public.profiles where id = me and status = 'active') then
    raise exception 'ACCOUNT_NOT_ACTIVE';
  end if;

  select * into m from public.matches where id = p_match for update;
  if m.id is null or me not in (m.player_a, m.player_b) then raise exception 'MATCH_NOT_FOUND'; end if;
  if m.extension_requested_by is null or m.extension_requested_by = me then
    raise exception 'NO_REQUEST_TO_ACCEPT';
  end if;
  if m.status <> 'scheduled' or m.deadline_at <= now() then raise exception 'MATCH_NOT_OPEN'; end if;

  select coalesce((value)::text::int, 24) into hrs from public.app_settings where key = 'match_extension_hours';

  update public.matches
  set deadline_at = deadline_at + make_interval(hours => coalesce(hrs, 24)),
      extended_by = m.extension_requested_by,
      extension_requested_by = null
  where id = p_match;

  perform public.notify(m.extension_requested_by, 'extension_accepted', 'Report accepté',
    'Tu as 24 h de plus pour jouer ce match.', true);
  perform public.log_action('accept_extension', jsonb_build_object('match', p_match));
end;
$function$;

create or replace function public.confirm_score(p_match bigint)
returns void
language plpgsql
security definer
set search_path to 'public'
as $function$
declare
  me uuid := auth.uid();
  m public.matches%rowtype;
begin
  if me is null then raise exception 'NOT_AUTHENTICATED'; end if;
  if not exists (select 1 from public.profiles where id = me and status = 'active') then
    raise exception 'ACCOUNT_NOT_ACTIVE';
  end if;

  select * into m from public.matches where id = p_match for update;
  if m.id is null or me not in (m.player_a, m.player_b) then raise exception 'MATCH_NOT_FOUND'; end if;
  if m.status <> 'score_pending' then raise exception 'NO_SCORE_TO_CONFIRM'; end if;
  if me = m.entered_by then raise exception 'CANNOT_CONFIRM_OWN_SCORE'; end if;

  update public.matches set status = 'confirmed', confirmed_at = now() where id = p_match;

  perform public.notify(m.entered_by, 'score_confirmed', 'Score confirmé', null, false);
  perform public.log_action('confirm_score', jsonb_build_object('match', p_match));
end;
$function$;

create or replace function public.decline_extension(p_match bigint)
returns void
language plpgsql
security definer
set search_path to 'public'
as $function$
declare
  me uuid := auth.uid();
  m public.matches%rowtype;
begin
  if me is null then raise exception 'NOT_AUTHENTICATED'; end if;
  if not exists (select 1 from public.profiles where id = me and status = 'active') then
    raise exception 'ACCOUNT_NOT_ACTIVE';
  end if;

  select * into m from public.matches where id = p_match for update;
  if m.id is null or me not in (m.player_a, m.player_b) then raise exception 'MATCH_NOT_FOUND'; end if;
  if m.extension_requested_by is null or m.extension_requested_by = me then
    raise exception 'NO_REQUEST_TO_DECLINE';
  end if;

  update public.matches set extension_requested_by = null where id = p_match;

  perform public.notify(m.extension_requested_by, 'extension_declined', 'Report refusé', null, false);
  perform public.log_action('decline_extension', jsonb_build_object('match', p_match));
end;
$function$;

create or replace function public.dispute_score(
  p_match bigint,
  p_reason text,
  p_proof text default null::text
)
returns void
language plpgsql
security definer
set search_path to 'public'
as $function$
declare
  me uuid := auth.uid();
  m public.matches%rowtype;
  v_proof text := nullif(btrim(coalesce(p_proof, '')), '');
begin
  if me is null then raise exception 'NOT_AUTHENTICATED'; end if;
  if not exists (select 1 from public.profiles where id = me and status = 'active') then
    raise exception 'ACCOUNT_NOT_ACTIVE';
  end if;

  select * into m from public.matches where id = p_match for update;
  if m.id is null or me not in (m.player_a, m.player_b) then raise exception 'MATCH_NOT_FOUND'; end if;
  if m.status <> 'score_pending' then raise exception 'NO_SCORE_TO_DISPUTE'; end if;
  if me = m.entered_by then raise exception 'CANNOT_DISPUTE_OWN_SCORE'; end if;
  if char_length(btrim(coalesce(p_reason, ''))) < 3 then raise exception 'REASON_REQUIRED'; end if;

  if v_proof is not null then
    if split_part(v_proof, '/', 1) <> me::text
       or array_length(string_to_array(v_proof, '/'), 1) <> 2
       or split_part(v_proof, '/', 2) not like 'match-' || p_match::text || '-%.jpg' then
      raise exception 'PROOF_INVALID';
    end if;
    if not exists (
      select 1 from storage.objects o
      where o.bucket_id = 'proofs'
        and o.name = v_proof
        and (o.owner_id = me::text or o.owner = me)
    ) then
      raise exception 'PROOF_NOT_FOUND';
    end if;
  end if;

  update public.matches
  set status = 'disputed', proof_path_b = v_proof
  where id = p_match;

  insert into public.disputes (match_id, opened_by, reason)
  values (p_match, me, btrim(p_reason));

  perform public.notify(m.entered_by, 'score_disputed', 'Score contesté',
    'Ton adversaire conteste le score. L''organisateur va trancher.', true);
  perform public.log_action('dispute_score', jsonb_build_object('match', p_match));
end;
$function$;

create or replace function public.request_extension(p_match bigint)
returns void
language plpgsql
security definer
set search_path to 'public'
as $function$
declare
  me uuid := auth.uid();
  m public.matches%rowtype;
  sid bigint;
  opp uuid;
begin
  if me is null then raise exception 'NOT_AUTHENTICATED'; end if;
  if not exists (select 1 from public.profiles where id = me and status = 'active') then
    raise exception 'ACCOUNT_NOT_ACTIVE';
  end if;

  select * into m from public.matches where id = p_match for update;
  if m.id is null or me not in (m.player_a, m.player_b) then raise exception 'MATCH_NOT_FOUND'; end if;
  if m.status <> 'scheduled' then raise exception 'MATCH_NOT_OPEN'; end if;
  if m.deadline_at <= now() then raise exception 'DEADLINE_PASSED'; end if;
  if m.extension_requested_by is not null or m.extended_by is not null then
    raise exception 'EXTENSION_NOT_AVAILABLE';
  end if;

  select season_id into sid from public.pools where id = m.pool_id;
  if exists (
    select 1 from public.matches mm
    join public.pools pp on pp.id = mm.pool_id
    where pp.season_id = sid and mm.extended_by = me
  ) then
    raise exception 'EXTENSION_ALREADY_USED';
  end if;

  update public.matches set extension_requested_by = me where id = p_match;

  opp := case when me = m.player_a then m.player_b else m.player_a end;
  perform public.notify(opp, 'extension_request', 'Demande de report',
    'Ton adversaire demande 24 h de plus. Réponds dans le chat, puis accepte ou refuse la demande.', true);
  perform public.log_action('request_extension', jsonb_build_object('match', p_match));
end;
$function$;
