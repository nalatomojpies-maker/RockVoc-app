/*
 * RockVoc – service worker potrzebny do instalacji jako aplikacja (Windows, Android).
 * Zasada „najpierw sieć”: zawsze wczytuje najnowszą wersję z serwera,
 * a zapisanej kopii używa tylko wtedy, gdy nie ma internetu.
 */
const CACHE_NAME = 'rockvoc-offline-v1';

self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (event) => event.waitUntil(self.clients.claim()));

/** Klucz kopii bez parametrów (?v=…, ?nocache=…), żeby nie gromadzić wielu kopii tej samej strony */
function cacheKey(url) {
  const key = new URL(url);
  key.search = '';
  return key.href;
}

self.addEventListener('fetch', (event) => {
  const request = event.request;
  if (request.method !== 'GET' || new URL(request.url).origin !== self.location.origin) return;
  event.respondWith(
    fetch(request)
      .then((response) => {
        if (response.ok) {
          const copy = response.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(cacheKey(request.url), copy));
        }
        return response;
      })
      .catch(() => caches.match(cacheKey(request.url)).then((cached) => cached || Response.error())),
  );
});
