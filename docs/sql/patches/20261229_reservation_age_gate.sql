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

  select * into s from public.seasons where id = p_season;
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
