// 英語の続き（中1）：複数形と代名詞／疑問詞／命令文と can／現在進行形／過去形
(function () {
  const B = '（　）';
  const cap = s => s[0].toUpperCase() + s.slice(1);
  const CVC = w => /[aeiou][^aeiouwyx]$/.test(w) && !/[aeiou]{2}[^aeiou]$/.test(w);   // 最後の字を重ねそうな形（run・stop など）
  const uniq3 = (ans, cands) => opts(ans, cands, k => ans + 's'.repeat(k));

  /* ── 複数形と代名詞 ── */
  const NOUN = [['book', 'books', '本'], ['apple', 'apples', 'りんご'], ['dog', 'dogs', '犬'], ['pen', 'pens', 'ペン'], ['box', 'boxes', '箱'],
    ['bus', 'buses', 'バス'], ['dish', 'dishes', '皿'], ['watch', 'watches', 'うで時計'], ['city', 'cities', '都市'], ['country', 'countries', '国'],
    ['baby', 'babies', '赤ちゃん'], ['child', 'children', '子ども'], ['man', 'men', '男の人'], ['woman', 'women', '女の人'], ['foot', 'feet', '足'],
    ['tooth', 'teeth', '歯'], ['knife', 'knives', 'ナイフ'], ['leaf', 'leaves', '葉'], ['tomato', 'tomatoes', 'トマト'], ['potato', 'potatoes', 'じゃがいも']];
  const NUM = ['two', 'three', 'four', 'five', 'many'];
  const pluralRule = (b, p) => p === b + 's' ? 'ふつうは s をつける'
    : p === b + 'es' ? 's・x・sh・ch・o で終わる語は es をつける'
    : p.endsWith('ies') ? '「子音字＋y」で終わる語は、y を i にかえて es'
    : p.endsWith('ves') ? 'f・fe で終わる語は、f を v にかえて es'
    : '形がかわる{特別|とくべつ}な語（そのまま覚える）';
  // 代名詞：主格・所有格・目的格・所有代名詞・意味
  const PRO = [['I', 'my', 'me', 'mine', '私'], ['you', 'your', 'you', 'yours', 'あなた'], ['he', 'his', 'him', 'his', '彼'], ['she', 'her', 'her', 'hers', '彼女'],
    ['we', 'our', 'us', 'ours', '私たち'], ['they', 'their', 'them', 'theirs', '彼ら']];
  const CASE = ['は（〜は）', 'の（〜の）', 'を（〜を・〜に）', 'のもの（〜のもの）'];
  const E6 = { id: 'e6', s: 'en', lv: '中1', name: '{複数形|ふくすうけい}と{代名詞|だいめいし}', gen() {
    const r = Math.random();
    if (r < 0.35) {
      const [b, p, ja] = pick(NOUN), num = pick(NUM);
      const wrong = [b, b + 's', b + 'es', b.replace(/y$/, 'ies'), b.replace(/fe?$/, 'ves'), p + 's'];
      return { t: `I have ${num} ${B}.（${ja}）`, a: p, c: opts(p, mix(wrong), k => b + 'x'.repeat(k)),
        h: ['2つ以上のときは、名詞を{複数形|ふくすうけい}にします。', pluralRule(b, p), `${b} → ${p}。I have ${num} ${p}.`] };
    }
    if (r < 0.75) {
      const row = pick(PRO), k = R(0, 3), ans = row[k], ja = row[4];
      let t, S;
      if (k === 0) { S = ['he', 'she'].includes(row[0]) ? 'likes' : 'like'; t = `${B} ${S} music.（${ja}は）`; }
      else if (k === 1) t = `This is ${B} bag.（${ja}の）`;
      else if (k === 2) t = `Ken knows ${B}.（${ja}を）`;
      else t = `This bag is ${B}.（${ja}のもの）`;
      const a2 = k === 0 ? cap(ans) : ans;
      const others = row.slice(0, 4).filter(x => x !== ans).map(x => (k === 0 ? cap(x) : x));
      const more = PRO.filter(p => p !== row).map(p => (k === 0 ? cap(p[k]) : p[k]));
      return { t, a: a2, c: opts(a2, [...new Set(others)].concat(mix(more)), () => 'it'),
        h: ['日本語の「〜は・〜の・〜を・〜のもの」を見て、形を決めます。', `${ja}：${row.slice(0, 4).join(' ／ ')}（${CASE.join('・')}）`, `「${ja}${CASE[k].split('（')[0]}」→ ${ans}`] };
    }
    const three = Math.random() < 0.5, S = three ? pick(['Ken', 'your sister', 'he', 'she']) : pick(['you', 'they', 'your parents']);
    const [base, , tail] = pick([['play', 0, 'soccer'], ['like', 0, 'cats'], ['have', 0, 'a bike'], ['study', 0, 'math'], ['speak', 0, 'English']]);
    if (Math.random() < 0.5) {
      const ans = three ? 'Does' : 'Do';
      return { t: `${B} ${S} ${base} ${tail}?`, a: ans, c: ['Do', 'Does', 'Is', 'Are'].filter(x => x !== ans),
        h: ['一般動詞の{疑問文|ぎもんぶん}は、Do か Does を文の先頭に出します。', 'he・she・Ken など「それ以外の1人」→ Does ／ you・2人以上 → Do', `{主語|しゅご}は「${S}」→ ${ans}。${ans} ${S} ${base} ${tail}?`] };
    }
    const sub = three ? (S === 'your sister' || S === 'she' ? 'she' : 'he') : (S === 'you' ? 'I' : 'they'), ans = three ? 'does' : 'do';
    return { t: `${cap(three ? 'Does' : 'Do')} ${S} ${base} ${tail}? — Yes, ${sub} ${B}.`, a: ans, c: ['do', 'does', 'is', 'are', 'am'].filter(x => x !== ans).slice(0, 3),
      h: ['答えの文は、たずねた文の Do・Does をそのまま使います。', 'Do 〜？ → Yes, 〜 do. ／ Does 〜？ → Yes, 〜 does.', `Yes, ${sub} ${ans}.`] };
  } };

  /* ── 疑問詞 ── */
  // [問題文（先頭が空らん）, 答え, 使わない選択肢（どちらでも通じてしまう語）, 意味]
  const WH = [['is this? — It\'s a pen.', 'What', [], '何'], ['time is it? — It\'s seven.', 'What', ['Which'], '何'],
    ['sport do you like? — I like tennis.', 'What', ['Which'], '何'], ['is that boy? — He is Ken.', 'Who', [], 'だれ'],
    ['is your teacher? — Ms. Sato is.', 'Who', [], 'だれ'], ['do you live? — I live in Matsuyama.', 'Where', [], 'どこ'],
    ['is your mother? — She is in the kitchen.', 'Where', [], 'どこ'], ['is your birthday? — It\'s May 5.', 'When', [], 'いつ'],
    ['do you play tennis? — On Sundays.', 'When', [], 'いつ'], ['do you go to school? — By bike.', 'How', [], 'どうやって'],
    ['old are you? — I\'m thirteen.', 'How', [], 'どのくらい'], ['many pens do you have? — I have three.', 'How', [], 'いくつ'],
    ['bag is this? — It\'s mine.', 'Whose', ['Which'], 'だれの'], ['do you like, dogs or cats? — I like cats.', 'Which', ['What'], 'どちら']];
  const WHS = ['What', 'Who', 'Where', 'When', 'How', 'Whose', 'Which'];
  const WH_HINT = 'What＝何 ／ Who＝だれ ／ Where＝どこ ／ When＝いつ ／ How＝どうやって・どのくらい ／ Whose＝だれの ／ Which＝どちら';
  const E7 = { id: 'e7', s: 'en', lv: '中1', name: '{疑問詞|ぎもんし}（What・Who・Where など）', gen() {
    if (Math.random() < 0.25) {
      const [, ans, , ja] = pick(WH.filter(w => !['How'].includes(w[1]) || w[3] === 'どうやって'));
      return { t: `「${ja}」をたずねるときに使う英語は？`, a: ans, c: opts(ans, mix(WHS), () => 'What'),
        h: ['{疑問詞|ぎもんし}は、文の先頭に置いてたずねることばです。', WH_HINT, `「${ja}」→ ${ans}`] };
    }
    const [rest, ans, ng] = pick(WH);
    return { t: `${B} ${rest}`, a: ans, c: opts(ans, mix(WHS.filter(w => !ng.includes(w))), () => 'What'),
      h: ['答えの文（— のあと）を見て、何をたずねているか考えます。', WH_HINT, `答えが「${rest.split('— ')[1]}」なので ${ans}。`] };
  } };

  /* ── 命令文と can ── */
  const ACT = [['play', 'the piano', 'ピアノをひく'], ['swim', 'fast', '速く泳ぐ'], ['speak', 'English', '英語を話す'], ['cook', 'curry', 'カレーを作る'],
    ['run', 'fast', '速く走る'], ['ride', 'a bike', '自転車に乗る'], ['read', 'this kanji', 'この漢字を読む']];
  const E8 = { id: 'e8', s: 'en', lv: '中1', name: '{命令文|めいれいぶん}と can', gen() {
    const r = Math.random();
    if (r < 0.4) {
      const k = R(0, 3);
      const Q = [[`${B} the window, please.（{窓|まど}を{開|あ}けてください）`, 'Open', ['Opens', 'Opening', 'Is open'], '「〜しなさい・〜してください」は、主語なしで動詞から始めます（s はつけない）。', 'Open the window, please.'],
        [`${B} run in the classroom.（{教室|きょうしつ}で{走|はし}ってはいけません）`, "Don't", ['Not', 'No', "Doesn't"], '「〜してはいけません」は、Don\'t ＋ 動詞 で始めます。', "Don't run in the classroom."],
        [`${B} quiet in the library.（{図書館|としょかん}では{静|しず}かにしなさい）`, 'Be', ['Is', 'Are', 'Do'], 'be動詞の命令文は、Be で始めます（am・is・are は使わない）。', 'Be quiet in the library.'],
        [`${B} play soccer after school.（{放課後|ほうかご}サッカーをしよう）`, "Let's", ['Let', 'Lets', "Don't"], '「〜しよう」とさそうときは、Let\'s ＋ 動詞 。', "Let's play soccer after school."]][k];
      return { t: Q[0], a: Q[1], c: Q[2], h: ['日本語の文の終わり（〜しなさい・〜してはいけない・〜しよう）を見ます。', Q[3], Q[4]] };
    }
    const [v, o, ja] = pick(ACT), S = pick(['She', 'Ken', 'I', 'They', 'My brother']), sub = { She: 'she', Ken: 'he', I: 'I', They: 'they', 'My brother': 'he' }[S];
    const k = R(0, 3);
    if (k === 0) return { t: `${S} can ${B} ${o}.（${ja}ことができる）`, a: v, c: [v + 's', v + (v.endsWith('e') ? 'd' : 'ed'), 'to ' + v].map(x => x.replace('runed', 'runned').replace('swimed', 'swimmed')).slice(0, 3),
      h: ['can のあとの動詞は、いつも「もとの形」（s も ing もつけない）。', 'can ＋ 動詞のもとの形 ＝〜できる', `${S} can ${v} ${o}.`] };
    if (k === 1) return { t: `${S} ${B} ${v} ${o}.（${ja}ことができない）`, a: "can't", c: ["don't", "doesn't", "isn't"],
      h: ['「〜できない」は、can\'t（cannot）。', 'can\'t ＋ 動詞のもとの形', `${S} can't ${v} ${o}.`] };
    if (k === 2) { const S2 = { She: 'she', Ken: 'Ken', I: 'you', They: 'they', 'My brother': 'your brother' }[S], a2 = { I: 'I' }[S] || sub;
      return { t: `${B} ${S2} ${v} ${o}? — Yes, ${a2} can.`, a: 'Can', c: ['Do', 'Does', 'Is'],
        h: ['答えが「Yes, 〜 can.」なので、can の{疑問文|ぎもんぶん}です。', '「〜できますか？」は、Can を文の先頭に出します。', `Can ${S2} ${v} ${o}?`] }; }
    const S3 = { She: 'she', Ken: 'Ken', I: 'you', They: 'they', 'My brother': 'your brother' }[S], a3 = S === 'I' ? 'I' : sub;
    return { t: `Can ${S3} ${v} ${o}? — No, ${a3} ${B}.`, a: "can't", c: ["don't", "doesn't", "isn't"],
      h: ['Can 〜？ には、can か can\'t で答えます。', 'Yes, 〜 can. ／ No, 〜 can\'t.', `No, ${a3} can't.`] };
  } };

  /* ── 現在進行形 ── */
  const ING = [['play', 'playing', 'soccer'], ['study', 'studying', 'English'], ['watch', 'watching', 'TV'], ['read', 'reading', 'a book'], ['cook', 'cooking', 'dinner'],
    ['run', 'running', 'in the park'], ['swim', 'swimming', 'in the pool'], ['sit', 'sitting', 'on the bench'], ['make', 'making', 'a cake'], ['write', 'writing', 'a letter'],
    ['use', 'using', 'a computer'], ['dance', 'dancing', 'with friends'], ['eat', 'eating', 'lunch'], ['sing', 'singing', 'a song']];
  const ingRule = (b, g) => g === b + 'ing' ? 'そのまま ing をつける' : g === b.slice(0, -1) + 'ing' ? 'e で終わる語は、e をとって ing' : '「短い母音＋子音字」で終わる語は、最後の字を重ねて ing';
  const BE = [['I', 'am'], ['He', 'is'], ['She', 'is'], ['Ken', 'is'], ['We', 'are'], ['They', 'are'], ['You', 'are'], ['My father', 'is']];
  const E9 = { id: 'e9', s: 'en', lv: '中1', name: '{現在進行形|げんざいしんこうけい}（〜している）', gen() {
    const [b, g, o] = pick(ING), [S, be] = pick(BE), r = Math.random();
    if (r < 0.4) {
      const wrong = [b, b + 's', b + 'ing', ...(CVC(b) ? [b + b.slice(-1) + 'ing'] : []), b.replace(/e$/, '') + 'ing'];
      return { t: `${S} ${be} ${B} ${o} now.`, a: g, c: opts(g, mix(wrong), k => b + 'ed'.repeat(k)),
        h: ['「今〜している」は、be動詞 ＋ 動詞の ing 形。', `ing のつけ方：${ingRule(b, g)}`, `${b} → ${g}。${S} ${be} ${g} ${o} now.`] };
    }
    if (r < 0.65) return { t: `${S} ${B} ${g} ${o} now.`, a: be, c: ['am', 'is', 'are', 'do', 'does'].filter(x => x !== be).slice(0, 3),
      h: ['ing 形の前には be動詞（am・is・are）が必要です。', 'I → am ／ you・2人以上 → are ／ それ以外の1人 → is', `${S} ${be} ${g} ${o} now.`] };
    if (r < 0.85) {
      const qs = { I: 'you', He: 'he', She: 'she', Ken: 'Ken', We: 'you', They: 'they', You: 'you', 'My father': 'your father' }[S], qb = { you: 'Are', they: 'Are' }[qs] || 'Is';
      return { t: `${B} ${qs} ${g} ${o} now?`, a: qb, c: ['Do', 'Does', qb === 'Is' ? 'Are' : 'Is'],
        h: ['進行形の{疑問文|ぎもんぶん}は、be動詞を文の先頭に出します（Do は使わない）。', 'you・2人以上 → Are ／ それ以外の1人 → Is', `${qb} ${qs} ${g} ${o} now?`] };
    }
    const neg = { am: "am not", is: "isn't", are: "aren't" }[be];
    return { t: `${S} ${B} ${g} ${o} now.（今は〜していません）`, a: neg, c: ["don't", "doesn't", ...["am not", "isn't", "aren't"].filter(x => x !== neg)].slice(0, 3),
      h: ['進行形の「〜していない」は、be動詞のあとに not。', "am not ／ is not（isn't） ／ are not（aren't）", `${S} ${neg} ${g} ${o} now.`] };
  } };

  /* ── 過去形 ── */
  const REG = [['play', 'played', 'tennis'], ['watch', 'watched', 'TV'], ['study', 'studied', 'math'], ['use', 'used', 'this computer'],
    ['enjoy', 'enjoyed', 'the party'], ['visit', 'visited', 'Kyoto'], ['cook', 'cooked', 'dinner'], ['help', 'helped', 'my mother'], ['stop', 'stopped', 'the car']];
  const IRR = [['go', 'went', 'to the park'], ['eat', 'ate', 'curry'], ['see', 'saw', 'a movie'], ['have', 'had', 'a good time'], ['come', 'came', 'home at six'],
    ['get', 'got', 'up at seven'], ['make', 'made', 'a cake'], ['buy', 'bought', 'a new bag'], ['take', 'took', 'a picture'], ['write', 'wrote', 'a letter'],
    ['run', 'ran', 'in the park'], ['swim', 'swam', 'in the sea'], ['sing', 'sang', 'a song'], ['give', 'gave', 'him a book'], ['leave', 'left', 'home early']];
  const WHEN = ['yesterday', 'last Sunday', 'last night', 'last week', 'two days ago'];
  const regRule = (b, p) => p === b + 'ed' ? 'ed をつける' : p === b + 'd' ? 'e で終わる語は d だけつける' : p.endsWith('ied') ? '「子音字＋y」は y を i にかえて ed' : '最後の字を重ねて ed';
  const E10 = { id: 'e10', s: 'en', lv: '中1', name: '{過去形|かこけい}（〜した・was／were）', gen() {
    const r = Math.random(), S = pick(['I', 'We', 'Ken', 'My sister', 'They']), when = pick(WHEN);
    if (r < 0.45) {
      const irr = Math.random() < 0.55, [b, p, o] = pick(irr ? IRR : REG);
      const wrong = [b, b + 's', b + 'ing', b.endsWith('e') ? b + 'd' : b + 'ed', ...(b.endsWith('y') ? [b.slice(0, -1) + 'ied'] : []), ...(CVC(b) ? [b + b.slice(-1) + 'ed'] : [])];
      return { t: `${S} ${B} ${o} ${when}.（${b}）`, a: p, c: opts(p, mix(wrong), k => p + 's'.repeat(k)),
        h: [`「${when}」があるので{過去|かこ}の文。動詞を{過去形|かこけい}にします。`, irr ? '形がかわる{不規則動詞|ふきそくどうし}（そのまま覚える）' : `{規則動詞|きそくどうし}：${regRule(b, p)}`, `${b} → ${p}。${S} ${p} ${o} ${when}.`] };
    }
    const [b, p, o] = pick(IRR.concat(REG));
    if (r < 0.6) return { t: `${B} you ${b} ${o} ${when}? — Yes, I did.`, a: 'Did', c: ['Do', 'Does', 'Were'],
      h: ['{過去|かこ}の{疑問文|ぎもんぶん}は、Did を文の先頭に出します（主語がだれでも Did）。', 'Did ＋ 主語 ＋ 動詞のもとの形 〜？', `Did you ${b} ${o} ${when}?`] };
    if (r < 0.72) return { t: `${S} ${B} ${b} ${o} ${when}.（〜しませんでした）`, a: "didn't", c: ["don't", "doesn't", "wasn't"],
      h: ['{過去|かこ}の「〜しなかった」は、didn\'t ＋ 動詞のもとの形。', '主語がだれでも didn\'t。', `${S} didn't ${b} ${o} ${when}.`] };
    if (r < 0.84) return { t: `${S} didn't ${B} ${o} ${when}.`, a: b, c: [p, b + 's', b + 'ing'].filter(x => x !== b),
      h: ['didn\'t のあとの動詞は「もとの形」にもどします。', 'didn\'t ＋ 動詞のもとの形（過去形にしない）', `${S} didn't ${b} ${o} ${when}.`] };
    const [S2, be] = pick([['I', 'was'], ['He', 'was'], ['My mother', 'was'], ['We', 'were'], ['They', 'were'], ['You', 'were']]);
    const C = pick(['busy', 'at home', 'tired', 'in Tokyo', 'happy']);
    return { t: `${S2} ${B} ${C} ${when}.`, a: be, c: be === 'was' ? ['were', 'am', 'is'] : ['was', 'are', 'is'],
      h: [`「${when}」なので、be動詞も{過去形|かこけい}にします。`, 'am・is → was ／ are → were', `${S2} ${be} ${C} ${when}.`] };
  } };

  UNITS.push(E6, E7, E8, E9, E10);
})();
