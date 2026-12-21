// まなびノート 中1 ― アプリ本体（記録はこの端末のブラウザの中だけに保存）
const KEY = 'manabi-chu1-v1';
const pad = x => String(x).padStart(2, '0');
const ds = d => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const today = () => ds(new Date());
const addDays = (s, k) => { const d = new Date(s + 'T00:00:00'); d.setDate(d.getDate() + k); return ds(d); };
const diff = (a, b) => Math.round((new Date(b + 'T00:00:00') - new Date(a + 'T00:00:00')) / 864e5);
const WD = '日月火水木金土';
const md = s => { const d = new Date(s + 'T00:00:00'); return `${d.getMonth() + 1}/${d.getDate()}（${WD[d.getDay()]}）`; };
const $ = id => document.getElementById(id);
const shuffle = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

function html(t) {
  return String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;')
    .replace(/⟦([^/⟧]+)\/([^⟧]+)⟧/g, '<span class="fr"><span>$1</span><span>$2</span></span>')
    .replace(/\{([^|}]+)\|([^}]+)\}/g, '<ruby>$1<rt>$2</rt></ruby>');
}

/* ───── 記録 ───── */
const defaults = () => ({ placed: false, cleared: {}, ust: {}, review: [], days: {}, streak: { last: null, count: 0 }, best: 0, test: null, furi: true, pick: 'both' });
const MILESTONES = [3, 7, 14, 30, 60, 100, 200, 365];
const nextMilestone = c => MILESTONES.find(m => m > c);
let S;
try { S = Object.assign(defaults(), JSON.parse(localStorage.getItem(KEY) || '{}')); } catch (e) { S = defaults(); }
function save() {
  const keep = addDays(today(), -60);
  for (const d in S.days) if (d < keep) delete S.days[d];
  if (S.review.length > 300) S.review = S.review.slice(-300);
  try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {}
}

const unitById = id => UNITS.find(u => u.id === id);
const unitsOf = s => UNITS.filter(u => u.s === s);
const nameOf = id => unitById(id).name;
const plain = t => t.replace(/\{([^|}]+)\|[^}]+\}/g, '$1');

function testInfo() {
  if (!S.test) return null;
  const left = diff(today(), S.test.date);
  return left < 0 ? null : { ...S.test, left };
}
// 社会は「地理」と「歴史」を並行して進める（学校と同じ）。lv でどちらの流れかを分ける
const TRACKS = { sh: ['地理', '歴史'] };
const trackOf = u => TRACKS[u.s] ? u.lv : null;
const firstUncleared = (s, lv) => unitsOf(s).find(u => !S.cleared[u.id] && (!lv || u.lv === lv)) || null;
function unitFor(s) {
  const t = testInfo(), list = unitsOf(s);
  if (t && t[s] && t[s].length) {
    const r = list.filter(u => t[s].includes(u.id));
    if (t.left <= 6) return pick(r);                       // 直前は範囲をまんべんなく
    return r.find(u => !S.cleared[u.id]) || pick(r);
  }
  if (s === 'kj') {                                         // 漢検：クリアした単元も3回に1回くらいまぜて忘れないように
    const done = list.filter(u => S.cleared[u.id]), cur = firstUncleared(s);
    return cur && (!done.length || Math.random() < 0.7) ? cur : pick(done.length ? done : list);
  }
  if (TRACKS[s]) {                                          // 地理と歴史の「いまの単元」から半分ずつ
    const cur = TRACKS[s].map(lv => firstUncleared(s, lv)).filter(Boolean);
    return cur.length ? pick(cur) : pick(list);
  }
  return firstUncleared(s) || pick(list);
}
function makeQ(u) {
  const q = u.gen(); q.s = u.s; q.u = u.id; q.id = u.id + '|' + q.t + '|' + q.a;
  if (q.fig) { let h = 0; for (const ch of q.fig) h = (h * 31 + ch.charCodeAt(0)) | 0; q.id += '|' + h; }   // 図がちがえば別の問題
  return q;
}
const SUBS = { daily: ['ma', 'en', 'ri', 'sh', 'ko'], kanji: ['kj'] };
const dailyN = () => [5, 10, 15].includes(S.cnt) ? S.cnt : 5;   // 今日の問題の数（5・10・15問から選ぶ）
const dailySubs = () => SUBS.daily.includes(S.pick) ? [S.pick] : SUBS.daily;   // 毎日の5問で出す教科
const dueReviews = (subs = SUBS.daily) => S.review.filter(r => r.due <= today() && subs.includes(r.q.s));
const streakNow = () => (S.streak.last === today() || S.streak.last === addDays(today(), -1)) ? S.streak.count : 0;

