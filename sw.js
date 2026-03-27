// PACEX 2026 · Service Worker
const CACHE = 'pacex-pwa-v1';
const SHELL = ['./', './manifest.json', './icon-192.png', './icon-512.png'];

// Instalar: cachear el shell de la PWA
self.addEventListener('install', e => {
  e.waitUntil(
    caches.open(CACHE).then(c => c.addAll(SHELL))
  );
  self.skipWaiting();
});

// Activar: limpiar caches viejos
self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys().then(keys =>
      Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))
    )
  );
  self.clients.claim();
});

// Fetch: cache-first para el shell, network-first para la app de GAS
self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);

  // Si es el shell local → cache first
  if (url.origin === self.location.origin) {
    e.respondWith(
      caches.match(e.request).then(cached => cached || fetch(e.request))
    );
    return;
  }

  // Si es Google Apps Script → siempre red (datos en vivo)
  // Solo dejamos pasar sin interceptar
});
