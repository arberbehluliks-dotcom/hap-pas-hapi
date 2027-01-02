// Ruan skeletin e app-it që të hapet edhe pa internet. Të dhënat shkojnë gjithmonë në databazë.
const CACHE = 'hph-v64';
const FOTO = 'hph-foto'; // fotot dhe klipet mbeten në pajisje edhe kur del version i ri
const SHELL = ['./', 'index.html', 'app.css', 'pamja.css', 'fonts/andika-400.woff2', 'fonts/andika-700.woff2', 'app.js', 'data.js', 'foto/foto.js', 'film/film.js', 'mosha.js', 'programi.js', 'libri.js', 'ngjyros.js', 'voice.js', 'frazat.json', 'config.js', 'i18n.js', 'i18n-fjalori.js', 'icon.svg', 'manifest.webmanifest', 'politika.html', 'politika-en.html', 'politika-de.html', 'kushtet.html', 'kushtet-en.html', 'kushtet-de.html', 'rreth.html', 'rreth-en.html', 'rreth-de.html', 'kthimi.html', 'kthimi-en.html', 'kthimi-de.html'];
self.addEventListener('install', (e) => { e.waitUntil(caches.open(CACHE).then((c) => c.addAll(SHELL)).then(() => self.skipWaiting())); });
self.addEventListener('activate', (e) => { e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== CACHE && k !== FOTO).map((k) => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', (e) => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  // Foto e klipe: del menjëherë kopja e pajisjes, ndërsa kopja e re merret në sfond
  if (/\/(foto|film)\/[^/]+\.webp$/.test(u.pathname)) {
    e.respondWith(caches.open(FOTO).then((c) => c.match(e.request).then((old) => {
      const net = fetch(e.request).then((r) => { if (r.ok) c.put(e.request, r.clone()); return r; });
      if (old) { e.waitUntil(net.catch(() => {})); return old; }
      return net;
    })));
    return;
  }
  // Rrjeti së pari, kopja e ruajtur kur s'ka internet
  e.respondWith(fetch(e.request).then((r) => { const copy = r.clone(); caches.open(CACHE).then((c) => c.put(e.request, copy)); return r; }).catch(() => caches.match(e.request).then((r) => r || caches.match('index.html'))));
});