function buildSession(n, subs = SUBS.daily) {
  const daily = !subs.includes('kj'), t = daily ? testInfo() : null;
  let pool = dueReviews(subs), maxRev = Math.min(daily ? Math.max(3, Math.round(n * 0.4)) : 4, n - 2);   // 5問→3・10問→4・15問→6
  if (t && t.left <= 2) {                                  // テスト2日前からは、まちがえた問題の総まとめ
    const inRange = r => subs.includes(r.q.s) && (t[r.q.s] || []).includes(r.q.u);
    const p = S.review.filter(inRange);
    if (p.length) pool = p;
    maxRev = n;
  }
  const qs = shuffle(pool).slice(0, maxRev).map(r => ({ ...r.q, rev: true }));
  const ids = new Set(qs.map(q => q.id));
  const order = shuffle(subs);
  for (let k = 0, guard = 0; qs.length < n && guard < 200; guard++) {
    const q = makeQ(unitFor(order[k % order.length]));
    if (ids.has(q.id)) continue;
    ids.add(q.id); qs.push(q); k++;
  }
  return shuffle(qs);
}

function record(ok) {
  const td = today();
  const d = S.days[td] || (S.days[td] = { n: 0, r: 0 });
  d.n++; if (ok) d.r++;
  if (Q && (Q.kind === 'kanji' || Q.sub === 'kj')) d.kj = (d.kj || 0) + 1;
  if (S.streak.last !== td) {
    S.streak.count = S.streak.last === addDays(td, -1) ? S.streak.count + 1 : 1;
    S.streak.last = td;
    if (S.streak.count > (S.best || 0)) { S.best = S.streak.count; if (Q) Q.newBest = S.best > 1; }
    if (Q && MILESTONES.includes(S.streak.count)) Q.milestone = S.streak.count;
  }
  save();
}
function onRight(q) {
  if (q.rev) {
    const r = S.review.find(x => x.q.id === q.id);
    if (r) {
      if (r.box >= 2) S.review = S.review.filter(x => x !== r);          // 3回続けてできたら卒業
      else { r.box++; r.due = addDays(today(), r.box === 1 ? 3 : 7); }   // 3日後 → 7日後
    }
  }
  S.ust[q.u] = (S.ust[q.u] || 0) + 1;
  if (!S.cleared[q.u] && S.ust[q.u] >= (unitById(q.u).need || 5)) { S.cleared[q.u] = true; Q.cleared.push(q.u); }
  record(true);
}
function onWrong(q) {
  S.ust[q.u] = 0;
  const r = S.review.find(x => x.q.id === q.id), tm = addDays(today(), 1);
  if (r) { r.box = 0; r.due = tm; }
  else S.review.push({ q: { id: q.id, s: q.s, u: q.u, t: q.t, a: q.a, c: q.c, h: q.h, ...(q.fig ? { fig: q.fig } : {}) }, box: 0, due: tm });
  record(false);
}

/* ───── 画面 ───── */
function show(id) {
  document.querySelectorAll('.screen').forEach(s => s.classList.toggle('on', s.id === id));
  window.scrollTo(0, 0);
  if (id === 'home') renderHome();
}
function setFuri(v) { S.furi = v; document.body.classList.toggle('nofuri', !v); save(); }

