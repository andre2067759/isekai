const CACHE_NAME = "eclissi-shell-v4";
const APP_FILES = [
  "./",
  "./index.html",
  "./save.js",
  "./style.css",
  "./game.js",
  "./campaign.js",
  "./dungeons.js",
  "./worldmaps.js",
  "./story.js",
  "./items.js",
  "./pwa.js",
  "./manifest.webmanifest",
  "./assets/eclissi-icon.svg",
  "./assets/eclissi-icon-192.png",
  "./assets/eclissi-icon-512.png"
];

self.addEventListener("install", event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => cache.addAll(APP_FILES))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(key => key.startsWith("eclissi-") && key !== CACHE_NAME).map(key => caches.delete(key))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", event => {
  const request = event.request;
  if (request.method !== "GET") return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;

  if (request.mode === "navigate") {
    event.respondWith(
      fetch(request).then(response => {
        if (response.ok) {
          const copy = response.clone();
          caches.open(CACHE_NAME).then(cache => cache.put(request, copy));
        }
        return response;
      }).catch(async () => {
        return (await caches.match(request)) ||
          (await caches.match(new URL("./index.html", self.registration.scope).href));
      })
    );
    return;
  }

  event.respondWith((async () => {
    const cached = await caches.match(request);
    const isCode = ["script", "style"].includes(request.destination);
    if (cached && !isCode) return cached;
    try {
      const response = await fetch(request);
      if (response.ok && response.type === "basic") {
        const cache = await caches.open(CACHE_NAME);
        cache.put(request, response.clone());
      }
      return response;
    } catch (error) {
      if (cached) return cached;
      throw error;
    }
  })());
});