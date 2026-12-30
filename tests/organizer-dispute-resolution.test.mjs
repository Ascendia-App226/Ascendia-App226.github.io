import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const app = readFileSync(new URL('../app.js', import.meta.url), 'utf8');

test('organizer dashboard links to an actionable dispute queue', () => {
  assert.match(app, /Litiges ouverts', '\/org\/litiges'/);
  assert.match(app, /routes\['\/org\/litiges'\]/);
  assert.match(app, /tile\(q\[2\]\.length, 'Litiges ouverts', '\/org\/litiges', true/);
  assert.match(app, /disputes_match_id_fkey/);
});

test('organizer can resolve disputes by score, forfeit, or replay', () => {
  assert.match(app, /p_decision: 'score'/);
  assert.match(app, /p_decision: 'forfeit'/);
  assert.match(app, /p_decision: 'replay'/);
  assert.match(app, /SB\.rpc\('resolve_dispute'/);
});

test('organizer dispute view exposes submitted evidence', () => {
  assert.match(app, /Voir la capture du score/);
  assert.match(app, /Voir la preuve de contestation/);
  assert.match(app, /showProof\(proofBox/);
});
