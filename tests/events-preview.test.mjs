import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const html = readFileSync(new URL('../beta-evenements.html', import.meta.url), 'utf8');

test('event preview is isolated from real accounts, server and payments', () => {
  assert.match(html, /Aucun compte réel, aucune connexion Supabase, aucun paiement/);
  assert.match(html, /ascendia\.events\.preview\.v1/);
  assert.doesNotMatch(html, /supabase\.co|createClient|declare_payment|confirm_payment|Wave|Orange Money/i);
});

test('organizer can create events, validate registrations and publish a draw', () => {
  assert.match(html, /Créer l’événement/);
  assert.match(html, /Demande d’inscription/);
  assert.match(html, /Confirmer/);
  assert.match(html, /Refuser/);
  assert.match(html, /Fermer les inscriptions/);
  assert.match(html, /Publier le tirage/);
});

test('player view gates the draw behind a confirmed registration and publication', () => {
  assert.match(html, /r\.status==='confirmed'&&e\.status==='published'/);
  assert.match(html, /Demander une inscription/);
  assert.match(html, /Mon tirage et mon calendrier/);
});

test('preview supports multiple fictional player identities on the same device', () => {
  assert.match(html, /player-kaito/);
  assert.match(html, /player-manga/);
  assert.match(html, /player-itachi/);
  assert.match(html, /Identité du joueur/);
});

test('preview persists demo data locally and offers a reset', () => {
  assert.match(html, /localStorage\.setItem\(KEY/);
  assert.match(html, /Réinitialiser toutes les données de test/);
  assert.match(html, /localStorage\.removeItem\(KEY\)/);
});
