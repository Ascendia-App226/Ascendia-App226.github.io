-- Match result evidence: require a real private proof uploaded by the submitting player.
-- Allow only the two participants and the organizer to read match evidence.
-- NOT an automatically applied migration; review and test in an isolated project.

CREATE OR REPLACE FUNCTION public.submit_score(p_match bigint, p_score_a integer, p_score_b integer, p_proof text)
 RETURNS void
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
declare
  me uuid := auth.uid();
  m public.matches%rowtype;
  opp uuid;
begin
  if me is null then raise exception 'NOT_AUTHENTICATED'; end if;

  select * into m from public.matches where id = p_match for update;
  if m.id is null or me not in (m.player_a, m.player_b) then raise exception 'MATCH_NOT_FOUND'; end if;
  if not exists (select 1 from public.profiles where id = me and status = 'active') then
    raise exception 'ACCOUNT_NOT_ACTIVE';
  end if;
  if m.status <> 'scheduled' then raise exception 'MATCH_NOT_OPEN'; end if;
  if p_score_a is null or p_score_b is null or p_score_a < 0 or p_score_b < 0
     or p_score_a > 30 or p_score_b > 30 then
    raise exception 'BAD_SCORE';
  end if;
  if coalesce(btrim(p_proof), '') = '' then raise exception 'PROOF_REQUIRED'; end if;

  if split_part(btrim(p_proof), '/', 1) <> me::text
     or array_length(string_to_array(btrim(p_proof), '/'), 1) <> 2
     or split_part(btrim(p_proof), '/', 2) not like 'match-' || p_match::text || '-%.jpg' then
    raise exception 'PROOF_INVALID';
  end if;

  if not exists (
    select 1 from storage.objects o
    where o.bucket_id = 'proofs'
      and o.name = btrim(p_proof)
      and (o.owner_id = me::text or o.owner = me)
  ) then
    raise exception 'PROOF_NOT_FOUND';
  end if;
  if p_score_a > p_score_b and me <> m.player_a then raise exception 'ONLY_WINNER_CAN_SUBMIT'; end if;
  if p_score_b > p_score_a and me <> m.player_b then raise exception 'ONLY_WINNER_CAN_SUBMIT'; end if;

  update public.matches
  set status = 'score_pending', score_a = p_score_a, score_b = p_score_b,
      entered_by = me, entered_at = now(), proof_path = btrim(p_proof)
  where id = p_match;

  opp := case when me = m.player_a then m.player_b else m.player_a end;
  perform public.notify(opp, 'score_to_confirm', 'Score à confirmer',
    'Ton adversaire a saisi le score. Confirme-le ou conteste-le sous 24 h.', true);
  perform public.log_action('submit_score', jsonb_build_object('match', p_match, 'a', p_score_a, 'b', p_score_b));
end;
$function$;

drop policy if exists proofs_read on storage.objects;
create policy proofs_read on storage.objects
for select to authenticated
using (
  bucket_id = 'proofs'
  and (
    (storage.foldername(name))[1] = (select auth.uid())::text
    or public.is_organizer()
    or exists (
      select 1
      from public.matches m
      where (m.player_a = (select auth.uid()) or m.player_b = (select auth.uid()))
        and (m.proof_path = storage.objects.name or m.proof_path_b = storage.objects.name)
    )
  )
);
