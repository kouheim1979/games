/* ===== お店の 1日。お客さん・がまん・売上・チップの 計算は 前の版と おなじ ===== */
const view = v => { app.dataset.view = v; scrollTo(0, 0); };
const starRow = (n, w = 24) => el('span', { cls: 'stars', role: 'img', 'aria-label': '★' + n }, [1, 2, 3].map(i => pic(uiIcon(i <= n ? 'hoshi' : 'hoshi0', w * 2), w)));
const money = n => el('span', { cls: 'yen' }, pic(uiIcon('mon', 48), 20), el('b', {}, yen(n)));
const nameEl = (r, tag = 'b', cls = null) => el(tag, { cls, translate: r.custom ? 'no' : null }, r.name);   // じぶんで つけた 名まえは 訳さない
const tap = f => () => { audio(); SND.pop(); f(); };
function soundBtn() { const f = () => pic(uiIcon(save.sound ? 'oto' : 'otonashi', 68), 28), b = el('button', { type: 'button', cls: 'ic', id: 'b-sound', 'aria-label': '音のオンオフ', 'aria-pressed': String(!!save.sound), on: { click: () => { save.sound = !save.sound; storeKey('sound'); if (save.sound) { audio(); SND.pop(); scene?.resume?.(); } else sizzleOff(); fill(b, f()); b.setAttribute('aria-pressed', String(!!save.sound)); } } }, f()); return b; }
function hud() {
  if (!S) { fill($('#hud')); return; } fill($('#hud'), el('button', { type: 'button', cls: 'ic', id: 'b-pause', 'aria-label': 'ひとやすみ', on: { click: pause } }, pic(uiIcon('matta', 68), 30)), el('div', { cls: 'day' }, el('b', {}, S.practice ? 'れんしゅう' : `${save.day}日目`), S.practice ? null : el('span', { cls: 'que', 'aria-hidden': 'true' }, S.orders.map((_, k) => el('i', { cls: k < S.i ? 'ok' : k === S.i ? 'on' : '' })))), money(save.money + S.sales + S.tips), soundBtn());
}
/* お客さんの がまん：のこりの ぼうと ことば */
const patRow = () => el('div', { cls: 'patr' }, el('span', { cls: 'pat', role: 'img', 'aria-label': 'まちきれない度' }, el('i', { cls: 'p' })), el('small', { cls: 'gw' })), moodOf = c => c.left / c.total > .2 ? 'normal' : c.left > 0 ? 'wait' : 'mad';
function patience() {
  const c = S.cust, i = $('i.p'), w = $('.gw'); if (!c || !i) return; const p = clamp(c.left / c.total, 0, 1), k = p > .5 ? '' : p > .2 ? 'mid' : 'lo', t = p > .5 ? 'ゆっくり' : p > .2 ? 'そわそわ' : p > 0 ? 'まだかな…' : 'おそいよ〜', m = moodOf(c); i.style.width = p * 100 + '%'; if (i.dataset.k !== k) { i.dataset.k = k; i.className = 'p ' + k; } if (w.dataset.t !== t) { w.dataset.t = t; w.textContent = t; }
  const who = $('#strip .who'); if (who && c.face !== m) { c.face = m; who.replaceWith(pic(guestSprite(c.who, m, 110), 58, 'who')); }
}
function tickDay(dt) { const c = S?.cust; if (!c || modal || wiping) return; if (S.phase === 'order' || (S.phase === 'cook' && !S.finishing)) { c.left = Math.max(0, c.left - dt); patience(); } }
/* りょうりちゅう、うえに でる お客さん */
function strip() { const c = S.cust, r = c.r; c.face = moodOf(c); fill($('#strip'), pic(guestSprite(c.who, c.face, 110), 58, 'who'), el('div', { cls: 'ord' }, el('div', { cls: 'onm' }, nameEl(r), r.opt ? el('i', { cls: 't' }, r.opt) : null), patRow())); patience(); }

