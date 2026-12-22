// データの活用（中1・啓林館の第7章）。度数分布表・ヒストグラム・相対度数・累積度数・代表値・ことがらの起こりやすさ。
// 表はアプリが作る（絵ではない）。ヒストグラムの方眼はGeminiの絵（img\zukei\hist_grid.png）に、棒と目もりをアプリがのせる。
(function () {
  const INK = '#1f2937', BAR = '#93c5fd', BAR_E = '#1d4ed8';
  // 方眼の位置（480px基準）：左下の原点、1マスの長さ、マスの数
  const HG = { ox: 0, oy: 0, c: 0, nx: 12, ny: 10 };
  const dec2 = v => { const s = (Math.round(v * 100) / 100).toFixed(2); return s; };
  const sum = a => a.reduce((p, q) => p + q, 0);

  // 資料の場面：[名前, 単位, 度数の単位, 階級の幅, 最初の階級の始まり]
  const SCENES = [['ハンドボール投げの記録', 'm', '人', 5, 10], ['通学時間', '分', '人', 5, 0], ['数学のテストの点数', '点', '人', 10, 40],
    ['身長', 'cm', '人', 5, 140], ['1日の読書時間', '分', '人', 10, 0], ['50m走の記録', '秒', '人', 1, 7]];

  // 山が1つで、いちばん多い階級が1つだけの度数をつくる（合計 T、各1以上、最大 mx 以下）
  function freqs(k, T, mx) {
    for (let tries = 0; tries < 200; tries++) {
      const peak = R(1, k - 2), f = Array.from({ length: k }, (_, i) => Math.max(1, 6 - 2 * Math.abs(i - peak) + R(-1, 1)));
      let s = sum(f), guard = 0;
      while (s !== T && guard++ < 500) {
        const i = R(0, k - 1);
        if (s < T && f[i] < mx) { f[i]++; s++; } else if (s > T && f[i] > 1) { f[i]--; s--; }
      }
      const m = Math.max(...f);
      if (s === T && f.filter(v => v === m).length === 1) return f;
    }
    return null;
  }
  function makeSet(T = pick([20, 25, 40]), mx = 12) {
    const [name, u, cu, w, st] = pick(SCENES), k = R(5, 6);
    const f = freqs(k, T, mx);
    if (!f) return makeSet(T, mx);
    return { name, u, cu, w, st, k, f, T, lo: i => st + w * i, hi: i => st + w * (i + 1), mid: i => st + w * i + w / 2 };
  }
  const cls = (d, i) => `${d.lo(i)}以上${d.hi(i)}未満`;
  function table(d, opt = {}) {
    const td = 'border:1px solid #94a3b8;padding:4px 8px;text-align:center';
    let rows = d.f.map((v, i) => `<tr><td style="${td}">${cls(d, i)}</td><td style="${td}">${opt.hide === i ? '？' : v}</td>${opt.rel ? `<td style="${td}">${opt.rel(i)}</td>` : ''}</tr>`).join('');
    rows += `<tr><td style="${td};font-weight:bold">合計</td><td style="${td};font-weight:bold">${d.T}</td>${opt.rel ? `<td style="${td}"></td>` : ''}</tr>`;
    return `<div style="font-size:15px;line-height:1.4"><div style="text-align:center;font-weight:bold;margin-bottom:4px">${d.name}</div><table style="border-collapse:collapse;margin:0 auto;background:#fff">`
      + `<tr><th style="${td};background:#f1f5f9">階級（${d.u}）</th><th style="${td};background:#f1f5f9">度数（${d.cu}）</th>${opt.rel ? `<th style="${td};background:#f1f5f9">${opt.relHead}</th>` : ''}</tr>${rows}</table></div>`;
  }

  // ヒストグラム（方眼の絵＋アプリの棒）。1マス＝1人、横は1階級＝2マス
  function hist(d, poly) {
    const X = i => (HG.ox + HG.c * (1 + 2 * i)).toFixed(1), Y = v => (HG.oy - HG.c * v).toFixed(1);
    const t = (x, y, s, a = 'middle', sz = 13) => `<text x="${x}" y="${y}" text-anchor="${a}" dominant-baseline="middle" font-size="${sz}" font-weight="bold" fill="${INK}" stroke="#fff" stroke-width="3" paint-order="stroke">${s}</text>`;
    let b = d.f.map((v, i) => `<rect x="${X(i)}" y="${Y(v)}" width="${(HG.c * 2).toFixed(1)}" height="${(HG.c * v).toFixed(1)}" fill="${BAR}" stroke="${BAR_E}" stroke-width="2"/>`).join('');
    if (poly) {
      const pts = [[-0.5, 0], ...d.f.map((v, i) => [i + 0.5, v]), [d.k + 0.5, 0]].map(([i, v]) => `${(HG.ox + HG.c * (1 + 2 * i)).toFixed(1)},${Y(v)}`);
      b += `<polyline points="${pts.join(' ')}" fill="none" stroke="#dc2626" stroke-width="3"/>`;
    }
    for (let i = 0; i <= d.k; i++) b += t(X(i), (HG.oy + 14).toFixed(1), d.lo(i));
    for (let v = 2; v <= HG.ny; v += 2) b += t((HG.ox - 6).toFixed(1), Y(v), v, 'end');
    b += t((HG.ox + HG.c * HG.nx).toFixed(1), (HG.oy + 32).toFixed(1), `（${d.u}）`, 'end', 13) + t((HG.ox - 6).toFixed(1), (HG.oy - HG.c * HG.ny - 16).toFixed(1), `（${d.cu}）`, 'middle', 13);
    return `<div style="text-align:center;font-weight:bold;font-size:15px">${d.name}</div><svg viewBox="0 0 480 480" xmlns="http://www.w3.org/2000/svg"><image href="img/zukei/hist_grid.png" width="480" height="480"/>${b}</svg>`;
  }

  const numOpts = (ans, cands, step = 1) => opts(String(ans), cands.map(String), k => String(+ans + (k % 2 ? 1 : -1) * Math.ceil(k / 2) * step));
  const fmt = v => (Number.isInteger(v) ? String(v) : String(Math.round(v * 100) / 100));

  function tableQ() {
    const d = makeSet(), kind = R(0, 7), i = R(0, d.k - 1), unit = d.u;
    const mI = d.f.indexOf(Math.max(...d.f));
    if (kind === 0) {
      const ans = `${d.w}${unit}`;
      return { fig: table(d), t: '度数分布表で、区切られた区間（階級）の幅は？', a: ans, c: opts(ans, [`${d.w * 2}${unit}`, `${d.k}${unit}`, `${d.st}${unit}`, `${d.w / 2 || 1}${unit}`], j => `${d.w + j}${unit}`),
        h: ['1つの階級の「始まり」と「終わり」の差です。', `たとえば「${cls(d, 0)}」→ ${d.hi(0)} − ${d.lo(0)}。`, `${d.hi(0)} − ${d.lo(0)} ＝ ${d.w} → ${ans}`] };
    }
    if (kind === 1) {
      const ans = `${d.f[i]}${d.cu}`;
      return { fig: table(d), t: `${cls(d, i)}の階級の度数は？`, a: ans, c: opts(ans, [`${d.T}${d.cu}`, ...d.f.filter(v => v !== d.f[i]).map(v => `${v}${d.cu}`)], j => `${d.f[i] + j}${d.cu}`),
        h: ['度数＝その階級に入る数（人数など）です。', `表の「${cls(d, i)}」の行の、右の数を読みます。`, `${ans}。`] };
    }
    if (kind === 2) {
      const ans = `${fmt(d.mid(mI))}${unit}`;
      return { fig: table(d), t: 'この度数分布表で、最頻値は？', a: ans, c: opts(ans, [`${d.lo(mI)}${unit}`, `${d.hi(mI)}${unit}`, `${d.f[mI]}${unit}`, `${fmt(d.mid((mI + 1) % d.k))}${unit}`], j => `${fmt(d.mid(mI) + j * d.w)}${unit}`),
        h: ['度数分布表の最頻値は、度数がいちばん多い階級の「階級値」です。', `いちばん多いのは「${cls(d, mI)}」（${d.f[mI]}${d.cu}）。階級値はまん中の値＝（${d.lo(mI)}＋${d.hi(mI)}）÷ 2。`, `（${d.lo(mI)}＋${d.hi(mI)}）÷ 2 ＝ ${fmt(d.mid(mI))} → ${ans}`] };
    }
    if (kind === 3) {
      const ans = `${fmt(d.mid(i))}${unit}`;
      return { fig: table(d), t: `${cls(d, i)}の階級の階級値は？`, a: ans, c: opts(ans, [`${d.lo(i)}${unit}`, `${d.hi(i)}${unit}`, `${d.f[i]}${unit}`, `${d.w}${unit}`], j => `${fmt(d.mid(i) + j)}${unit}`),
        h: ['階級値は、その階級のまん中の値です。', `（${d.lo(i)}＋${d.hi(i)}）÷ 2 を計算します。`, `（${d.lo(i)}＋${d.hi(i)}）÷ 2 ＝ ${fmt(d.mid(i))} → ${ans}`] };
    }
    if (kind === 4) {
      const v = d.f[i] / d.T, ans = dec2(v);
      return { fig: table(d), t: `${cls(d, i)}の階級の相対度数は？（小数で答える）`, a: ans, c: opts(ans, [dec2(d.f[i] / 100), dec2(1 - v), dec2((d.f[i] + 1) / d.T), dec2(d.T / 100)], j => dec2(v + j * 0.01)),
        h: ['相対度数 ＝ その階級の度数 ÷ 度数の合計', `${d.f[i]} ÷ ${d.T} を計算します。`, `${d.f[i]} ÷ ${d.T} ＝ ${ans}`] };
    }
    if (kind === 5) {
      const j0 = R(1, d.k - 2), v = sum(d.f.slice(0, j0 + 1)), ans = `${v}${d.cu}`;
      return { fig: table(d), t: `記録が${d.hi(j0)}${unit}未満の${d.cu === '人' ? '人' : 'もの'}は、全部で何${d.cu}？（累積度数）`, a: ans, c: opts(ans, [`${d.f[j0]}${d.cu}`, `${d.T - v}${d.cu}`, `${v - d.f[0]}${d.cu}`, `${v + d.f[j0 + 1]}${d.cu}`], j => `${v + j}${d.cu}`),
        h: ['いちばん小さい階級から、その階級までの度数をたします（累積度数）。', `${d.f.slice(0, j0 + 1).join(' ＋ ')} を計算します。`, `${d.f.slice(0, j0 + 1).join(' ＋ ')} ＝ ${v} → ${ans}`] };
    }
    if (kind === 6) {
      const j0 = R(1, d.k - 2), v = sum(d.f.slice(j0)), ans = `${v}${d.cu}`;
      return { fig: table(d), t: `記録が${d.lo(j0)}${unit}以上の${d.cu === '人' ? '人' : 'もの'}は、全部で何${d.cu}？`, a: ans, c: opts(ans, [`${d.f[j0]}${d.cu}`, `${d.T - v}${d.cu}`, `${v - d.f[j0]}${d.cu}`, `${v + d.f[j0 - 1]}${d.cu}`], j => `${v + j}${d.cu}`),
        h: [`「${d.lo(j0)}${unit}以上」は、${cls(d, j0)}の階級から下（大きいほう）の全部です。`, `${d.f.slice(j0).join(' ＋ ')} を計算します。`, `${d.f.slice(j0).join(' ＋ ')} ＝ ${v} → ${ans}`] };
    }
    // 中央値がふくまれる階級
    const T = d.T, a1 = Math.ceil(T / 2), a2 = T % 2 ? a1 : a1 + 1;
    let acc = 0, c1 = -1, c2 = -1;
    d.f.forEach((v, j) => { if (c1 < 0 && acc + v >= a1) c1 = j; if (c2 < 0 && acc + v >= a2) c2 = j; acc += v; });
    if (c1 !== c2) return tableQ();
    const ans = cls(d, c1);
    return { fig: table(d), t: '中央値がふくまれる階級は？', a: ans, c: opts(ans, d.f.map((_, j) => cls(d, j)).filter(s => s !== ans), () => cls(d, 0)),
      h: [`中央値は、小さい順に並べたときのまん中の値。${T}${d.cu}なら、${T % 2 ? `${a1}番目` : `${a1}番目と${a2}番目`}です。`, `小さい階級から度数をたしていき、${a2}番目が入る階級をさがします。（${d.f.map((v, j) => `〜${d.hi(j)}未満：${sum(d.f.slice(0, j + 1))}`).join('、')}）`, `${ans}`] };
  }

  // 資料（ばらばらの数）から代表値
  function rawQ() {
    const kind = R(0, 3), nn = pick([5, 6, 7]);
    let xs;
    if (kind === 0) {                                     // 平均値（整数になるように）
      const m = R(5, 15); do { xs = Array.from({ length: nn - 1 }, () => m + R(-4, 4)); xs.push(m * nn - sum(xs)); } while (xs[nn - 1] < 0 || xs[nn - 1] > m + 6);
      const ans = String(m);
      return { t: `次の${nn}つの値の平均値は？\n${xs.join('、')}`, a: ans, c: numOpts(ans, [m + 1, m - 1, sum(xs), Math.max(...xs)]),
        h: ['平均値 ＝ 合計 ÷ 個数', `合計は ${xs.join('＋')} ＝ ${sum(xs)}。これを ${nn} でわります。`, `${sum(xs)} ÷ ${nn} ＝ ${m}`] };
    }
    if (kind === 1) {                                     // 中央値
      xs = Array.from({ length: nn }, () => R(1, 20)); const s = [...xs].sort((a, b) => a - b);
      const med = nn % 2 ? s[(nn - 1) / 2] : (s[nn / 2 - 1] + s[nn / 2]) / 2, ans = fmt(med);
      return { t: `次の${nn}つの値の中央値は？\n${xs.join('、')}`, a: ans, c: numOpts(ans, [xs[Math.floor(nn / 2)], fmt(sum(xs) / nn), s[0], s[nn - 1]]),
        h: ['中央値は、小さい順に並べたときのまん中の値です。', `小さい順：${s.join('、')}。${nn % 2 ? `${nn}個なので、${(nn + 1) / 2}番目` : `${nn}個（偶数）なので、${nn / 2}番目と${nn / 2 + 1}番目の平均`}。`, nn % 2 ? `${ans}` : `（${s[nn / 2 - 1]}＋${s[nn / 2]}）÷ 2 ＝ ${ans}`] };
    }
    if (kind === 2) {                                     // 最頻値
      const mo = R(3, 15); do { xs = [mo, mo, mo, ...Array.from({ length: nn - 3 }, () => R(1, 20))]; } while (xs.slice(3).includes(mo) || new Set(xs.slice(3)).size !== nn - 3);
      xs = mix(xs); const ans = String(mo);
      return { t: `次の${nn}つの値の最頻値は？\n${xs.join('、')}`, a: ans, c: numOpts(ans, [Math.max(...xs), Math.min(...xs), xs.find(v => v !== mo), Math.round(sum(xs) / nn)]),
        h: ['最頻値は、いちばん多く出てくる値です。', '同じ数がいくつあるか数えよう。', `${mo} が3回でいちばん多い → ${ans}`] };
    }
    xs = Array.from({ length: nn }, () => R(1, 30)); const mx = Math.max(...xs), mn = Math.min(...xs);
    if (mx === mn) return rawQ();
    const ans = String(mx - mn);
    return { t: `次の${nn}つの値の範囲は？\n${xs.join('、')}`, a: ans, c: numOpts(ans, [mx, mn, mx + mn, xs[0]]),
      h: ['範囲 ＝ 最大値 − 最小値', `最大値は ${mx}、最小値は ${mn}。`, `${mx} − ${mn} ＝ ${ans}`] };
  }

  // ことがらの起こりやすさ
  function probQ() {
    const kind = R(0, 2);
    if (kind === 0) {
      const N = pick([200, 500, 1000]), p = pick([0.35, 0.4, 0.45, 0.55, 0.6, 0.62, 0.38]), x = Math.round(N * p), ans = dec2(x / N);
      return { t: `ペットボトルのキャップを ${N} 回投げたら、表向きが ${x} 回出ました。表向きになる相対度数は？`, a: ans, c: opts(ans, [dec2(1 - x / N), dec2(x / 100), dec2(N / x / 10), dec2(x / N + 0.1)], j => dec2(x / N + j * 0.01)),
        h: ['相対度数 ＝ そのことがらが起こった回数 ÷ 全体の回数', `${x} ÷ ${N} を計算します。`, `${x} ÷ ${N} ＝ ${ans}`] };
    }
    if (kind === 1) {
      const p = pick([0.2, 0.3, 0.4, 0.6, 0.7]), N = pick([500, 1000, 2000, 3000]), ans = `およそ${Math.round(p * N)}回`;
      return { t: `あることがらの起こりやすさ（相対度数）は ${p} でした。同じように ${N} 回くり返すと、何回くらい起こると考えられる？`, a: ans,
        c: opts(ans, [`およそ${Math.round((1 - p) * N)}回`, `およそ${Math.round(p * 100)}回`, `およそ${N / 2}回`, `およそ${Math.round(p * N / 10)}回`], j => `およそ${Math.round(p * N) + j * 50}回`),
        h: ['起こる回数 ≒ 全体の回数 × 相対度数', `${N} × ${p} を計算します。`, `${N} × ${p} ＝ ${Math.round(p * N)} → ${ans}`] };
    }
    const TERMS = [
      ['投げる回数を多くしていくと、表が出る相対度数はどうなる？', 'ある一定の値に近づいていく', ['どんどん大きくなる', 'どんどん小さくなる', '0 に近づいていく'], ['実験の回数が多いほど、結果は安定します。', '回数を多くすると、相対度数のばらつきが小さくなり、一定の値に近づきます。この値を、起こりやすさの目安にします。', 'ある一定の値に近づいていく。']],
      ['ヒストグラムで、それぞれの長方形の上の辺のまん中の点を順に結んだ折れ線を何という？', '度数折れ線（度数分布多角形）', ['累積度数', '相対度数', '階級値'], ['折れ線のグラフです。', 'ヒストグラムの長方形の上の辺の中点を結んだものを、度数折れ線（度数分布多角形）といいます。', '度数折れ線（度数分布多角形）。']],
      ['度数分布表を、長方形を並べた柱状のグラフに表したものを何という？', 'ヒストグラム', ['度数折れ線', '円グラフ', '帯グラフ'], ['柱状グラフともいいます。', '階級の幅を横、度数をたてとする長方形を並べたグラフがヒストグラムです。', 'ヒストグラム。']],
      ['大きさのちがう2つの集団（たとえば20人と50人）の分布をくらべるとき、使うとよいものは？', '相対度数', ['度数', '範囲', '階級の幅'], ['人数がちがうと、度数ではくらべにくくなります。', '相対度数は全体に対する割合なので、合計の人数がちがう集団どうしでもくらべられます。', '相対度数。']],
      ['データの最大値から最小値をひいた値を何という？', '範囲（レンジ）', ['平均値', '中央値', '最頻値'], ['データの散らばりの大きさを表します。', '範囲 ＝ 最大値 − 最小値', '範囲（レンジ）。']],
      ['平均値・中央値・最頻値をまとめて何という？', '代表値', ['相対度数', '累積度数', '階級値'], ['データ全体を1つの値で代表させます。', '平均値・中央値・最頻値は、データの特ちょうを1つの数で表す代表値です。', '代表値。']],
      ['とびぬけて大きい値が1つあるとき、その影響を受けにくい代表値は？', '中央値', ['平均値', '範囲', '合計'], ['並べたときのまん中の値は、はしの値が変わっても変わりにくい。', '平均値は極端な値に引っぱられますが、中央値は影響を受けにくいです。', '中央値。']],
      ['最初の階級から、その階級までの度数をすべてたしたものを何という？', '累積度数', ['相対度数', '階級値', '度数折れ線'], ['「累積」＝つみ重ねること。', '累積度数を全体でわったものを累積相対度数といいます。', '累積度数。']],
    ];
    return (([t, a, c, h]) => ({ t, a, c: mix(c), h }))(pick(TERMS));
  }

  // ヒストグラムを読む
  function histQ() {
    const d = makeSet(pick([20, 25]), HG.ny), kind = R(0, 3), i = R(0, d.k - 1), mI = d.f.indexOf(Math.max(...d.f));
    if (kind === 0) {
      const ans = `${d.f[i]}${d.cu}`;
      return { fig: hist(d), t: `ヒストグラムで、${cls(d, i)}の階級の度数は？`, a: ans, c: opts(ans, d.f.filter(v => v !== d.f[i]).map(v => `${v}${d.cu}`).concat([`${d.f[i] * 2}${d.cu}`]), j => `${d.f[i] + j}${d.cu}`),
        h: [`横の目もりで、${d.lo(i)}から${d.hi(i)}までの長方形をさがします。`, '長方形の高さを、左のたての目もりで読みます（1マス＝1）。', `${ans}。`] };
    }
    if (kind === 1) {
      const ans = cls(d, mI);
      return { fig: hist(d), t: 'ヒストグラムで、度数がいちばん多い階級は？', a: ans, c: opts(ans, d.f.map((_, j) => cls(d, j)).filter(s => s !== ans), () => cls(d, 0)),
        h: ['いちばん高い長方形をさがします。', '長方形の左はしと右はしの目もりが、その階級です。', `${ans}（${d.f[mI]}${d.cu}）`] };
    }
    if (kind === 2) {
      const ans = `${d.T}${d.cu}`;
      return { fig: hist(d), t: 'ヒストグラムに表されている人数は、全部で何人？', a: ans, c: opts(ans, [`${d.k}${d.cu}`, `${d.T - d.f[0]}${d.cu}`, `${Math.max(...d.f)}${d.cu}`], j => `${d.T + j}${d.cu}`),
        h: ['それぞれの長方形の高さ（度数）を読みます。', `高さをすべてたします：${d.f.join(' ＋ ')}。`, `${d.f.join(' ＋ ')} ＝ ${d.T} → ${ans}`] };
    }
    const j0 = R(1, d.k - 2), v = sum(d.f.slice(j0)), ans = `${v}${d.cu}`;
    return { fig: hist(d, true), t: `ヒストグラムと度数折れ線（赤い線）です。記録が${d.lo(j0)}${d.u}以上の人は何人？`, a: ans, c: opts(ans, [`${d.f[j0]}${d.cu}`, `${d.T - v}${d.cu}`, `${v - d.f[j0]}${d.cu}`], j => `${v + j}${d.cu}`),
      h: [`横の目もり ${d.lo(j0)} から右にある長方形の高さを読みます。`, `${d.f.slice(j0).join(' ＋ ')} を計算します。`, `${d.f.slice(j0).join(' ＋ ')} ＝ ${v} → ${ans}`] };
  }

  const M12 = { id: 'm12', s: 'ma', lv: '中1', name: 'データの{活用|かつよう}', gen() {
    const r = Math.random();
    if (r < 0.35) return tableQ();
    if (r < 0.55) return HG.c ? histQ() : tableQ();
    if (r < 0.78) return rawQ();
    return probQ();
  } };
  UNITS.push(M12);
})();
