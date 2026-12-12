
importScripts('./station-icons.js');

const CACHE = 'ceska-radia-1.9.4';
const path = name => new URL(name, self.registration.scope).href;
const shell = ['./','./index.html','./manifest.webmanifest','./radio-icon-192.png','./radio-icon-512.png','./radio-icon-apple.png','./radio-icon-maskable.png','./station-icons.js','./station-artwork.json','./season-spring.jpg','./season-summer.jpg','./season-autumn.jpg','./season-winter.jpg','./season-christmas.jpg','./season-newyear.jpg',...Object.values(stationIcons)];
const shellUrls = new Set(shell.map(path));
const newArtwork = path('./assets/station-icons/');
const artworkManifest = path('./station-artwork.json');

self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(shell.map(name => new Request(path(name), {cache:'reload'})))).then(() => self.skipWaiting()));
});
self.addEventListener('activate', event => {
  event.waitUntil(caches.keys().then(keys => Promise.all(
    keys.filter(key => key.startsWith('ceska-radia-') && key !== CACHE).map(key => caches.delete(key))
  )).then(() => self.clients.claim()));
});
async function fetchAndRemember(request) {
  const response = await fetch(request);
  if (response.ok) {
    const cache = await caches.open(CACHE);
    await cache.put(request, response.clone());
  }
  return response;
}
self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET' || new URL(request.url).origin !== self.location.origin ||
      request.destination === 'audio' || request.headers.has('range')) return;

  if (request.mode === 'navigate') {
    event.respondWith(fetch(request, {cache:'no-cache'}).catch(() => caches.match(path('./index.html'))));
  } else if (request.url === artworkManifest) {
    event.respondWith(fetchAndRemember(request).catch(() => caches.match(request)));
  } else if (request.url.startsWith(newArtwork)) {
    event.respondWith(caches.match(request).then(cached => cached || fetchAndRemember(request)));
  } else if (shellUrls.has(request.url)) {
    event.respondWith(caches.match(request).then(cached => cached || fetch(request)));
  }
});