/* ---- だいめい：丘の町の 洋食屋さん ---- */
/* ことばの きりかえ（i18n.js が つくる 🌐）を、だいめいの ボタンの ならびに 入れる */
let wrote = 0, langBtn = null;
const putLang = () => { langBtn = langBtn || $('#i18n-switch'); if (langBtn && app.dataset.view === 'title') $('.tops .kurai')?.after(langBtn); };
const unlocked = day => allRecipes().filter(r => r.unlock <= day);
function title() {
  clearAll(); S = null; hud(); view('title'); const s = season(), P = Array.from({ length: s === 'natsu' ? 0 : 22 }, () => ({ x: Math.random(), y: Math.random(), v: .03 + Math.random() * .05, p: Math.random() * 6, s: 2 + Math.random() * 3 })), show = unlocked(save.day).slice(-4), sig = show.map(dishKey).join(); let hop = 0, L = null, puffT = 0;
  /* ばしょ。(bx, by)：店の まん中の 地めん、k：店の ばいりつ、(sx, cy)・z：かんばん、(mx, my)・ms：かぜぐるま */
  const place = () => {
    const yoko = W > H * 1.4, top = H - ($('#deck').offsetHeight || H * .34), by = yoko ? H * .9 : clamp(top - 8, H * .5, H * .76), k = yoko ? Math.min(W * .47 / 400, by / 330) : Math.min(W / 400, by / 418), bx = yoko ? W * .25 : W / 2, w = yoko ? Math.min(W * .46, H * 1.1) : Math.min(W * .93, 470, (by - 304 * k - SA * .8) * 3.5), z = w / 372, q = v => Math.min(3, Math.ceil(v * Q * 2) / 2);
    return { yoko, by, k, bx, z, q: q(k), cq: q(k * .66), zq: q(z), sx: yoko ? W * .73 : W / 2, cy: yoko ? Math.max(z * 54 + 8 + SA, H * .19) : Math.max(z * 52 + 8 + SA, (by - 300 * k + SA) * .5), mx: yoko ? W * .91 : W - 32 * k, my: yoko ? top - 7 : by - 152 * k, ms: k * (yoko ? .66 : 1.1), hill: yoko ? top - 46 * k : by - 196 * k };
  };
  scene = {
    size() { L = null; }, down(x, y) { hop = 1; SND.ok(); burst(x, y, 7, i => ({ k: i % 2 ? 'star' : 'heart', s: 6, c: C.ki })); },
    draw(dt) {
      const { yoko, by, k, bx, z, q, cq, zq, sx, cy, mx, my, ms, hill } = L ||= place(), t = calm() ? 0 : T, on = (x, y, c, f) => { g.save(); g.translate(x, y); g.scale(c, c); f(); g.restore(); }; hop = Math.max(0, hop - dt * 1.3);
      layer('oka' + s + [bx, by, k * 90].map(Math.round), (p, w, h) => landscape(p, w, h, { low: by, bx, k, hill, mx, my, ms, s, ...(yoko ? { sx: w * .487, sy: h * .13, sr: 15, vx: w * .57 } : { sx: 36 * k, sy: by - 250 * k, sr: 19 * k, vx: 24 * k }) }));
      [[.2, .1, .62, 5], [.62, .62, .5, 8], [.93, .3, .74, 3.4]].forEach(([u, v, m, d]) => { const w = W + 170 * k; on((u * w + t * d) % w - 85 * k, yoko ? H * (.08 + v * .5) : lerp(cy + z * 34, by - 232 * k, v), m * Math.max(k, .8), () => stamp(g, wide('kumo', 128, 66, 64, 36, q, skyCloud))); });
      on(mx, my - 54 * ms, ms, () => { g.rotate(t * .45); stamp(g, wide('hane', 96, 96, 48, 48, q, millWings)); });
      const hi = hop > 0 || T % 6 > 3.8, m = hi ? 'happy' : 'normal';
      on(bx, by, k, () => {
        stamp(g, wide('mise' + s + sig, 412, 330, 212, 316, q, p => bistro(p, [0, 1, 2, 3].map(i => show[i] && ((u, x, y) => u.at(x, y + 2, .2, 0, () => dishDraw(show[i])(u)))), s)));
        g.save(); g.translate(60, -63 - Math.abs(Math.sin(hop * Math.PI * 2)) * 9); g.scale(.66, .66 * (1 + Math.sin(t * 2.2) * .006)); stamp(g, wide('zen' + m, 150, 196, 66, 80, cq, p => chefAll(p, m))); g.translate(-29, 35); g.rotate(hi ? Math.sin(t * 9) * .2 : .1); stamp(g, wide('ude', 60, 76, 44, 60, cq, waveArm)); g.restore();
        stamp(g, wide('mae' + s, 420, 140, 212, 104, q, p => bistroFront(p, s)));
      });
      if ((puffT -= dt) < 0 && !calm()) { puffT = .55; add({ k: 'kemuri', x: bx + 85 * k, y: by - 297 * k, vx: 8 + Math.random() * 6, vy: -13 - Math.random() * 5, s: (6 + Math.random() * 3) * k, d: 2.4 }); }
      P.forEach(p => { if (!calm()) { p.y += p.v * dt * 1.5; p.x += Math.sin(T * .8 + p.p) * dt * .02; } if (p.y > 1.03) p.y = -.03; const x = ((p.x % 1) + 1) % 1 * W, y = p.y * H; if (s === 'yuki') { g.fillStyle = '#fff'; g.beginPath(); g.arc(x, y, p.s * .8, 0, TAU); g.fill(); return; } g.save(); g.translate(x, y); g.rotate(T * .7 + p.p); g.fillStyle = s === 'hana' ? C.sakura : ['#d9602f', '#eda33c'][Math.floor(p.p) % 2]; g.beginPath(); g.ellipse(0, 0, p.s * 1.7, p.s, 0, 0, TAU); g.fill(); g.restore(); });
      /* かんばん。1日の はじめに、ペンキで 字を かく */
      wrote = calm() ? 1 : Math.min(1, wrote + dt / 2.1); const up = Math.ceil(cy / z - 40);
      g.save(); g.translate(sx, cy); g.rotate(Math.sin(t * .9) * .007); g.scale(z, z); [-124, 124].forEach(x => stamp(g, wide('kusari' + up, 14, up + 10, 7, up + 50, zq, p => chain(p, up)), x)); stamp(g, wide('fuda', 384, 128, 192, 70, zq, signBoard));
      if (!JA()) fitTxt('おりょうり食堂', 0, 4, 40, 300, C.kami, { o: 0 }); else if (wrote >= 1) stamp(g, wide('dai7', 384, 128, 192, 70, zq, p => NAME.forEach((c, i) => ji(p, c, i)))); else { const p = new Pen(g, 3); NAME.forEach((c, i) => { const u = clamp(wrote * NAME.length - i, 0, 1); if (u > 0) ji(p, c, i, u); }); } g.restore();
    }
  };
  const small = (k, t, f, id) => el('button', { type: 'button', cls: 'mini', id, on: { click: tap(f) } }, pic(uiIcon(k, 88), 40), el('span', {}, t));
  $('#bubble').hidden = true; fill($('#deck'), el('h1', { cls: 'sr' }, 'おりょうり食堂'), el('div', { cls: 'tops' }, el('p', { cls: 'kurai' }, el('span', {}, `${save.day}日目`), money(save.money)), el('button', { type: 'button', cls: 'ic', id: 'b-how', 'aria-label': 'あそびかた', on: { click: tap(help) } }, pic(uiIcon('hatena', 68), 30)), soundBtn()), TRIAL ? btn('ぜんぶの 料理を ためす', tap(trial), 'sec', { id: 'b-trial' }) : null, btn('お店をあける', () => { audio(); SND.pop(); open1(); }, 'main big', { id: 'b-start' }), el('div', { cls: 'minis' }, small('zukan', 'レシピ帳', () => book(), 'b-book'), small('dogu', 'お店の道具', () => shop(), 'b-shop'), small('shin', '新メニュー', () => dev(null), 'b-dev'), small('sette', 'せってい', () => settings(), 'b-settings'))); putLang();
  fit(); run();
}
function open1() { if (!save.seenHow) { save.seenHow = true; store(); help(startDay); return; } startDay(); }

