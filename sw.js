/* SciDocs offline shell. Bump CACHE and the ?v= tags in index.html together. */
const CACHE = 'scidocs-v1.3.13';
const CORE = [
  './',
  './index.html',
  './styles.css?v=1.3.13',
  './app.js?v=1.3.13',
  './manifest.webmanifest',
  './icon-192.png',
  './icon-512.png'
];

const CDN = [
  'https://cdn.jsdelivr.net/npm/katex@0.16.11/dist/katex.min.css',
  'https://cdn.jsdelivr.net/npm/codemirror@5.65.16/lib/codemirror.min.css',
  'https://cdn.jsdelivr.net/npm/codemirror@5.65.16/addon/hint/show-hint.min.css',
  'https://cdn.jsdelivr.net/npm/codemirror@5.65.16/addon/dialog/dialog.min.css',
  'https://cdn.jsdelivr.net/npm/lucide@0.469.0/dist/umd/lucide.min.js',
  'https://cdn.jsdelivr.net/npm/katex@0.16.11/dist/katex.min.js',
  'https://cdn.jsdelivr.net/npm/katex@0.16.11/dist/contrib/auto-render.min.js',
  'https://cdn.jsdelivr.net/npm/codemirror@5.65.16/lib/codemirror.min.js',
  'https://cdn.jsdelivr.net/npm/codemirror@5.65.16/mode/stex/stex.min.js',
  'https://cdn.jsdelivr.net/npm/codemirror@5.65.16/addon/edit/matchbrackets.min.js',
  'https://cdn.jsdelivr.net/npm/codemirror@5.65.16/addon/edit/closebrackets.min.js',
  'https://cdn.jsdelivr.net/npm/codemirror@5.65.16/addon/selection/active-line.min.js',
  'https://cdn.jsdelivr.net/npm/codemirror@5.65.16/addon/hint/show-hint.min.js',
  'https://cdn.jsdelivr.net/npm/codemirror@5.65.16/addon/dialog/dialog.min.js',
  'https://cdn.jsdelivr.net/npm/codemirror@5.65.16/addon/search/searchcursor.min.js',
  'https://cdn.jsdelivr.net/npm/codemirror@5.65.16/addon/search/search.min.js',
  'https://cdn.jsdelivr.net/npm/jspdf@2.5.2/dist/jspdf.umd.min.js',
  'https://cdn.jsdelivr.net/npm/mathjax@3.2.2/es5/tex-svg.js',
  'https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=JetBrains+Mono:wght@400;500;600&display=swap'
];

function put(request, response) {
  if (!response) return;
  if (!(response.ok || response.type === 'opaque')) return;
  const copy = response.clone();
  caches.open(CACHE).then((cache) => cache.put(request, copy)).catch(() => {});
}

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE)
      .then(async (cache) => {
        await cache.addAll(CORE);
        await Promise.allSettled(CDN.map((url) => cache.add(url)));
      })
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((key) => key !== CACHE).map((key) => caches.delete(key))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const request = event.request;
  if (request.method !== 'GET') return;

  const url = new URL(request.url);
  const sameOrigin = url.origin === self.location.origin;

  /* Files of this app: ask the network first, so a new build shows at once.
     The saved copy answers only when the network is not there (offline). */
  if (sameOrigin) {
    event.respondWith(
      fetch(request, { cache: 'no-cache' })
        .then((response) => {
          if (response && response.ok) {
            const key = request.mode === 'navigate' ? './index.html' : request;
            put(key, response);
          }
          return response;
        })
        .catch(() => caches.match(request)
          .then((cached) => cached || caches.match('./index.html'))
          .then((cached) => cached || Response.error()))
    );
    return;
  }

  /* Other sites (the CDN engines and fonts): the saved copy first. */
  const runtimeCdn = /(^|\.)jsdelivr\.net$/.test(url.hostname) ||
    /(^|\.)googleapis\.com$/.test(url.hostname) ||
    /(^|\.)gstatic\.com$/.test(url.hostname);
  if (!runtimeCdn) return;

  event.respondWith(
    caches.match(request).then((cached) => {
      if (cached) return cached;
      return fetch(request).then((response) => {
        put(request, response);
        return response;
      });
    })
  );
});
