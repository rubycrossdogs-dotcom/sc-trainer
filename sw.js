// オフライン版の Service Worker：アプリの全ファイルを端末に保存し、電波がなくても開けるようにする
const V = 'sc-a2-45ee5ad62ee1';
const FILES = ["./", "index.html", "manifest.webmanifest", "R04A-22-flow.png", "R05A-17-net.png", "R06H-24-a.png", "R06H-24-e.png", "R06H-24-i.png", "R06H-24-u.png", "applied.json", "exams.json", "icon-b-192.png", "icon-b-512.png", "maskable-b-512.png", "questions.json"];
self.addEventListener('install', e => { e.waitUntil(caches.open(V).then(c => c.addAll(FILES))); });
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('sc-a2-') && k !== V).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('message', e => { if (e.data === 'skip') self.skipWaiting(); });
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  // 同じサイトの pm/ には、午後演習のオフライン版（別のアプリ）がある。そちらは自分の Service Worker が扱うので、ここでは触らない
  if (url.origin === self.location.origin && url.pathname.startsWith(new URL('pm/', self.registration.scope).pathname)) return;
  if (url.origin === self.location.origin) {
    e.respondWith(caches.open(V).then(c => c.match(req, {ignoreSearch: true}).then(hit => hit || (req.mode === 'navigate' ? c.match('./') : null)).then(hit => hit || fetch(req))));
  } else if (url.hostname === 'fonts.googleapis.com' || url.hostname === 'fonts.gstatic.com') {
    e.respondWith(caches.open('sc-a2-fonts').then(async c => {
      const hit = await c.match(req);
      if (hit) return hit;
      try { const res = await fetch(req); if (res.ok) c.put(req, res.clone()); return res; }
      catch (err) { return Response.error(); }
    }));
  }
});