/* ---- 1日の はじまり ---- */
function startDay() {
  const menu = unlocked(save.day), n = Math.min(3 + save.day, 8), newest = menu.filter(r => r.unlock === save.day), orders = []; for (let i = 0; i < n; i++) { const pool = newest.length && Math.random() < .25 ? newest : menu; let r = pool[rnd(pool.length)]; if (orders.length && orders[orders.length - 1] === r.id && menu.length > 1) r = pool[rnd(pool.length)]; orders.push(r.id); }
  /* その日の 新メニューは、どれも 1回は 注文される */
  const missing = newest.filter(r => !orders.includes(r.id)), free = shuffle(orders.map((_, k) => k).filter(k => RID[orders[k]].unlock !== save.day)); missing.forEach((r, j) => { if (free[j] != null) orders[free[j]] = r.id; });
  beginOrders(orders); if (newest.length && save.day > 1) toast(`新メニュー：${newest.map(r => r.custom ? r.name : tr(r.name)).join('・')}`);
}
/* practice：1つの 料理だけの れんしゅう。売上・日にち・レシピ帳は かわらない */
function beginOrders(orders, practice = null) { S = { orders, practice, i: -1, sales: 0, tips: 0, stars: 0, late: 0, phase: 'idle', cust: null, step: -1, scores: [], got: [], finishing: false }; wipe(() => nextCustomer()); }
function nextCustomer() {
  if (!S) return; S.i++; liveNo++; if (S.i >= S.orders.length) return endDay(); const r = S.practice || withOpt(RID[S.orders[S.i]]), base = 8 + r.steps.length * 7.5, total = base * Math.max(.75, 1 - .025 * (save.day - 1)) * (1 + .1 * save.up.sign), last = S.cust?.who;
  S.cust = { r, who: pick(FOLK.filter(w => w !== last)), total, left: total, st: startOf(r) }; S.scores = []; S.step = -1; S.phase = 'order'; order();
}

