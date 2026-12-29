// Offline: keep the app shell; always try the network first.
const C = 'uni-v2';
self.addEventListener('install', e => { self.skipWaiting(); e.waitUntil(caches.open(C).then(c => c.addAll(['./', './index.html', './qrcode.js', './fonts/bebas-neue-latin-400-normal.woff2', './fonts/nunito-latin-wght-normal.woff2', './icons/icon-180.png']).catch(() => {}))); });
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.pathname.endsWith('.json') || e.request.headers.get('accept') === 'text/event-stream') return;
  const cacheable = u.origin === location.origin || /fonts\.(googleapis|gstatic)\.com|unpkg\.com|tile\.openstreetmap\.org/.test(u.host);
  if (!cacheable) return;
  e.respondWith(fetch(e.request).then(r => { if (r.ok || r.type === 'opaque') { const cl = r.clone(); caches.open(C).then(c => c.put(e.request, cl)); } return r; })
    .catch(() => caches.match(e.request, { ignoreSearch: u.origin === location.origin })));
});
