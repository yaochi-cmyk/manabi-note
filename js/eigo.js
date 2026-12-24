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
        h: [subjHint(S), '一般動詞の{疑問文|ぎもんぶん}は、Do か Does を文の先頭に。he・she・Ken など「それ以外の1人」→ Does ／ you・2人以上 → Do', `{主語|しゅご}は「${S}」→ ${ans}。${ans} ${S} ${base} ${tail}?`] };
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
      h: [subjHint(S), 'ing 形の前には be動詞が必要です。I → am ／ you・2人以上 → are ／ それ以外の1人 → is', `${S} ${be} ${g} ${o} now.`] };
    if (r < 0.85) {
      const qs = { I: 'you', He: 'he', She: 'she', Ken: 'Ken', We: 'you', They: 'they', You: 'you', 'My father': 'your father' }[S], qb = { you: 'Are', they: 'Are' }[qs] || 'Is';
      return { t: `${B} ${qs} ${g} ${o} now?`, a: qb, c: ['Do', 'Does', qb === 'Is' ? 'Are' : 'Is'],
        h: [subjHint(qs), '進行形の{疑問文|ぎもんぶん}は、be動詞を文の先頭に（Do は使わない）。you・2人以上 → Are ／ それ以外の1人 → Is', `${qb} ${qs} ${g} ${o} now?`] };
    }
    const neg = { am: "am not", is: "isn't", are: "aren't" }[be];
    return { t: `${S} ${B} ${g} ${o} now.（今は〜していません）`, a: neg, c: ["don't", "doesn't", ...["am not", "isn't", "aren't"].filter(x => x !== neg)].slice(0, 3),
      h: [subjHint(S), "進行形の「〜していない」は、be動詞のあとに not。am not ／ is not（isn't） ／ are not（aren't）", `${S} ${neg} ${g} ${o} now.`] };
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
      h: [subjHint(S2), `「${when}」なので、be動詞も{過去形|かこけい}に。am・is → was ／ are → were`, `${S2} ${be} ${C} ${when}.`] };
  } };

  /* ── want to・look＋形容詞・感嘆文（NEW HORIZON 1 の Unit 7・8） ── */
  // [動詞, 目的語, 〜たい の前, 3単現, 過去形, ing形]
  const WANT = [['visit', 'Kyoto', '京都を{訪|おとず}れ', 'visits', 'visited', 'visiting'], ['be', 'a teacher', '先生になり', 'is', 'was', 'being'], ['play', 'soccer', 'サッカーをし', 'plays', 'played', 'playing'],
    ['eat', 'sushi', 'すしを{食|た}べ', 'eats', 'ate', 'eating'], ['go', 'to Hokkaido', '北海道に{行|い}き', 'goes', 'went', 'going'], ['study', 'English', '英語を{勉強|べんきょう}し', 'studies', 'studied', 'studying'],
    ['see', 'pandas', 'パンダを{見|み}', 'sees', 'saw', 'seeing'], ['buy', 'a new bike', '新しい自転車を{買|か}い', 'buys', 'bought', 'buying']];
  // [形容詞, 〜に見える, もとの意味]
  const LOOK = [['tired', '{疲|つか}れているように見える', '{疲|つか}れている'], ['happy', '{幸|しあわ}せそうに見える', '{幸|しあわ}せだ'], ['sad', '{悲|かな}しそうに見える', '{悲|かな}しい'], ['delicious', 'おいしそうに見える', 'おいしい'],
    ['busy', 'いそがしそうに見える', 'いそがしい'], ['sleepy', 'ねむそうに見える', 'ねむい'], ['cold', '{寒|さむ}そうに見える', '{寒|さむ}い']];
  // [形容詞, 名詞, 名詞の日本語, 〜な（名詞の前・のでしょうの前）, 〜ですか の前, 〜ありません]
  const WOW = [['beautiful', 'flower', '花', 'きれいな', 'きれい', 'きれいではありません'], ['cute', 'dog', '犬', 'かわいい', 'かわいい', 'かわいくありません'],
    ['nice', 'bag', 'かばん', 'すてきな', 'すてき', 'すてきではありません'], ['big', 'house', '家', '大きい', '大きい', '大きくありません'],
    ['interesting', 'book', '本', 'おもしろい', 'おもしろい', 'おもしろくありません'], ['tall', 'tree', '木', '高い', '高い', '高くありません']];
  const E11 = { id: 'e11', s: 'en', lv: '中1', name: 'want to・look＋{形容詞|けいようし}・{感嘆文|かんたんぶん}', gen() {
    const r = Math.random();
    if (r < 0.4) {
      const [v, o, ja, v3, vp, vg] = pick(WANT), S = pick(['I', 'We', 'She', 'Ken', 'They']), w = ['She', 'Ken'].includes(S) ? 'wants' : 'want', k = R(0, 3);
      if (k === 0) {
        return { t: `${S} ${w} to ${B} ${o}.（${ja}たい）`, a: v, c: [v3, vp, vg],
          h: ['「〜したい」は want to ＋ 動詞。', 'to のあとの動詞は、いつも「もとの形」（s・ed・ing をつけない）。主語が she・Ken でも to のあとはもとの形。', `${S} ${w} to ${v} ${o}.`] };
      }
      if (k === 1) {
        const ans = 'to';
        return { t: `${S} ${w} ${B} ${v} ${o}.（${ja}たい）`, a: ans, c: ['for', 'at', 'is'],
          h: ['「〜したい」は、want のあとに「to ＋ 動詞」を続けます。', 'want to ＋ 動詞のもとの形 ＝〜したい', `${S} ${w} to ${v} ${o}.`] };
      }
      if (k === 2) {
        const ans = 'What', [v4, o4] = pick(WANT.filter(x => x[0] !== 'be'));
        return { t: `${B} do you want to do this summer? — I want to ${v4} ${o4}.`, a: ans, c: ['Where', 'Who', 'When'],
          h: ['答えは「〜したい」と、したいことを言っています。', '「何をしたいですか？」＝ What do you want to do?', `What do you want to do this summer?`] };
      }
      // [英文, しようとした, したかった, した, するのが好きだ]
      const TRY = [['I tried to open the door.', 'ドアを開けようとした', 'ドアを開けたかった', 'ドアを開けた', 'ドアを開けるのが好きだ'],
        ['I tried to read the English book.', 'その英語の本を読もうとした', 'その英語の本を読みたかった', 'その英語の本を読んだ', 'その英語の本を読むのが好きだ'],
        ['Ken tried to catch the ball.', 'ケンはボールをとろうとした', 'ケンはボールをとりたかった', 'ケンはボールをとった', 'ケンはボールをとるのが好きだ'],
        ['She tried to make a cake.', '彼女はケーキを作ろうとした', '彼女はケーキを作りたかった', '彼女はケーキを作った', '彼女はケーキを作るのが好きだ']];
      const [en, a, ...cs] = pick(TRY);
      return { t: `${en} の意味は？`, a, c: cs,
        h: ['try to ＋ 動詞 は、want to とはちがう意味です。', 'want to 〜 ＝〜したい ／ try to 〜 ＝〜しようとする（tried は過去形で「〜しようとした」）', `「${a}」。`] };
    }
    if (r < 0.7) {
      const [adj, ja, base] = pick(LOOK), S = adj === 'delicious' ? pick(['This cake', 'That pizza']) : pick(['You', 'Ken', 'She', 'Your dog']), lk = S === 'You' ? 'look' : 'looks', k = R(0, 2);
      if (k === 0) return { t: `${S} ${lk} ${B}.（${ja}）`, a: adj, c: [`at ${adj}`, `like ${adj}`, `to ${adj}`],
        h: ['「〜のように見える」は、look ＋ 形容詞。', 'look のあとに、そのまま形容詞を置きます（at・to はいらない）。', `${S} ${lk} ${adj}.`] };
      if (k === 1) { const ans = lk; return { t: `${S} ${B} ${adj}.（${ja}）`, a: ans, c: S === 'You' ? ['looks', 'see', 'watch'] : ['look', 'sees', 'watches'],
        h: ['「〜に見える」は look を使います（see・watch は「〜を見る」）。', `主語が ${S === 'You' ? 'you なので look' : '1人・1つなので looks'}。`, `${S} ${ans} ${adj}.`] }; }
      const who = { You: 'あなたは', Ken: 'ケンは', She: '彼女は', 'Your dog': 'あなたの犬は', 'This cake': 'このケーキは', 'That pizza': 'あのピザは' }[S];
      return { t: `${S} ${lk} ${adj}. の意味は？`, a: `${who}${ja}`, c: [`${who}${base}`, `${who}何かを見ている`, `${who}${ja.replace(/に見える$/, "には見えない")}`],
        h: ['look のあとに形容詞が続いています。', 'look ＋ 形容詞 ＝〜のように見える（look at ＋ もの ＝〜を見る）', `「${ja}」。`] };
    }
    const [adj, noun, nj, na, st, neg] = pick(WOW), k = R(0, 2), art = /^[aeiou]/.test(adj) ? 'an' : 'a';
    if (k === 0) return { t: `${B} ${adj}!（なんて${na}のでしょう！）`, a: 'How', c: ['What', 'Who', 'Which'],
      h: ['おどろきや感動を表す文（感嘆文）です。', 'How ＋ 形容詞！ ／ What ＋ a(an) ＋ 形容詞 ＋ 名詞！', `How ${adj}!`] };
    if (k === 1) return { t: `${B} ${art} ${adj} ${noun}!（なんて${na}${nj}でしょう！）`, a: 'What', c: ['How', 'Who', 'Which'],
      h: ['形容詞のあとに名詞（' + noun + '）があります。', 'How ＋ 形容詞！ ／ What ＋ a(an) ＋ 形容詞 ＋ 名詞！', `What ${art} ${adj} ${noun}!`] };
    return { t: `How ${adj}! の意味は？`, a: `なんて${na}のでしょう！`, c: [`どのくらい${st}ですか？`, `どうして${na}のですか？`, `${neg}。`],
      h: ['文の終わりが「？」ではなく「！」です。', 'How ＋ 形容詞！ は「なんて〜なのでしょう！」という感嘆文。How 〜？ の疑問文とはちがいます。', `なんて${na}のでしょう！`] };
  } };

  /* ── 過去進行形・There is／are（NEW HORIZON 1 の Unit 10） ── */
  const PING = [['watching', 'TV'], ['studying', 'math'], ['reading', 'a book'], ['playing', 'video games'], ['taking', 'a bath'], ['cooking', 'dinner'], ['running', 'in the park'], ['writing', 'a letter']];
  const THEN = ['at eight last night', 'then', 'at that time', 'at seven yesterday'];
  const PLACE = [['a cat', 'two cats', 'under the table', 'テーブルの下に'], ['a book', 'three books', 'on the desk', 'つくえの上に'], ['a park', 'two parks', 'near my house', '家の近くに'],
    ['a dog', 'some dogs', 'in the garden', '庭に'], ['an apple', 'five apples', 'in the box', '箱の中に']];
  const E12 = { id: 'e12', s: 'en', lv: '中1', name: '{過去進行形|かこしんこうけい}・There is／are', gen() {
    const r = Math.random();
    if (r < 0.5) {
      const [g, o] = pick(PING), [S, be] = pick([['I', 'was'], ['Ken', 'was'], ['My mother', 'was'], ['We', 'were'], ['They', 'were'], ['You', 'were']]), when = pick(THEN), k = R(0, 4);
      if (k === 0) return { t: `${S} ${B} ${g} ${o} ${when}.`, a: be, c: be === 'was' ? ['were', 'is', 'did'] : ['was', 'are', 'did'],
        h: [`「${when}」は過去のある時。${subjHint(S)}`, '過去進行形 ＝ was／were ＋ 動詞の ing 形（I・1人 → was ／ you・2人以上 → were）', `${S} ${be} ${g} ${o} ${when}.`] };
      if (k === 1) { const b = g.replace(/ing$/, '').replace(/(nn)$/, 'n').replace(/^tak$/, 'take').replace(/^writ$/, 'write'), ans = g;
        return { t: `${S} ${be} ${B} ${o} ${when}.（${b}）`, a: ans, c: opts(ans, [b, b + 's', b === 'take' ? 'took' : b === 'write' ? 'wrote' : b === 'read' ? 'reads' : b === 'run' ? 'ran' : b + 'ed'], q => b + 'x'.repeat(q)),
          h: ['was・were のあとに続く動詞は ing 形。', '過去進行形 ＝ was／were ＋ 動詞の ing 形', `${S} ${be} ${ans} ${o} ${when}.`] }; }
      if (k === 2) return { t: `${B} you ${g} ${o} ${when}? — Yes, I was.`, a: 'Were', c: ['Did', 'Was', 'Are'],
        h: ['答えが「Yes, I was.」です。', '過去進行形の疑問文は、was／were を先頭に出します。you には were。', `Were you ${g} ${o} ${when}?`] };
      if (k === 3) { const neg = be === 'was' ? "wasn't" : "weren't";
        return { t: `${S} ${B} ${g} ${o} ${when}.（〜していなかった）`, a: neg, c: ["didn't", be === 'was' ? "weren't" : "wasn't", "isn't"],
          h: [subjHint(S), "「〜していなかった」は、was／were のあとに not。was not（wasn't）／ were not（weren't）。didn't は使いません。", `${S} ${neg} ${g} ${o} ${when}.`] }; }
      const now = Math.random() < 0.5, ans = now ? 'is' : 'was';
      return { t: `Ken ${B} ${g} ${o} ${now ? 'now' : pick(THEN)}.`, a: ans, c: now ? ['was', 'were', 'does'] : ['is', 'are', 'did'],
        h: ['文の終わりの「時」を表すことばを見よう。', 'now（今）→ 現在進行形 is／am／are ＋ ing ／ then・at that time・〜 yesterday（そのとき）→ 過去進行形 was／were ＋ ing', `Ken ${ans} ${g} ${o} …`] };
    }
    const [one, many, at, ja] = pick(PLACE), k = R(0, 4);
    if (k === 0) { const pl = Math.random() < 0.5, ans = pl ? 'are' : 'is';
      return { t: `There ${B} ${pl ? many : one} ${at}.`, a: ans, c: pl ? ['is', 'am', 'have'] : ['are', 'am', 'have'],
        h: ['「〜がある・いる」は There is／are 〜。', 'あとに続くものが1つ（a・an）→ is ／ 2つ以上 → are', `There ${ans} ${pl ? many : one} ${at}.`] }; }
    if (k === 1) { const pl = Math.random() < 0.5, ans = pl ? 'were' : 'was';
      return { t: `There ${B} ${pl ? many : one} ${at} ten years ago.`, a: ans, c: pl ? ['was', 'are', 'had'] : ['were', 'is', 'had'],
        h: ['「ten years ago（10年前）」なので過去の文。', 'There was（1つ）／ There were（2つ以上）＝〜があった', `There ${ans} ${pl ? many : one} ${at} ten years ago.`] }; }
    if (k === 2) return { t: `${B} there ${one} ${at}? — Yes, there is.`, a: 'Is', c: ['Are', 'Do', 'Does'],
      h: ['答えが「Yes, there is.」です。', 'There is 〜. の疑問文は、Is there 〜? （there の前に is を出す）', `Is there ${one} ${at}?`] };
    if (k === 3) return { t: `Are there any ${many.split(' ')[1]} ${at}? — No, there ${B}.`, a: "aren't", c: ["isn't", "don't", "doesn't"],
      h: ['Are there 〜? には、there are／there aren\'t で答えます。', 'Yes, there are. ／ No, there aren\'t.', `No, there aren't.`] };
    const JA = { 'two cats': ['ねこが2ひき', 'ねこ', 'いる', 'いた'], 'three books': ['本が3さつ', '本', 'ある', 'あった'], 'two parks': ['公園が2つ', '公園', 'ある', 'あった'],
      'some dogs': ['犬が何びきか', '犬', 'いる', 'いた'], 'five apples': ['りんごが5こ', 'りんご', 'ある', 'あった'] }[many];
    return { t: `There are ${many} ${at}. の意味は？`, a: `${ja}${JA[0]}${JA[2]}`, c: [`${ja}${JA[0]}${JA[3]}`, `${ja}${JA[1]}は${JA[2] === 'いる' ? 'いない' : 'ない'}`, `${ja}${JA[1]}を持っている`],
      h: ['There are 〜 ＋ 場所 の文です。', 'There is／are 〜 ＝〜がある・いる（are は今のこと。were なら「〜があった」）。場所は文の最後に置きます。', `「${ja}${JA[0]}${JA[2]}」。`] };
  } };

  UNITS.push(E6, E7, E8, E9, E10, E11, E12);
})();