/* ---- お客さんが くる ---- */
const guestAt = (who, mood, dy = 0, sw = 0) => { const s = Math.min(W * .7, (H - 60) * .84, 400); put(g, guestSprite(who, mood, Math.min(680, Math.ceil(s * Q / 40) * 40) / dens), W / 2, H - 58 - s * .36 + dy, s, sw); return s; };
const seats = () => { const L = unlocked(save.day).slice(-4).reverse().map(r => r.name), s = season(); layer('seki' + s + L.join(), (p, w, h) => counterScene(p, w, h, { s, menu: L })); }, front = () => layer('dai', (p, w, h) => counterFront(p, w, h));
function bubble(t) { const b = $('#bubble'); b.hidden = !t; b.className = tr(t || '').length > 21 ? 'long' : ''; fill(b, t ? el('p', {}, t) : null); }
function order() {
  clearAll(); fill($('#strip')); const c = S.cust, r = c.r, says = r.opt ? ['{0}、{1}でください！', '{0}、{1}でおねがいします！', '{0}は{1}がいいな！'] : ['{0}ください！', '{0}をおねがいします！', '{0}たべたいな！']; let u = 0, hop = 1.4; view('order'); hud(); SND.bell(); bubble(`「${pick(says).replace('{0}', r.name).replace('{1}', r.opt || '')}」`);
  scene = { down() { hop = 1; SND.pop(); }, draw(dt) { u = Math.min(1, u + dt * 1.7); hop = Math.max(0, hop - dt); seats(); const m = moodOf(c); guestAt(c.who, m !== 'normal' ? m : hop > 0 ? 'happy' : 'normal', (1 - back2(u)) * 150 + (u >= 1 ? Math.sin(T * 2.4) * 2 : 0) - Math.sin(Math.min(1, hop) * Math.PI) * 8); front(); } };
  fill($('#deck'), el('div', { cls: 'slip' }, dishPic(r, 124), el('div', {}, el('small', {}, r.custom ? 'オリジナルメニュー' : 'ご注文', el('span', { cls: 'pr' }, yen(r.price))), nameEl(r, 'b', 'nm'), r.opt ? el('i', { cls: 't sp' }, r.opt) : null, el('ul', { cls: 'need' }, r.ings.map(x => el('li', { cls: x === r.opt ? 'on' : '', 'aria-label': x }, pic(foodSprite(x, 70), r.ings.length > 5 ? 26 : 32)))), patRow())), btn('つくる！', () => { if (wiping) return; audio(); SND.pop(); wipe(() => { bubble(''); S.phase = 'cook'; view('cook'); runStep(0); }); }, 'main', { id: 'b-cook' }));
  fit(); patience(); if (byKey) $('#b-cook').focus({ preventScroll: true }); run();
}

