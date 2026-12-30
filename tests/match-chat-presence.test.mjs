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

test('match chat fetches the newest 40 messages and displays them chronologically', () => {
  assert.match(app, /order=created_at\.desc&limit=40/);
  assert.match(app, /messages\.reverse\(\)\.forEach\(function \(message\)/);
});

test('match chat controls expose accessible labels and expanded state', () => {
  assert.match(app, /role: 'region', 'aria-label': 'Chat du match'/);
  assert.match(app, /'aria-live': 'polite'/);
  assert.match(app, /'aria-label': 'Message à envoyer'/);
  assert.match(app, /'aria-expanded': 'false', 'aria-controls': 'match-chat-' \+ m\.id/);
  assert.match(app, /chatToggle\.setAttribute\('aria-expanded', String\(opening\)\)/);
});
