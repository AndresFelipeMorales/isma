/* IsmaCookies – modo sin conexión.
   La app abre aunque no haya internet. Si hay internet, siempre trae la versión más nueva. */
const CACHE = 'isma-app-v1';
const BASICOS = ['./app.html', './app.webmanifest?v=3', './icono-192.png', './icono-512.png', './logo.jpg'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => Promise.all(BASICOS.map(u => c.add(u).catch(() => null)))).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('isma-app-') && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});

// Intenta internet, pero si tarda más de "ms" usa la copia guardada
function conTiempo(req, ms) {
  return new Promise((ok, mal) => {
    const t = setTimeout(() => mal(new Error('lento')), ms);
    fetch(req).then(r => { clearTimeout(t); ok(r); }, err => { clearTimeout(t); mal(err); });
  });
}

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  const esApp = req.mode === 'navigate' || url.pathname.endsWith('/app.html');

  if (esApp) {
    // La app: primero internet (versión nueva), si falla o tarda, la guardada
    e.respondWith(
      conTiempo(req, 4000).then(r => {
        if (r && r.ok) { const cp = r.clone(); caches.open(CACHE).then(c => c.put('./app.html', cp)); }
        return r;
      }).catch(() => caches.match('./app.html'))
    );
    return;
  }

  // Imágenes, íconos y letras: la copia guardada al instante, y se actualiza por detrás
  e.respondWith(
    caches.match(req).then(guardada => {
      const red = conTiempo(req, 6000).then(r => {
        if (r && (r.ok || r.type === 'opaque')) { const cp = r.clone(); caches.open(CACHE).then(c => c.put(req, cp)); }
        return r;
      }).catch(() => guardada);
      return guardada || red;
    })
  );
});
