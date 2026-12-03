const cacheName = "stVALVe-Aim-0.0.52";
const contentToCache = [
    "Build/e4bcea4fc992641ff4b3f5ca79ccc923.loader.js",
    "Build/b504ed90d6e462e94afe9b2d0a61fbc7.framework.js.unityweb",
    "Build/47bdbf0efe13187d9cbecbb212f8043d.data.unityweb",
    "Build/f3a4b9ef55fe4e67de0f4f786a0bf6a4.wasm.unityweb",
    "TemplateData/style.css"

];

self.addEventListener('install', function (e) {
    console.log('[Service Worker] Install');

    e.waitUntil((async function () {
      const cache = await caches.open(cacheName);
      console.log('[Service Worker] Caching all: app shell and content');
      await cache.addAll(contentToCache);
    })());
});

self.addEventListener('fetch', function (e) {
    e.respondWith((async function () {
      let response = await caches.match(e.request);
      console.log(`[Service Worker] Fetching resource: ${e.request.url}`);
      if (response) { return response; }

      response = await fetch(e.request);
      const cache = await caches.open(cacheName);
      console.log(`[Service Worker] Caching new resource: ${e.request.url}`);
      cache.put(e.request, response.clone());
      return response;
    })());
});
