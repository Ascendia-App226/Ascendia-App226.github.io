/* Ascendia - service worker : lance l'appli vite et garde l'essentiel hors connexion */
var CACHE = 'asc-v4';
var SHELL = ['./', 'index.html', 'app.css', 'app.js', 'logo.png', 'icon-192.png', 'manifest.webmanifest'];

self.addEventListener('install', function (e) {
  e.waitUntil(caches.open(CACHE).then(function (c) { return c.addAll(SHELL); }).then(function () { return self.skipWaiting(); }));
});

self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (keys) {
    return Promise.all(keys.filter(function (k) { return k !== CACHE; }).map(function (k) { return caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }));
});

self.addEventListener('fetch', function (e) {
  var req = e.request;
  if (req.method !== 'GET') return;
  var url = new URL(req.url);
  if (url.hostname.indexOf('supabase.co') >= 0) return; /* jamais de cache sur les données */

  if (url.origin === location.origin) {
    /* réseau d'abord (mises à jour immédiates), cache en secours */
    e.respondWith(
      fetch(req).then(function (res) {
        /* Ne jamais conserver une réponse HTTP en erreur (404, 500, etc.). */
        if (res.ok) {
          var copy = res.clone();
          caches.open(CACHE).then(function (c) { c.put(req, copy); });
        }
        return res;
      }).catch(function () { return caches.match(req).then(function (r) { return r || caches.match('index.html'); }); })
    );
    return;
  }

  /* polices : cache d'abord */
  if (url.hostname.indexOf('fonts.g') >= 0) {
    e.respondWith(caches.match(req).then(function (hit) {
      return hit || fetch(req).then(function (res) {
        /* Les polices ne sont mises en cache qu'après une réponse réussie. */
        if (res.ok) {
          var copy = res.clone();
          caches.open(CACHE).then(function (c) { c.put(req, copy); });
        }
        return res;
      });
    }));
  }
});