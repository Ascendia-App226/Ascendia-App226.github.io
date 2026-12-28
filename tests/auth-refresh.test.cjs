'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');

function deferred() {
  let resolve;
  const promise = new Promise(r => { resolve = r; });
  return { promise, resolve };
}

function loadClient(initialSession, fetchImpl) {
  const store = new Map();
  if (initialSession) store.set('asc.session', JSON.stringify(initialSession));
  const window = {};
  const localStorage = {
    getItem: key => store.has(key) ? store.get(key) : null,
    setItem: (key, value) => store.set(key, String(value)),
    removeItem: key => store.delete(key)
  };
  const source = fs.readFileSync(require.resolve('../app.js'), 'utf8');
  const start = source.indexOf('/* Ascendia - client Supabase minimal');
  const end = source.indexOf('/* Ascendia - application', start);
  assert.ok(start >= 0 && end > start, 'bloc client Supabase introuvable');
  vm.runInNewContext(source.slice(start, end), {
    window, localStorage, fetch: fetchImpl, Blob, Date, Math, JSON, Object, Error, Promise
  });
  return { SB: window.SB, store };
}

function response(data, ok = true, status = 200) {
  return { ok, status, statusText: ok ? 'OK' : 'Bad Request', text: async () => JSON.stringify(data) };
}

test('quatre appels simultanés partagent un seul refresh', async () => {
  let refreshCount = 0;
  const gate = deferred();
  const session = { access_token: 'old', refresh_token: 'r1', expires_at: 1, user: { id: 'a' } };
  const { SB } = loadClient(session, async url => {
    if (String(url).includes('grant_type=refresh_token')) {
      refreshCount++;
      await gate.promise;
      return response({ access_token: 'new', refresh_token: 'r2', expires_in: 3600, user: { id: 'a' } });
    }
    return response([]);
  });
  const calls = [SB.select('profiles'), SB.select('profiles'), SB.select('profiles'), SB.select('profiles')];
  await Promise.resolve();
  assert.equal(refreshCount, 1);
  gate.resolve();
  await Promise.all(calls);
});

test('un appel de l’ancien compte est annulé après un changement de session', async () => {
  const oldGate = deferred();
  const newGate = deferred();
  const profileTokens = [];
  const session = { access_token: 'old-a', refresh_token: 'r-a', expires_at: 1, user: { id: 'a' } };
  const { SB } = loadClient(session, async (url, options) => {
    const body = options && options.body ? JSON.parse(options.body) : {};
    if (String(url).includes('grant_type=password')) {
      return response({ access_token: 'old-b', refresh_token: 'r-b', expires_at: 1, user: { id: 'b' } });
    }
    if (String(url).includes('grant_type=refresh_token')) {
      if (body.refresh_token === 'r-a') {
        await oldGate.promise;
        return response({ access_token: 'new-a', refresh_token: 'r-a2', expires_in: 3600, user: { id: 'a' } });
      }
      if (body.refresh_token === 'r-b') {
        await newGate.promise;
        return response({ access_token: 'new-b', refresh_token: 'r-b2', expires_in: 3600, user: { id: 'b' } });
      }
    }
    if (String(url).includes('/rest/v1/profiles')) {
      profileTokens.push(options.headers.Authorization);
    }
    return response([]);
  });

  const oldRequest = SB.select('profiles');
  await Promise.resolve();
  await SB.signIn('b@example.test', 'password');
  const newRequest = SB.select('profiles');
  await Promise.resolve();
  newGate.resolve();
  await newRequest;
  oldGate.resolve();

  await assert.rejects(oldRequest, err => err && err.code === 'session_changed');
  assert.deepEqual(profileTokens, ['Bearer new-b']);
  assert.equal(SB.user().id, 'b');
  assert.equal(SB.hasSession(), true);
});