function renderHome() {
  const td = today(), t = testInfo(), dd = S.days[td] || { n: 0 };
  $('welcome').classList.toggle('hide', S.placed);
  $('main').classList.toggle('hide', !S.placed);
  $('testCard').innerHTML = t
    ? `<div>${html('テストまで')}<br><span class="small">${md(t.date)}</span></div><div>${t.left ? `あと <b class="big-num">${t.left}</b> 日` : '<b class="big-num">今日！</b>'}</div>`
    : `<div class="small">テストの日を入れると、毎日の問題をテストに合わせます</div><div>📅</div>`;
  const N = dailyN();
  $('bigBtn').innerHTML = dd.n - (dd.kj || 0) >= N
    ? `今日の${N}問はクリア！✨<small>もう${N}問やる</small>`
    : `今日の${N}問をはじめる<small>${N / 5 * 3}分くらい・${{ ma: '数学だけが', en: '英語だけが', ri: '理科だけが', sh: '社会だけが', ko: '国語だけが' }[S.pick] || '5教科がまざって'}出ます</small>`;
  document.querySelectorAll('#pick button').forEach(b => b.classList.toggle('on', b.dataset.p === (SUBS.daily.includes(S.pick) ? S.pick : 'both')));
  document.querySelectorAll('#cnt button').forEach(b => b.classList.toggle('on', +b.dataset.n === N));
  const sc = streakNow(), nm = nextMilestone(sc), doneToday = S.streak.last === td;
  $('stStreak').textContent = sc;
  $('stBest').textContent = Math.max(S.best || 0, sc);
  $('stNext').textContent = sc === 0 ? '今日1問とくと、連続1日目！'
    : !doneToday ? `今日もとけば ${sc + 1}日連続！`
    : nm ? `あと ${nm - sc}日で ${nm}日連続！` : 'すごい記録！';
  $('streakCard').classList.toggle('hot', doneToday && sc > 0);
  $('stRev').textContent = dueReviews().length;
  const kr = dueReviews(SUBS.kanji).length, kd = unitsOf('kj').filter(u => S.cleared[u.id]).length;
  $('kjBtn').innerHTML = `✏️ 漢検4級を10問<small>${kr ? `復習 ${kr}問 ＋ ` : ''}読み・書き　（${kd} / ${unitsOf('kj').length} クリア）</small>`;
  $('stToday').textContent = dd.n;
  $('week').innerHTML = Array.from({ length: 7 }, (_, k) => {
    const d = addDays(td, k - 6), on = (S.days[d] || {}).n > 0;
    return `<div class="day${on ? ' d' : ''}${d === td ? ' td' : ''}">${WD[new Date(d + 'T00:00:00').getDay()]}</div>`;
  }).join('');
  for (const s of ['ma', 'en', 'ri', 'sh', 'ko', 'kj']) {
    const inTest = t && (t[s] || []), tr = TRACKS[s], lv = tr && (tr.includes(S.tab && S.tab[s]) ? S.tab[s] : tr[0]);
    if (tr) $('tabs-' + s).innerHTML = tr.map(x => {
      const all = unitsOf(s).filter(u => u.lv === x), dn = all.filter(u => S.cleared[u.id]).length;
      return `<button class="${x === lv ? 'on' : ''}" onclick="setTab('${s}','${x}')">${x} <span class="small">${dn} / ${all.length}</span></button>`;
    }).join('');
    const cur = firstUncleared(s, lv);
    $('road-' + s).innerHTML = unitsOf(s).filter(u => !lv || u.lv === lv).map((u, k) => {
      const st = S.cleared[u.id] ? 'done' : (cur && cur.id === u.id ? 'now' : 'todo');
      const dot = st === 'done' ? '✓' : st === 'now' ? '▶' : k + 1;
      const tag = `<span class="tag ${u.lv === '小学校' ? 'el' : s}">${u.lv}</span>`;
      const tt = inTest && inTest.includes(u.id) ? '<span class="tag tr">テスト</span>' : '';
      return `<div class="step ${st}" onclick="startUnit('${u.id}')"><span class="dot">${dot}</span><span>${html(u.name)}</span>${tt}${tag}<span class="go">›</span></div>`;
    }).join('');
  }
}