/* ---- 料理を 出す ---- */
const MARK = s => s >= 90 ? '◎' : s >= 70 ? '○' : '△';
function serve() {
  S.phase = 'serve'; const c = S.cust, r = c.r, avg = S.scores.reduce((a, b) => a + b, 0) / S.scores.length, st = avg >= 85 ? 3 : avg >= 60 ? 2 : 1, late = c.left <= 0; let base = r.price * (.6 + .4 * avg / 100); if (late) base *= .8; base = Math.round(base / 10) * 10; const tip = late ? 0 : Math.round(r.price * .3 * (c.left / c.total) * (1 + .25 * save.up.sign) / 10) * 10;
  if (!S.practice) { S.sales += base; S.tips += tip; S.stars += st; if (late) S.late++; const b = save.book[r.id] || { best: 0, count: 0 }; b.best = Math.max(b.best, st); b.count++; save.book[r.id] = b; save.served++; S.got.push({ who: c.who, st, y: base + tip, late }); }
  const say = late ? 'ちょっと待ったよ〜。' : r.opt && st === 3 ? `やっぱり${r.opt}だね！` : r.custom ? ['うーん、ふしぎな味…', 'あたらしい味だね！ごちそうさま。', 'はじめて食べる味！すっごくおいしい！'][st - 1] : ['うーん、まあまあかな…', 'おいしかった！ごちそうさま。', 'すっごくおいしい！また来るね！'][st - 1], mood = late ? 'mad' : ['meh', 'yum', 'wow'][st - 1], fin = r.custom ? { ...c.st, part: null, pour: null } : c.st, marks = S.scores.map((v, i) => [v, chipOf(r.steps[i])]), last = S.i + 1 >= S.orders.length, low = r.id === 'misoshiru' ? .37 : r.custom?.vessel === 'glass' ? .33 : .25, hot = r.custom ? r.custom.vessel === 'bowl' : ['ramen', 'misoshiru', 'curry', 'hamburg'].includes(r.id);
  clearAll(); view('serve'); hud(); $('#bubble').hidden = true; let t = 0, shown = 0;
  scene = { down() { t = Math.max(t, .9); if (st > 1) burst(W / 2, H * .4, 6, () => ({ k: 'heart', s: 7 })); }, draw(dt) {
    t += dt; seats(); const jump = t > .9 ? -Math.abs(Math.sin((t - .9) * 5)) * (late ? 0 : [0, 5, 13][st - 1]) * Math.max(0, 1 - (t - .9) / 2.6) : 0, s = guestAt(c.who, t < .9 ? 'happy' : mood, jump), dw = Math.min(W * .5, s * .74, 280); front(); const u = back2(clamp(t * 2.2, 0, 1)), cup = r.custom?.vessel === 'glass'; drawPlate(g, r, fin, 'dasu', W / 2 + (cup ? s * .42 : 0), H - dw * low + (1 - u) * 90, dw, Q); if (hot && Math.random() < dt * 3.4) add({ k: 'steam', x: W / 2 + pick([-1, 1]) * dw * (.3 + Math.random() * .16), y: H - dw * .42, vy: -20, s: 4, p: Math.random() * 6, d: 1.1 });
    if (t > .9 && !shown) { shown = 1; bubble(`「${say}」`); if (st === 3 && !late) stars(W / 2, H * .36, 20); if (!late) burst(W / 2, H * .4, st * 3 - 2, () => ({ k: 'heart', s: 7 + Math.random() * 5 })); burst(W * .74, H * .3, 3 + st * 2, () => ({ k: 'coin', s: 9, d: 1 })); }
  } };
  for (let i = 0; i < st; i++) later(300 + i * 250, () => SND.star(i)); later(350 + st * 250, SND.coin);
  fill($('#deck'), el('div', { cls: 'paid' }, starRow(st, 46), S.practice ? null : el('p', {}, el('span', { cls: 'yen plus' }, pic(uiIcon('mon', 48), 22), el('b', {}, el('span', {}, '+'), el('span', {}, yen(base + tip)))), el('small', {}, el('span', {}, 'チップ'), ' ', el('span', {}, yen(tip))))), S.practice ? el('p', { cls: 'tip' }, 'れんしゅうなので 売上と 記録は かわらないよ') : null, el('ol', { cls: 'marks' }, marks.map(([v, n]) => el('li', { cls: v >= 90 ? 'm1' : v >= 70 ? 'm2' : 'm3' }, el('b', {}, MARK(v)), el('span', {}, n)))), btn(S.practice ? 'タイトルへ' : last ? 'お店をしめる' : 'つぎのお客さん', () => { if (wiping) return; SND.pop(); if (S.practice) quitGame(); else wipe(() => { bubble(''); nextCustomer(); }); }, 'main', { id: 'b-nextc' }));
  fit(); if (byKey) $('#b-nextc').focus({ preventScroll: true }); run();
}

