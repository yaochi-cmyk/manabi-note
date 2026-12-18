// 漢検4級の単元（データは kanken4.js）。313字を40字ずつ8つに分ける。
// 答えが2つにならないよう、まちがいの選択肢は「その読みでは読まない字・読み」だけから作る。
(function () {
  const kata = s => s.replace(/[ぁ-ゖ]/g, c => String.fromCharCode(c.charCodeAt(0) + 0x60));
  const NUM = '①②③④⑤⑥⑦⑧⑨⑩';
  const SIZE = 40;
  const groups = [];
  for (let i = 0; i < KANKEN4.length; i += SIZE) groups.push(KANKEN4.slice(i, i + SIZE));

  const isKanji = c => /[\u4e00-\u9fff]/.test(c);
  // 「ぱ→は」「っ→つ/く/ち/き」をそろえて、同じ読みかどうかを見る
  const DV = { が: 'か', ぎ: 'き', ぐ: 'く', げ: 'け', ご: 'こ', ざ: 'さ', じ: 'し', ず: 'す', ぜ: 'せ', ぞ: 'そ', だ: 'た', ぢ: 'ち', づ: 'つ', で: 'て', ど: 'と',
    ば: 'は', び: 'ひ', ぶ: 'ふ', べ: 'へ', ぼ: 'ほ', ぱ: 'は', ぴ: 'ひ', ぷ: 'ふ', ぺ: 'へ', ぽ: 'ほ' };
  const norm = r => (DV[r[0]] || r[0]) + r.slice(1).replace(/[っきくちつ]$/, '');
  const reads = d => [...d.on, ...d.kun];
  const canRead = (d, seg) => reads(d).some(r => norm(r) === norm(seg));
  const readingsOf = d => `音読み：${d.on.map(kata).join('・') || 'なし'}　訓読み：${d.kf.join('・') || 'なし'}`;

  function yomi(d, w, g) {
    const [word, ans, segs] = w, chars = [...word], idx = chars.indexOf(d.k), seg = segs[idx];
    const isOn = d.on.some(r => norm(r) === norm(seg));
    const single = chars.filter(isKanji).length === 1;
    // 1字だけのことば（床・汚れる など）は、その字のほかの読みも正解になりうるので使わない
    const own = single ? [] : reads(d).filter(r => norm(r) !== norm(seg));
    const pool = mix(g.filter(x => x !== d)).flatMap(x => (isOn ? x.on : x.kun));
    const swap = r => segs.map((s, i) => (i === idx ? r : s)).join('');
    const okAlt = r => r && norm(r) !== norm(seg) && !(single && canRead(d, r));
    const others = chars.map((c, i) => (i !== idx && isKanji(c) ? `「${c}」＝${segs[i]}` : '')).filter(Boolean);
    return { t: `「${word}」の読みは？`, a: ans,
      c: opts(ans, [...mix(own), ...pool].filter(okAlt).map(swap), () => swap(pick(pick(KANKEN4).on.concat(['か'])))),
      h: [others.length ? `ほかの字の読み：${others.join('　')}　あとは「${d.k}」の読み方を考えよう` : `「${d.k}」は${isOn ? '音読み' : '訓読み'}で読みます`,
        `「${d.k}」の${readingsOf(d)}`, `${word} ＝ ${ans}`] };
  }

  function kaki(d, w, g) {
    const [word, ans, segs] = w, chars = [...word], idx = chars.indexOf(d.k), seg = segs[idx];
    const isOn = d.on.some(r => norm(r) === norm(seg));
    const fine = x => x !== d && !canRead(x, seg);         // 同じ読みをもつ字はまちがいに使わない
    const cands = [...mix(g.filter(fine)), ...mix(KANKEN4.filter(fine))].map(x => x.k);
    const swap = c => chars.map((x, i) => (i === idx ? c : x)).join('');
    const shown = isOn && chars.every(isKanji) ? kata(ans) : ans;
    const ow = d.w.find(x => x[0] !== word);
    return { t: `「${shown}」を漢字で書くと？`, a: word,
      c: opts(word, cands.map(swap), () => swap(pick(KANKEN4.filter(fine)).k)),
      h: [ow ? `この字は「${ow[0].replace(d.k, '○')}」（${ow[1]}）の ○ にも入ります` : `「${shown === ans ? seg : kata(seg)}」と読む部分の漢字を考えよう`,
        `答えの字は「${d.k}」　${readingsOf(d)}`, `${ans} ＝ ${word}`] };
  }

  groups.forEach((g, i) => {
    UNITS.push({ id: 'k' + (i + 1), s: 'kj', lv: '漢検4級', need: 8,
      name: `4級${NUM[i]}（${g[0].k}〜${g[g.length - 1].k}）`,
      gen() {
        const d = pick(g), w = pick(d.w);
        return Math.random() < 0.5 ? yomi(d, w, g) : kaki(d, w, g);
      } });
  });
})();
