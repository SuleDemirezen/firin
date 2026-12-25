// İnternet yokken de çalışsın diye dosyaları telefonda saklar.
const C = "firin-3", DOSYA = ["./", "index.html", "veri.js", "resimler.js", "esitle.js", "uygulama.js", "manifest.json", "icon-192.png", "icon-512.png"];
self.addEventListener("install", e => { self.skipWaiting(); e.waitUntil(caches.open(C).then(c => c.addAll(DOSYA))); });
self.addEventListener("activate", e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x.startsWith("firin-") && x !== C).map(x => caches.delete(x)))).then(() => self.clients.claim())));
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET") return;
  const u = new URL(e.request.url), font = /^fonts\.(googleapis|gstatic)\.com$/.test(u.hostname);
  if (!font && u.origin !== location.origin) return;
  e.respondWith((async () => {
    const c = await caches.open(C), eski = await c.match(e.request, { ignoreSearch: !font });
    if (font && eski) return eski;
    const ag = fetch(e.request, font ? {} : { cache: "no-cache" }).then(r => { if (r.ok) c.put(e.request, r.clone()); return r; });
    if (!eski) return ag;
    ag.catch(() => {});
    // Yavaş bağlantıda bekletme: 2,5 saniye sonra saklanan sürümü aç
    return Promise.race([ag, new Promise((_, n) => setTimeout(n, 2500))]).then(r => r.ok ? r : eski).catch(() => eski);
  })());
});
