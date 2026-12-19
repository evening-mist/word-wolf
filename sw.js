// オフライン対応。一式を端末に保存し、電波がなくても開けるようにする。
// ファイルを更新したら VERSION を変える(古い保存分が入れ替わる)。
const VERSION = "v1";
const CACHE = "wordwolf-" + VERSION;
const FILES = [
  "./", "index.html", "manifest.webmanifest",
  "icons/icon.svg", "icons/icon-192.png", "icons/icon-512.png",
  "icons/icon-maskable-512.png", "icons/apple-touch-icon.png",
  "fonts/DelaGothicOne-Regular.woff2", "fonts/ZenKakuGothicNew-Medium.woff2",
  "fonts/ZenKakuGothicNew-Bold.woff2", "fonts/ZenKakuGothicNew-Black.woff2"
];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k.startsWith("wordwolf-") && k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});
self.addEventListener("fetch", e => {
  const req = e.request;
  if (req.method !== "GET" || new URL(req.url).origin !== location.origin) return;
  if (req.mode === "navigate") {
    // ページ本体: つながるときは最新を取り、保存分も更新する。つながらなければ保存分。
    e.respondWith(
      fetch(req).then(res => {
        if (res.ok) { const copy = res.clone(); caches.open(CACHE).then(c => c.put("index.html", copy)); }
        return res;
      }).catch(() => caches.match("index.html"))
    );
    return;
  }
  // そのほか: 保存分を優先。
  e.respondWith(caches.match(req).then(hit => hit || fetch(req)));
});
