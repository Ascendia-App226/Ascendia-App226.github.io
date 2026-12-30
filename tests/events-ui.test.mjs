import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const app = readFileSync(new URL('../app.js', import.meta.url), 'utf8');
const html = readFileSync(new URL('../index.html', import.meta.url), 'utf8');
const events = app.slice(
  app.indexOf('/* ---------- événements : démonstration locale ---------- */'),
  app.indexOf('/* ---------- compétition : vues joueur en lecture seule ---------- */')
);

test('event screens are reachable from organizer dashboard and player home', () => {
  assert.match(app, /routes\['\/org\/evenements'\]/);
  assert.match(app, /routes\['\/evenements'\]/);
  assert.match(app, /plain\('Événements', '\/org\/evenements'/);
  assert.match(app, /text: 'Événements', onclick: function \(\) \{ goto\('\/evenements'\); \}/);
});

test('organizer can create a bounded event and manage pending registrations', () => {
  assert.match(events, /Créer un événement gratuit/);
  assert.match(events, /Nombre de places/);
  assert.match(events, /Demandes à examiner/);
  assert.match(events, /canConfirmRegistration/);
  assert.match(events, /transitionRegistration\(current, 'confirmed', 'organizer'\)/);
});

test('draw and calendar are shown only to confirmed participants after publication', () => {
  assert.match(events, /registration\.status === 'confirmed' && event\.status === 'draw_published'/);
  assert.match(events, /target\.status = 'draw_published'/);
  assert.match(events, /Ton tirage et ton calendrier/);
});

test('event demo is explicitly local and does not create payment records', () => {
  assert.match(events, /les données restent uniquement sur cet appareil/);
  assert.match(events, /asc\.events\.demo\.v1/);
  assert.doesNotMatch(events, /SB\.(?:insert|rpc)\(['"](?:payments|declare_payment|confirm_payment)/);
});

test('event core loads before the application script', () => {
  assert.match(html, /<script src="events-core\.js"><\/script>\s*<script src="app\.js"><\/script>/);
});
