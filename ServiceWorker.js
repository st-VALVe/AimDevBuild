const cacheName = "stVALVe-Aim-0.0.52";
const contentToCache = [
    "Build/0ac7cfe19309be2e6e2015b741b36ae7.loader.js",
    "Build/120d5974a6e435ba02617a7e16ed8b7e.framework.js",
    "Build/9d4a986b1a1d2d3e76c506fcfa127a87.data",
    "Build/4148868a62ee78345d756bc88a0d08eb.wasm",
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
