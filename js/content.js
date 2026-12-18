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
const BE_RULE = 'I → am ／ you と、2人以上・2つ以上 → are ／ それ以外の1人・1つ → is';

const E4 = { id: 'e4', s: 'en', lv: '中1', name: 'be{動詞|どうし}（am・is・are）', gen() {
  const r = Math.random();
  if (r < 0.2) {
    const [S, ans] = pick([['This', 'is'], ['It', 'is']]), C = pick(['my bag', 'new', 'big']);
    return { t: `${S} ${BLANK} ${C}.`, a: ans, c: ['am', 'are', 'be'],
      h: ['{主語|しゅご}（〜は）を見て、be{動詞|どうし}を決めます。', BE_RULE, `{主語|しゅご}は「${S}」（1つ）なので is。${S} is ${C}.`] };
  }
  if (r < 0.4) {
    const [S, ans] = pick(BE_Q), C = pick(BE_C);
    return { t: `${BLANK} ${S} ${C}?`, a: ans, c: ['Am', 'Is', 'Are', 'Do'].filter(x => x !== ans),
      h: ['{疑問文|ぎもんぶん}（〜ですか？）は、be{動詞|どうし}を文の先頭に出します。', BE_RULE, `{主語|しゅご}は「${S}」なので「${ans}」。${ans} ${S} ${C}?`] };
  }
  const [S, ans] = pick(BE_S), C = pick(BE_C);
  return { t: `${S} ${BLANK} ${C}.`, a: ans, c: ['am', 'is', 'are', 'be'].filter(x => x !== ans),
    h: ['{主語|しゅご}（〜は）を見て、be{動詞|どうし}を決めます。', BE_RULE, `{主語|しゅご}は「${S}」なので「${ans}」。${S} ${ans} ${C}.`] };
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
      h: ['{主語|しゅご}が「I・you・2人以上」か、「それ以外の1人」かを見ます。',
        'それ以外の1人（he・she・Ken など）のときは、{動詞|どうし}に s／es をつけます（have は has）。',
        `{主語|しゅご}は「${S}」→「${ans}」。${S} ${ans} ${tail}.`] };
  }
  const ans = three ? "doesn't" : "don't", obj = tail.replace(' every day', '');
  return { t: `${S} ${BLANK} ${base} ${obj}.`, a: ans, c: ["don't", "doesn't", "isn't", "aren't"].filter(x => x !== ans),
    h: ['「〜しません」は、{動詞|どうし}の前に don\'t か doesn\'t を入れます。',
      'I・you・2人以上 → don\'t ／ それ以外の1人 → doesn\'t（あとの動詞は s をつけない形）',
      `{主語|しゅご}は「${S}」→「${ans}」。${S} ${ans} ${base} ${obj}.`] };
} };

const UNITS = [M1, M2, M3, M4, M5, M6, E1, E2, E3, E4, E5];
