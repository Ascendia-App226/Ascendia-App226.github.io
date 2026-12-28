import test from 'node:test';
import assert from 'node:assert/strict';
import vm from 'node:vm';
import { readFile } from 'node:fs/promises';

const SW_PATH = new URL('../sw.js', import.meta.url);

async function createWorker({ network = async () => response(200), initialCache = {}, failCacheWrite = false } = {}) {
  const handlers = {};
  const store = new Map(Object.entries(initialCache));
  let cacheWrites = 0;
  let networkCalls = 0;

  const caches = {
    async open() {
      return {
        async put(request, value) {
          cacheWrites += 1;
          if (failCacheWrite) throw new Error('cache unavailable');
          store.set(typeof request === 'string' ? request : request.url, value);
        },
        async addAll() {}
      };
    },
    async match(request) {
      return store.get(typeof request === 'string' ? request : request.url) ?? null;
    },
    async keys() { return ['asc-v4']; },
    async delete() { return true; }
  };

  const context = {
    URL,
    location: { origin: 'https://ascendia.test' },
    caches,
    Response: { error: () => ({ kind: 'network-error' }) },
    fetch: async request => {
      networkCalls += 1;
      return network(request);
    },
    self: {
      addEventListener(name, handler) { handlers[name] = handler; },
      skipWaiting: async () => {},
      clients: { claim: async () => {} }
    }
  };

  const source = await readFile(SW_PATH, 'utf8');
  vm.runInNewContext(source, context, { filename: 'sw.js' });

  async function dispatch(url, { method = 'GET', mode = 'cors' } = {}) {
    const request = { url, method, mode };
    let promise;
    let intercepted = false;
    handlers.fetch({
      request,
      respondWith(value) {
        intercepted = true;
        promise = value;
      }
    });
    return { intercepted, response: intercepted ? await promise : null };
  }

  return {
    dispatch,
    store,
    get cacheWrites() { return cacheWrites; },
    get networkCalls() { return networkCalls; }
  };
}

function response(status = 200, type = 'basic') {
  return {
    ok: status >= 200 && status < 300,
    status,
    type,
    clone() { return this; }
  };
}

test('ne met pas une réponse HTTP 404 en cache', async () => {
  const worker = await createWorker({ network: async () => response(404) });
  await worker.dispatch('https://ascendia.test/missing.js');
  assert.equal(worker.cacheWrites, 0);
});

test('met une réponse HTTP 200 en cache', async () => {
  const worker = await createWorker();
  await worker.dispatch('https://ascendia.test/app.js');
  assert.equal(worker.cacheWrites, 1);
});

test('sert une feuille CSS déjà en cache lorsque le réseau est indisponible', async () => {
  const css = { cached: 'css' };
  const worker = await createWorker({
    network: async () => { throw new Error('offline'); },
    initialCache: { 'https://ascendia.test/app.css': css }
  });
  const result = await worker.dispatch('https://ascendia.test/app.css');
  assert.equal(result.response, css);
});

test('ne renvoie pas index.html pour un JavaScript absent hors ligne', async () => {
  const html = { cached: 'index-html' };
  const worker = await createWorker({
    network: async () => { throw new Error('offline'); },
    initialCache: { './index.html': html }
  });
  const result = await worker.dispatch('https://ascendia.test/missing.js');
  assert.equal(result.response.kind, 'network-error');
  assert.notEqual(result.response, html);
});

test('utilise index.html en secours pour une navigation hors ligne', async () => {
  const html = { cached: 'index-html' };
  const worker = await createWorker({
    network: async () => { throw new Error('offline'); },
    initialCache: { './index.html': html }
  });
  const result = await worker.dispatch('https://ascendia.test/dashboard', { mode: 'navigate' });
  assert.equal(result.response, html);
});

test('ne détourne pas les requêtes Supabase vers le cache', async () => {
  const worker = await createWorker();
  const before = worker.networkCalls;
  const result = await worker.dispatch('https://dxhthvmubidybjlpjisb.supabase.co/rest/v1/profiles');
  assert.equal(result.intercepted, false);
  assert.equal(worker.networkCalls, before);
});

test('ne détourne pas les requêtes POST', async () => {
  const worker = await createWorker();
  const result = await worker.dispatch('https://ascendia.test/auth', { method: 'POST' });
  assert.equal(result.intercepted, false);
});


test('ne met pas une réponse opaque en cache', async () => {
  const worker = await createWorker({ network: async () => response(0, 'opaque') });
  await worker.dispatch('https://ascendia.test/cross-origin-resource');
  assert.equal(worker.cacheWrites, 0);
});

test('une panne du cache ne bloque pas une réponse réseau valide', async () => {
  const networkResponse = response(200);
  const worker = await createWorker({
    network: async () => networkResponse,
    failCacheWrite: true
  });
  const result = await worker.dispatch('https://ascendia.test/app.js');
  assert.equal(result.response, networkResponse);
  assert.equal(worker.cacheWrites, 1);
});

test('un domaine Google Fonts reste traité normalement même si son URL contient supabase.co', async () => {
  const worker = await createWorker();
  const result = await worker.dispatch('https://fonts.googleapis.com/styles.css?source=supabase.co');
  assert.equal(result.intercepted, true);
  assert.equal(worker.networkCalls, 1);
});
