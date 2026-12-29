import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const source = await readFile(new URL('../app.js', import.meta.url), 'utf8');

test('loadMe requests only private profile fields used by the client', () => {
  assert.match(
    source,
    /SB\\.select\\('profile_private', 'id=eq\.' \\+ u\\.id \\+ '&select=lang,tutorial_done'\\)/
  );
  assert.doesNotMatch(
    source,
    /SB\\.select\\('profile_private', 'id=eq\.' \\+ u\\.id \\+ '&select=\\*'\\)/
  );
});

test('private profile fields used by the client remain explicitly selected', () => {
  assert.match(source, /S\\.priv\\.lang/);
  assert.match(source, /S\\.priv\\.tutorial_done/);
});