/* ───── 問題 ───── */
let Q = null;
let lastKind = 'daily';
function startDaily() { lastKind = 'daily'; Q = { mode: 'daily', kind: 'daily', list: buildSession(dailyN(), dailySubs()), i: 0, right: 0, wrongs: 0, cleared: [] }; show('quiz'); renderQ(); }
function setPick(p) { S.pick = p; save(); renderHome(); }
function setCnt(n) { S.cnt = n; save(); renderHome(); }
function setTab(s, lv) { S.tab = { ...(S.tab || {}), [s]: lv }; save(); renderHome(); }
function startKanji() { lastKind = 'kanji'; Q = { mode: 'daily', kind: 'kanji', list: buildSession(10, SUBS.kanji), i: 0, right: 0, wrongs: 0, cleared: [] }; show('quiz'); renderQ(); }
// すすみぐあいでタップした単元だけを5問（その単元の復習があれば2問まで入れる）
function startUnit(id) {
  const u = unitById(id), rev = shuffle(S.review.filter(r => r.due <= today() && r.q.u === id)).slice(0, 2).map(r => ({ ...r.q, rev: true }));
  const ids = new Set(rev.map(q => q.id)), list = [...rev];
  for (let g = 0; list.length < 5 && g < 200; g++) { const q = makeQ(u); if (!ids.has(q.id)) { ids.add(q.id); list.push(q); } }
  lastKind = 'unit:' + id; Q = { mode: 'daily', kind: 'unit', sub: u.s, unit: id, list: shuffle(list), i: 0, right: 0, wrongs: 0, cleared: [] }; show('quiz'); renderQ();
}
function startMore() { lastKind.startsWith('unit:') ? startUnit(lastKind.slice(5)) : lastKind === 'kanji' ? startKanji() : startDaily(); }
function startCheck() {
  if (S.placed && !confirm('力だめしをやり直すと、今のすすみぐあいは最初からになります。いいですか？')) return;
  S.cleared = {}; S.ust = {};
  Q = { mode: 'check', subs: ['ma', 'en'], si: 0, ui: 0, k: 0, miss: false, res: {}, list: [makeQ(unitsOf('ma')[0])], i: 0, cleared: [] };
  show('quiz'); renderQ();
}

function renderQ() {
  const q = Q.list[Q.i], check = Q.mode === 'check';
  $('bar').style.width = (check ? Math.min(Q.i / 22, 1) : Q.i / Q.list.length) * 100 + '%';
  const chip = $('chip');
  chip.textContent = { ma: '数学', en: '英語', ri: '理科', sh: '社会', ko: '国語', kj: '漢検' }[q.s];
  chip.className = 'chip ' + q.s;
  $('unit').innerHTML = html(nameOf(q.u)) + (check ? '　<span class="small">力だめし</span>' : '');
  $('rev').innerHTML = q.rev ? '<span class="chip rv">前にまちがえた問題</span>' : '';
  $('fig').innerHTML = q.fig || '';                       // 図は zukei.js が作ったSVG
  $('fig').classList.toggle('hide', !q.fig);
  $('qText').innerHTML = html(q.t);
  $('qText').classList.toggle('long', plain(q.t).length > 40);
  $('choices').classList.toggle('long', [q.a, ...q.c].some(c => plain(c).length > 12));
  $('fb').textContent = '';
  ['h1', 'h2', 'h3'].forEach((id, k) => {
    const h = $(id); h.classList.remove('on');
    h.innerHTML = `<b>${['ヒント', 'とき方', '答え'][k]}</b>${html(q.h[k])}`;
  });
  const ch = $('choices'); ch.innerHTML = '';
  shuffle([q.a, ...q.c]).forEach(c => {
    const b = document.createElement('button');
    b.className = 'choice'; b.innerHTML = html(c); b.dataset.k = c;
    b.onclick = () => answer(b, c);
    ch.appendChild(b);
  });
  Q.first = true; Q.hint = 0;
  $('hintBtn').classList.add('hide'); $('nextBtn').classList.add('hide');
  $('idkBtn').classList.remove('hide');
}

