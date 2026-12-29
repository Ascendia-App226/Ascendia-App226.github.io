-- Serialize reservations/payment declarations with season closing and draw.
-- Do not close a payment wave or run the draw while declared entry payments remain pending.
-- This is a review patch, not an automatically applied migration.

-- Defense-in-depth age gate for paid season reservations.
-- Signup already validates age in handle_new_user(); this repeats the rule
-- at the business operation boundary. NOT an automatically applied migration.

CREATE OR REPLACE FUNCTION public.reserve_seat(p_season bigint)
 RETURNS bigint
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
declare
  me uuid := auth.uid();
  prof public.profiles%rowtype;
  s public.seasons%rowtype;
  fee int;
  new_entry bigint;
begin
  if me is null then raise exception 'NOT_AUTHENTICATED'; end if;

  select * into prof from public.profiles where id = me;
  if prof.id is null or prof.status <> 'active' then raise exception 'ACCOUNT_NOT_ACTIVE'; end if;
  if prof.role <> 'player' then raise exception 'ORGANIZER_CANNOT_PLAY'; end if;

  if not exists (
    select 1 from public.profile_private
    where id = me
      and birth_date is not null
      and birth_date <= (current_date - interval '18 years')::date
  ) then
    raise exception 'AGE_MIN_18';
  end if;

  select * into s from public.seasons where id = p_season for update;
  if s.id is null then raise exception 'SEASON_NOT_FOUND'; end if;
  if s.status not in ('payment', 'second_wave') then raise exception 'REGISTRATION_CLOSED'; end if;

  if exists (select 1 from public.season_entries where season_id = p_season and player_id = me) then
    raise exception 'ALREADY_RESERVED';
  end if;

  select base_fee into fee from public.divisions where id = prof.division_id;

  insert into public.season_entries (season_id, player_id, division_id, status, fee_due)
  values (p_season, me, prof.division_id, 'reserved', fee)
  returning id into new_entry;

  perform public.log_action('reserve_seat', jsonb_build_object('season', p_season, 'entry', new_entry));
  return new_entry;
end;
$function$;

CREATE OR REPLACE FUNCTION public.declare_payment(p_entry bigint, p_operator text, p_reference text, p_sender text, p_paid_at timestamp with time zone, p_screenshot text DEFAULT NULL::text)
 RETURNS bigint
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
declare
  me uuid := auth.uid();
  e public.season_entries%rowtype;
  s public.seasons%rowtype;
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

  -- Lock order is season first, then entry, matching close_payment_window/run_draw.
  select * into s from public.seasons where id = e.season_id for update;
  if s.id is null or s.status not in ('payment', 'second_wave') then
    raise exception 'REGISTRATION_CLOSED';
  end if;

  select * into e from public.season_entries where id = p_entry and player_id = me for update;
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

CREATE OR REPLACE FUNCTION public.close_payment_window(p_season bigint)
 RETURNS integer
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
declare
  s public.seasons%rowtype;
  n int;
begin
  if not public.is_organizer() then raise exception 'FORBIDDEN'; end if;

  select * into s from public.seasons where id = p_season for update;
  if s.id is null or s.status <> 'payment' then raise exception 'BAD_SEASON_STATE'; end if;

  if exists (
    select 1
    from public.payments p
    join public.season_entries e on e.id = p.entry_id
    where e.season_id = p_season and p.kind = 'entry' and p.status = 'pending'
  ) then
    raise exception 'PENDING_PAYMENTS_REMAIN';
  end if;

  n := public.cancel_unpaid_entries(p_season);
  update public.seasons set status = 'second_wave' where id = p_season;

  perform public.log_action('close_payment_window', jsonb_build_object('season', p_season, 'cancelled', n));
  return n;
end;
$function$;

