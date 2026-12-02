/* Eenvoudige offline-cache voor Run Coach. Verhoog CACHE bij elke update. */
const CACHE = "bartlopen-runcoach-template-interval-uitleg-1-p2-u2-m2-bugfix-schuifmelding-opslag-aftel-koppen-rec-smal-datum-wk-kop-tr-d6-ct-ct2-ct3-ct4-r3";
const ASSETS = [
  "./",
  "./index.html",
  "./styles.css?v=d6-ct-ct2-ct3-ct4", "./decor.svg",
  "./app.js?v=5-c2-c3-p2-u2-m2-bugfix-schuifmelding-opslag-aftel-koppen-rec-smal-datum-wk-kop-tr-ct",
  "./gevoel.css?v=gv2",
  "./gevoel.js?v=gv2",
  "./weekrapport.css?v=wr1",
  "./weekrapport.js?v=wr1",
  "./stemcoach.css?v=sc1",
  "./stemcoach.js?v=sc1",
  "./coach.jpg",
  "./coach-logo.png",
  "./bartlopen-runcoach.png",
  "./icon-192.png",
  "./icon-512.png",
  "./apple-touch-icon.png",
  "./manifest.json",
];

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(ASSETS)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (e) => {
  if (e.request.method !== "GET") return;
  e.respondWith(
    caches.match(e.request).then((hit) =>
      hit || fetch(e.request).then((res) => {
        const copy = res.clone();
        caches.open(CACHE).then((c) => c.put(e.request, copy)).catch(() => {});
        return res;
      }).catch(() => caches.match("./index.html"))
    )
  );
});
