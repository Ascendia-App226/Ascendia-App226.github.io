import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const source = await readFile(new URL('../app.js', import.meta.url), 'utf8');

test('loadMe requests only private profile fields used by the client', () => {
  assert.ok(source.includes("SB.select('profile_private', 'id=eq.' + u.id + '&select=lang,tutorial_done')"));
  assert.ok(!source.includes("SB.select('profile_private', 'id=eq.' + u.id + '&select=*')"));
});

test('private profile fields used by the client remain explicitly selected', () => {
  assert.ok(source.includes('S.priv.lang'));
  assert.ok(source.includes('S.priv.tutorial_done'));
});
