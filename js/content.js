// まなびノート 中1 ― 問題データ
// 1問の形: { t: 問題文, a: 正解, c: まちがいの選択肢3つ, h: [ヒント, とき方, 答え] }
// 文中の ⟦3/4⟧ は分数、{漢字|かんじ} はふりがなとして表示される。

const R = (a, b) => Math.floor(Math.random() * (b - a + 1)) + a;
const pick = a => a[Math.floor(Math.random() * a.length)];
const MI = '−';
const n = x => (x < 0 ? MI + (-x) : String(x));          // −3
const pn = x => (x < 0 ? `(${MI}${-x})` : String(x));    // (−3)
const fr = (a, b) => `⟦${a}/${b}⟧`;
const dan = (a, m) => Array.from({ length: m }, (_, k) => a * (k + 1)).join('、');
const dec = t => (t % 10 === 0 ? String(t / 10) : Math.floor(t / 10) + '.' + (t % 10));
const numFb = v => k => n(v + (k % 2 ? k : -k));
const RB_FN = {};                                       // 教科ごとのふりがなの関数（shakai・kokugo・rika が入れる）
const BLANK = '（　）';
const mix = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

// まちがいの選択肢を3つそろえる（正解・重複は除く）
function opts(ans, cands, fb) {
  const o = [];
  for (const c of cands) {
    const s = String(c);
    if (s !== ans && !o.includes(s)) o.push(s);
    if (o.length === 3) return o;
  }
  for (let k = 1; o.length < 3 && k < 200; k++) {
    const s = String(fb(k));
    if (s !== ans && !o.includes(s)) o.push(s);
  }
  return o;
}

/* ───────── 数学 ───────── */

const M1 = { id: 'm1', s: 'ma', lv: '小学校', name: '九九・わり算', gen() {
  const a = R(2, 9), b = R(2, 9), p = a * b;
  if (Math.random() < 0.6) {
    const ans = String(p);
    return { t: `${a} × ${b} = ?`, a: ans,
      c: opts(ans, [a * (b + 1), a * (b - 1), (a + 1) * b, p + 1, p - 1], numFb(p)),
      h: [`${a} × ${b} は「${a} が ${b}こ」という{意味|いみ}です。`, `${a}の{段|だん}：${dan(a, b)}`, `${a} × ${b} = ${p}`] };
  }
  const ans = String(b);
  return { t: `${p} ÷ ${a} = ?`, a: ans,
    c: opts(ans, [b + 1, b - 1, b + 2, a + b], numFb(b)),
    h: [`わり{算|ざん}は「${a} × □ = ${p}」の □ をさがします。`, `${a}の{段|だん}：${dan(a, 9)}`, `${a} × ${b} = ${p} なので、答えは ${b}`] };
} };

const M2 = { id: 'm2', s: 'ma', lv: '小学校', name: '{分数|ぶんすう}', gen() {
  const type = R(0, 3);
  const rule = '{分母|ぶんぼ}（下の数）が同じときは、{分子|ぶんし}（上の数）だけを計算します。分母はそのまま。';
  if (type === 0) {
    const d = pick([5, 7, 11]), a = R(1, d - 2), b = R(1, d - 1 - a), s = a + b, ans = fr(s, d);
    return { t: `${fr(a, d)} + ${fr(b, d)} = ?`, a: ans,
      c: opts(ans, [fr(s, d * 2), fr(s + 1, d), fr(s - 1, d), fr(a * b, d)], k => fr(s, d + k)),
      h: [rule, `{分子|ぶんし}だけたす：${a} + ${b} = ${s}`, `答えは ${ans}`] };
  }
  if (type === 1) {
    const d = pick([5, 7, 11]), a = R(2, d - 1), b = R(1, a - 1), s = a - b, ans = fr(s, d);
    return { t: `${fr(a, d)} ${MI} ${fr(b, d)} = ?`, a: ans,
      c: opts(ans, [fr(a + b, d), fr(s + 1, d), fr(s, d * 2), fr(b, d)], k => fr(s, d + k)),
      h: [rule, `{分子|ぶんし}だけひく：${a} ${MI} ${b} = ${s}`, `答えは ${ans}`] };
  }
  if (type === 2) {
    const [a, b] = pick([[1, 2], [1, 3], [2, 3], [1, 4], [3, 4], [2, 5], [3, 5], [1, 6], [5, 6]]);
    const k = R(2, 4), ans = fr(a, b);
    return { t: `${fr(k * a, k * b)} を{約分|やくぶん}すると？`, a: ans,
      c: opts(ans, [fr(a, k * b), fr(k * a, b), fr(a + 1, b + 1), fr(b, a)], j => fr(a, b + j)),
      h: ['{約分|やくぶん}は、{分母|ぶんぼ}と{分子|ぶんし}を同じ数でわって、かんたんにすることです。',
        `${k * a} と ${k * b} は、どちらも ${k} でわりきれます。`,
        `${k * a} ÷ ${k} = ${a}、${k * b} ÷ ${k} = ${b} → ${ans}`] };
  }
  const d = R(3, 8), a = R(1, d - 1), b = d - a;
  return { t: `${fr(a, d)} + ${fr(b, d)} = ?`, a: '1',
    c: opts('1', [fr(d, d * 2), '2', fr(1, d), fr(a * b, d)], k => fr(d, d + k)),
    h: [rule, `{分子|ぶんし}だけたす：${a} + ${b} = ${d} なので ${fr(d, d)}`,
      `${fr(d, d)} は「${d}こに分けたうちの${d}こ」＝ぜんぶ。だから答えは 1`] };
} };

