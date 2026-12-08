const BUILD_TIMESTAMP = '2026-12-07T10:35Z';
const CACHE_NAME = `vidya-steam-${BUILD_TIMESTAMP}`;

// Assets to pre-cache on install (all verified to exist on disk)
const PRECACHE_ASSETS = [
  './',
  './index.html',
  './style.css',
  './css/about.css',
  './css/home.css',
  './css/projects.css',
  './css/sessions.css',
  './css/whiteboard.css',
  './js/about.js',
  './js/home.js',
  './js/main.js',
  './js/projects.js',
  './js/routing.js',
  './js/session.js',
  './js/state.js',
  './js/whiteboard.js',
  './js/avr-flasher.js',
  './pages/about.html',
  './pages/home.html',
  './pages/project-detail.html',
  './pages/projects.html',
  './pages/session-detail.html',
  './pages/sessions.html',
  './pages/iti-detail.html',
  './pages/whiteboard.html',
  './pages/offline.html',
  './data/site.json',
  './data/levels.json',
  './data/iti_curriculum.json',
  './data/master_curriculum.json',
  './projects/datafolder/compiled_projects.json',
  './manifest.json',
  './icons/icon.svg',
  './icons/favicon.ico',
  './icons/vidya-logo.png',
  './icons/icon-192.png',
  './icons/icon-512.png',
  'https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@500;600;700;800&family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@500;600&display=swap'
];

// Install event: Pre-cache static assets
globalThis.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => {
        console.log('[SW] Pre-caching static assets into', CACHE_NAME);
        const requests = PRECACHE_ASSETS.map(url => new Request(url, { cache: 'no-cache' }));
        return cache.addAll(requests);
      })
      .then(() => globalThis.skipWaiting())
      .catch(err => console.warn('[SW] Install cache error:', err))
  );
});

// Activate event: Clean up old caches
globalThis.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(cacheNames => {
      return Promise.all(
        cacheNames.map(cacheName => {
          if (cacheName !== CACHE_NAME) {
            console.log('[SW] Deleting old cache:', cacheName);
            return caches.delete(cacheName);
          }
        })
      );
    }).then(() => globalThis.clients.claim())
  );
});

// Fetch event: Network first for dynamic updates, Cache fallback for offline
globalThis.addEventListener('fetch', event => {
  const requestUrl = new URL(event.request.url);

  // 1. Bypass cache for external APIs/Firebase/Google scripts
  if (
    requestUrl.hostname.includes('firebaseio.com') ||
    requestUrl.hostname.includes('script.google.com') ||
    requestUrl.pathname.includes('/api/')
  ) {
    if (!requestUrl.hostname.includes('fonts.googleapis.com') && !requestUrl.hostname.includes('fonts.gstatic.com')) {
       return; 
    }
  }

  // 2. Network-First Strategy for local assets
  event.respondWith(
    (async () => {
      try {
        let fetchUrl = event.request.url;
        if (requestUrl.origin === globalThis.location.origin && event.request.method === 'GET') {
          const separator = fetchUrl.includes('?') ? '&' : '?';
          fetchUrl = `${fetchUrl}${separator}swcb=${Date.now()}`;
        }

        const networkResponse = await fetch(fetchUrl);

        // SPA fallback: if navigation returns 404, serve index.html for client router
        if (!networkResponse.ok && event.request.mode === 'navigate') {
          const cachedIndex = await caches.match('./index.html');
          if (cachedIndex) return cachedIndex;
        }

        // Cache successful GET responses
        if (networkResponse?.status === 200 && event.request.method === 'GET') {
          const cache = await caches.open(CACHE_NAME);
          cache.put(event.request, networkResponse.clone());
        }
        return networkResponse;
      } catch (error) {
        // Network failed (offline), fallback to cache
        const cachedResponse = await caches.match(event.request);
        if (cachedResponse) {
          return cachedResponse;
        }
        if (event.request.mode === 'navigate') {
          const cachedIndex = await caches.match('./index.html');
          if (cachedIndex) return cachedIndex;
          return caches.match('./pages/offline.html');
        }
      }
    })()
  );
});
