import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const source = await readFile(new URL('../app.js', import.meta.url), 'utf8');
const start = source.indexOf("  /* ---------- compétition : vues joueur en lecture seule ---------- */");
const end = source.indexOf("  routes['/info']", start);
const block = source.slice(start, end);

test('les routes Ma poule et Mes matchs existent', () => {
  assert.ok(start >= 0 && end > start, 'bloc des vues joueur introuvable');
  assert.match(block, /routes\['\/poule'\]/);
  assert.match(block, /routes\['\/matchs'\]/);
});

test('Mes matchs filtre les deux côtés sur le joueur connecté', () => {
  assert.match(block, /var uid = SB\.user\(\)\.id/);
  assert.ok(block.includes("&or=(player_a.eq.' + uid + ',player_b.eq.' + uid + ')"));
  assert.ok(block.includes("&pool_id=eq.' + entry.pool_id +"));
});

test('les relations des profils adverses utilisent les contraintes réelles', () => {
  assert.ok(block.includes('playerA:profiles!matches_player_a_fkey(pseudo)'));
  assert.ok(block.includes('playerB:profiles!matches_player_b_fkey(pseudo)'));
});

test('les deux vues restent en lecture seule', () => {
  assert.doesNotMatch(block, /SB\.(?:patch|insert|del)\s*\(/);
});
