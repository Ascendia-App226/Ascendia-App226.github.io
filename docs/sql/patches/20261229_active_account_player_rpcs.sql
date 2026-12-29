-- Review patch: reject inactive accounts in player-facing mutation RPCs.
-- NOT an automatically applied migration. Validate in an isolated Supabase project first.

CREATE OR REPLACE FUNCTION public.choose_leftover_option(p_entry bigint, p_choice text)
 RETURNS void
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$;
declare
  me uuid := auth.uid();
  e public.season_entries%rowtype;
begin
  if me is null then raise exception 'NOT_AUTHENTICATED'; end if;

  if not exists (select 1 from public.profiles where id = me and status = 'active') then
    raise exception 'ACCOUNT_NOT_ACTIVE';
  end if;

  select * into e from public.season_entries where id = p_entry and player_id = me for update;
  if e.id is null or e.status <> 'paid' or e.pool_id is not null then raise exception 'NOT_APPLICABLE'; end if;
  if not exists (select 1 from public.seasons where id = e.season_id and status = 'playing') then
    raise exception 'NOT_APPLICABLE';
  end if;

  if p_choice = 'refund' then
    update public.season_entries set status = 'refund_requested' where id = p_entry;
  elsif p_choice = 'priority' then
    update public.season_entries set priority = true where id = p_entry;
  else
    raise exception 'BAD_CHOICE';
  end if;

  perform public.log_action('choose_leftover_option', jsonb_build_object('entry', p_entry, 'choice', p_choice));
end;
$function$;


CREATE OR REPLACE FUNCTION public.confirm_payout_received(p_payout bigint)
 RETURNS void
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$;
declare
  me uuid := auth.uid();
  po public.payouts%rowtype;
begin
  if me is null then raise exception 'NOT_AUTHENTICATED'; end if;

  if not exists (select 1 from public.profiles where id = me and status = 'active') then
    raise exception 'ACCOUNT_NOT_ACTIVE';
  end if;

  select * into po from public.payouts where id = p_payout and player_id = me for update;
  if po.id is null or po.status <> 'sent' then raise exception 'PAYOUT_NOT_SENT'; end if;

  update public.payouts set status = 'received', received_at = now() where id = p_payout;
  perform public.log_action('confirm_payout_received', jsonb_build_object('payout', p_payout));
end;
$function$;


CREATE OR REPLACE FUNCTION public.declare_payment(p_entry bigint, p_operator text, p_reference text, p_sender text, p_paid_at timestamp with time zone, p_screenshot text DEFAULT NULL::text)
 RETURNS bigint
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$;
declare
  me uuid := auth.uid();
  e public.season_entries%rowtype;
  priv public.profile_private%rowtype;
  norm_sender text;
  norm_pay text;
  new_payment bigint;
begin
  if me is null then raise exception 'NOT_AUTHENTICATED'; end if;

  if not exists (select 1 from public.profiles where id = me and status = 'active') then
    raise exception 'ACCOUNT_NOT_ACTIVE';
  end if;

  select * into e from public.season_entries where id = p_entry and player_id = me;
  if e.id is null then raise exception 'ENTRY_NOT_FOUND'; end if;
  if e.status <> 'reserved' then raise exception 'ENTRY_NOT_PAYABLE'; end if;

  if p_operator is null or p_operator not in ('wave', 'orange') then raise exception 'BAD_OPERATOR'; end if;
  if coalesce(btrim(p_reference), '') = '' then raise exception 'REFERENCE_REQUIRED'; end if;

  select * into priv from public.profile_private where id = me;
  norm_sender := regexp_replace(coalesce(p_sender, ''), '\D', '', 'g');
  norm_pay := regexp_replace(coalesce(priv.pay_number, ''), '\D', '', 'g');
  if norm_sender = '' or norm_pay = '' or right(norm_sender, 8) <> right(norm_pay, 8) then
    raise exception 'SENDER_MISMATCH';
  end if;

  if exists (select 1 from public.payments where entry_id = p_entry and status = 'pending') then
    raise exception 'PAYMENT_ALREADY_PENDING';
  end if;

  begin
    insert into public.payments (player_id, entry_id, kind, amount, operator, reference, sender_number, declared_paid_at, screenshot_path)
    values (me, p_entry, 'entry', e.fee_due, p_operator, btrim(p_reference), norm_sender, p_paid_at, p_screenshot)
    returning id into new_payment;
  exception when unique_violation then
    raise exception 'REFERENCE_ALREADY_USED';
  end;

  perform public.log_action('declare_payment', jsonb_build_object('payment', new_payment, 'entry', p_entry));
  return new_payment;
