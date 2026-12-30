/* Ascendia - service worker : lance l'appli vite et garde l'essentiel hors connexion */
var CACHE = 'asc-v5';
var SHELL = ['./', 'index.html', 'app.css', 'app.js', 'logo.png', 'icon-192.png', 'manifest.webmanifest'];

self.addEventListener('install', function (e) {
  e.waitUntil(caches.open(CACHE).then(function (c) { return c.addAll(SHELL); }).then(function () { return self.skipWaiting(); }));
});

self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (keys) {
    return Promise.all(keys.filter(function (k) { return k !== CACHE; }).map(function (k) { return caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }));
});

function cacheSuccessfulResponse(request, response) {
  if (!response.ok || response.type === 'opaque') return Promise.resolve(response);

  var copy = response.clone();
  return caches.open(CACHE)
    .then(function (cache) { return cache.put(request, copy); })
    .catch(function () {
      /* Une erreur de cache ne doit pas bloquer une réponse réseau valide. */
    })
    .then(function () { return response; });
}

self.addEventListener('fetch', function (e) {
  var req = e.request;
  if (req.method !== 'GET') return;

  var url = new URL(req.url);
  var isSupabase = url.hostname === 'supabase.co' || url.hostname.endsWith('.supabase.co');
  if (isSupabase) return; /* jamais de cache sur les données Supabase */

  if (url.origin === location.origin) {
    /* Réseau d'abord, cache en secours. Le HTML de secours est réservé aux navigations. */
    e.respondWith(
      fetch(req)
        .then(function (res) { return cacheSuccessfulResponse(req, res); })
        .catch(function () {
          return caches.match(req).then(function (cached) {
            if (cached) return cached;
            if (req.mode === 'navigate') return caches.match('./index.html');
            return Response.error();
          });
        })
    );
    return;
  }

  /* Polices Google : cache d'abord, puis réseau. */
  if (url.hostname === 'fonts.googleapis.com' || url.hostname === 'fonts.gstatic.com') {
    e.respondWith(
      caches.match(req).then(function (hit) {
        if (hit) return hit;
        return fetch(req).then(function (res) {
          return cacheSuccessfulResponse(req, res);
        });
      })
    );
  }
});
