const CACHE_NAME = "cpghs-torch-id-offline-v2";

const CORE_ASSETS = [
  "./",
  "./index.html",
  "./styles.css",
  "./manifest.json",
  "./cpghs-logo.png",
  "https://cdn.tailwindcss.com",
  "https://cdn.jsdelivr.net/npm/face-api.js@0.22.2/dist/face-api.min.js",
  "https://cdn.jsdelivr.net/npm/jsqr@1.4.0/dist/jsQR.min.js",
  "https://cdnjs.cloudflare.com/ajax/libs/qrcodejs/1.0.0/qrcode.min.js",
  "https://justadudewhohacks.github.io/face-api.js/models/tiny_face_detector_model-weights_manifest.json",
  "https://justadudewhohacks.github.io/face-api.js/models/tiny_face_detector_model-shard1",
  "https://justadudewhohacks.github.io/face-api.js/models/face_landmark_68_model-weights_manifest.json",
  "https://justadudewhohacks.github.io/face-api.js/models/face_landmark_68_model-shard1",
  "https://justadudewhohacks.github.io/face-api.js/models/face_recognition_model-weights_manifest.json",
  "https://justadudewhohacks.github.io/face-api.js/models/face_recognition_model-shard1",
  "https://justadudewhohacks.github.io/face-api.js/models/face_recognition_model-shard2"
];

self.addEventListener("install", (event) => {
  self.skipWaiting();
  event.waitUntil(
    caches.open(CACHE_NAME).then(async (cache) => {
      for (const url of CORE_ASSETS) {
        try {
          await cache.add(url);
        } catch (err) {
          console.warn("Pre-cache skipped for:", url);
        }
      }
    })
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    )
  );
  self.clients.claim();
});

// Cache-First strategy for static/AI assets; Network-Only for Google Apps Script API
self.addEventListener("fetch", (event) => {
  const url = event.request.url;
  if (url.includes("script.google.com") || event.request.method !== "GET") {
    return; // Let app handle API requests & offline queuing directly
  }

  event.respondWith(
    caches.match(event.request).then((cachedResponse) => {
      if (cachedResponse) return cachedResponse;
      return fetch(event.request)
        .then((networkResponse) => {
          if (networkResponse && networkResponse.status === 200) {
            const clone = networkResponse.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(event.request, clone));
          }
          return networkResponse;
        })
        .catch(() => {
          if (event.request.mode === "navigate") {
            return caches.match("./index.html");
          }
        });
    })
  );
});
