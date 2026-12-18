// 電波がなくても使えるように、アプリのファイルを端末に保存しておく。
// ファイルを更新したら VERSION の数字を上げる（古い保存分が入れかわる）。
const VERSION = 'manabi-v7';
const FILES = ['./', './index.html', './js/content.js', './js/zukei_img.js', './js/zukei.js', './img/zukei/circle_d.png', './img/zukei/circle_r.png', './img/zukei/grid.png', './img/zukei/line.png', './img/zukei/parallel.png', './img/zukei/perp.png', './img/zukei/ray.png', './img/zukei/sector120.png', './img/zukei/sector150.png', './img/zukei/sector180.png', './img/zukei/sector240.png', './img/zukei/sector270.png', './img/zukei/sector300.png', './img/zukei/sector45.png', './img/zukei/sector60.png', './img/zukei/sector90.png', './img/zukei/segment.png', './img/zukei/tangent.png','./js/kanken4.js', './js/kanken.js', './js/app.js', './manifest.json',
  './icons/icon-180.png', './icons/icon-192.png', './icons/icon-512.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== VERSION).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});
// 電波があれば新しいファイル、なければ保存しておいたファイルを使う
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(
    fetch(e.request).then(res => {
      const copy = res.clone();
      caches.open(VERSION).then(c => c.put(e.request, copy));
      return res;
    }).catch(() => caches.match(e.request, { ignoreSearch: true }))
  );
});
