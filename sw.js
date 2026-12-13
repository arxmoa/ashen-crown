const CACHE_NAME = 'ashen-crown-v3.0.0';
const CORE_ASSETS = [
  './',
  './index.html',
  './manifest.webmanifest',
  './assets/icon.svg',
  './styles/tokens.css',
  './styles/layout.css',
  './styles/artwork.css',
  './styles/battle.css',
  './styles/story.css',
  './src/main.js',
  './src/core/rng.js',
  './src/core/run-state.js',
  './src/core/narrative.js',
  './src/battle/engine.js',
  './src/data/origins.js',
  './src/data/classes.js',
  './src/data/heroines.js',
  './src/data/cards.js',
  './src/data/relics.js',
  './src/data/enemies.js',
  './src/data/events.js',
  './src/platform/storage.js',
  './src/platform/audio.js',
  './src/ui/ambient-canvas.js',
  './src/ui/artwork.js',
  './src/ui/app-view.js'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(CORE_ASSETS))
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys
          .filter((key) => key !== CACHE_NAME)
          .map((key) => caches.delete(key))
      )
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  event.respondWith(
    caches.match(event.request).then((cached) => {
      if (cached) return cached;
      return fetch(event.request)
        .then((response) => {
          if (!response || response.status !== 200 || response.type !== 'basic') {
            return response;
          }
          const copy = response.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(event.request, copy));
          return response;
        })
        .catch(() => caches.match('./index.html'));
    })
  );
});
