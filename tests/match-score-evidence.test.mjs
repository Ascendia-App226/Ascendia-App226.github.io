import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const sql = readFileSync(new URL('../docs/sql/patches/20261229_match_score_evidence.sql', import.meta.url), 'utf8');
const app = readFileSync(new URL('../app.js', import.meta.url), 'utf8');

test('submit_score requires an active profile, including rejecting a missing profile', () => {
  const match = sql.match(/create or replace function public\.submit_score\b[\s\S]*?as \$function\$([\s\S]*?)\$function\$;/i);
  assert.ok(match, 'missing submit_score definition');
  assert.match(match[1], /if not exists\s*\(select 1 from public\.profiles where id = me and status = 'active'\) then[\s\S]*?ACCOUNT_NOT_ACTIVE/i);
});

test('submit_score requires an uploaded proof owned by the submitting player', () => {
  const match = sql.match(/create or replace function public\.submit_score\b[\s\S]*?as \$function\$([\s\S]*?)\$function\$;/i);
  assert.ok(match, 'missing submit_score definition');
  assert.match(match[1], /PROOF_REQUIRED/);
  assert.match(match[1], /PROOF_INVALID/);
  assert.match(match[1], /PROOF_NOT_FOUND/);
  assert.match(match[1], /storage\.objects/i);
  assert.match(match[1], /owner_id = me::text or o\.owner = me/i);
});

test('match evidence read policy is limited to owner, participants, or organizer', () => {
  assert.match(sql, /drop policy if exists proofs_read on storage\.objects/i);
  assert.match(sql, /m\.player_a = \(select auth\.uid\(\)\) or m\.player_b = \(select auth\.uid\(\)\)/i);
  assert.match(sql, /public\.is_organizer\(\)/i);
});

test('match screen exposes score declaration, confirmation, and dispute actions', () => {
  assert.match(app, /Déclarer le score/);
  assert.match(app, /Confirmer le score/);
  assert.match(app, /dispute_score/);
  assert.match(app, /uploadMatchProof/);
});


test('score submission uses an accessible inline form and requires evidence before upload', () => {
  assert.match(app, /class: 'score-entry', hidden: true/);
  assert.match(app, /aria-expanded/);
  assert.match(app, /Capture obligatoire du résultat/);
  assert.match(app, /Ajoute la capture du résultat avant l’envoi/);
  assert.match(app, /submitScoreButton\.disabled = true/);
  assert.doesNotMatch(app, /window\.prompt\('Ton nombre de buts/);
});