CREATE OR REPLACE FUNCTION public.run_draw(p_season bigint)
 RETURNS integer
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
declare
  s public.seasons%rowtype;
  d record;
  r record;
  pool_rec record;
  hrs int;
  n int;
  pools_n int;
  total_pools int := 0;
  arr uuid[];
  rr int;
  i int;
  a int;
  b int;
  start_ts timestamptz := now();
begin
  if not public.is_organizer() then raise exception 'FORBIDDEN'; end if;

  select * into s from public.seasons where id = p_season for update;
  if s.id is null or s.status not in ('payment', 'second_wave') then raise exception 'BAD_SEASON_STATE'; end if;
  if exists (select 1 from public.pools where season_id = p_season) then raise exception 'DRAW_ALREADY_DONE'; end if;

  if exists (
    select 1
    from public.payments p
    join public.season_entries e on e.id = p.entry_id
    where e.season_id = p_season and p.kind = 'entry' and p.status = 'pending'
  ) then
    raise exception 'PENDING_PAYMENTS_REMAIN';
  end if;

  perform public.cancel_unpaid_entries(p_season);

  select coalesce((value)::text::int, 48) into hrs from public.app_settings where key = 'match_deadline_hours';
  hrs := coalesce(hrs, 48);

  for d in select id from public.divisions order by id loop
    select count(*) into n from public.season_entries
    where season_id = p_season and division_id = d.id and status = 'paid';

    pools_n := n / 8;
    if pools_n = 0 then continue; end if;

    insert into public.pools (season_id, division_id, number, status)
    select p_season, d.id, g, 'playing' from generate_series(1, pools_n) g;

    with chosen as (
      select id from public.season_entries
      where season_id = p_season and division_id = d.id and status = 'paid'
      order by priority desc, coalesce(seed_rank, 1000000), paid_at, id
      limit pools_n * 8
    ),
    ranked as (
      select c.id, row_number() over (order by coalesce(e.seed_rank, 1000000), random()) as rn
      from chosen c join public.season_entries e on e.id = c.id
    ),
    potted as (
      select id, ((rn - 1) / pools_n) + 1 as pot from ranked
    ),
    assigned as (
      select id, row_number() over (partition by pot order by random()) as pool_no from potted
    )
    update public.season_entries e
    set pool_id = (
      select pl.id from public.pools pl
      where pl.season_id = p_season and pl.division_id = d.id and pl.number = a2.pool_no
    )
    from assigned a2
    where e.id = a2.id;

    for pool_rec in
      select id from public.pools where season_id = p_season and division_id = d.id
    loop
      select array_agg(player_id order by random()) into arr
      from public.season_entries where pool_id = pool_rec.id;

      for rr in 0..6 loop
        for i in 0..3 loop
          a := (rr + i) % 7;
          b := case when i = 0 then 7 else (7 - i + rr) % 7 end;
          insert into public.matches (pool_id, round, player_a, player_b, deadline_at)
          values (pool_rec.id, rr + 1, arr[a + 1], arr[b + 1], start_ts + make_interval(hours => hrs * (rr + 1)));
        end loop;
      end loop;

      total_pools := total_pools + 1;
    end loop;
  end loop;

  for r in
    select id, player_id from public.season_entries
    where season_id = p_season and status = 'paid' and pool_id is null
  loop
    update public.season_entries set priority = true where id = r.id;
    perform public.notify(r.player_id, 'no_pool', 'Pas de poule complète cette saison',
      'Choisis entre un remboursement et une place de choix pour la saison suivante.', true);
  end loop;

  for r in
    select player_id from public.season_entries where season_id = p_season and pool_id is not null
  loop
    perform public.notify(r.player_id, 'draw_done', 'Tirage effectué',
      'Ta poule est prête : retrouve tes adversaires et tes dates limites.', false);
  end loop;

  update public.seasons
  set status = 'playing', starts_at = start_ts, ends_at = start_ts + make_interval(hours => hrs * 7)
  where id = p_season;

  perform public.log_action('run_draw', jsonb_build_object('season', p_season, 'pools', total_pools));
  return total_pools;
end;
$function$;
