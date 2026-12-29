import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import vm from 'node:vm';

const source = await readFile(new URL('../app.js', import.meta.url), 'utf8');

function loadCoordinatorFactory() {
  const marker = 'function createSessionRefreshCoordinator()';
  const start = source.indexOf(marker);
  assert.notEqual(start, -1, 'le coordinateur de renouvellement doit exister');
  const open = source.indexOf('{', start);
  let depth = 0;
  let end = -1;
  for (let i = open; i < source.length; i++) {
    if (source[i] === '{') depth++;
    if (source[i] === '}') {
      depth--;
      if (depth === 0) { end = i + 1; break; }
    }
  }
  assert.notEqual(end, -1, 'la fonction doit être complète');
  return vm.runInNewContext('(' + source.slice(start, end) + ')');
}

function makeLocks() {
  let tail = Promise.resolve();
  return {
    request: async (_name, callback) => {
      const previous = tail;
      let release;
      tail = new Promise(resolve => { release = resolve; });
      await previous;
      try { return await callback(); }
      finally { release(); }
    }
  };
}

test('plusieurs appels simultanés dans un onglet partagent le même renouvellement', async () => {
  const createCoordinator = loadCoordinatorFactory();
  const coordinate = createCoordinator();
  let stored = { access_token: 'old-access', refresh_token: 'old-refresh', expires_at: 1050, user: { id: 'u1' } };
  let calls = 0;
  let releaseRefresh;
  const refreshGate = new Promise(resolve => { releaseRefresh = resolve; });
  const options = {
    read: () => stored,
    save: value => { stored = value; },
    now: () => 1000,
    refresh: async token => {
      calls++;
      assert.equal(token, 'old-refresh');
      await refreshGate;
      return { access_token: 'new-access', refresh_token: 'new-refresh', expires_in: 3600 };
    },
    normalize: (value, previous) => ({
      access_token: value.access_token,
      refresh_token: value.refresh_token,
      expires_at: 4600,
      user: value.user || previous.user
    })
  };
  const first = coordinate(options);
  const second = coordinate(options);
  releaseRefresh();
  const [a, b] = await Promise.all([first, second]);
  assert.equal(calls, 1);
  assert.equal(a.access_token, 'new-access');
  assert.equal(b.access_token, 'new-access');
  assert.equal(stored.refresh_token, 'new-refresh');
});

test('deux onglets sérialisés relisent la session et évitent un second renouvellement', async () => {
  const createCoordinator = loadCoordinatorFactory();
  const locks = makeLocks();
  let stored = { access_token: 'old-access', refresh_token: 'old-refresh', expires_at: 1050, user: { id: 'u1' } };
  let calls = 0;
  const makeOptions = () => ({
    read: () => stored,
    save: value => { stored = value; },
    now: () => 1000,
    locks,
    refresh: async token => {
      calls++;
      assert.equal(token, 'old-refresh');
      await new Promise(resolve => setTimeout(resolve, 15));
      return { access_token: 'new-access', refresh_token: 'new-refresh', expires_in: 3600 };
    },
    normalize: (value, previous) => ({
      access_token: value.access_token,
      refresh_token: value.refresh_token,
      expires_at: 4600,
      user: previous.user
    })
  });
  const tabA = createCoordinator();
  const tabB = createCoordinator();
  const [a, b] = await Promise.all([tabA(makeOptions()), tabB(makeOptions())]);
  assert.equal(calls, 1);
  assert.equal(a.access_token, 'new-access');
  assert.equal(b.access_token, 'new-access');
  assert.equal(stored.refresh_token, 'new-refresh');
});

test('une session déjà renouvelée est réutilisée après acquisition du verrou', async () => {
  const createCoordinator = loadCoordinatorFactory();
  const coordinate = createCoordinator();
  const fresh = { access_token: 'fresh-access', refresh_token: 'fresh-refresh', expires_at: 4600 };
  let calls = 0;
  const result = await coordinate({
    read: () => fresh,
    save: () => {},
    now: () => 1000,
    locks: makeLocks(),
    refresh: async () => { calls++; throw new Error('ne doit pas être appelé'); },
    normalize: value => value
  });
  assert.equal(calls, 0);
  assert.equal(result.access_token, 'fresh-access');
});

test('si un renouvellement concurrent échoue après qu’un autre onglet a gagné, la session valide est conservée', async () => {
  const createCoordinator = loadCoordinatorFactory();
  const coordinate = createCoordinator();
  const fresh = { access_token: 'winner-access', refresh_token: 'winner-refresh', expires_at: 4600 };
  let reads = 0;
  const result = await coordinate({
    read: () => {
      reads++;
      return reads === 1
        ? { access_token: 'old-access', refresh_token: 'old-refresh', expires_at: 1050 }
        : fresh;
    },
    save: () => {},
    now: () => 1000,
    refresh: async () => { throw Object.assign(new Error('rotation concurrente'), { status: 400 }); },
    normalize: value => value
  });
  assert.equal(result.access_token, 'winner-access');
});


test('un renouvellement terminé après une déconnexion ne restaure pas la session', async () => {
  const createCoordinator = loadCoordinatorFactory();
  const coordinate = createCoordinator();
  let stored = { access_token: 'old-access', refresh_token: 'old-refresh', expires_at: 1050 };
  let signalStarted;
  let releaseRefresh;
  const started = new Promise(resolve => { signalStarted = resolve; });
  const refreshGate = new Promise(resolve => { releaseRefresh = resolve; });
  let saves = 0;
  const pending = coordinate({
    read: () => stored,
    save: value => { saves++; stored = value; },
    now: () => 1000,
    refresh: async () => {
      signalStarted();
      await refreshGate;
      return { access_token: 'resurrected-access', refresh_token: 'resurrected-refresh', expires_in: 3600 };
    },
    normalize: value => ({
      access_token: value.access_token,
      refresh_token: value.refresh_token,
      expires_at: 4600
    })
  });
  await started;
  stored = null; // équivalent à la suppression immédiate par signOut
  releaseRefresh();
  const result = await pending;
  assert.equal(result, null);
  assert.equal(stored, null);
  assert.equal(saves, 0);
});


test('un refus tardif ne supprime pas une nouvelle session encore en renouvellement', async () => {
  const createCoordinator = loadCoordinatorFactory();
  const coordinate = createCoordinator();
  const old = { access_token: 'old-access', refresh_token: 'old-refresh', expires_at: 1050 };
  const newer = { access_token: 'new-login-access', refresh_token: 'new-login-refresh', expires_at: 1050 };
  let stored = old;
  let reads = 0;
  const pending = coordinate({
    read: () => {
      reads++;
      return reads === 1 ? old : newer;
    },
    save: value => { stored = value; },
    now: () => 1000,
    refresh: async () => {
      throw Object.assign(new Error('ancien refresh refusé'), { status: 400 });
    },
    normalize: value => value
  });
  await assert.rejects(pending);
  assert.equal(stored, old);
});
