import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const app = readFileSync(new URL('../app.js', import.meta.url), 'utf8');

test('match cards provide participant chat backed by the protected RPC', () => {
  assert.match(app, /Chat du match/);
  assert.match(app, /SB\.select\('match_messages'/);
  assert.match(app, /SB\.rpc\('send_match_message'/);
  assert.match(app, /p_match: m\.id, p_body: message/);
});

test('match chat is bounded to the selected match and capped at 40 messages', () => {
  assert.match(app, /match_id=eq\.' \+ m\.id/);
  assert.match(app, /limit=40/);
  assert.match(app, /maxlength: 500/);
});
