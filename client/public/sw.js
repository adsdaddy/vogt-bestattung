// Service Worker for VOGT Bestattungen
// Cache-first strategy for CDN images and static assets
// Network-first for API calls and HTML pages

const CACHE_VERSION = 'vogt-v1';

// Critical CDN assets to pre-cache on install
const CRITICAL_ASSETS = [
  // LCP hero image
  'https://d2xsxph8kpxj0f.cloudfront.net/310519663451841155/V2n7PhE4HHx92aTiXbF8Ev/leonie-portrait-hq_c2dcb1d8.webp',
];

// Install: pre-cache critical assets
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_VERSION).then((cache) => {
      return cache.addAll(CRITICAL_ASSETS).catch(() => {
        // Fail silently — asset may not be available yet
      });
    })
  );
  self.skipWaiting();
});

// Activate: clean up old cache versions
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((cacheNames) => {
      return Promise.all(
        cacheNames
          .filter((name) => name !== CACHE_VERSION)
          .map((name) => caches.delete(name))
      );
    })
  );
  self.clients.claim();
});

self.addEventListener('fetch', (event) => {
  const { request } = event;
  const url = new URL(request.url);

  // Skip non-GET requests
  if (request.method !== 'GET') return;

  // Skip browser extension requests
  if (!url.protocol.startsWith('http')) return;

  // STRATEGY 1: Cache-first for CDN images (cloudfront.net)
  // These are immutable — content-addressed URLs never change
  if (url.hostname.includes('cloudfront.net') || url.hostname.includes('d2xsxph8kpxj0f')) {
    event.respondWith(
      caches.match(request).then((cached) => {
        if (cached) return cached;
        return fetch(request).then((response) => {
          if (response && response.status === 200) {
            const clone = response.clone();
            caches.open(CACHE_VERSION).then((cache) => cache.put(request, clone));
          }
          return response;
        }).catch(() => new Response('Image not available', { status: 404 }));
      })
    );
    return;
  }

  // STRATEGY 2: Cache-first for Google Fonts (immutable)
  if (url.hostname.includes('fonts.gstatic.com')) {
    event.respondWith(
      caches.match(request).then((cached) => {
        if (cached) return cached;
        return fetch(request).then((response) => {
          if (response && response.status === 200) {
            const clone = response.clone();
            caches.open(CACHE_VERSION).then((cache) => cache.put(request, clone));
          }
          return response;
        });
      })
    );
    return;
  }

  // STRATEGY 3: Stale-while-revalidate for Google Fonts CSS
  if (url.hostname.includes('fonts.googleapis.com')) {
    event.respondWith(
      caches.open(CACHE_VERSION).then((cache) => {
        return cache.match(request).then((cached) => {
          const fetchPromise = fetch(request).then((response) => {
            if (response && response.status === 200) {
              cache.put(request, response.clone());
            }
            return response;
          });
          return cached || fetchPromise;
        });
      })
    );
    return;
  }

  // STRATEGY 4: Network-first for API calls (never cache)
  if (url.pathname.startsWith('/api/')) {
    event.respondWith(
      fetch(request).catch(() => {
        return caches.match(request).then((cached) => {
          return cached || new Response('Offline', { status: 503 });
        });
      })
    );
    return;
  }

  // STRATEGY 5: Cache-first for other images on this origin
  if (request.destination === 'image') {
    event.respondWith(
      caches.match(request).then((cached) => {
        return cached || fetch(request).then((response) => {
          if (response && response.status === 200) {
            const clone = response.clone();
            caches.open(CACHE_VERSION).then((cache) => cache.put(request, clone));
          }
          return response;
        }).catch(() => new Response('Image not available', { status: 404 }));
      })
    );
    return;
  }

  // STRATEGY 6: Network-first for everything else (HTML, JS, CSS)
  event.respondWith(
    fetch(request)
      .then((response) => response)
      .catch(() => {
        return caches.match(request).then((cached) => {
          return cached || new Response('Offline', { status: 503 });
        });
      })
  );
});