const M3 = { id: 'm3', s: 'ma', lv: '小学校', name: '{小数|しょうすう}', gen() {
  if (Math.random() < 0.6) {
    const x = R(1, 19), y = R(1, 9), s = x + y, ans = dec(s);
    const slip = x < 10 && s >= 10 ? '0.' + s : dec(s + 10);   // 0.7+0.5=0.12 のまちがい
    return { t: `${dec(x)} + ${dec(y)} = ?`, a: ans,
      c: opts(ans, [slip, dec(s + 1), dec(s - 1), dec(s + 10)], k => dec(s + k + 1)),
      h: ['0.1 が何こあるかで考えます。', `${dec(x)} は 0.1 が ${x}こ、${dec(y)} は 0.1 が ${y}こ。`, `${x} + ${y} = ${s}こ → ${ans}`] };
  }
  const x = R(5, 25), y = R(1, x - 1), s = x - y, ans = dec(s);
  return { t: `${dec(x)} ${MI} ${dec(y)} = ?`, a: ans,
    c: opts(ans, [dec(x + y), dec(s + 1), dec(s + 10), dec(Math.max(s - 1, 0))], k => dec(s + k + 1)),
    h: ['0.1 が何こあるかで考えます。', `${dec(x)} は 0.1 が ${x}こ、${dec(y)} は 0.1 が ${y}こ。`, `${x} ${MI} ${y} = ${s}こ → ${ans}`] };
} };

const M4 = { id: 'm4', s: 'ma', lv: '中1', name: '{正負|せいふ}の数', gen() {
  const type = R(0, 2);
  const nz = () => { let x; do { x = R(-9, 9); } while (x === 0); return x; };
  if (type === 0) {
    let a = nz(), b = nz();
    if (a > 0 && b > 0) a = -a;
    const s = a + b, ans = n(s);
    return { t: `${pn(a)} + ${pn(b)} = ?`, a: ans,
      c: opts(ans, [n(-s), n(a - b), n(b - a), n(Math.abs(a) + Math.abs(b))], numFb(s)),
      h: [`{数直線|すうちょくせん}で考えます。${n(a)} の場所からスタート。`,
        b > 0 ? `「+ ${b}」は、右へ ${b} 進むことです。` : `「+ ${pn(b)}」は、左へ ${-b} 進むことです。`,
        `${n(a)} から${b > 0 ? '右' : '左'}へ ${Math.abs(b)} 進むと ${ans}。答えは ${ans}`] };
  }
  if (type === 1) {
    let a = nz(), b = nz();
    if (a > 0 && b > 0) { if (Math.random() < 0.5) a = -a; else b = -b; }
    const s = a - b, ans = n(s);
    return { t: `${pn(a)} ${MI} ${pn(b)} = ?`, a: ans,
      c: opts(ans, [n(a + b), n(b - a), n(-(a + b))], numFb(s)),
      h: ['ひき{算|ざん}は、ひく数の{符号|ふごう}（+ と −）を{反対|はんたい}にして、たし算にします。',
        `${pn(a)} ${MI} ${pn(b)} = ${pn(a)} + ${pn(-b)}`,
        `${pn(a)} + ${pn(-b)} は、${n(a)} から${-b > 0 ? '右' : '左'}へ ${Math.abs(b)} 進んで ${ans}。答えは ${ans}`] };
  }
  let a = R(2, 9) * (Math.random() < 0.5 ? -1 : 1), b = R(2, 9) * (Math.random() < 0.5 ? -1 : 1);
  if (a > 0 && b > 0) b = -b;
  const p = a * b, ans = n(p), same = (a < 0) === (b < 0);
  return { t: `${pn(a)} × ${pn(b)} = ?`, a: ans,
    c: opts(ans, [n(-p), n(a + b), n(-(a + b))], numFb(p)),
    h: ['かけ算の{符号|ふごう}：同じ符号どうしなら「+」、ちがう符号なら「−」になります。',
      `${pn(a)} と ${pn(b)} は${same ? '同じ符号 → 答えは +' : 'ちがう符号 → 答えは −'}`,
      `${Math.abs(a)} × ${Math.abs(b)} = ${Math.abs(p)} なので、答えは ${ans}`] };
} };

const M5 = { id: 'm5', s: 'ma', lv: '中1', name: '{文字式|もじしき}', gen() {
  const type = R(0, 4), v = pick(['x', 'y']), k = R(2, 9);
  if (type === 0) {
    const ans = `${k}${v}`;
    return { t: `${v} × ${k} を{文字式|もじしき}の書き方で書くと？`, a: ans,
      c: [`${v}${k}`, `${k}+${v}`, `${v}×${k}`],
      h: ['{文字式|もじしき}では、×（かける）の{記号|きごう}をはぶきます。', '数と文字のかけ算は、数を前に書きます。', `${v} × ${k} → ${ans}`] };
  }
  if (type === 1) {
    const ans = fr(v, k);
    return { t: `${v} ÷ ${k} を{文字式|もじしき}の書き方で書くと？`, a: ans,
      c: [fr(k, v), `${k}${v}`, `${v}${k}`],
      h: ['{文字式|もじしき}では ÷ の{記号|きごう}を使わず、{分数|ぶんすう}の形で書きます。',
        `わられる数（${v}）を上、わる数（${k}）を下に書きます。`, `${v} ÷ ${k} → ${ans}`] };
  }
  if (type === 2) {
    const a = R(2, 7), b = R(2, 7), ans = `${a + b}${v}`;
    return { t: `${a}${v} + ${b}${v} を計算すると？`, a: ans,
      c: opts(ans, [`${a * b}${v}`, `${a + b}${v}²`, `${a + b}`, `${a + b + 1}${v}`], j => `${a + b + j}${v}`),
      h: ['同じ文字がついた{項|こう}は、数の部分だけ計算してまとめます。', `${a}${v} + ${b}${v} = (${a} + ${b})${v}`, `= ${ans}`] };
  }
  if (type === 3) {
    const x = R(2, 5), a = R(2, 5), b = R(1, 9), val = a * x + b, ans = String(val);
    return { t: `x = ${x} のとき、${a}x + ${b} の{値|あたい}は？`, a: ans,
      c: opts(ans, [Number(`${a}${x}`) + b, a + x + b, a * x, val + 1], numFb(val)),
      h: ['x に数をあてはめることを「{代入|だいにゅう}」といいます。',
        `${a}x は ${a} × x のこと。x = ${x} を入れると ${a} × ${x} = ${a * x}`, `${a * x} + ${b} = ${val}`] };
  }
  const b = R(1, 9), ans = `${k}x + ${k * b}`;
  return { t: `${k}(x + ${b}) のかっこをはずすと？`, a: ans,
    c: opts(ans, [`${k}x + ${b}`, `x + ${k * b}`, `${k}x + ${k + b}`], j => `${k}x + ${k * b + j}`),
    h: ['かっこの外の数を、かっこの中の{全部|ぜんぶ}にかけます。', `${k} × x = ${k}x、${k} × ${b} = ${k * b}`, `答えは ${ans}`] };
} };