test('une erreur réseau ne détruit pas la session', async () => {
  const session = { access_token: 'old', refresh_token: 'r1', expires_at: 1, user: { id: 'a' } };
  const { SB, store } = loadClient(session, async () => { throw new Error('offline'); });
  await assert.rejects(SB.select('profiles'));
  assert.equal(SB.hasSession(), true);
  assert.ok(store.has('asc.session'));
});

test('un refus Auth 4xx invalide uniquement la session concernée', async () => {
  const session = { access_token: 'old', refresh_token: 'r1', expires_at: 1, user: { id: 'a' } };
  const { SB, store } = loadClient(session, async () => response({ message: 'invalid refresh token' }, false, 400));
  await assert.rejects(SB.select('profiles'));
  assert.equal(SB.hasSession(), false);
  assert.equal(store.has('asc.session'), false);
});

test('une déconnexion pendant le refresh annule la requête protégée', async () => {
  const gate = deferred();
  let profileCalls = 0;
  const session = { access_token: 'old', refresh_token: 'r1', expires_at: 1, user: { id: 'a' } };
  const { SB } = loadClient(session, async url => {
    if (String(url).includes('grant_type=refresh_token')) {
      await gate.promise;
      return response({ access_token: 'new', refresh_token: 'r2', expires_in: 3600, user: { id: 'a' } });
    }
    if (String(url).includes('/auth/v1/logout')) return response({});
    if (String(url).includes('/rest/v1/profiles')) profileCalls++;
    return response([]);
  });

  const protectedRequest = SB.select('profiles');
  await Promise.resolve();
  await SB.signOut();
  gate.resolve();

  await assert.rejects(protectedRequest, err => err && err.code === 'session_changed');
  assert.equal(profileCalls, 0);
  assert.equal(SB.hasSession(), false);
});

test('une erreur Auth 5xx conserve la session pour permettre une reprise', async () => {
  const session = { access_token: 'old', refresh_token: 'r1', expires_at: 1, user: { id: 'a' } };
  const { SB, store } = loadClient(session, async () => response({ message: 'temporary server error' }, false, 503));
  await assert.rejects(SB.select('profiles'));
  assert.equal(SB.hasSession(), true);
  assert.ok(store.has('asc.session'));
});

test('un ancien refresh refusé ne supprime pas la nouvelle session', async () => {
  const oldGate = deferred();
  const session = { access_token: 'old-a', refresh_token: 'r-a', expires_at: 1, user: { id: 'a' } };
  const { SB } = loadClient(session, async (url, options) => {
    if (String(url).includes('grant_type=password')) {
      return response({ access_token: 'new-b', refresh_token: 'r-b', expires_in: 3600, user: { id: 'b' } });
    }
    if (String(url).includes('grant_type=refresh_token')) {
      await oldGate.promise;
      return response({ message: 'refresh token expired' }, false, 400);
    }
    return response([]);
  });

  const oldRequest = SB.select('profiles');
  await Promise.resolve();
  await SB.signIn('b@example.test', 'password');
  oldGate.resolve();

  await assert.rejects(oldRequest);
  assert.equal(SB.hasSession(), true);
  assert.equal(SB.user().id, 'b');
});

test('un ancien logout ne déconnecte pas un compte connecté entre-temps', async () => {
  const logoutGate = deferred();
  const session = { access_token: 'old-a', refresh_token: 'r-a', expires_at: 3600, user: { id: 'a' } };
  const { SB } = loadClient(session, async (url, options) => {
    if (String(url).includes('/auth/v1/logout')) {
      assert.equal(options.token, 'old-a');
      await logoutGate.promise;
      return response({});
    }
    if (String(url).includes('grant_type=password')) {
      return response({ access_token: 'new-b', refresh_token: 'r-b', expires_in: 3600, user: { id: 'b' } });
    }
    return response([]);
  });

  const logout = SB.signOut();
  await Promise.resolve();
  await SB.signIn('b@example.test', 'password');
  logoutGate.resolve();
  await logout;

  assert.equal(SB.hasSession(), true);
  assert.equal(SB.user().id, 'b');
});
