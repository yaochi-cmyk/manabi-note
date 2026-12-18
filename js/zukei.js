// 平面図形（中1）。図はGeminiで描いた絵（img\zukei）に、問題ごとの数字をのせる（q.fig）。
(function () {
  const INK = '#1f2937', RED = '#ef4444', BLUE = '#2563eb', FILL = '#dbeafe', FILL2 = '#fde68a';
  const gcd = (a, b) => (b ? gcd(b, a % b) : a);
  const red = (p, q) => { const g = gcd(p, q); return fr(p / g, q / g); };
  const PI = k => (k === 1 ? 'π' : `${k}π`);
  const ANG = [30, 45, 60, 72, 90, 120, 135, 144, 150, 180, 210, 240, 270, 300];

  // Geminiで描いた絵（js\zukei_img.js の ZIMG）に、数字だけをのせる
  const ZT = (g, [x, y], s, col = INK) => `<text x="${x}" y="${y}" text-anchor="middle" dominant-baseline="middle" font-size="${Math.round(g.w / 17)}" font-weight="bold" fill="${col}" stroke="#fff" stroke-width="${Math.round(g.w / 80)}" paint-order="stroke">${s}</text>`;
  const zimg = (g, body) => `<svg viewBox="0 0 ${g.w} ${g.h}" xmlns="http://www.w3.org/2000/svg"><image href="${g.src}" width="${g.w}" height="${g.h}"/>${body}</svg>`;
  const SKEY = { 30: 45, 45: 45, 60: 60, 72: 60, 90: 90, 120: 120, 135: 150, 144: 150, 150: 150, 180: 180, 210: 240, 240: 240, 270: 270, 300: 300 };

  // おうぎ形の図。label: 半径・中心角・弧の文字（null なら書かない）
  function sector(a, rText, aText, arcText) {
    const g = ZIMG['s' + SKEY[a]];
    return zimg(g, (rText ? ZT(g, g.r, rText) : '') + (aText ? ZT(g, g.a, aText, RED) : '') + (arcText ? ZT(g, g.arc, arcText, BLUE) : ''));
  }
  function circle(r, diam) {
    const g = ZIMG[diam ? 'circle_d' : 'circle_r'];
    return zimg(g, ZT(g, g.len, diam ? `${2 * r}cm` : `${r}cm`) + ZT(g, g.O, 'O'));
  }
  // 図形の移動：方眼の上の三角形ア → イ
  const BASES = [[[0, 0], [0, 3], [2, 0]], [[0, 0], [3, 0], [1, 2]], [[0, 0], [3, 0], [0, 2]], [[0, 0], [1, 3], [2, 1]]];
  function moveProblem() {
    const W = 12, H = 8;
    for (let tries = 0; tries < 2000; tries++) {
      let A = pick(BASES).map(p => [...p]);
      if (Math.random() < 0.5) A = A.map(([x, y]) => [y, x]);
      const ox = R(0, W - 3), oy = R(0, H - 3); A = A.map(([x, y]) => [x + ox, y + oy]);
      const kind = R(0, 3); let B;
      if (kind === 0) { const dx = R(-6, 6), dy = R(-4, 4); if (!dx && !dy) continue; B = A.map(([x, y]) => [x + dx, y + dy]); }
      else if (kind === 1) { const cx = R(2, W - 2), cy = R(2, H - 2); B = A.map(([x, y]) => [cx - (y - cy), cy + (x - cx)]); }
      else if (kind === 2) { const cx = R(2, W - 2), cy = R(2, H - 2); B = A.map(([x, y]) => [2 * cx - x, 2 * cy - y]); }
      else if (Math.random() < 0.5) { const k = R(2, W - 2); B = A.map(([x, y]) => [2 * k - x, y]); }
      else { const k = R(2, H - 2); B = A.map(([x, y]) => [x, 2 * k - y]); }
      if (B.some(([x, y]) => x < 0 || x > W || y < 0 || y > H)) continue;
      const bx = P => [Math.min(...P.map(p => p[0])), Math.max(...P.map(p => p[0])), Math.min(...P.map(p => p[1])), Math.max(...P.map(p => p[1]))];
      const [a0, a1, a2, a3] = bx(A), [b0, b1, b2, b3] = bx(B);
      if (!(a1 < b0 || b1 < a0 || a3 < b2 || b3 < a2)) continue;              // 重ならないように
      const g = ZIMG.grid;                                   // Geminiの方眼（12×8マス）の上に三角形をかく
      const X = x => (g.x0 + x * g.cw).toFixed(1), Y = y => (g.y0 + y * g.ch).toFixed(1);
      const poly = (P, f, s) => `<polygon points="${P.map(([x, y]) => `${X(x)},${Y(y)}`).join(' ')}" fill="${f}" fill-opacity="0.85" stroke="${INK}" stroke-width="${(g.w / 120).toFixed(1)}" stroke-linejoin="round"/>`
        + ZT(g, [X(P.reduce((t, p) => t + p[0], 0) / 3), Y(P.reduce((t, p) => t + p[1], 0) / 3)], s);
      return { kind, fig: zimg(g, poly(A, FILL, 'ア') + poly(B, FILL2, 'イ')) };
    }
    return null;
  }

  const M9 = { id: 'm9', s: 'ma', lv: '中1', name: '{平面図形|へいめんずけい}', gen() {
    const type = R(0, 8);
    if (type <= 2) {                                         // おうぎ形：弧の長さ / 面積 / 中心角
      let r, a, k;
      for (;;) { r = R(2, 12); a = pick(ANG); k = type === 1 ? r * r * a / 360 : 2 * r * a / 360; if (Number.isInteger(k) && k > 0) break; }
      if (type === 0) {
        const ans = `${PI(k)} cm`, area = r * r * a / 360;
        return { fig: sector(a, `${r}cm`, `${a}°`), t: '図のおうぎ形の、{弧|こ}の長さは？', a: ans,
          c: opts(ans, [Number.isInteger(area) ? `${PI(area)} cm` : `${PI(2 * r)} cm`, `${PI(2 * k)} cm`, `${PI(2 * r)} cm`, `${PI(k + 1)} cm`], j => `${PI(k + j)} cm`),
          h: ['{弧|こ}の長さ ＝ 2π × 半径 × ⟦中心角/360⟧', `2π × ${r} × ${red(a, 360)}`, `＝ ${PI(k)}（cm）`] };
      }
      if (type === 1) {
        const ans = `${PI(k)} cm²`, arc = 2 * r * a / 360;
        return { fig: sector(a, `${r}cm`, `${a}°`), t: '図のおうぎ形の面積は？', a: ans,
          c: opts(ans, [Number.isInteger(arc) ? `${PI(arc)} cm²` : `${PI(r * r)} cm²`, `${PI(r * r)} cm²`, `${PI(2 * k)} cm²`, `${PI(k + 1)} cm²`], j => `${PI(k + j)} cm²`),
          h: ['おうぎ形の面積 ＝ π × 半径 × 半径 × ⟦中心角/360⟧', `π × ${r} × ${r} × ${red(a, 360)}`, `＝ ${PI(k)}（cm²）`] };
      }
      const ans = `${a}°`;
      return { fig: sector(a, `${r}cm`, '？', `${PI(k)}cm`), t: `図のおうぎ形は、半径${r}cm、{弧|こ}の長さ${PI(k)}cm です。{中心角|ちゅうしんかく}は？`, a: ans,
        c: opts(ans, ANG.filter(x => x !== a).sort(() => Math.random() - 0.5).map(x => `${x}°`), j => `${a + 5 * j}°`),
        h: ['{弧|こ}の長さは、円周の ⟦中心角/360⟧', `円周は 2π × ${r} = ${PI(2 * r)}。${PI(k)} ÷ ${PI(2 * r)} = ${red(k, 2 * r)}`, `{中心角|ちゅうしんかく} ＝ 360° × ${red(k, 2 * r)} ＝ ${a}°`] };
    }
    if (type === 3) {                                        // 円の周と面積
      const r = R(2, 10), diam = Math.random() < 0.3, area = Math.random() < 0.5;
      const ans = area ? `${PI(r * r)} cm²` : `${PI(2 * r)} cm`;
      const c = area ? [`${PI(2 * r)} cm²`, `${PI(4 * r * r)} cm²`, `${PI(r)} cm²`] : [`${PI(r)} cm`, `${PI(r * r)} cm`, `${PI(4 * r)} cm`];
      return { fig: circle(r, diam), t: `図の円の${area ? '面積' : '円周の長さ'}は？（円周率は π を使う）`, a: ans, c: opts(ans, c, j => ans.replace(/^\d*/, String(r * r + j))),
        h: [area ? '円の面積 ＝ π × 半径 × 半径' : '円周 ＝ 2π × 半径（＝ π × 直径）', diam ? `直径が${2 * r}cm なので、半径は${r}cm` : `半径は${r}cm`, area ? `π × ${r} × ${r} ＝ ${PI(r * r)}（cm²）` : `2π × ${r} ＝ ${PI(2 * r)}（cm）`] };
    }
    if (type === 4) {                                        // 図形の移動
      const m = moveProblem(), NAMES = ['平行移動', '回転移動（90°）', '回転移動（180°）', '対称移動'];
      const why = ['向きを変えずに、ずらしただけ', 'ある点を中心に、90°まわした', 'ある点を中心に、180°まわした（点対称移動）', 'ある直線を折り目にして、うら返した'];
      return { fig: m.fig, t: '三角形アを動かすと、三角形イにぴったり重なりました。どの移動？', a: NAMES[m.kind], c: NAMES.filter((_, i) => i !== m.kind),
        h: ['ア と イ の向きをくらべよう。うら返っている？ まわっている？', '平行移動＝ずらす、回転移動＝まわす、対称移動＝うら返す', `${why[m.kind]} → ${NAMES[m.kind]}`] };
    }
    if (type === 5) {                                        // 直線・線分・半直線
      const k = R(0, 3), NAMES = ['直線AB', '線分AB', '半直線AB', '半直線BA'];
      const g = ZIMG[['line', 'segment', 'ray', 'ray'][k]];
      const fig = zimg(g, ZT(g, g.p1, k === 3 ? 'B' : 'A') + ZT(g, g.p2, k === 3 ? 'A' : 'B'));
      return { fig, t: '図の線を、記号で表すと？（はしが点で止まっていないところは、まだのびている）', a: NAMES[k], c: NAMES.filter((_, i) => i !== k),
        h: ['直線＝両方にのびる、線分＝両はしがある、半直線＝かたほうだけのびる', '半直線は、はしのある点を先に書く（A からのびる → 半直線AB）', `答えは ${NAMES[k]}`] };
    }
    if (type === 6) {                                        // 垂直・平行の記号
      const perp = Math.random() < 0.5, g = ZIMG[perp ? 'perp' : 'parallel'], sw = Math.random() < 0.5;   // ℓ と m は入れかえることもある
      const fig = zimg(g, ZT(g, g.l, sw && !perp ? 'm' : 'ℓ') + ZT(g, g.m, sw && !perp ? 'ℓ' : 'm'));
      const ans = perp ? 'ℓ ⊥ m' : 'ℓ // m';
      return { fig, t: `図の直線 ℓ と m の{関係|かんけい}を、記号で表すと？`, a: ans, c: (perp ? ['ℓ // m'] : ['ℓ ⊥ m']).concat(['ℓ ＝ m', '∠ℓm']),
        h: ['⊥ は「垂直」、// は「平行」の記号', perp ? '2本の直線が直角（90°）に交わっている → 垂直' : 'どこまでのばしても交わらない → 平行', `答えは ${ans}`] };
    }
    if (type === 7) {                                        // 円の接線
      const g = ZIMG.tangent;
      const fig = zimg(g, ZT(g, g.O, 'O') + ZT(g, g.A, 'A') + ZT(g, g.P, 'P') + ZT(g, g.l, 'ℓ'));
      return { fig, t: '直線 ℓ は、点 A で円 O に接しています。∠OAP の大きさは？', a: '90°', c: ['45°', '60°', '180°'],
        h: ['円の{接線|せっせん}と、{接点|せってん}を通る半径の関係を思い出そう', '接線は、接点を通る半径に垂直', '∠OAP ＝ 90°'] };
    }
    const BANK = [                                           // 作図・用語（文だけ）
      ['線分ABの{垂直二等分線|すいちょくにとうぶんせん}上の点は、どんな点？', '点Aと点Bからの距離が等しい点', ['線分ABのまん中の点だけ', '点Aに近い点', '線分AB上の点']],
      ['∠XOY の二等分線上の点は、どんな点？', '辺OXと辺OYからの距離が等しい点', ['点Oからの距離が等しい点', '辺OX上の点', '∠XOYの外にある点']],
      ['作図で使ってよい道具は？', '定規とコンパス', ['定規と分度器', '三角定規と分度器', 'コンパスと分度器']],
      ['おうぎ形で、2つの半径がつくる角を何という？', '{中心角|ちゅうしんかく}', ['円周角', '外角', '対頂角']],
      ['円周上の2点A、Bを結ぶ線分を何という？', '{弦|げん}AB', ['{弧|こ}AB', '半径AB', '直線AB']],
      ['円周の一部分で、両はしがA、Bのものを何という？', '{弧|こ}AB', ['{弦|げん}AB', '線分AB', '半直線AB']],
      ['円の{接線|せっせん}は、{接点|せってん}を通る半径とどんな{関係|かんけい}？', '垂直', ['平行', '重なる', '45°で交わる']]];
    const [t, a, c] = pick(BANK);
    return { t, a, c, h: ['教科書の「{作図|さくず}」「円とおうぎ形」のページのことば', '図をかいて考えるとわかりやすい', `答えは「${plainR(a)}」`] };
  } };
  const plainR = s => s.replace(/\{([^|}]+)\|[^}]+\}/g, '$1');
  UNITS.push(M9);
})();