/* ---- お店を しめる ---- */
function endDay() {
  S.phase = 'done'; clearAll(); const n = S.orders.length, avg = S.stars / n, earned = S.sales + S.tips, day = save.day, got = S.got, { sales, tips, late } = S; hud(); save.money += earned; save.day++; store(); S = null; view('result'); bubble('');
  scene = { down() { SND.ok(); }, draw() { seats(); const s = Math.min((H - 48) * 1.02, 190); put(g, chefSprite(avg >= 2 ? 'happy' : 'normal', 200, 1), W / 2, H - 42 - s * .3 - Math.abs(Math.sin(T * 2.6)) * 3, s); g.save(); g.translate(0, 24); front(); g.restore(); } };
  const row = (a, b, cls = '') => el('div', { cls }, el('dt', {}, a), el('dd', {}, b)), next = RECIPES.filter(r => r.unlock === save.day);
  fill($('#deck'), el('div', { cls: 'fin' }, el('div', {}, el('small', {}, `${day}日目`), el('h2', { id: 'r-title' }, avg >= 2.7 ? '大はんじょう！' : avg >= 2 ? 'いい一日だったね' : 'あしたも がんばろう')), el('span', { cls: 'badge' }, pic(uiIcon('kunsho', 180), 86), el('b', {}, avg.toFixed(1)))), el('ul', { cls: 'faces', css: `--n:${got.length > 6 ? 4 : Math.max(4, got.length)}` }, got.map(x => el('li', {}, pic(guestSprite(x.who, x.late ? 'mad' : ['meh', 'yum', 'wow'][x.st - 1], 110), 58), starRow(x.st, 15)))),
    el('dl', { cls: 'bill' }, row(`${day}日目のお客さん`, `${n}人`), row('料理の売上', yen(sales)), row('チップ', yen(tips)), late ? row('待たせたお客さん', `${late}人`) : null, row('きょうの売上', [el('span', {}, '+'), el('span', {}, yen(earned))], 'sumi'), row('ちょきん', yen(save.money))), next.length ? el('div', { cls: 'news' }, dishPic(next[0], 92), el('p', {}, el('small', {}, 'あしたの新メニュー'), el('b', {}, next.map(r => r.name).join('・')))) : null, el('div', { cls: 'row' }, btn('つぎの日へ', () => { if (wiping) return; audio(); SND.pop(); startDay(); }, 'main', { id: 'b-next' }), btn('お店の道具', tap(() => shop()), 'sec', { id: 'b-r-shop' }), btn('タイトル', tap(() => wipe(title)), 'sub', { id: 'b-r-title' })));
  $('#deck').scrollTop = 0; fit(); SND.fan(); run();
}
let toastT; function toast(t) { const e = $('#toast'); e.textContent = t; e.hidden = false; clearTimeout(toastT); toastT = setTimeout(() => { e.hidden = true; }, 2200); }

/* ---- ひとやすみ ---- */
function pause() { if (!S || modal) return; sizzleOff(); scene?.up?.(); sheet('ひとやすみ中', [el('div', { cls: 'tale' }, pic(chefSprite('happy', 220, 1), 130)), lead('お客さんも待っていてくれるよ。'), btn('つづける', () => { SND.pop(); modal.close(); }, 'main', { id: 'b-resume' }), btn(S.practice ? 'タイトルへ' : 'タイトルへ（この日はやりなおし）', () => { SND.pop(); modal.end = null; modal.close(); quitGame(); }, 'sub', { id: 'b-quit' })], { end: () => scene?.resume?.() }); }
function quitGame() { if (S?.practice) try { const u = new URL(location.href); u.searchParams.delete('practice'); history.replaceState(null, '', u); } catch { } sizzleOff(); wipe(title); }
/* お試しページだけ：すきな 料理を れんしゅうする */
const practiceOf = id => { const r = RECIPES.find(r => r.id === id || r.opts?.some(o => o.art === id)); if (!r) return null; const o = r.opts?.find(o => o.art === id) || r.opts?.[0]; return { ...r, ...o }; };
function trial() { const L = RECIPES.flatMap(r => r.opts ? r.opts.map(o => ({ ...r, ...o })) : [r]); sheet('ぜんぶの 料理を ためす', [lead('えらんだ 料理を 1つ つくれるよ。'), el('p', { cls: 'note' }, 'お店の 記録は かわらないよ。'), el('div', { cls: 'grid' }, L.map(r => el('button', { type: 'button', cls: 'dish', on: { click: () => { SND.pop(); modal.close(); beginOrders([r.id], r); } } }, dishPic(r, 96), el('b', {}, r.name), r.opt ? el('small', {}, nm(r.opt)) : null)))], { wide: 1 }); }
