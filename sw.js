/* Ascendia - service worker : cache fiable, sans conserver les erreurs HTTP */
var CACHE = 'asc-v5';
var SHELL = ['./', 'index.html', 'app.css', 'app.js', 'logo.png', 'icon-192.png', 'manifest.webmanifest'];

function isCacheable(res, allowedType) {
  if (!res || !res.ok) return false;
  if (allowedType && res.type !== allowedType) return false;
  var control = res.headers.get('Cache-Control') || '';
  return !/no-store/i.test(control);
}

self.addEventListener('install', function (e) {
  e.waitUntil(
    caches.open(CACHE)
      .then(function (c) { return c.addAll(SHELL); })
      .then(function () { return self.skipWaiting(); })
  );
});

self.addEventListener('activate', function (e) {
  e.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(
        keys.filter(function (k) { return k.indexOf('asc-') === 0 && k !== CACHE; })
          .map(function (k) { return caches.delete(k); })
      );
    }).then(function () { return self.clients.claim(); })
  );
});

self.addEventListener('fetch', function (e) {
  var req = e.request;
  if (req.method !== 'GET') return;

  var url = new URL(req.url);
  if (url.hostname === 'supabase.co' || url.hostname.endsWith('.supabase.co')) return;

  if (url.origin === self.location.origin) {
    e.respondWith(
      fetch(req).then(function (res) {
        if (isCacheable(res, 'basic')) {
          var copy = res.clone();
          e.waitUntil(caches.open(CACHE).then(function (c) { return c.put(req, copy); }));
        }
        return res;
      }).catch(function () {
        return caches.match(req).then(function (hit) {
          if (hit) return hit;
          if (req.mode === 'navigate') return caches.match('index.html');
          return Response.error();
        });
      })
    );
    return;
  }

  if (url.hostname === 'fonts.googleapis.com' || url.hostname === 'fonts.gstatic.com') {
    e.respondWith(
      caches.match(req).then(function (hit) {
        if (hit) return hit;
        return fetch(req).then(function (res) {
          if (isCacheable(res, 'cors')) {
            var copy = res.clone();
            e.waitUntil(caches.open(CACHE).then(function (c) { return c.put(req, copy); }));
          }
          return res;
        });
      })
    );
  }
});
