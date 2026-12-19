// 空間図形（中1）。立体・展開図の絵はGeminiで描いた（img\zukei\s_*.png, n_*.png）。長さ・記号はアプリがのせる。
(function () {
  const K = 480 / 1024;                          // 元の絵（1024px）→ 表示（480px）
  const INK = '#1f2937', RED = '#dc2626';
  const lab = ([x, y], s, col = RED, size = 30) => `<text x="${(x * K).toFixed(1)}" y="${(y * K).toFixed(1)}" text-anchor="middle" dominant-baseline="middle" font-size="${size}" font-weight="bold" fill="${col}" stroke="#fff" stroke-width="6" paint-order="stroke">${s}</text>`;
  const pic = (name, body = '') => `<svg viewBox="0 0 480 480" xmlns="http://www.w3.org/2000/svg"><image href="img/zukei/${name}.png" width="480" height="480"/>${body}</svg>`;

  // 立方体の頂点（絵の上の位置）と、3Dの座標
  const CUBE = { A: [[128, 341], [0, 1, 0]], B: [[660, 341], [1, 1, 0]], C: [[895, 137], [1, 1, 1]], D: [[363, 137], [0, 1, 1]],
    E: [[128, 885], [0, 0, 0]], F: [[660, 885], [1, 0, 0]], G: [[895, 683], [1, 0, 1]], H: [[363, 683], [0, 0, 1]] };
  const CUBE_LAB = { A: [92, 320], B: [690, 372], C: [930, 115], D: [330, 112], E: [92, 912], F: [690, 915], G: [935, 700], H: [395, 655] };
  const EDGES = ['AB', 'BC', 'CD', 'DA', 'EF', 'FG', 'GH', 'HE', 'AE', 'BF', 'CG', 'DH'];
  const dir = e => CUBE[e[1]][1].map((v, i) => v - CUBE[e[0]][1][i]);
  const rel = (e1, e2) => {                      // 'par' 平行 ／ 'cross' 交わる ／ 'skew' ねじれ
    const a = dir(e1), b = dir(e2), cr = [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
    if (cr.every(v => v === 0)) return 'par';
    return [...e1].some(v => e2.includes(v)) ? 'cross' : 'skew';
  };
  const cubeFig = () => pic('s_cube', Object.entries(CUBE_LAB).map(([k, p]) => lab(p, k, INK, 34)).join(''));

  const SOLIDS = [['s_cube', '立方体'], ['s_cuboid', '直方体'], ['s_triprism', '三角柱'], ['s_cylinder', '円柱'], ['s_cone', '円錐'], ['s_sqpyr', '正四角錐'], ['s_sphere', '球']];
  const NAMES = ['立方体', '直方体', '三角柱', '四角柱', '円柱', '三角錐', '正四角錐', '円錐', '球'];
  const NO_MIX = { 立方体: ['直方体', '四角柱'], 直方体: ['立方体', '四角柱'] };   // どちらとも言えてしまう名前は選択肢に出さない
  const nameOpts = ans => opts(ans, mix(NAMES.filter(x => !(NO_MIX[ans] || []).includes(x))), () => '球');
  const RUBY = { 立方体: '{立方体|りっぽうたい}', 直方体: '{直方体|ちょくほうたい}', 三角柱: '{三角柱|さんかくちゅう}', 円柱: '{円柱|えんちゅう}', 円錐: '{円錐|えんすい}', 正四角錐: '{正四角錐|せいしかくすい}', 球: '{球|きゅう}' };

  const COUNT = { s_cube: ['立方体', 6, 12, 8], s_cuboid: ['直方体', 6, 12, 8], s_triprism: ['三角柱', 5, 9, 6], s_sqpyr: ['正四角錐', 5, 8, 5] };
  const pi = v => `${v}π cm`, cm3 = v => `${v}cm³`, cm2 = v => `${v}cm²`;

  const M11 = { id: 'm11', s: 'ma', lv: '中1', name: '{空間図形|くうかんずけい}', gen() {
    const r = Math.random();
    if (r < 0.14) {                                            // 立体の名前
      const [img, ans] = pick(SOLIDS);
      return { fig: pic(img), t: '図の立体の名前は？', a: ans, c: nameOpts(ans),
        h: ['底の面（{底面|ていめん}）の形と、上がとがっているかどうかを見ます。', '柱（ちゅう）＝ 同じ形の底面が上と下に2つ ／ 錐（すい）＝ 底面が1つで、上が1点にとがる', `この立体は「${RUBY[ans]}」`] };
    }
    if (r < 0.26) {                                            // 展開図
      const [img, ans, why] = pick([['n_cube', '立方体', '正方形が6つ'], ['n_triprism', '三角柱', '三角形が2つと、長方形が3つ'], ['n_cylinder', '円柱', '円が2つと、長方形が1つ']]);
      return { fig: pic(img), t: '図の{展開図|てんかいず}を組み立てると、どの立体になる？', a: ans, c: nameOpts(ans),
        h: ['展開図は、立体を切り開いて平らにした図です。どんな形の面がいくつあるか数えよう。', '同じ形の面が2つ（底面）＋ まわりの長方形 → 柱 ／ 正方形だけ6つ → 立方体', `${why} → ${RUBY[ans]}`] };
    }
    if (r < 0.38) {                                            // 面・辺・頂点の数
      const img = pick(Object.keys(COUNT)), [nm, F, E, V] = COUNT[img], k = R(0, 2), what = ['面', '辺', '頂点'][k], ans = String([F, E, V][k]);
      const how = { 立方体: '上下に4本ずつ＋たてに4本', 直方体: '上下に4本ずつ＋たてに4本', 三角柱: '上下に3本ずつ＋たてに3本', 正四角錐: '底面に4本＋頂点へ4本' }[nm];
      return { fig: pic(img), t: `図の${RUBY[nm]}の、${what}の数は？`, a: ans, c: opts(ans, mix([F, E, V, F + 1, E - 1, V + 2, E + 2].map(String)), j => String(+ans + j)),
        h: [`見えない{部分|ぶぶん}（点線）もわすれずに数えよう。`, k === 0 ? '面 ＝ 平らなところ。底面とまわりの面を合わせて数えます。' : k === 1 ? `辺 ＝ 面と面の境目の線。${how}` : '頂点 ＝ 角のとがった点。',
          `${nm}は 面 ${F}・辺 ${E}・頂点 ${V}。答えは ${ans}`] };
    }
    if (r < 0.62) {                                            // 体積
      const k = R(0, 5);
      if (k === 0) { const a = R(2, 6), V = a ** 3, ans = cm3(V);
        return { fig: pic('s_cube', lab([394, 935], `${a}cm`)), t: '図の立方体の{体積|たいせき}は？', a: ans, c: opts(ans, [cm3(6 * a * a), cm3(a * a), cm3(3 * a), cm3(2 * V)], j => cm3(V + j)),
          h: ['体積 ＝ たて × 横 × 高さ', '立方体は、たて・横・高さが全部同じ長さ。', `${a} × ${a} × ${a} ＝ ${V} → ${ans}`] }; }
      if (k === 1) { const a = R(3, 9), b = R(2, 6), c = R(2, 7), V = a * b * c, ans = cm3(V);
        return { fig: pic('s_cuboid', lab([420, 840], `${a}cm`) + lab([62, 595], `${b}cm`) + lab([862, 735], `${c}cm`)), t: '図の直方体の{体積|たいせき}は？', a: ans,
          c: opts(ans, [cm3(a * b + b * c + c * a), cm3(2 * (a * b + b * c + c * a)), cm3(a + b + c), cm3(2 * V)], j => cm3(V + j)),
          h: ['体積 ＝ たて × 横 × 高さ', '図の3つの長さを、全部かけます。', `${a} × ${b} × ${c} ＝ ${V} → ${ans}`] }; }
      if (k === 2) { const rr = R(2, 5), h = R(3, 9), V = rr * rr * h, ans = pi(V) + '³';
        return { fig: pic('s_cylinder', lab([631, 190], `${rr}cm`) + lab([815, 512], `${h}cm`)), t: '図の円柱の{体積|たいせき}は？（円周率は π）', a: ans,
          c: opts(ans, [pi(2 * rr * h) + '³', pi(4 * rr * rr * h) + '³', pi(rr * h) + '³', cm3(V)], j => pi(V + j) + '³'),
          h: ['柱の体積 ＝ 底面積 × 高さ', `底面は半径 ${rr}cm の円 → 底面積 ＝ π × ${rr} × ${rr} ＝ ${rr * rr}π`, `${rr * rr}π × ${h} ＝ ${V}π → ${ans}`] }; }
      if (k === 3) { let rr, h; do { rr = R(2, 6); h = R(3, 9); } while ((rr * rr * h) % 3); const V = rr * rr * h / 3, ans = pi(V) + '³';
        return { fig: pic('s_cone', lab([631, 830], `${rr}cm`) + lab([572, 480], `${h}cm`, RED, 26)), t: '図の円錐の{体積|たいせき}は？（円周率は π）', a: ans,
          c: opts(ans, [pi(rr * rr * h) + '³', pi(V * 2) + '³', pi(rr * h) + '³', cm3(V)], j => pi(V + j) + '³'),
          h: [`錐の体積 ＝ 底面積 × 高さ × ${fr(1, 3)}（柱の ${fr(1, 3)}）`, `底面積 ＝ π × ${rr} × ${rr} ＝ ${rr * rr}π`, `${rr * rr}π × ${h} × ${fr(1, 3)} ＝ ${V}π → ${ans}`] }; }
      if (k === 4) { let a, h; do { a = R(2, 8); h = R(3, 9); } while ((a * a * h) % 3); const V = a * a * h / 3, ans = cm3(V);
        return { fig: pic('s_sqpyr', lab([422, 935], `${a}cm`) + lab([560, 600], `${h}cm`, RED, 26)), t: '図の正四角錐の{体積|たいせき}は？（底面は正方形）', a: ans,
          c: opts(ans, [cm3(a * a * h), cm3(a * h), cm3(V * 2), cm3(a * a)], j => cm3(V + j)),
          h: [`錐の体積 ＝ 底面積 × 高さ × ${fr(1, 3)}`, `底面は1辺 ${a}cm の正方形 → 底面積 ＝ ${a} × ${a} ＝ ${a * a}`, `${a * a} × ${h} × ${fr(1, 3)} ＝ ${V} → ${ans}`] }; }
      const rr = pick([3, 6]), V = 4 * rr ** 3 / 3, ans = pi(V) + '³';
      return { fig: pic('s_sphere', lab([731, 470], `${rr}cm`)), t: '図の球の{体積|たいせき}は？（円周率は π）', a: ans,
        c: opts(ans, [pi(4 * rr ** 3) + '³', pi(4 * rr * rr) + '³', pi(rr ** 3) + '³', pi(V * 2) + '³'], j => pi(V + j) + '³'),
        h: [`球の体積 ＝ ${fr(4, 3)} × π × 半径 × 半径 × 半径`, `半径は ${rr}cm。`, `${fr(4, 3)} × π × ${rr} × ${rr} × ${rr} ＝ ${V}π → ${ans}`] };
    }
    if (r < 0.76) {                                            // 表面積
      const k = R(0, 3);
      if (k === 0) { const a = R(2, 6), S = 6 * a * a, ans = cm2(S);
        return { fig: pic('s_cube', lab([394, 935], `${a}cm`)), t: '図の立方体の{表面積|ひょうめんせき}は？', a: ans, c: opts(ans, [cm2(a ** 3), cm2(4 * a * a), cm2(a * a), cm2(12 * a)], j => cm2(S + j)),
          h: ['表面積 ＝ 全部の面の面積の合計', `立方体は、1辺 ${a}cm の正方形が6つ。`, `${a} × ${a} × 6 ＝ ${S} → ${ans}`] }; }
      if (k === 1) { const a = R(3, 8), b = R(2, 6), c = R(2, 6), S = 2 * (a * b + b * c + c * a), ans = cm2(S);
        return { fig: pic('s_cuboid', lab([420, 840], `${a}cm`) + lab([62, 595], `${b}cm`) + lab([862, 735], `${c}cm`)), t: '図の直方体の{表面積|ひょうめんせき}は？', a: ans,
          c: opts(ans, [cm2(a * b + b * c + c * a), cm2(a * b * c), cm2(2 * a * b * c), cm2(S + 2 * a * b)], j => cm2(S + j)),
          h: ['表面積 ＝ 全部の面の面積の合計。直方体は、同じ長方形が2つずつ、3組。', `${a}×${b}＝${a * b}、${b}×${c}＝${b * c}、${c}×${a}＝${c * a}`, `(${a * b} ＋ ${b * c} ＋ ${c * a}) × 2 ＝ ${S} → ${ans}`] }; }
      if (k === 2) { const rr = R(2, 5), h = R(3, 9), S = 2 * rr * rr + 2 * rr * h, ans = pi(S) + '²';
        return { fig: pic('s_cylinder', lab([631, 190], `${rr}cm`) + lab([815, 512], `${h}cm`)), t: '図の円柱の{表面積|ひょうめんせき}は？（円周率は π）', a: ans,
          c: opts(ans, [pi(rr * rr + 2 * rr * h) + '²', pi(2 * rr * rr + rr * h) + '²', pi(rr * rr * h) + '²', pi(2 * rr * h) + '²'], j => pi(S + j) + '²'),
          h: ['円柱の表面積 ＝ 底面（円）2つ ＋ 側面（長方形）', `底面 ＝ π × ${rr} × ${rr} ＝ ${rr * rr}π が2つ ／ 側面の横の長さ ＝ 円周 ＝ ${2 * rr}π`, `${rr * rr}π × 2 ＋ ${h} × ${2 * rr}π ＝ ${S}π → ${ans}`] }; }
      const rr = R(2, 6), S = 4 * rr * rr, ans = pi(S) + '²';
      return { fig: pic('s_sphere', lab([731, 470], `${rr}cm`)), t: '図の球の{表面積|ひょうめんせき}は？（円周率は π）', a: ans,
        c: opts(ans, [pi(rr * rr) + '²', pi(2 * rr * rr) + '²', pi(4 * rr) + '²', pi(8 * rr) + '²'], j => pi(S + j) + '²'),
        h: ['球の表面積 ＝ 4 × π × 半径 × 半径', `半径は ${rr}cm。`, `4 × π × ${rr} × ${rr} ＝ ${S}π → ${ans}`] };
    }
    if (r < 0.92) {                                            // 辺と辺の位置関係（立方体）
      const e = pick(EDGES), want = pick(['skew', 'skew', 'par']), others = EDGES.filter(x => x !== e);
      const right = others.filter(x => rel(e, x) === want), wrong = others.filter(x => rel(e, x) !== want);
      const ans = '辺' + pick(right), word = want === 'skew' ? 'ねじれの位置' : '平行';
      return { fig: cubeFig(), t: `図の立方体で、辺${e} と${want === 'skew' ? 'ねじれの位置にある' : '平行な'}辺はどれ？`, a: ans, c: mix(wrong).slice(0, 3).map(x => '辺' + x),
        h: [want === 'skew' ? 'ねじれの位置 ＝ 平行でもなく、交わりもしない2本の辺。' : '平行 ＝ 同じ向きで、どこまでのばしても交わらない2本の辺。',
          `辺${e}と交わる辺（同じ頂点をもつ辺）と、平行な辺を、まず消していこう。`,
          `辺${e}と${word}にある辺は ${right.map(x => '辺' + x).join('・')}。答えは ${ans}`] };
    }
    // 回転体
    const [shape, ans, why] = pick([['長方形', '円柱', '長方形が回ると、上と下に同じ円ができる'], ['直角三角形', '円錐', '直角三角形が回ると、底が円で上がとがる'], ['半円', '球', '半円が回ると、ボールの形になる']]);
    return { t: `${shape}を、1つの{辺|へん}（半円は直径）を軸にして1回転させると、どんな立体ができる？`, a: ans, c: opts(ans, mix(['円柱', '円錐', '球', '三角柱', '正四角錐']), () => '立方体'),
      h: ['{回転体|かいてんたい}：平面の図形を、1本の直線を軸に1回転させてできる立体。', '頭の中で、軸のまわりにくるっと回してみよう。', `${why} → ${ans}`] };
  } };

  UNITS.push(M11);
})();