const M6 = { id: 'm6', s: 'ma', lv: '中1', name: '{方程式|ほうていしき}', gen() {
  const type = R(0, 3), X = v => `x = ${n(v)}`;
  const mk = (t, x, cands, h) => {
    const ans = X(x);
    return { t: `${t} を{解|と}くと？`, a: ans, c: opts(ans, cands.map(X), k => X(x + k + 1)), h };
  };
  if (type === 0) {
    const x = R(1, 12), a = R(1, 9), b = x + a;
    return mk(`x + ${a} = ${b}`, x, [b + a, a, b],
      ['x だけを左に{残|のこ}します。', `「+ ${a}」を右へ{移項|いこう}すると「${MI} ${a}」になります：x = ${b} ${MI} ${a}`, `x = ${x}`]);
  }
  if (type === 1) {
    const a = R(1, 9), b = R(1, 12), x = a + b;
    return mk(`x ${MI} ${a} = ${b}`, x, [b - a, a, b],
      ['x だけを左に{残|のこ}します。', `「${MI} ${a}」を右へ{移項|いこう}すると「+ ${a}」になります：x = ${b} + ${a}`, `x = ${x}`]);
  }
  if (type === 2) {
    const a = R(2, 9), x = R(2, 9), b = a * x;
    return mk(`${a}x = ${b}`, x, [b - a, b * a, a],
      ['x の前の数で、{両辺|りょうへん}（= の左と右）をわります。', `x = ${b} ÷ ${a}`, `x = ${x}`]);
  }
  const a = R(2, 5), x = R(1, 6), b = R(1, 9), c = a * x + b;
  return mk(`${a}x + ${b} = ${c}`, x, [c - b, x + 1, (c + b) % a === 0 ? (c + b) / a : x + 2],
    [`まず「+ ${b}」を右へ{移項|いこう}します：${a}x = ${c} ${MI} ${b}`, `${a}x = ${a * x}`, `x = ${a * x} ÷ ${a} = ${x}`]);
} };

