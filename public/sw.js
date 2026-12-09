// Forge App Service Worker
const CACHE_NAME = 'forge-app-v5';
const STATIC_ASSETS = [
  '/',
  '/index.html',
  '/icon-72x72.png',
  '/icon-96x96.png',
  '/icon-128x128.png',
  '/icon-144x144.png',
  '/icon-152x152.png',
  '/icon-192x192.png',
  '/icon-384x384.png',
  '/icon-512x512.png',
  '/icon.svg',
];

// Install event - cache static assets
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches
      .open(CACHE_NAME)
      .then((cache) => {
        console.log('Caching static assets');
        return cache.addAll(STATIC_ASSETS);
      })
      .catch((error) => {
        console.log('Cache failed:', error);
      }),
  );
  // Skip waiting to activate immediately
  self.skipWaiting();
});

// Activate event - clean up old caches
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((cacheNames) => {
      return Promise.all(
        cacheNames.map((cacheName) => {
          if (cacheName !== CACHE_NAME) {
            console.log('Deleting old cache:', cacheName);
            return caches.delete(cacheName);
          }
        }),
      );
    }),
  );
  // Take control immediately
  self.clients.claim();
});

// Media and icons never change under the same name, so serve them from cache first
const isImmutableAsset = (url) =>
  url.pathname.startsWith('/media/') || /^\/icon[-.]/.test(url.pathname);

const cacheResponse = (request, response) => {
  if (response.status === 200) {
    const responseClone = response.clone();
    caches.open(CACHE_NAME).then((cache) => cache.put(request, responseClone));
  }
  return response;
};

// Fetch event - network first so pages and code updates show up, cache as offline fallback
self.addEventListener('fetch', (event) => {
  const url = new URL(event.request.url);
  if (event.request.method !== 'GET' || url.origin !== self.location.origin) return;

  if (isImmutableAsset(url)) {
    event.respondWith(
      caches
        .match(event.request)
        .then(
          (cached) =>
            cached ??
            fetch(event.request).then((response) => cacheResponse(event.request, response)),
        ),
    );
    return;
  }

  event.respondWith(
    fetch(event.request)
      .then((response) => cacheResponse(event.request, response))
      .catch(() => caches.match(event.request)),
  );
});