const PRAISE = ['⭕ 正解！', '⭕ いいね！', '⭕ その調子！', '⭕ さすが！'];
function answer(btn, key) {
  const q = Q.list[Q.i], fb = $('fb'), all = [...document.querySelectorAll('.choice')];
  $('idkBtn').classList.add('hide');
  if (Q.mode === 'check') {
    const ok = key === q.a;
    all.forEach(b => { b.disabled = true; if (b.dataset.k === q.a) b.classList.add('ok'); });
    if (btn && !ok) btn.classList.add('ng');
    if (!ok) Q.miss = true;
    fb.textContent = ok ? '⭕ 正解！' : '大丈夫、ここから練習していこう';
    fb.style.color = ok ? 'var(--ok)' : 'var(--sub)';
    showNext('次へ');
    return;
  }
  if (key === q.a) {
    btn.classList.add('ok'); all.forEach(b => (b.disabled = true));
    if (Q.first) { Q.right++; onRight(q); }
    fb.textContent = Q.first ? PRAISE[Q.i % PRAISE.length] : '⭕ できた！ヒントを使えたのもえらい';
    fb.style.color = 'var(--ok)';
    $('hintBtn').classList.add('hide');
    showNext(Q.i + 1 < Q.list.length ? '次へ' : '結果を見る');
    return;
  }
  if (btn) { btn.classList.add('ng'); btn.disabled = true; }
  if (Q.first) { Q.first = false; Q.wrongs++; onWrong(q); }
  fb.textContent = btn ? '❌ おしい！ヒントを見て、もう一回えらんでみよう' : 'ヒントを見ながら考えよう';
  fb.style.color = btn ? 'var(--ng)' : 'var(--sub)';
  if (Q.hint < 3) $('hintBtn').classList.remove('hide');
  if (!btn && Q.hint === 0) moreHint();
}
function showNext(label) { const nb = $('nextBtn'); nb.textContent = label; nb.classList.remove('hide'); }
function moreHint() {
  Q.hint++; $('h' + Q.hint).classList.add('on');
  const hb = $('hintBtn');
  if (Q.hint === 1) hb.textContent = 'とき方を見る';
  else if (Q.hint === 2) hb.textContent = '答えを見る';
  else hb.classList.add('hide');
}
function nextQ() {
  if (Q.mode === 'check') return checkNext();
  if (++Q.i < Q.list.length) return renderQ();
  finishDaily();
}
function checkNext() {
  const s = Q.subs[Q.si], units = unitsOf(s), u = units[Q.ui];
  if (Q.miss) { Q.res[s] = u.id; Q.si++; Q.ui = 0; Q.k = 0; Q.miss = false; }
  else if (++Q.k >= 2) {
    S.cleared[u.id] = true; Q.ui++; Q.k = 0;
    if (Q.ui >= units.length) { Q.res[s] = null; Q.si++; Q.ui = 0; }
  }
  if (Q.si >= Q.subs.length) { S.placed = true; save(); return finishCheck(); }
  Q.list.push(makeQ(unitsOf(Q.subs[Q.si])[Q.ui])); Q.i++; renderQ();
}

function finishCheck() {
  const line = s => Q.res[s] ? `「${html(nameOf(Q.res[s]))}」から始めます` : 'ぜんぶできました！ 復習から始めます';
  $('praise').textContent = 'おつかれさま！';
  $('score').textContent = '';
  $('milestone').classList.add('hide');
  $('doneNote').innerHTML = `<div class="lines">📐 数学は ${line('ma')}<br>🔤 英語は ${line('en')}<br>🔬 理科は「${html(unitsOf('ri')[0].name)}」から始めます<br>🌏 社会は 地理「${html(firstUncleared('sh', '地理').name)}」と 歴史「${html(firstUncleared('sh', '歴史').name)}」から始めます<br>📖 国語は「${html(unitsOf('ko')[0].name)}」から始めます<br>
    <span class="small">これから毎日「今日の5問」で、少しずつ進めていこう。</span></div>`;
  $('moreBtn').classList.add('hide');
  show('done');
}
function finishDaily() {
  $('bar').style.width = '100%';
  const r = Q.right, tot = Q.list.length, rate = r / tot;
  $('praise').textContent = rate >= 0.8 ? 'すごい！🎉' : rate >= 0.4 ? 'よくがんばった！' : 'おつかれさま！';
  $('moreBtn').textContent = Q.kind === 'kanji' ? 'もう10問やる' : Q.kind === 'daily' ? `もう${dailyN()}問やる` : 'もう5問やる';
  $('score').textContent = `${r} / ${tot}`;
  const ms = $('milestone');
  ms.classList.toggle('hide', !Q.milestone);
  if (Q.milestone) ms.innerHTML = `<div class="ms-big">🎉 ${Q.milestone}日連続 達成！</div><div class="ms-sub">${
    Q.milestone >= 30 ? '本当にすごい！ この力は本物だよ' : Q.milestone >= 7 ? '毎日つづけられて、えらい！' : 'いい調子！ このままつづけよう'}</div>`;
  const lines = [`🔥 連続 <b>${streakNow()}</b> 日${Q.newBest && !Q.milestone ? '（最高記録！）' : ''}`,`📝 今日は <b>${(S.days[today()] || { n: 0 }).n}</b> 問ときました`];
  if (Q.wrongs) lines.push(`🔁 1回でできなかった <b>${Q.wrongs}</b> 問は、明日${Q.kind === 'kanji' || Q.sub === 'kj' ? 'の漢検10問で' : ''}もう一度出ます`);
  if (Q.kind === 'unit' && !Q.cleared.length && !S.cleared[Q.unit]) lines.push(`📘「${html(nameOf(Q.unit))}」はあと ${Math.max(1, (unitById(Q.unit).need || 5) - (S.ust[Q.unit] || 0))} 問続けて正解でクリア`);
  Q.cleared.forEach(id => {
    lines.push(`🎉「${html(nameOf(id))}」クリア！`);
    const u = unitById(id), s = u.s, nx = firstUncleared(s, trackOf(u));
    if (nx) lines.push(`➡ 次は「${html(nx.name)}」`);
  });
  $('doneNote').innerHTML = `<div class="lines">${lines.join('<br>')}</div>`;
  $('moreBtn').classList.remove('hide');
  show('done');
}

