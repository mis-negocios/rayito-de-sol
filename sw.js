/* Rayito de Sol — service worker mínimo y seguro (v95).
   No guarda nada en caché: cada petición pasa directo a la red,
   para no servir nunca una versión vieja de la página. */
self.addEventListener('install', function (e) { self.skipWaiting(); });
self.addEventListener('activate', function (e) { e.waitUntil(self.clients.claim()); });
self.addEventListener('fetch', function (e) { e.respondWith(fetch(e.request)); });
