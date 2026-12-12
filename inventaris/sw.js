const CACHE_NAME = 'hakuye-inventory-v1';
const ASSETS = [
  '/app/inventaris/',
  '/app/inventaris/index.html',
  '/app/inventaris/manifest.json',
  '/app/inventaris/icon.png'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS))
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(self.clients.claim());
});

self.addEventListener('fetch', (event) => {
  event.respondWith(
    fetch(event.request).catch(() => caches.match(event.request))
  );
});
