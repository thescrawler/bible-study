/* Bible & Reference Study PWA — Service Worker v0.2.0 */
const CACHE_VERSION = 'bible-study-v0.2.0';
const CACHE_PREFIX = `cbhb:${self.registration.scope}:bible-study:`;
const CACHE_NAME = CACHE_PREFIX + CACHE_VERSION;

const PRECACHE_ASSETS = [
  './',
  './index.html',
  './styles.css',
  './app.js',
  './manifest.json',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/apple-touch-icon.png',
  './data/bsb_bible_data.js',
  './data/web_bible_data.js',
  './data/asv_bible_data.js',
  './data/ylt_bible_data.js',
  './data/strongs_data.js',
  './data/naves_data.js',
  './data/torreys_data.js',
  './data/josephus_data.js',
  './data/mcgarvey_acts_data.js',
  './data/mcgarvey_fourfold_data.js',
  './data/peoples_nt_data.js',
  './data/eusebius_data.js',
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) =>
      cache.addAll(PRECACHE_ASSETS.map((url) => new Request(url, { cache: 'reload' })))
    )
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    (async () => {
      const keys = await caches.keys();
      await Promise.all(
        keys
          .filter((key) => key.startsWith(CACHE_PREFIX) && key !== CACHE_NAME)
          .map((key) => caches.delete(key))
      );
      await self.clients.claim();
      const clients = await self.clients.matchAll({ type: 'window' });
      const cache = await caches.open(CACHE_NAME);
      const cached = (await Promise.all(PRECACHE_ASSETS.map((url) => cache.match(url)))).filter(Boolean).length;
      for (const client of clients) {
        client.postMessage({ type: cached === PRECACHE_ASSETS.length ? 'OFFLINE_READY' : 'CACHE_PROGRESS', cached, total: PRECACHE_ASSETS.length, version: CACHE_VERSION });
      }
    })()
  );
});

self.addEventListener('message', (event) => {
  const data = event.data || {};
  if (data.type === 'SKIP_WAITING') {
    self.skipWaiting();
  } else if (data.type === 'CHECK_CACHE_STATUS') {
    caches.open(CACHE_NAME).then(async (cache) => {
      const matched = await Promise.all(
        PRECACHE_ASSETS.map((u) => cache.match(u))
      );
      const cachedCount = matched.filter(Boolean).length;
      if (event.source && typeof event.source.postMessage === 'function') {
        event.source.postMessage({
          type: cachedCount === PRECACHE_ASSETS.length ? 'OFFLINE_READY' : 'CACHE_PROGRESS',
          cached: cachedCount,
          total: PRECACHE_ASSETS.length,
          version: CACHE_VERSION,
        });
      }
    });
  }
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;

  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  event.respondWith(
    (async () => {
      const cache = await caches.open(CACHE_NAME);

      // Navigation requests: serve cached index.html offline-first
      if (req.mode === 'navigate') {
        const cachedNav = await cache.match('./index.html') || await cache.match('./');
        if (cachedNav) return cachedNav;
        try {
          const fresh = await fetch(req);
          if (fresh && fresh.ok) cache.put('./index.html', fresh.clone());
          return fresh;
        } catch (_) {
          return new Response('Offline — app shell not cached yet.', {
            status: 503,
            headers: { 'Content-Type': 'text/plain; charset=utf-8' },
          });
        }
      }

      // Cache-first for app shell, icons, and data/*.js
      const cached = await cache.match(req, { ignoreSearch: true });
      if (cached) return cached;

      try {
        const res = await fetch(req);
        if (res && res.ok) {
          cache.put(req, res.clone());
        }
        return res;
      } catch (_) {
        return new Response('Offline resource unavailable.', {
          status: 503,
          headers: { 'Content-Type': 'text/plain; charset=utf-8' },
        });
      }
    })()
  );
});
