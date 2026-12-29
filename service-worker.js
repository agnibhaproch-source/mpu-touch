const CACHE_NAME = "mpu-touch-v1";
const APP_FILES = [
  "./index.html",
  "./styles.css",
  "./app.js",
  "./manifest.webmanifest",
  "./assets/apple-touch-icon.png",
  "./assets/icon-192.png",
  "./assets/icon-512.png",
  "./assets/announce.png",
  "./assets/assignment.png",
  "./assets/attendance.png",
  "./assets/calendar.png",
  "./assets/edu.png",
  "./assets/events.png",
  "./assets/exam.png",
  "./assets/fee.png",
  "./assets/results.png",
  "./assets/menu-attendance.png",
  "./assets/menu-book.png",
  "./assets/menu-doctor.png",
  "./assets/menu-document.png",
  "./assets/menu-event.png",
  "./assets/menu-marks.png",
  "./assets/menu-mess-food.png",
  "./assets/menu-mess-meal.png",
  "./assets/menu-password.png",
  "./assets/menu-placement.png",
  "./assets/menu-transport.png",
  "./assets/nav-dashboard.png",
  "./assets/nav-happenings.png",
  "./assets/nav-marks.png",
  "./assets/nav-rms.png"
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
      .then(keys => Promise.all(keys
        .filter(key => key.startsWith("mpu-touch-") && key !== CACHE_NAME)
        .map(key => caches.delete(key))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", event => {
  const request = event.request;
  if (request.method !== "GET" || new URL(request.url).origin !== self.location.origin) return;

  event.respondWith(
    caches.match(request).then(cached => cached || fetch(request).catch(() => {
      if (request.mode === "navigate") return caches.match("./index.html");
      return Response.error();
    }))
  );
});
