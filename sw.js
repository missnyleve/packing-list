const CACHE_NAME = 'packing-list-v1';

self.addEventListener('install', (e) => {
  self.skipWaiting();
});

self.addEventListener('activate', (e) => {
  e.waitUntil(self.clients.claim());
});

self.addEventListener('fetch', (e) => {
  // Network-first so you always get fresh updates when online
  e.respondWith(
    fetch(e.request).catch(() => caches.match(e.request))
  );
});