// 1次方程式（例「80(12 − x) + 100x = 1080」）の解。解がない・無数なら null
function eqRoot(s) {
  const js = p => p.replace(/−/g, '-').replace(/(\d)\s*(x|\()/g, '$1*$2').replace(/\)\s*(x|\d|\()/g, ')*$1');
  const [L, Rt] = s.split('=').map(js), f = new Function('x', `return (${L}) - (${Rt});`);
  const f0 = f(0), sl = f(1) - f0;
  return sl === 0 ? null : -f0 / sl;
}

// 方程式の文章題：半分は「方程式をえらぶ」、半分は「答えをえらぶ」
const M7 = { id: 'm7', s: 'ma', lv: '中1', name: '{方程式|ほうていしき}の{文章題|ぶんしょうだい}', gen() {
  const type = R(0, 5), askEq = Math.random() < 0.5;
  const build = (story, xIs, eq, eqWrong, x, unit, ansWrong, word, solve) => {
    if (askEq) {
      // たまたま同じ解になる式は、まちがいの選択肢に使わない
      const wrong = eqWrong.filter(w => eqRoot(w) === null || Math.abs(eqRoot(w) - x) > 1e-9);
      return { t: `${story}\n${xIs}として、{方程式|ほうていしき}をつくると？`, a: eq, c: opts(eq, wrong, k => `${eq.split('=')[0]}= ${eqRoot(eq) + k}`),
        h: [word, `わかっている数を、ことばの式にあてはめよう`, `${eq}`] };
    }
    const ans = `${x}${unit}`;
    return { t: story, a: ans,
      c: opts(ans, ansWrong.filter(v => v > 0 && v !== x).map(v => `${v}${unit}`), k => `${x + (k % 2 ? k : -k) > 0 ? x + (k % 2 ? k : -k) : x + k + 1}${unit}`),
      h: [`${xIs}とします。${word}`, `{方程式|ほうていしき}：${eq}`,
        `${solve.replace(/→ (\d+) = x、x = \1$/, '→ x = $1').replace(/→ x = (\d+)、x = \1$/, '→ x = $1')}　答え ${ans}`] };
  };

  if (type === 0) {                                   // 代金（1種類＋1つ）
    const a = R(6, 15) * 10, x = R(3, 9), b = R(1, 6) * 50, c = a * x + b;
    const item = pick([['りんご', '個', 'かご'], ['ノート', '冊', 'ふでばこ'], ['ジュース', '本', 'おかし']]);
    return build(`1つ${a}円の${item[0]}を何${item[1]}かと、${b}円の${item[2]}を1つ買ったら、代金は合わせて${c}円でした。${item[0]}は何${item[1]}買いましたか？`,
      `${item[0]}を x ${item[1]}`, `${a}x + ${b} = ${c}`,
      [`${a} + ${b}x = ${c}`, `${a}x ${MI} ${b} = ${c}`, `${a}x + ${b}x = ${c}`, `${a}x = ${c} + ${b}`],
      x, item[1], [x + 1, x - 1, Math.floor(c / a), (c + b) % a === 0 ? (c + b) / a : x + 2],
      `（${item[0]}の代金）＋（${item[2]}の代金）＝（合計）`,
      `${a}x = ${c} ${MI} ${b} = ${a * x}、x = ${a * x} ÷ ${a} = ${x}`);
  }
  if (type === 1) {                                   // 過不足
    let a, c, x, b, d;
    do { a = R(2, 4); c = a + R(1, 2); x = R(5, 12); b = R(1, 9); d = (c - a) * x - b; } while (d < 1 || d > 15);
    return build(`何人かの子どもに、えん筆を配ります。1人${a}本ずつ配ると${b}本あまり、1人${c}本ずつ配ると${d}本たりません。子どもは何人ですか？`,
      '子どもの人数を x 人', `${a}x + ${b} = ${c}x ${MI} ${d}`,
      [`${a}x ${MI} ${b} = ${c}x + ${d}`, `${a}x + ${b} = ${c}x + ${d}`, `${c}x + ${b} = ${a}x ${MI} ${d}`],
      x, '人', [x + 1, x - 1, b + d, x + 2],
      'えん筆の本数は、どちらの配り方でも同じ。あまる → たす、たりない → ひく',
      `${b} + ${d} = ${c}x ${MI} ${a}x → ${b + d} = ${c - a === 1 ? '' : c - a}x、x = ${x}`);
  }
  if (type === 2) {                                   // 年れい
    let S, k, x, F;
    do { S = R(8, 14); k = pick([2, 3]); x = R(2, 15); F = k * (S + x) - x; } while (F < 32 || F > 50);
    return build(`いま、父は${F}歳、子どもは${S}歳です。父の年れいが子どもの年れいの${k}倍になるのは何年後ですか？`,
      'x 年後', `${F} + x = ${k}(${S} + x)`,
      [`${F} + x = ${k * S} + x`, `${F} = ${k}(${S} + x)`, `${F} ${MI} x = ${k}(${S} ${MI} x)`, `${k}(${F} + x) = ${S} + x`],
      x, '年後', [x + 1, x - 1, F - S, x + 3],
      'x 年後は、父も子どもも x 歳ずつ年をとる',
      `${F} + x = ${k * S} + ${k}x → ${F} ${MI} ${k * S} = ${k}x ${MI} x → ${F - k * S} = ${k - 1 === 1 ? '' : k - 1}x、x = ${x}`);
  }
  if (type === 3) {                                   // 速さ（追いつく）
    let a, b, m, x;
    do { a = R(5, 8) * 10; b = a + R(1, 6) * 10; m = R(3, 12); x = a * m / (b - a); } while (!Number.isInteger(x) || x < 3 || x > 20);
    return build(`弟が家を出てから${m}分後に、兄が同じ道を追いかけました。弟は分速${a}m、兄は分速${b}mで進みます。兄は家を出てから何分後に弟に追いつきますか？`,
      '兄が出てから x 分後に追いつく', `${b}x = ${a}(x + ${m})`,
      [`${b}x = ${a}x + ${m}`, `${a}x = ${b}(x + ${m})`, `${b}(x + ${m}) = ${a}x`],
      x, '分後', [x + m, x + 1, x - 1, m],
      '追いついたとき、兄と弟が進んだ道のりは同じ。弟は（x + ' + m + '）分歩いている',
      `${b}x = ${a}x + ${a * m} → ${b - a}x = ${a * m}、x = ${x}`);
  }
  if (type === 4) {                                   // ある数
    let a, b, p, x, q;
    do { a = R(3, 7); b = R(1, a - 1); p = R(1, 9); x = R(2, 12); q = (a - b) * x + p; } while (q > 40);
    const bx = b === 1 ? 'x' : `${b}x`;
    return build(`ある数を${a}倍して${p}をたすと、${b === 1 ? 'ある数' : `ある数の${b}倍`}に${q}をたした数と同じになります。ある数はいくつですか？`,
      'ある数を x', `${a}x + ${p} = ${bx} + ${q}`,
      [`${a}x + ${p} + ${q} = ${bx}`, `${a}(x + ${p}) = ${bx} + ${q}`, `${a} + ${p}x = ${b} + ${q}x`, `${a}x ${MI} ${p} = ${bx} ${MI} ${q}`],
      x, '', [x + 1, x - 1, q - p, x + 2],
      '「ある数」を x にして、文の順に式にしよう',
      `${a}x ${MI} ${bx} = ${q} ${MI} ${p} → ${a - b === 1 ? '' : a - b}x = ${q - p}、x = ${x}`);
  }
  let n, p1, p2, x, T;                                // 2種類の代金
  n = R(8, 12); p1 = R(5, 9) * 10; p2 = p1 + R(2, 6) * 10; x = R(2, n - 2); T = p1 * (n - x) + p2 * x;
  return build(`1本${p1}円のえん筆と1本${p2}円のボールペンを、合わせて${n}本買ったら、代金は${T}円でした。ボールペンは何本買いましたか？`,
    'ボールペンを x 本', `${p1}(${n} ${MI} x) + ${p2}x = ${T}`,
    [`${p1}x + ${p2}x = ${T}`, `${p1} + ${p2}x = ${T}`, `${p1}(${n} + x) + ${p2}x = ${T}`],
    x, '本', [n - x, x + 1, x - 1, x + 2],
    `ボールペンが x 本なら、えん筆は（${n} ${MI} x）本`,
    `${p1 * n} ${MI} ${p1}x + ${p2}x = ${T} → ${p2 - p1}x = ${T - p1 * n}、x = ${x}`);
} };

// 比例と反比例（グラフの読み取りは入れていない）
const M8 = { id: 'm8', s: 'ma', lv: '中1', name: '{比例|ひれい}と{反比例|はんぴれい}', gen() {
  const type = R(0, 7);
  const prop = a => `y = ${a === 1 ? '' : a === -1 ? MI : n(a)}x`;              // y = 3x / y = −2x
  const inv = a => `y = ${a < 0 ? MI : ''}${fr(Math.abs(a), 'x')}`;            // y = 12/x
  const nz = (lo, hi) => { let v; do { v = R(lo, hi); } while (v === 0); return v; };
  const divs = a => Array.from({ length: 12 }, (_, k) => k + 1).filter(d => Math.abs(a) % d === 0);

  if (type === 0 || type === 1) {                           // 比例：式 / 値
    let a; do { a = nz(-6, 8); } while (Math.abs(a) === 1);
    const x1 = nz(-4, 5), y1 = a * x1;
    const given = `y は x に{比例|ひれい}し、x = ${n(x1)} のとき y = ${n(y1)} です。`;
    if (type === 0) {
      const ans = prop(a);
      return { t: `${given}\ny を x の式で表すと？`, a: ans,
        c: opts(ans, [prop(y1), prop(-a), inv(y1), `y = x + ${y1 - x1}`].filter(s => !s.includes('+ 0') && !s.includes('+ −')), k => prop(a + k)),
        h: ['{比例|ひれい}の式は y = ax（a は{比例定数|ひれいていすう}）', `a = y ÷ x = ${pn(y1)} ÷ ${pn(x1)} = ${n(a)}`, `答えは ${ans}`] };
    }
    let x2; do { x2 = nz(-6, 8); } while (x2 === x1);
    const v = a * x2, ans = n(v);
    return { t: `${given}\nx = ${n(x2)} のときの y の{値|あたい}は？`, a: ans,
      c: opts(ans, [n(-v), n(y1 * x2), n(y1 + x2 - x1), n(v + a)], numFb(v)),
      h: ['まず式 y = ax をもとめよう', `a = ${pn(y1)} ÷ ${pn(x1)} = ${n(a)} → ${prop(a)}`, `x = ${n(x2)} を入れて y = ${n(a)} × ${pn(x2)} = ${ans}`] };
  }
  if (type === 2 || type === 3) {                           // 反比例：式 / 値
    let a = pick([6, 8, 12, 18, 20, 24, 30, 36]); if (Math.random() < 0.3) a = -a;
    const ds = divs(a).filter(d => d !== 1 && d !== Math.abs(a));
    const x1 = pick(ds) * (Math.random() < 0.25 ? -1 : 1), y1 = a / x1;
    const given = `y は x に{反比例|はんぴれい}し、x = ${n(x1)} のとき y = ${n(y1)} です。`;
    if (type === 2) {
      const ans = inv(a);
      return { t: `${given}\ny を x の式で表すと？`, a: ans,
        c: opts(ans, [prop(a), inv(-a), `y = ${fr('x', Math.abs(a))}`, prop(y1 === 1 || y1 === -1 ? a : y1)], k => inv(a + (a > 0 ? k : -k))),
        h: ['{反比例|はんぴれい}の式は y = ⟦a/x⟧（a は{比例定数|ひれいていすう}）', `a = x × y = ${pn(x1)} × ${pn(y1)} = ${n(a)}`, `答えは ${ans}`] };
    }
    let x2; do { x2 = pick(divs(a)) * (Math.random() < 0.25 ? -1 : 1); } while (x2 === x1);
    const v = a / x2, ans = n(v);
    return { t: `${given}\nx = ${n(x2)} のときの y の{値|あたい}は？`, a: ans,
      c: opts(ans, [n(-v), Number.isInteger(y1 * x2 / x1) ? n(y1 * x2 / x1) : n(v + 1), n(a * x2), n(y1)], numFb(v)),
      h: ['まず a = x × y をもとめよう', `a = ${pn(x1)} × ${pn(y1)} = ${n(a)} → ${inv(a)}`, `x = ${n(x2)} を入れて y = ${n(a)} ÷ ${pn(x2)} = ${ans}`] };
  }
  if (type === 4) {                                         // ことばの関係を式に
    const p = R(6, 15) * 10, S = pick([12, 18, 24, 30, 36]), d = pick([60, 90, 120, 150]), v = R(5, 8) * 10, L = pick([60, 80, 100, 120]), w = R(3, 9), N = pick([24, 30, 36, 48]);
    const S6 = pick([
      [`1個${p}円のパンを x 個買ったときの代金 y 円`, prop(p), 'p', p, '代金 ＝ 1個のねだん × 個数'],
      [`面積が${S}cm²の長方形の、たて x cm と横 y cm`, inv(S), 'i', S, 'たて × 横 ＝ 面積 なので x × y ＝ ' + S],
      [`${d}km の道のりを、時速 x km で進むときにかかる時間 y 時間`, inv(d), 'i', d, '時間 ＝ 道のり ÷ 速さ'],
      [`分速${v}m で x 分歩いたときの道のり y m`, prop(v), 'p', v, '道のり ＝ 速さ × 時間'],
      [`${L}L 入る水そうに、毎分 x L ずつ水を入れたとき、いっぱいになるまでの時間 y 分`, inv(L), 'i', L, '時間 ＝ 全部の量 ÷ 1分に入る量'],
      [`1本${w}g のくぎ x 本の重さ y g`, prop(w), 'p', w, '全体の重さ ＝ 1本の重さ × 本数'],
      [`${N}個のあめを x 人で同じ数ずつ分けたときの、1人分の個数 y 個`, inv(N), 'i', N, '1人分 ＝ 全部の数 ÷ 人数']]);
    const [txt, ans, kind, k, word] = S6;
    return { t: `${txt}。\ny を x の式で表すと？`, a: ans,
      c: opts(ans, [kind === 'p' ? inv(k) : prop(k), `y = x + ${k}`, `y = ${fr('x', k)}`, `y = ${k} ${MI} x`], j => prop(k + j)),
      h: [`ことばの式：${word}`, kind === 'p' ? `x が2倍・3倍になると y も2倍・3倍 → {比例|ひれい}` : `x が2倍・3倍になると y は⟦1/2⟧・⟦1/3⟧ → {反比例|はんぴれい}`, `答えは ${ans}`] };
  }
  if (type === 5) {                                         // 比例する / 反比例するのはどれ？
    const wantP = Math.random() < 0.5;
    const P = pick([`1本${R(5, 9) * 10}円のえん筆 x 本の代金 y 円`, `秒速${R(2, 6)}m で x 秒進んだ道のり y m`, `1まい${R(2, 9)}g の紙 x まいの重さ y g`]);
    const I = pick([`${pick([24, 36, 48])}km の道のりを時速 x km で進む時間 y 時間`, `面積${pick([20, 24, 30])}cm² の長方形のたて x cm と横 y cm`, `${pick([30, 40, 60])}まいのカードを x 人で分けた1人分 y まい`]);
    const NN = mix([`${R(5, 9) * 100}円持っていて、x 円使ったときの残り y 円`, `1辺 x cm の正方形の面積 y cm²`, `${R(3, 9) * 10}cm のひもから x cm 切り取った残り y cm`, `x 歳の人の身長 y cm`]).slice(0, 2);
    const ans = wantP ? P : I;
    return { t: `y が x に${wantP ? '{比例|ひれい}' : '{反比例|はんぴれい}'}するものはどれ？`, a: ans, c: [wantP ? I : P, ...NN],
      h: [wantP ? '{比例|ひれい}は y = ax の形。x が2倍になると y も2倍' : '{反比例|はんぴれい}は y = ⟦a/x⟧ の形。x が2倍になると y は⟦1/2⟧倍', 'それぞれ、y を x の式で表してみよう（残りの数や面積 x² は、どちらでもない）', `答えは「${ans}」`] };
  }
  if (type === 6) {                                         // 座標
    const x = nz(-6, 6), y = nz(-6, 6);
    const dir = (v, p, m) => `${v > 0 ? p : m}へ${Math.abs(v)}`;
    const pt = (a, b) => `(${n(a)}, ${n(b)})`, ans = pt(x, y);
    return { t: `点 P は、{原点|げんてん}から${dir(x, '右', '左')}、${dir(y, '上', '下')} 進んだところにあります。点 P の{座標|ざひょう}は？`, a: ans,
      c: opts(ans, [pt(y, x), pt(-x, y), pt(x, -y), pt(-x, -y)], k => pt(x + k, y)),
      h: ['{座標|ざひょう}は（x {座標|ざひょう}, y {座標|ざひょう}）の順に書きます', '右は +、左は −、上は +、下は −', `x は ${n(x)}、y は ${n(y)} → ${ans}`] };
  }
  // 表から式を見つける
  const isP = Math.random() < 0.5;
  if (isP) {
    let a; do { a = nz(-5, 6); } while (Math.abs(a) === 1);
    const xs = [1, 2, 3, 4], ans = prop(a);
    return { t: `x と y の{関係|かんけい}が下の表のようになっています。\nx：${xs.join('、')}\ny：${xs.map(x => n(a * x)).join('、')}\ny を x の式で表すと？`, a: ans,
      c: opts(ans, [inv(a), prop(-a), `y = x + ${Math.abs(a) - 1}`, prop(a + 1)].filter(s => !s.includes('+ 0')), k => prop(a + k + 1)),
      h: ['x が2倍、3倍になると y はどうなる？', `y ÷ x がいつも ${n(a)} → {比例|ひれい}`, `答えは ${ans}`] };
  }
  const a = pick([12, 24, 36, 60]), xs = [1, 2, 3, 4, 6].filter(x => a % x === 0).slice(0, 4), ans = inv(a);
  return { t: `x と y の{関係|かんけい}が下の表のようになっています。\nx：${xs.join('、')}\ny：${xs.map(x => a / x).join('、')}\ny を x の式で表すと？`, a: ans,
    c: opts(ans, [prop(a), inv(a / 2), `y = ${fr('x', a)}`, `y = ${a} ${MI} x`], k => inv(a + k * 6)),
    h: ['x が2倍、3倍になると y はどうなる？', `x × y がいつも ${a} → {反比例|はんぴれい}`, `答えは ${ans}`] };
} };

/* ───────── 英語 ───────── */

const ABC = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';

const E1 = { id: 'e1', s: 'en', lv: '小学校', name: 'アルファベットの{順番|じゅんばん}', gen() {
  const i = R(0, 24), low = Math.random() < 0.4;
  const f = ch => (low ? ch.toLowerCase() : ch);
  const L = f(ABC[i]), ans = f(ABC[i + 1]);
  const around = ABC.slice(Math.max(0, i - 2), i + 1).split('').map(f).join(' ');
  return { t: `アルファベットで「${L}」の次の文字は？`, a: ans,
    c: opts(ans, [i > 0 ? f(ABC[i - 1]) : f(ABC[i + 3]), f(ABC[Math.min(i + 2, 25)]), f(ABC[(i + 5) % 26])], k => f(ABC[(i + 6 + k) % 26])),
    h: ['A B C D E F G … と、声に出して言ってみよう。', `${around} → ？`, `「${L}」の次は「${ans}」`] };
} };

const LOOKS = { a: 'oed', b: 'dpq', c: 'eoa', d: 'bpq', e: 'aoc', f: 'tlj', g: 'qyj', h: 'nkb', i: 'jlt', j: 'iyl', k: 'hxy', l: 'ijt', m: 'nwh',
  n: 'mhu', o: 'aec', p: 'qbd', q: 'pdb', r: 'nmf', s: 'zcx', t: 'fli', u: 'vnw', v: 'uwy', w: 'vmu', x: 'kzy', y: 'vjg', z: 'sxn' };
const ABC_WORD = { a: 'apple', b: 'bag', c: 'cat', d: 'dog', e: 'egg', f: 'fish', g: 'game', h: 'hat', i: 'ink', j: 'juice', k: 'king', l: 'lemon', m: 'milk',
  n: 'nose', o: 'orange', p: 'pen', q: 'queen', r: 'rabbit', s: 'sun', t: 'tennis', u: 'umbrella', v: 'violin', w: 'water', x: 'box', y: 'yellow', z: 'zoo' };

const E2 = { id: 'e2', s: 'en', lv: '小学校', name: '{大文字|おおもじ}と{小文字|こもじ}', gen() {
  const U = pick(ABC.split('')), l = U.toLowerCase(), w = ABC_WORD[l];
  const where = l === 'x' ? 'の終わり' : 'のはじめ';
  return { t: `「${U}」の{小文字|こもじ}はどれ？`, a: l, c: LOOKS[l].split(''),
    h: ['形がにている文字に気をつけよう（b・d・p・q／m・n・h など）。', `「${w}」${where}の文字を思い出そう。`, `「${U}」の{小文字|こもじ}は「${l}」（${w}）`] };
} };

const WORDS = [
  ['apple', 'りんご', 'アップル', '食べ物・飲み物'], ['water', '水', 'ウォーター', '食べ物・飲み物'], ['milk', '牛乳', 'ミルク', '食べ物・飲み物'],
  ['breakfast', '朝ごはん', 'ブレックファスト', '食べ物・飲み物'], ['lunch', '昼ごはん', 'ランチ', '食べ物・飲み物'],
  ['book', '本', 'ブック', '学校'], ['desk', '机', 'デスク', '学校'], ['school', '学校', 'スクール', '学校'],
  ['teacher', '先生', 'ティーチャー', '学校'], ['student', '生徒', 'ステューデント', '学校'], ['friend', '友だち', 'フレンド', '学校'],
  ['father', '父', 'ファーザー', '家族'], ['mother', '母', 'マザー', '家族'], ['brother', '兄・弟', 'ブラザー', '家族'], ['sister', '姉・妹', 'シスター', '家族'],
  ['morning', '朝', 'モーニング', '時'], ['night', '夜', 'ナイト', '時'], ['today', '今日', 'トゥデイ', '時'], ['tomorrow', '明日', 'トゥモロー', '時'],
  ['Sunday', '日曜日', 'サンデー', '曜日'], ['Monday', '月曜日', 'マンデー', '曜日'], ['Friday', '金曜日', 'フライデー', '曜日'], ['Saturday', '土曜日', 'サタデー', '曜日'],
  ['English', '英語', 'イングリッシュ', '教科'], ['math', '数学', 'マス', '教科'], ['science', '理科', 'サイエンス', '教科'], ['music', '音楽', 'ミュージック', '教科'],
  ['library', '図書館', 'ライブラリー', '場所'], ['park', '公園', 'パーク', '場所'], ['station', '駅', 'ステーション', '場所'],
  ['hospital', '病院', 'ホスピタル', '場所'], ['house', '家', 'ハウス', '場所'],
  ['big', '大きい', 'ビッグ', 'ようす'], ['small', '小さい', 'スモール', 'ようす'], ['new', '新しい', 'ニュー', 'ようす'], ['old', '古い', 'オールド', 'ようす'],
  ['happy', 'うれしい', 'ハッピー', 'ようす'], ['busy', 'いそがしい', 'ビジー', 'ようす'], ['hungry', 'おなかがすいた', 'ハングリー', 'ようす'],
  ['play', '（スポーツを）する', 'プレイ', '動作'], ['like', '好きだ', 'ライク', '動作'], ['eat', '食べる', 'イート', '動作'], ['drink', '飲む', 'ドリンク', '動作'],
  ['study', '勉強する', 'スタディ', '動作'], ['read', '読む', 'リード', '動作'], ['write', '書く', 'ライト', '動作'], ['speak', '話す', 'スピーク', '動作'],
  ['swim', '泳ぐ', 'スイム', '動作'], ['run', '走る', 'ラン', '動作'], ['go', '行く', 'ゴー', '動作'], ['come', '来る', 'カム', '動作'],
  ['always', 'いつも', 'オールウェイズ', '回数'], ['often', 'よく', 'オフン', '回数'], ['sometimes', 'ときどき', 'サムタイムズ', '回数'],
];

const E3 = { id: 'e3', s: 'en', lv: '中1', name: 'よく出る{単語|たんご}', gen() {
  const [en, ja, kana, cat] = pick(WORDS);
  const same = mix(WORDS.filter(w => w[3] === cat && w[0] !== en));
  if (Math.random() < 0.5) {
    return { t: `「${en}」の{意味|いみ}は？`, a: ja, c: opts(ja, same.map(w => w[1]), () => pick(WORDS)[1]),
      h: [`「${cat}」の{仲間|なかま}の単語です。`, `読み方は「${kana}」。`, `${en}（${kana}）＝ ${ja}`] };
  }
  return { t: `「${ja}」を英語にすると？`, a: en, c: opts(en, same.map(w => w[0]), () => pick(WORDS)[0]),
    h: [`「${cat}」の{仲間|なかま}の単語です。`, `「${en[0]}」で始まる、${en.length}文字の単語。読み方は「${kana}」。`, `${ja} ＝ ${en}（${kana}）`] };
} };

const BE_S = [['I', 'am'], ['You', 'are'], ['He', 'is'], ['She', 'is'], ['Tom', 'is'], ['My mother', 'is'], ['We', 'are'], ['They', 'are'], ['Ken and I', 'are']];
const BE_C = ['happy', 'busy', 'tired', 'hungry', 'from Ehime', 'in the library'];
const BE_Q = [['you', 'Are'], ['he', 'Is'], ['she', 'Is'], ['Tom', 'Is'], ['they', 'Are']];
// 主語ごとの具体的なヒント（My mother → She と同じ、など。答えの be動詞そのものは書かない）
const SUBJ_AS = { tom: ['男の人1人', 'he（彼）'], ken: ['男の人1人', 'he（彼）'], 'my mother': ['女の人1人', 'she（彼女）'], 'my sister': ['女の人1人', 'she（彼女）'], 'your sister': ['女の人1人', 'she（彼女）'],
  'my father': ['男の人1人', 'he（彼）'], 'your father': ['男の人1人', 'he（彼）'], 'ken and i': ['「ケンと私」で2人', 'we（私たち）'],
  'my friends': ['友達が2人以上', 'they（彼ら）'], 'your parents': ['両親で2人', 'they（彼ら）'] };
const SUBJ_IS = { i: '「私」。自分のこと', you: '「あなた」。2人以上のときと同じ形を使う', he: '「彼」。自分でも相手でもない1人', she: '「彼女」。自分でも相手でもない1人',
  we: '「私たち」。自分を入れて2人以上', they: '「彼ら」。2人以上', this: '「これ」。1つのもの', it: '「それ」。1つのもの' };
const subjHint = S => { const k = S.toLowerCase(), a = SUBJ_AS[k];
  return a ? `「${S}」は${a[0]}。${a[1]}と同じと考えよう。` : `「${S}」は${SUBJ_IS[k]}。`; };
const BE_RULE = 'I → am ／ you と、2人以上・2つ以上 → are ／ それ以外の1人・1つ → is';

const E4 = { id: 'e4', s: 'en', lv: '中1', name: 'be{動詞|どうし}（am・is・are）', gen() {
  const r = Math.random();
  if (r < 0.2) {
    const [S, ans] = pick([['This', 'is'], ['It', 'is']]), C = pick(['my bag', 'new', 'big']);
    return { t: `${S} ${BLANK} ${C}.`, a: ans, c: ['am', 'are', 'be'],
      h: [subjHint(S), BE_RULE, `{主語|しゅご}は「${S}」（1つ）なので is。${S} is ${C}.`] };
  }
  if (r < 0.4) {
    const [S, ans] = pick(BE_Q), C = pick(BE_C);
    return { t: `${BLANK} ${S} ${C}?`, a: ans, c: ['Am', 'Is', 'Are', 'Do'].filter(x => x !== ans),
      h: [subjHint(S), '{疑問文|ぎもんぶん}は be{動詞|どうし}を文の先頭に出します。' + BE_RULE, `{主語|しゅご}は「${S}」なので「${ans}」。${ans} ${S} ${C}?`] };
  }
  const [S, ans] = pick(BE_S), C = pick(BE_C);
  return { t: `${S} ${BLANK} ${C}.`, a: ans, c: ['am', 'is', 'are', 'be'].filter(x => x !== ans),
    h: [subjHint(S), BE_RULE, `{主語|しゅご}は「${S}」なので「${ans}」。${S} ${ans} ${C}.`] };
} };

const V = [['play', 'plays', 'tennis every day'], ['like', 'likes', 'music'], ['have', 'has', 'a dog'], ['study', 'studies', 'English every day'],
  ['watch', 'watches', 'TV every day'], ['go', 'goes', 'to school every day'], ['eat', 'eats', 'breakfast every day'], ['speak', 'speaks', 'Japanese']];
const V_BASE = ['I', 'You', 'We', 'They', 'My friends'];
const V_S = ['He', 'She', 'Ken', 'My sister'];

const E5 = { id: 'e5', s: 'en', lv: '中1', name: '{一般|いっぱん}{動詞|どうし}（s がつく形・don\'t）', gen() {
  const [base, sf, tail] = pick(V), three = Math.random() < 0.55, S = three ? pick(V_S) : pick(V_BASE);
  if (Math.random() < 0.65) {
    const ans = three ? sf : base;
    return { t: `${S} ${BLANK} ${tail}.`, a: ans, c: [three ? base : sf, `is ${base}`, `am ${base}`],
      h: [subjHint(S),
        'それ以外の1人（he・she・Ken など）のときは、{動詞|どうし}に s／es をつけます（have は has）。',
        `{主語|しゅご}は「${S}」→「${ans}」。${S} ${ans} ${tail}.`] };
  }
  const ans = three ? "doesn't" : "don't", obj = tail.replace(' every day', '');
  return { t: `${S} ${BLANK} ${base} ${obj}.`, a: ans, c: ["don't", "doesn't", "isn't", "aren't"].filter(x => x !== ans),
    h: [subjHint(S),
      'I・you・2人以上 → don\'t ／ それ以外の1人 → doesn\'t（あとの動詞は s をつけない形）',
      `{主語|しゅご}は「${S}」→「${ans}」。${S} ${ans} ${base} ${obj}.`] };
} };

const UNITS = [M1, M2, M3, M4, M5, M6, M7, M8, E1, E2, E3, E4, E5];