/* ───── テスト前モード ───── */
function openTest() {
  const t = S.test;
  $('tDate').min = today();
  $('tDate').value = t ? t.date : addDays(today(), 14);
  for (const s of SUBS.daily) {
    const box = u => `<label class="chk"><input type="checkbox" value="${u.id}" ${t && (t[s] || []).includes(u.id) ? 'checked' : ''}> ${html(u.name)} <span class="small">${u.lv}</span></label>`;
    const tr = TRACKS[s];
    $('tUnits-' + s).innerHTML = !tr ? unitsOf(s).map(box).join('')     // 社会は地理／歴史のタブで切りかえ（チェックはどちらも残る）
      : `<div class="tabs">${tr.map((x, i) => `<button type="button" class="${i ? '' : 'on'}" onclick="testTab(this,'${s}',${i})">${x}</button>`).join('')}</div>`
        + tr.map((x, i) => `<div class="tgrp${i ? ' hide' : ''}">${unitsOf(s).filter(u => u.lv === x).map(box).join('')}</div>`).join('');
  }
  $('tDel').classList.toggle('hide', !t);
  drawPlan(); show('testmode');
}
function testTab(b, s, i) {
  const box = $('tUnits-' + s);
  box.querySelectorAll('.tabs button').forEach((x, k) => x.classList.toggle('on', k === i));
  box.querySelectorAll('.tgrp').forEach((g, k) => g.classList.toggle('hide', k !== i));
}
function drawPlan() {
  const d = $('tDate').value, td = today();
  if (!d || d < td) { $('tPlan').innerHTML = '<tr><td>テストの日を入れてください</td></tr>'; return; }
  const L = diff(td, d), rows = [];
  if (L > 6) rows.push([`${md(td)}〜${md(addDays(d, -7))}`, '{範囲|はんい}の中で、まだクリアしていない{単元|たんげん}を進める']);
  if (L > 2) rows.push([`${md(L > 6 ? addDays(d, -6) : td)}〜${md(addDays(d, -3))}`, '{範囲|はんい}の問題をまんべんなく']);
  if (L > 0) rows.push([`${md(L > 2 ? addDays(d, -2) : td)}〜${md(addDays(d, -1))}`, 'まちがえた問題の総まとめ']);
  rows.push([md(d), 'テスト本番！']);
  $('tPlan').innerHTML = rows.map(r => `<tr><td class="nw">${r[0]}</td><td>${html(r[1])}</td></tr>`).join('');
}
function saveTest() {
  const d = $('tDate').value;
  if (!d || d < today()) { alert('テストの日を入れてください'); return; }
  const sel = s => [...document.querySelectorAll(`#tUnits-${s} input:checked`)].map(i => i.value);
  const ma = sel('ma'), en = sel('en'), ri = sel('ri'), sh = sel('sh'), ko = sel('ko');
  if (!ma.length && !en.length && !ri.length && !sh.length && !ko.length) { alert('範囲を1つ以上えらんでください'); return; }
  S.test = { date: d, ma, en, ri, sh, ko }; save(); show('home');
}
function delTest() { if (confirm('テストの設定を消しますか？')) { S.test = null; save(); show('home'); } }
function skipCheck() { S.placed = true; save(); renderHome(); }
function resetAll() {
  if (!confirm('記録をすべて消して、最初からにします。元にはもどせません。いいですか？')) return;
  localStorage.removeItem(KEY); S = defaults(); setFuri(true); show('home');
}

setFuri(S.furi);
renderHome();
