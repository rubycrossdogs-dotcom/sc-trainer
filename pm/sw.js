// SC午後演習（オフライン版）の Service Worker：アプリの全ファイルを端末に保存し、電波がなくても開けるようにする
// キャッシュの名前は sc-pm- で始める（同じサイトにある科目A-2 のオフライン版の sc-a2- には触らない）
const V = 'sc-pm-e6881a46164c';
const FILES = [["./", "38408d37fd58d597"], ["data/index.json", "5ac979f05cbb8cf0"], ["data/q/r03a-pm1-q1.json", "e39dd856ab9de65c"], ["data/q/r03a-pm1-q2.json", "9af9d31248d08c88"], ["data/q/r03a-pm1-q3.json", "6381f15162949aaf"], ["data/q/r03a-pm2-q1.json", "8a0325af0598b29d"], ["data/q/r03a-pm2-q2.json", "d36dc6f140b41942"], ["data/q/r03h-pm1-q1.json", "e294d8eec387d31c"], ["data/q/r03h-pm1-q2.json", "707e18c8fe137d52"], ["data/q/r03h-pm1-q3.json", "9c9088700b3e8c39"], ["data/q/r03h-pm2-q1.json", "bd905ecb8b0c739c"], ["data/q/r03h-pm2-q2.json", "6a356a708012ba8a"], ["data/q/r04a-pm1-q1.json", "e9e898d9aa8f6cdd"], ["data/q/r04a-pm1-q2.json", "2ec299791b6fb11a"], ["data/q/r04a-pm1-q3.json", "2555a1723781d3d5"], ["data/q/r04a-pm2-q1.json", "dff7403e9db7b6f4"], ["data/q/r04a-pm2-q2.json", "3947fb1b97466a6c"], ["data/q/r04h-pm1-q1.json", "a9e0837379101ae8"], ["data/q/r04h-pm1-q2.json", "522e895fce954168"], ["data/q/r04h-pm1-q3.json", "1d4bf0bff777f426"], ["data/q/r04h-pm2-q1.json", "f1492c44a11e6740"], ["data/q/r04h-pm2-q2.json", "bf0af6766ae7ff44"], ["data/q/r05a-pm-q1.json", "1c091e1fba231646"], ["data/q/r05a-pm-q2.json", "42df278062455944"], ["data/q/r05a-pm-q3.json", "157877fbc20d7aab"], ["data/q/r05a-pm-q4.json", "70a5a344ad3a66dc"], ["data/q/r05h-pm1-q1.json", "9ec6f5f84718f3c4"], ["data/q/r05h-pm1-q2.json", "072085605a5687ba"], ["data/q/r05h-pm1-q3.json", "a9fbc83b140444c8"], ["data/q/r05h-pm2-q1.json", "4266491c8fd55881"], ["data/q/r05h-pm2-q2.json", "2341420399a52e1a"], ["data/q/r06a-pm-q1.json", "c65cb58de27d5baf"], ["data/q/r06a-pm-q2.json", "d3a0103052d002b4"], ["data/q/r06a-pm-q3.json", "e6d2d95bcd0bd581"], ["data/q/r06a-pm-q4.json", "513b8026aef4407b"], ["data/q/r06h-pm-q1.json", "4f8d1453650d658e"], ["data/q/r06h-pm-q2.json", "fe6926ae1203eb42"], ["data/q/r06h-pm-q3.json", "7907ff6ca0ebc951"], ["data/q/r06h-pm-q4.json", "7a843fdafa530709"], ["data/q/r07a-pm-q1.json", "5a157f6025a393e8"], ["data/q/r07a-pm-q2.json", "06440504d8a449b0"], ["data/q/r07a-pm-q3.json", "f36a58c92a3e1704"], ["data/q/r07a-pm-q4.json", "66f6682f2900fd61"], ["data/q/r07h-pm-q1.json", "3f6fd95fa2877741"], ["data/q/r07h-pm-q2.json", "e7c0b8ce111aa4aa"], ["data/q/r07h-pm-q3.json", "3b2636b41a295345"], ["data/q/r07h-pm-q4.json", "8c8d36bdc5a4c6a8"], ["figures/r03a-pm1-q1-fig1.png", "e906c21036d57721"], ["figures/r03a-pm1-q3-fig1.png", "3c98ce211e21d2be"], ["figures/r03a-pm2-q1-fig1.png", "efee618737c5aac6"], ["figures/r03a-pm2-q1-fig2.png", "9807365215a04c85"], ["figures/r03a-pm2-q1-fig3.png", "22796b37472b093c"], ["figures/r03a-pm2-q2-fig1.png", "467cc947bf056447"], ["figures/r03a-pm2-q2-fig2.png", "1150825f450df7ea"], ["figures/r03a-pm2-q2-fig3.png", "c4925b482f7ea002"], ["figures/r03h-pm1-q1-fig1.png", "f64801b250d7e3a6"], ["figures/r03h-pm1-q1-fig2.png", "87ec5c77676bbac1"], ["figures/r03h-pm1-q2-fig1.png", "5d93ff067dc21256"], ["figures/r03h-pm1-q3-fig1.png", "ea3e53da256115f2"], ["figures/r03h-pm2-q1-fig1.png", "238d8ec346995e19"], ["figures/r03h-pm2-q1-fig2.png", "1eff8dee050943a4"], ["figures/r03h-pm2-q1-fig3.png", "8808cdb0a22f261b"], ["figures/r03h-pm2-q2-fig1.png", "f393911308b9c735"], ["figures/r03h-pm2-q2-fig2.png", "c993e49857294fc7"], ["figures/r03h-pm2-q2-fig3.png", "c711594759be8ed9"], ["figures/r04a-pm1-q1-fig1.png", "5997b3a2e42637fe"], ["figures/r04a-pm1-q2-fig1.png", "7367fbb88da89d93"], ["figures/r04a-pm1-q3-fig1.png", "4a12d87c30568000"], ["figures/r04a-pm2-q1-fig1.png", "3ac6a75f80c221e7"], ["figures/r04a-pm2-q1-fig2.png", "cbe6afbf9c0dadfd"], ["figures/r04a-pm2-q1-fig3.png", "3393714e4d462a1d"], ["figures/r04a-pm2-q2-fig1.png", "75242fdb29102e3a"], ["figures/r04a-pm2-q2-fig2.png", "881c05c9b2e00aa8"], ["figures/r04a-pm2-q2-fig3.png", "a46e83a6cc9a2af2"], ["figures/r04h-pm1-q1-fig1.png", "d9c31b2ce86a7958"], ["figures/r04h-pm1-q1-fig2.png", "17e5764cb81fbd4d"], ["figures/r04h-pm1-q2-fig1.png", "01034d1bb3fc06a2"], ["figures/r04h-pm2-q1-fig1.png", "f18169aa710d449e"], ["figures/r04h-pm2-q1-fig2.png", "3524b3727640f448"], ["figures/r04h-pm2-q1-fig3.png", "52581562e1923f5c"], ["figures/r04h-pm2-q1-fig4.png", "fbdbcef605540450"], ["figures/r04h-pm2-q2-fig1.png", "55398e1bde047c6f"], ["figures/r04h-pm2-q2-fig2.png", "e5a0caa2e96bb1dc"], ["figures/r04h-pm2-q2-fig3.png", "6a2626839678ff83"], ["figures/r04h-pm2-q2-fig4.png", "201fe056a172baf0"], ["figures/r04h-pm2-q2-fig5.png", "78557a8d6f8cdb29"], ["figures/r05a-pm-q1-fig1.png", "dc937055306d619f"], ["figures/r05a-pm-q2-fig1.png", "7c0d74266a339bce"], ["figures/r05a-pm-q4-fig1.png", "ef03259b0852ed37"], ["figures/r05a-pm-q4-fig2.png", "1dcb1139cd388485"], ["figures/r05h-pm1-q1-fig1.png", "8eb4c83dfa6a1e47"], ["figures/r05h-pm1-q2-fig1.png", "9ce7c11fb0da6a27"], ["figures/r05h-pm1-q3-fig1.png", "0c4532b6b89c1738"], ["figures/r05h-pm1-q3-fig2.png", "949e6b2b41554346"], ["figures/r05h-pm1-q3-fig3.png", "0220b84f3903b7b4"], ["figures/r05h-pm2-q1-fig1.png", "f6aa83beaf846598"], ["figures/r05h-pm2-q1-fig2.png", "5c948dd5f81d02ce"], ["figures/r05h-pm2-q1-fig3.png", "b31019a63106b65e"], ["figures/r05h-pm2-q2-fig1.png", "0c60dceb6e8d429b"], ["figures/r05h-pm2-q2-fig2.png", "e0338e857633d839"], ["figures/r05h-pm2-q2-fig3.png", "c6d327538161e535"], ["figures/r06a-pm-q1-fig1.png", "d6411e7c87d273fc"], ["figures/r06a-pm-q2-fig1.png", "3f5cc8063415d5f7"], ["figures/r06a-pm-q3-fig1.png", "f2fa45d3f448857a"], ["figures/r06a-pm-q4-fig1.png", "4373612bca63de56"], ["figures/r06a-pm-q4-fig2.png", "1f91d08042ef2241"], ["figures/r06h-pm-q1-fig1.png", "f35094d1de9a0836"], ["figures/r06h-pm-q2-fig1.png", "b094a322840ab465"], ["figures/r06h-pm-q3-fig1.png", "41dd17724e7561a3"], ["figures/r07a-pm-q2-fig1.png", "68bfad042eb18356"], ["figures/r07a-pm-q3-fig1.png", "eecde4a2564f72b4"], ["figures/r07a-pm-q3-fig2.png", "2069fc1c7fb4f130"], ["figures/r07a-pm-q3-fig3.png", "c02f021cef259c2b"], ["figures/r07a-pm-q4-fig1.png", "9701a52ccd777fca"], ["figures/r07a-pm-q4-fig2.png", "06c6772fb4d4da48"], ["figures/r07h-pm-q1-fig1.png", "f59394c80cdbcb7e"], ["figures/r07h-pm-q1-fig2.png", "48cff39c0c459279"], ["figures/r07h-pm-q2-fig1.png", "f5d23f77fefd93f2"], ["figures/r07h-pm-q3-fig1.png", "0655ed9d04f99d27"], ["figures/r07h-pm-q3-fig2.png", "e116ee253c0251c7"], ["figures/r07h-pm-q3-fig3.png", "847c1531fccdaf8f"], ["figures/r07h-pm-q3-fig4.png", "22b14698481e6e2f"], ["figures/r07h-pm-q3-fig5.png", "43c155521e80be8a"], ["figures/r07h-pm-q4-fig1.png", "db5713c0c63dd331"], ["icon-192.png", "8fbb631f9652371d"], ["icon-512.png", "0a4c1efc06f0c6fe"], ["index.html", "38408d37fd58d597"], ["manifest.webmanifest", "afba95832a64b12a"], ["maskable-512.png", "39c70793b176b214"]];  // [[パス, 中身のハッシュ], …]
const META = '__files__';  // このキャッシュに入れたファイルとハッシュの一覧
self.addEventListener('install', e => {
  e.waitUntil((async () => {
    const c = await caches.open(V);
    // 前の版のキャッシュに同じ中身のファイルがあれば、取り直さずに写す（更新のたびに、図を全部取り直さないため）
    let old = null, had = {};
    for (const k of await caches.keys()) {
      if (!k.startsWith('sc-pm-') || k === V || k === 'sc-pm-fonts') continue;
      const oc = await caches.open(k), m = await oc.match(META);
      if (m) { try { had = await m.json(); old = oc; } catch (err) {} }
    }
    const todo = FILES.slice();
    const one = async ([path, hash]) => {
      if (old && had[path] === hash) { const hit = await old.match(path); if (hit) { await c.put(path, hit); return; } }
      const res = await fetch(new Request(path, {cache: 'reload'}));  // サイト側の古い控えを使わない
      if (!res.ok) throw new Error(path + ' ' + res.status);
      await c.put(path, res);
    };
    const run = async () => { while (todo.length) await one(todo.shift()); };
    await Promise.all([run(), run(), run(), run()]);
    await c.put(META, new Response(JSON.stringify(Object.fromEntries(FILES)), {headers: {'content-type': 'application/json'}}));
    self.skipWaiting();  // 新しい版は、ボタンを待たずにすぐ切り替える
  })());
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('sc-pm-') && k !== V && k !== 'sc-pm-fonts').map(k => caches.delete(k)))).then(() => self.clients.claim())
    // 開いている画面を、新しい版で開き直す（前の版の画面が残らないように）
    .then(() => self.clients.matchAll({type: 'window'})).then(cs => Promise.all(cs.map(c => c.navigate(c.url).catch(() => {})))));
});
self.addEventListener('message', e => { if (e.data === 'skip') self.skipWaiting(); });
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin === self.location.origin) {
    if (!url.pathname.startsWith(new URL('./', self.registration.scope).pathname)) return;
    e.respondWith(caches.open(V).then(c => c.match(req, {ignoreSearch: true}).then(hit => hit || (req.mode === 'navigate' ? c.match('./') : null)).then(hit => hit || fetch(req))));
  } else if (url.hostname === 'fonts.googleapis.com' || url.hostname === 'fonts.gstatic.com') {
    e.respondWith(caches.open('sc-pm-fonts').then(async c => {
      const hit = await c.match(req);
      if (hit) return hit;
      try { const res = await fetch(req); if (res.ok) c.put(req, res.clone()); return res; }
      catch (err) { return Response.error(); }
    }));
  }
});
