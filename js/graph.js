// 比例・反比例のグラフ（中1）。方眼はGeminiで描いた絵（img\zukei\coord.png）。目もり・直線・曲線・点はアプリがのせる。
(function () {
  const G = { src: 'img/zukei/coord.png', w: 480, h: 480, O: 239.75, c: 29.129 };   // 原点の位置と1目もりの長さ
  const RED = '#ef4444', INK = '#1f2937', BLUE = '#2563eb';
  const X = x => (G.O + x * G.c).toFixed(1), Y = y => (G.O - y * G.c).toFixed(1);
  const LIM = 7.3;
  const tx = (x, y, s, size, col = INK, anchor = 'middle') => `<text x="${x}" y="${y}" text-anchor="${anchor}" dominant-baseline="middle" font-size="${size}" font-weight="bold" fill="${col}" stroke="#fff" stroke-width="3" paint-order="stroke">${s}</text>`;
  function ticks() {
    let s = '';
    for (let k = -7; k <= 7; k++) if (k) {
      s += tx(X(k), G.O + 13, n(k), 14);
      s += tx(G.O - 4, Y(k), n(k), 14, INK, 'end');
    }
    return s + tx(G.O - 9, G.O + 13, 'O', 14) + tx(468, G.O - 14, 'x', 17) + tx(G.O + 14, 10, 'y', 17);
  }
  const fig = body => `<svg viewBox="0 0 ${G.w} ${G.h}" xmlns="http://www.w3.org/2000/svg"><image href="${G.src}" width="${G.w}" height="${G.h}"/>${body}${ticks()}</svg>`;
  const dot = (x, y, lab) => `<circle cx="${X(x)}" cy="${Y(y)}" r="6" fill="${BLUE}" stroke="#fff" stroke-width="2"/>` + (lab ? tx((+X(x) + (x < 0 ? -16 : 16)).toFixed(1), (+Y(y) - 15).toFixed(1), lab, 22, BLUE) : '');
  const path = pts => `<polyline points="${pts.map(([x, y]) => `${X(x)},${Y(y)}`).join(' ')}" fill="none" stroke="${RED}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>`;
  const lineOf = a => { const m = Math.min(LIM, LIM / Math.abs(a)); return path([[-m, -a * m], [m, a * m]]); };
  function hyperOf(a) {
    let s = '';
    for (const sg of [1, -1]) {
      const pts = [];
      for (let x = Math.abs(a) / LIM; x <= LIM + 1e-9; x += 0.04) pts.push([sg * x, a / (sg * x)]);
      pts.push([sg * LIM, a / (sg * LIM)]);
      s += path(pts);
    }
    return s;
  }
  // 比例定数 a ＝ p/q（q＞0）
  const COEF = [[1, 1], [2, 1], [3, 1], [1, 2], [1, 3], [2, 3], [3, 2], [3, 4], [4, 3], [5, 2]];
  const coefStr = (p, q) => (p < 0 ? MI : '') + (q === 1 ? String(Math.abs(p)) : fr(Math.abs(p), q));
  const prop = (p, q) => `y = ${q === 1 && Math.abs(p) === 1 ? (p < 0 ? MI : '') : coefStr(p, q)}x`;
  const inv = a => `y = ${a < 0 ? MI : ''}${fr(Math.abs(a), 'x')}`;
  const gcd = (a, b) => (b ? gcd(b, a % b) : Math.abs(a));
  const red = (p, q) => { const g = gcd(p, q); return [p / g, q / g]; };

  const M10 = { id: 'm10', s: 'ma', lv: '中1', name: '{比例|ひれい}・{反比例|はんぴれい}のグラフ', gen() {
    const r = Math.random();
    if (r < 0.3 || (r >= 0.75 && r < 0.88)) {                 // 比例の直線
      let [p, q] = pick(COEF); if (Math.random() < 0.45) p = -p;
      const a = p / q, k = Math.floor(7 / Math.max(q, Math.abs(p))), m = q * R(1, Math.max(1, k)), px = m, py = a * m;   // 通る格子点（x＞0）
      if (r < 0.3) {
        const ans = prop(p, q), [rp, rq] = red(q * Math.sign(p), Math.abs(p));
        return { fig: fig(lineOf(a) + dot(px, py)), t: '図の直線は、比例のグラフです。式は？（青い点は、目もりの線が交わる点）', a: ans,
          c: opts(ans, [prop(-p, q), prop(rp, rq), prop(-rp, rq), inv(px * py === 0 ? p : px * py)], j => prop(p + (p > 0 ? j : -j), q)),
          h: ['比例のグラフは、原点 O を通る直線。式は y = ax。', '青い点の x と y を読みとって、a = y ÷ x を計算します。', `青い点は (${n(px)}, ${n(py)})。a = ${pn(py)} ÷ ${px} = ${coefStr(p, q)} → ${ans}`] };
      }
      const up = a > 0, ans = up ? '増える' : '減る';
      return { fig: fig(lineOf(a)), t: '図の比例のグラフで、x の{値|あたい}が増えると、y の{値|あたい}は？', a: ans, c: [up ? '減る' : '増える', '変わらない', 'いつも 0'],
        h: ['グラフを左から右へ、指でなぞってみよう。', '右上がりの直線 → y は増える（a＞0）／ 右下がり → y は減る（a＜0）', `この直線は右${up ? '上' : '下'}がり。答えは「${ans}」`] };
    }
    if (r < 0.55) {                                            // 反比例の曲線
      let a = pick([2, 3, 4, 6, 8, 12]); if (Math.random() < 0.4) a = -a;
      const ds = [1, 2, 3, 4, 6].filter(d => Math.abs(a) % d === 0 && Math.abs(a / d) <= 6), d = pick(ds), py = a / d;
      const ans = inv(a);
      return { fig: fig(hyperOf(a) + dot(d, py)), t: '図の曲線は、反比例のグラフです。式は？（青い点は、目もりの線が交わる点）', a: ans,
        c: opts(ans, [inv(-a), prop(a, 1), `y = ${fr('x', Math.abs(a))}`, inv(a * 2)], j => inv(a + (a > 0 ? j : -j))),
        h: ['反比例のグラフは、2つに分かれた曲線（{双曲線|そうきょくせん}）。式は y = ⟦a/x⟧。', '青い点の x と y を読みとって、a = x × y を計算します。', `青い点は (${d}, ${n(py)})。a = ${d} × ${pn(py)} = ${n(a)} → ${ans}`] };
    }
    if (r < 0.75) {                                            // 点の座標
      const nz = () => { let v; do { v = R(-6, 6); } while (!v); return v; };
      const x = nz(), y = nz(), P = (u, v) => `(${n(u)}, ${n(v)})`, ans = P(x, y);
      const where = (x > 0 ? '右' : '左') + `へ ${Math.abs(x)}、` + (y > 0 ? '上' : '下') + `へ ${Math.abs(y)}`;
      return { fig: fig(dot(x, y, 'P')), t: '図の点 P の{座標|ざひょう}は？', a: ans, c: opts(ans, [P(y, x), P(-x, y), P(x, -y), P(-x, -y)], j => P(x + j, y)),
        h: ['{座標|ざひょう}は (x座標, y座標) の順に書きます。', '原点 O から、右・左に何目もり（x）、上・下に何目もり（y）かを数えます。右・上はプラス、左・下はマイナス。', `O から ${where} → ${ans}`] };
    }
    // 直線から y の値を読む
    let [p, q] = pick(COEF.filter(([u, v]) => v <= 2 && u <= 3)); if (Math.random() < 0.45) p = -p;
    const a = p / q, xs = [-6, -5, -4, -3, -2, -1, 1, 2, 3, 4, 5, 6].filter(x => x % q === 0 && Math.abs(a * x) <= 6), x = pick(xs), v = a * x, ans = n(v);
    return { fig: fig(lineOf(a)), t: `図の比例のグラフで、x = ${n(x)} のときの y の{値|あたい}は？`, a: ans, c: opts(ans, [n(-v), n(x), n(v + Math.sign(a || 1)), n(v - Math.sign(a || 1))], numFb(v)),
      h: [`x 軸の ${n(x)} の目もりから、まっすぐたて方向にグラフまで進みます。`, 'ぶつかった点から、横に y 軸を見て目もりを読みます。', `x = ${n(x)} のとき y = ${ans}（式は ${prop(p, q)}）`] };
  } };

  UNITS.push(M10);
})();
