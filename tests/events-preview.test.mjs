import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const html = readFileSync(new URL('../beta-evenements.html', import.meta.url), 'utf8');

test('event preview uses the official Ascendia visual identity', () => {
  for (const token of ['#0E0B24', '#1A1640', '#272160', '#F3E9DC', '#FFB000', '#00A878', '#2F6BFF', '#E0245E', '#9B5DE5']) assert.ok(html.includes(token), token);
  assert.match(html, /family=Sora/);
  assert.match(html, /src="logo\.png"/);
});

test('event posters contain an actual graphic trophy and loop motion design', () => {
  assert.match(html, /function poster\(e\)/);
  assert.match(html, /function trophySvg\(\)/);
  assert.match(html, /poster-art/);
  assert.match(html, /@keyframes posterSpin/);
  assert.match(html, /prefers-reduced-motion:reduce/);
});

test('demo deposits use fictional references and generated proof images only', () => {
  assert.match(html, /ASC-DEMO-/);
  assert.match(html, /function receiptSvg\(e,r\)/);
  assert.match(html, /Générer et joindre la capture fictive/);
  assert.match(html, /status='proof_submitted'/);
  assert.match(html, /proofData=receiptSvg/);
  assert.match(html, /AUCUN PAIEMENT EFFECTUÉ/);
  assert.match(html, /N’ajoute aucune vraie capture de paiement/);
  assert.doesNotMatch(html, /supabase\.co|createClient|Wave|Orange Money/i);
});

test('organizer can review demo proof, validate or reject, then publish a draw', () => {
  assert.match(html, /Preuves fictives à vérifier/);
  assert.match(html, /Voir preuve/);
  assert.match(html, /reg\.status='confirmed'/);
  assert.match(html, /reg\.status='rejected'/);
  assert.match(html, /Fermer les inscriptions/);
  assert.match(html, /Publier le tirage/);
});

test('player draw remains gated behind organizer validation and publication', () => {
  assert.match(html, /r\.status==='confirmed'/);
  assert.match(html, /e\.status==='published'/);
  assert.match(html, /Mon tirage et mon calendrier/);
});

test('preview supports multiple fictional identities and migrates older local demo data', () => {
  assert.match(html, /player-kaito/);
  assert.match(html, /player-manga/);
  assert.match(html, /player-itachi/);
  assert.match(html, /Identité du joueur/);
  assert.match(html, /if\(r\.status==='pending'\)\{r\.status='deposit_due'/);
});

test('preview persists demo data locally and offers a reset', () => {
  assert.match(html, /localStorage\.setItem\(KEY/);
  assert.match(html, /Réinitialiser toutes les données de test/);
  assert.match(html, /localStorage\.removeItem\(KEY\)/);
});
