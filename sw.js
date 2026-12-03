/* Service worker PTI: halaman & aset disimpan agar aplikasi tetap terbuka tanpa sinyal.
   Data (Apps Script) tidak disimpan di sini; aplikasi menyimpan data terakhir di localStorage. */
const CACHE = 'pti-20261203-2b8e321';
const ASET = ['./', 'index.html', 'logo-pti.png', 'ikon-192.png', 'ikon-512.png', 'manifest.webmanifest',
  'font/jakarta-400.woff2', 'font/jakarta-600.woff2', 'font/jakarta-700.woff2', 'font/jakarta-800.woff2'];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(ASET)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x !== CACHE).map(x => caches.delete(x)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  if (e.request.mode === 'navigate' || u.pathname.endsWith('/') || u.pathname.endsWith('index.html')) {
    e.respondWith(fetch(u.href, { cache: 'no-cache', credentials: 'same-origin' }).then(r => { if (r.ok) { const c = r.clone(); caches.open(CACHE).then(x => x.put('index.html', c)); } return r; }).catch(() => caches.match('index.html')));
    return;
  }
  e.respondWith(caches.match(e.request).then(r => r || fetch(e.request).then(res => { if (res.ok) { const c = res.clone(); caches.open(CACHE).then(x => x.put(e.request, c)); } return res; })));
});
