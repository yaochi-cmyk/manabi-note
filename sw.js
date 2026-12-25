// 電波がなくても使えるように、アプリのファイルを端末に保存しておく。
// ファイルを更新したら VERSION の数字を上げる（古い保存分が入れかわる）。
const VERSION = 'manabi-v29';
const FILES = ['./', './index.html', './js/content.js', './js/zukei_img.js', './js/zukei.js', './js/eigo.js', './js/graph.js', './js/kukan.js', './js/data.js', './img/zukei/circle_d.png', './img/zukei/circle_r.png', './img/zukei/grid.png', './img/zukei/line.png', './img/zukei/parallel.png', './img/zukei/perp.png', './img/zukei/ray.png', './img/zukei/sector120.png', './img/zukei/sector150.png', './img/zukei/sector180.png', './img/zukei/sector240.png', './img/zukei/sector270.png', './img/zukei/sector300.png', './img/zukei/sector45.png', './img/zukei/sector60.png', './img/zukei/sector90.png', './img/zukei/segment.png', './img/zukei/tangent.png', './img/zukei/coord.png', './img/zukei/s_cube.png', './img/zukei/s_cuboid.png', './img/zukei/s_triprism.png', './img/zukei/s_cylinder.png', './img/zukei/s_cone.png', './img/zukei/s_sqpyr.png', './img/zukei/s_sphere.png', './img/zukei/n_cube.png', './img/zukei/n_triprism.png', './img/zukei/n_cylinder.png', './js/rika.js', './js/shakai.js', './js/kokugo.js', './img/zukei/r_flower.png', './img/zukei/r_mirror.png', './img/zukei/r_refract.png', './img/zukei/r_lens.png', './img/zukei/r_wave.png', './img/zukei/r_force.png', './img/zukei/r_filter.png', './img/zukei/r_quake.png', './img/zukei/r_volcano.png', './img/zukei/r_igneous.png', './img/zukei/r_strata.png', './img/zukei/r_plate.png', './img/zukei/r_fossil.png', './img/zukei/r_pine.png', './img/zukei/r_mono.png', './img/zukei/r_di.png', './img/zukei/r_scope.png', './img/zukei/r_gas_water.png', './img/zukei/r_gas_up.png', './img/zukei/r_gas_down.png', './img/zukei/r_burner.png','./js/kanken4.js', './js/kanken.js', './js/hint_chu.js', './js/hint_chu2.js', './js/app.js', './manifest.json',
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