end;
$function$;


CREATE OR REPLACE FUNCTION public.decline_promotion()
 RETURNS void
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$;
declare
  me uuid := auth.uid();
  sid bigint;
  maxr int;
  refusals int;
  prev_res public.season_results%rowtype;
  rep_res public.season_results%rowtype;
begin
  if me is null then raise exception 'NOT_AUTHENTICATED'; end if;

  if not exists (select 1 from public.profiles where id = me and status = 'active') then
    raise exception 'ACCOUNT_NOT_ACTIVE';
  end if;

  select id into sid from public.seasons
  where status in ('payment', 'second_wave') order by number desc limit 1;
  if sid is null then raise exception 'NO_OPEN_SEASON'; end if;

  select sr.* into prev_res
  from public.season_results sr
  join public.seasons s on s.id = sr.season_id
  where sr.player_id = me and s.status = 'finished'
  order by s.number desc
  limit 1
  for update of sr;

  if prev_res.id is null or prev_res.movement <> 'promoted' then raise exception 'NOT_PROMOTED'; end if;

  if exists (select 1 from public.season_entries where season_id = sid and player_id = me and status = 'paid') then
    raise exception 'ALREADY_PAID';
  end if;

  select coalesce((value)::text::int, 3) into maxr from public.app_settings where key = 'max_promotion_refusals';
  select promotion_refusals into refusals from public.profile_private where id = me;
  if refusals >= maxr then raise exception 'REFUSAL_LIMIT_REACHED'; end if;

  update public.profiles set division_id = prev_res.division_from where id = me;
  update public.profile_private set promotion_refusals = promotion_refusals + 1 where id = me;
  update public.season_results
  set movement = 'stayed', division_to = division_from, declined = true
  where id = prev_res.id;

  update public.season_entries
  set division_id = prev_res.division_from,
      fee_due = (select base_fee from public.divisions where id = prev_res.division_from),
      seed_rank = 10000 + prev_res.overall_rank
  where season_id = sid and player_id = me and status = 'reserved';

  select sr.* into rep_res
  from public.season_results sr
  where sr.season_id = prev_res.season_id
    and sr.division_from = prev_res.division_from
    and sr.movement = 'stayed'
    and sr.declined = false
    and sr.player_id <> me
    and not exists (
      select 1 from public.season_entries e
      where e.season_id = sid and e.player_id = sr.player_id and e.status = 'paid'
    )
  order by sr.overall_rank
  limit 1;

  if rep_res.id is not null then
    update public.season_results
    set movement = 'promoted', division_to = prev_res.division_to
    where id = rep_res.id;

    update public.profiles set division_id = prev_res.division_to where id = rep_res.player_id;

    update public.season_entries
    set division_id = prev_res.division_to,
        fee_due = (select base_fee from public.divisions where id = prev_res.division_to),
        seed_rank = 20000 + rep_res.overall_rank
    where season_id = sid and player_id = rep_res.player_id and status = 'reserved';

    perform public.notify(rep_res.player_id, 'promotion_offer', 'Tu es promu(e) !',
      'Une place s''est libérée : tu montes d''une division. Confirme en payant avant la fin de la période.', true);
  end if;

  perform public.notify(me, 'promotion_declined', 'Montée refusée',
    'Tu restes dans ta division pour la prochaine saison.', false);
  perform public.log_action('decline_promotion', jsonb_build_object('player', me, 'replacement', rep_res.player_id));
end;
$function$;


CREATE OR REPLACE FUNCTION public.report_payout_missing(p_payout bigint)
 RETURNS void
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$;
declare
  me uuid := auth.uid();
  po public.payouts%rowtype;
begin
  if me is null then raise exception 'NOT_AUTHENTICATED'; end if;

  if not exists (select 1 from public.profiles where id = me and status = 'active') then
    raise exception 'ACCOUNT_NOT_ACTIVE';
  end if;

  select * into po from public.payouts where id = p_payout and player_id = me for update;
  if po.id is null or po.status <> 'sent' then raise exception 'PAYOUT_NOT_SENT'; end if;

  update public.payouts set status = 'disputed' where id = p_payout;
  perform public.log_action('report_payout_missing', jsonb_build_object('payout', p_payout));
end;
$function$;

