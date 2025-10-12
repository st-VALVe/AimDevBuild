const cacheName = "stVALVe-Aim-0.0.51";
const contentToCache = [
    "Build/586a1595b97d1041e0aebf9dfa4b0a3b.loader.js",
    "Build/3860e85ad607c8dab1a691e6f3a05a2f.framework.js",
    "Build/b7804cc3f6c0ac25d78da9d2c2662abf.data",
    "Build/36f8f8b002903c136705119a42bad6b2.wasm",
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
