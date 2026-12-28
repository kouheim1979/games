/* ===== りょうりの こうてい ===== */
let G = null;                                           // いま つくっている ひとさら
const STEP = {};
const RATE = s => s >= 95 ? ['みごと！', 'wow'] : s >= 80 ? ['いいね！', 'good'] : s >= 60 ? ['まずまず', 'ok'] : ['どんまい！', 'ok'];
const TITLE = { pick: 'ざいりょう', cut: 'きる', pot: 'いれる', mode: 'モード', wait: 'まつ', pour: 'よそう', top: 'かざる' };
const jutsuMax = () => { const r = rankNo(); return r >= 5 ? 3 : r >= 4 ? 2 : r >= 1 ? 1 : 0; };

/* ---- したの だい（せつめいと ボタン） ---- */
function deck(say, body, o = {}) {
  const dots = G ? el('ol', { cls: 'dots', 'aria-label': `こうてい ${G.i + 1} / ${G.steps.length}` }, G.steps.map((s, i) => el('li', { cls: i < G.i ? 'ok' : i === G.i ? 'on' : '', 'aria-hidden': 'true' }, i === G.i ? TITLE[s] : ''))) : null;
  fill($('#deck'), el('div', { cls: 'sayrow' }, el('p', { id: 'say', role: 'status', 'aria-live': 'polite' }, say), readBtn(() => $('#say').textContent)), dots, el('div', { cls: 'body ' + (o.cls || '') }, body));
  jutsuBtns(); fit(); read(say); if (byKey) ($('#deck .body button.main:not([disabled])') || $('#deck .body button:not([disabled])'))?.focus({ preventScroll: true });
}
const readBtn = f => voice() && S.set.voice ? el('button', { type: 'button', cls: 'read', 'aria-label': 'よみあげる', on: { click: () => read(f(), 1) } }, pic(uiIcon('koe', 60), 26)) : null;
const say = t => { const e = $('#say'); if (e && e.textContent !== t) { e.textContent = t; read(t); } };
/* おしている あいだ うごく ボタン。スペースキーでも おなじ */
function hold(label, on, off, cls = 'main') {
  let act = false; const a = e => { if (act || b.disabled) return; act = true; b.classList.add('press'); Snd.unlock(); on(); e.preventDefault?.(); }, z = () => { if (!act) return; act = false; b.classList.remove('press'); off(); };
  const b = el('button', { type: 'button', cls: 'b hold ' + cls, on: { pointerdown: e => { if (e.button) return; try { b.setPointerCapture(e.pointerId); } catch { } a(e); }, pointerup: z, pointercancel: z, lostpointercapture: z, contextmenu: e => e.preventDefault(), keydown: e => { if ((e.key === ' ' || e.key === 'Enter') && !e.repeat) a(e); else if (e.key === ' ') e.preventDefault(); }, keyup: e => { if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); z(); } }, blur: z } }, label);
  b.stopHold = z; return b;
}
function jutsuBtns() {
  fill($('#jutsu')); if (!G || !G.who || !S.cur) return; const r = rankNo(), left = jutsuMax() - (S.cur.j || 0); if (left <= 0) return; const s = G.steps[G.i];
  for (const k in JUTSU) { const j = JUTSU[k]; if (r < j.rank || !j.at.includes(s) || (k === 'tokitome' && (easy() || G.freeze)) || G.used) continue; $('#jutsu').append(el('button', { type: 'button', cls: 'jutsu', 'aria-label': `にんじゅつ ${j.n}。${j.d}。のこり ${left}かい`, on: { click: () => useJutsu(k) } }, pic(uiIcon('maki', 60), 24), j.n)); break; }
}
function useJutsu(k) { if (!G || wiping || G.lock) return; S.cur.j = (S.cur.j || 0) + 1; save(); smoke(W / 2, H / 2, 2.2); Snd.play('shoo'); pops('にんぽう ' + JUTSU[k].n + '！', W / 2, H * .4, C.ai, 26); if (k === 'tokitome') { G.freeze = true; } else scene?.jutsu?.(); jutsuBtns(); }

/* ---- はじめる・つぎへ すすむ ---- */
function begin(d, who) {
  const cuts = d.cut.length;
  G = { d, who, i: 0, sc: {}, steps: ['pick', ...(cuts ? ['cut'] : []), 'pot', 'mode', 'wait', 'pour', ...(d.top ? ['top'] : [])], pot: { ml: 0, col: FOOD[d.l][3], bits: [], lid: 1, mood: 'normal', t: 0 }, top: null, time: 0, pat: 1, lock: false };
  G.limit = (74 + cuts * 9 + (d.v.length + (d.mt ? 1 : 0)) * 5 + (d.top ? 10 : 0)) * (1 + lv('zabuton') * .18);
  bubble(''); view('cook'); go(0);
}
function go(i) { G.i = i; G.lock = false; G.used = false; $('#pop').textContent = ''; $('#jutsu').style.cssText = ''; Snd.hum(); scene = null; scene = STEP[G.steps[i]](); scene.size?.(); fit(); strip(); if (!G) return; }
function finish(score) {
  if (!G || G.lock) return; G.lock = true; const k = G.steps[G.i]; G.sc[k] = Math.round(clamp(score, 0, 100)); Snd.hum(); const [w, se] = RATE(G.sc[k]); popUp(w, G.sc[k]); Snd.play(se); if (G.sc[k] >= 80) stars(W / 2, H * .42, 10); S.hint[k] = 1; fill($('#jutsu')); document.querySelectorAll('#deck button').forEach(b => { b.stopHold?.(); b.disabled = true; });
  const me = G; later(calm() ? 700 : 950, () => { if (G !== me) return; wipe(() => { if (G !== me) return; if (G.i + 1 < G.steps.length) go(G.i + 1); else G.done ? G.done() : serve(); }); });
}
const timers = new Set(), later = (ms, f) => { const t = setTimeout(() => { timers.delete(t); f(); }, ms); timers.add(t); return t; }, quit = () => { timers.forEach(clearTimeout); timers.clear(); G = null; Snd.hum(); hush(); fill($('#jutsu')); $('#pop').textContent = ''; };
function popUp(w, s) { const p = $('#pop'); p.className = s >= 95 ? 'p1' : s >= 80 ? 'p2' : 'p3'; p.textContent = w; p.style.animation = 'none'; void p.offsetWidth; p.style.animation = ''; }
/* おきゃくさんの きもち（ふつうモードだけ へる） */
function tick(dt) { if (!G || G.lock || wiping || !G.who || easy() || G.freeze || document.hidden) return; G.time += dt; const p = clamp(1 - G.time / G.limit, 0, 1); if (Math.floor(p * 60) !== Math.floor(G.pat * 60)) { G.pat = p; bar(); } G.pat = p; }
const kitchen = () => layer('daidoko', kitchenScene);

/* ---- 1 ざいりょう ---- */
const KJ = { tamanegi: '玉ねぎ', jagaimo: 'じゃがいも', ninjin: 'にんじん', cabbage: 'キャベツ', negi: '長ねぎ', tomato: 'トマト', butter: 'バター', consomme: 'コンソメ', miso: 'みそ', curry: 'カレー粉', sato: '砂糖', shoyu: 'しょうゆ', cocoa: 'ココア', mizu: '水', gyunyu: '牛乳', tomatoj: 'トマトジュース', banana: 'バナナ', buta: '豚', tori: '鶏', hikiniku: 'ひき', bacon: 'ベーコン', sausage: 'ウインナー', kinoko: 'しめじ', tofu: '豆腐', kome: '米', corn: 'コーン', ringo: 'りんご', satsuma: 'さつまいも', daikon: '大根', ichigo: 'いちご', beet: 'ビーツ', broccoli: 'ブロッコリー', kabocha: 'かぼちゃ', mikan: 'みかん' };
const needs = d => [d.l, d.s, ...d.v, ...(d.mt ? [d.mt] : [])], FRUIT = ['ichigo', 'banana', 'mikan', 'ringo'], kindOf = (d, t) => t === 'V' && d.v.every(k => FRUIT.includes(k)) ? 'くだもの' : KIND[t];
STEP.pick = () => {
  const d = G.d, need = needs(d), got = {}, names = (HOME[d.id]?.i || []).map(x => x[0]); let memo = easy() || d.idea || (S.book[d.id]?.n || 0) < 2, peek = memo, miss = 0, fly = [], mood = 'normal', mt = 0;
  const decoy = shuffle(Object.keys(FOOD).filter(k => ART[k] && 'LSVM'.includes(FOOD[k][1]) && !need.includes(k) && !(k === 'tomatoj' && need.includes('tomato')) && !names.some(n => n.includes(KJ[k] || '###')))).slice(0, 8 - need.length), tiles = {};
  const body = shuffle([...need, ...decoy]).map(k => tiles[k] = el('button', { type: 'button', cls: 'tile', on: { click: () => choose(k) } }, pic(foodSprite(k, 120), 50), el('span', {}, nameOf(k))));
  const bonus = memo ? null : el('button', { type: 'button', cls: 'jutsu memo', on: { click: e => { memo = true; e.currentTarget.remove(); Snd.play('tap'); say('この ざいりょうを えらぼう'); } } }, pic(uiIcon('memo', 60), 24), 'メモを みる');
  let P = [];
  function size() { const n = need.length, w = Math.min(W - 24, 460), s = Math.min(66, (w - 24) / n), y = H - s * .5 - 34; P = need.map((k, i) => ({ k, x: W / 2 + (i - (n - 1) / 2) * s, y, s })); const e = Math.max(14, W / 2 - 226); $('#jutsu').style.cssText = `left:${e}px;right:${e}px;bottom:${Math.round(s + 54)}px;justify-content:space-between`; }
  function choose(k) {
    if (G.lock || wiping || got[k]) return; const t = tiles[k], i = need.indexOf(k); Snd.unlock();
    if (i < 0) { miss++; mood = 'worry'; mt = .9; Snd.play('ng'); t.classList.remove('ng'); void t.offsetWidth; t.classList.add('ng'); say(`${nameOf(k)}は つかわない みたい`); return; }
    got[k] = 1; t.disabled = true; t.classList.add('got'); mood = 'happy'; mt = .8; Snd.play('plop'); const a = t.getBoundingClientRect(), b = cv.getBoundingClientRect(); fly.push({ k, i, x: a.left + a.width / 2 - b.left, y: Math.min(H + 30, a.top + 20 - b.top), t: 0 });
    const left = need.filter(x => !got[x]).length; say(left ? `いいね！ あと ${left}つ` : 'ざいりょうが そろった！'); if (byKey) $('#deck .tile:not([disabled])')?.focus({ preventScroll: true });
    if (!left) { const me = G; if (!peek && !memo) { G.bonus = (G.bonus || 0) + 20; } later(620, () => { if (G === me) { if (!peek && !memo) pops('おぼえてた！ ＋20もん', W / 2, H * .3, C.ai, 22); finish(100 - miss * 12); } }); }
  }
  deck(memo ? 'メモと おなじ ざいりょうを えらぼう' : 'ざいりょうを おぼえて いるかな？', body, { cls: 'tiles' }); if (bonus) $('#jutsu').append(bonus);
  return {
    size, jutsu() { need.forEach((k, i) => later(i * 160, () => choose(k))); },
    draw(dt) {
      tick(dt); kitchen(); mt -= dt; const s = P[0]?.s || 60, pw = Math.min(W - 16, 476), top = 10, ph = H - 20; g.drawImage(back('memo' + need.length, W, H, Q, p => { sheetOf(p, W / 2 - pw / 2, top, pw, ph); p.line(straight([[W / 2 - pw / 2 + 12, H - s - 44], [W / 2 + pw / 2 - 12, H - s - 44]]), 1.8, false, C.nezu); [[-1, 1], [1, 1]].forEach(([a]) => p.shape(box(W / 2 + a * (pw / 2 - 26) - 16, top - 7, 32, 14, 2), a < 0 ? C.sora : C.sakura, 1.8, { raw: 1 })); }), 0, 0, W, H);
      const area = H - s - 60, dw = Math.min(pw * .74, (area - 30) * 1.16); fitTxt(d.n, W / 2, top + 22, 20, pw - 80, C.shu, { o: 0 }); drawDish(g, d, W / 2, top + 34 + (area - 30) * .55, dw, null, Q); if (H > 300 && W > 340) put(g, ninjaSprite(mt > 0 ? mood : 'normal', 130), W / 2 + pw / 2 - 40, H - s - 82, 74, mt > 0 && mood === 'worry' ? Math.sin(T * 30) * .06 : 0);
      P.forEach((q, i) => {
        const on = got[q.k] && !fly.some(f => f.i === i); g.strokeStyle = on ? C.kusa : C.nezu; g.lineWidth = 2; g.setLineDash(on ? [] : [5, 5]); g.beginPath(); g.arc(q.x, q.y, q.s * .43, 0, TAU); g.fillStyle = on ? '#e9f1d2' : '#f6eed8'; g.fill(); g.stroke(); g.setLineDash([]);
        if (on || memo) { g.globalAlpha = on ? 1 : .42; put(g, foodSprite(q.k, 120), q.x, q.y, q.s * .74); g.globalAlpha = 1; } else txt('？', q.x, q.y, q.s * .42, C.nezu, { o: 0 });
        fitTxt(on || memo ? nameOf(q.k) : kindOf(d, FOOD[q.k][1]), q.x, q.y + q.s * .43 + 13, 12.5, q.s - 2, on ? C.matsu : C.sumi, { o: 0 });
      });
      fly = fly.filter(f => (f.t += dt / .46) < 1 || (Snd.play('tap'), stars(P[f.i].x, P[f.i].y, 5), false)); fly.forEach(f => { const q = P[f.i], u = out(f.t); put(g, foodSprite(f.k, 120), lerp(f.x, q.x, u), lerp(f.y, q.y, u) - Math.sin(f.t * Math.PI) * 60, lerp(66, q.s * .74, u), (1 - u) * 2); });
    },
    test: { need, choose },
  };
};

/* ---- 2 きる：ゆびで なぞった せんで、えを ほんとうに きりわける ---- */
const B0 = 56, pts = new Map();
function points(k) { let o = pts.get(k); if (o) return o; const s = foodSprite(k, 100), c = mk(s.width, s.height), x = c.getContext('2d'); x.drawImage(s, 0, 0); const d = x.getImageData(0, 0, c.width, c.height).data; o = []; for (let j = 1; j < c.height; j += 3) for (let i = 1; i < c.width; i += 3) if (d[(j * c.width + i) * 4 + 3] > 120) o.push([i - c.width / 2, j - c.height / 2]); pts.set(k, o); return o; }
function half(P, L, sg, id) { const o = [], f = p => sg * (L[0] * p[0] + L[1] * p[1] + L[2]); for (let i = 0; i < P.length; i++) { const a = P[i], b = P[(i + 1) % P.length], u = f(a), v = f(b); if (u >= 0) o.push([a[0], a[1], u >= 0 && v < 0 ? a[2] : a[2]]); if ((u >= 0) !== (v >= 0)) { const t = u / (u - v), q = [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]; o.push(u >= 0 ? [...q, id] : [...q, a[2]]); } } return o; }   // それぞれの点の3つめ＝そこから次の点までの辺を切った線の番号
STEP.cut = () => {
  const d = G.d, big = d.m === 'N', f = (big ? .4 : .23) + lv('hocho') * .035 + (easy() ? .03 : 0), par = big ? 3 : 4, list = d.cut, first = !S.hint.cut; let n = 0, lines, cells, cuts, trail = [], sl = null, ready, sum = 0, bad = 0, idle = 0, magic = false, X, Y, K, total;
  const main = btn('ここで きる', () => cutAt(), 'main'); deck('', [el('p', { cls: 'tip' }, 'ゆびで シュッと なぞっても きれるよ'), main]);
  function size() { K = Math.min(W * .62, H * .66) / 100; X = W / 2; Y = H * .53; if (cells) cells.forEach(c => c.im = null); }
  function start() { lines = []; cuts = 0; ready = false; idle = 0; total = points(list[n]).length; cells = [{ sig: '', P: [[-B0, -B0], [B0, -B0], [B0, B0], [-B0, B0]].map(p => [...p, -1]), n: total, x: 0, y: 0, ox: 0, oy: 0 }]; say(`${nameOf(list[n])}を ${big ? 'ごろごろに' : 'ちいさく'} きろう`); }
  const tooBig = c => c.n / total > f;
  function slice(a, b) {
    if (G.lock || ready || wiping) return false; const dx = b[0] - a[0], dy = b[1] - a[1], m = Math.hypot(dx, dy); if (m < 14) return false; const L = [-dy / m, dx / m, (dy * a[0] - dx * a[1]) / m], id = lines.length, o = []; let hit = false;
    const S0 = points(list[n]); lines.push(L); const count = new Map(), cx = new Map(); for (const p of S0) { let s = ''; for (const l of lines) s += l[0] * p[0] + l[1] * p[1] + l[2] >= 0 ? '1' : '0'; const q = count.get(s) || [0, 0, 0]; q[0]++; q[1] += p[0]; q[2] += p[1]; count.set(s, q); }
    for (const c of cells) { const A = count.get(c.sig + '1'), B = count.get(c.sig + '0'), min = total * .018; if (A && B && A[0] > min && B[0] > min) hit = true; for (const [s, v, sg] of [['1', A, 1], ['0', B, -1]]) if (v) o.push({ sig: c.sig + s, P: half(c.P, L, sg, id), n: v[0], x: v[1] / v[0], y: v[2] / v[0], ox: c.ox, oy: c.oy, kick: sg }); }
    if (!hit) { lines.pop(); return false; } cells.forEach(c => { if (c.im) c.im.width = c.im.height = 0; }); cells = o; cuts++; idle = 0; Snd.play('cut'); pops(pick(['トン！', 'トントン！', 'ザクッ！']), X + (cuts % 2 ? 44 : -44) * K, Y - 46 * K, C.shu, 21); sl = { a, b, t: 0 }; const c = FOOD[list[n]][3]; for (let i = 0; i < 9; i++) { const t = i / 8; burst(X + lerp(a[0], b[0], t) * K, Y + lerp(a[1], b[1], t) * K, 1, () => ({ k: 'dot', c, s: 2.5 + Math.random() * 3.5 })); }
    const r = cells.filter(tooBig).length; if (!r) { ready = true; const k = magic ? 100 : 100 - Math.max(0, easy() ? 0 : cuts - par) * 9 - Math.min(20, bad * 4); sum += Math.max(55, k); say('きれいに きれた！'); Snd.play('good'); stars(X, Y, 12); const me = G; later(760, () => { if (G !== me) return; if (n + 1 < list.length) { n++; start(); if (magic) later(260, auto); if (byKey) main.focus({ preventScroll: true }); } else finish(sum / list.length); }); } else say(`あと すこし！ おおきいのが ${r}こ`);
    return true;
  }
  /* うごく ほうちょう：たてと よこを かわりばんこに */
  const guide = () => { const v = lines.length % 2 === 0, u = Math.sin(T * (easy() ? 1.15 : 1.7)) * 30, a = v ? .12 : 1.42; return v ? [[u - Math.sin(a) * 62, -62], [u + Math.sin(a) * 62, 62]] : [[-62, u + Math.cos(a) * 62], [62, u - Math.cos(a) * 62]]; };
  function cutAt() { if (ready || G.lock || wiping) return; const [a, b] = guide(); if (!slice(a, b)) { bad++; Snd.play('ng'); say('ざいりょうの うえで おしてね'); } }
  function img(c) {
    const s = foodSprite(list[n], Math.round(100 * K * Math.min(Q, 2) / dens)), o = mk(s.width, s.height), x = o.getContext('2d'), k = s.width / (100 * (s.pad || 1.16)); x.translate(s.width / 2, s.height / 2); x.scale(k, k); x.beginPath(); c.P.forEach((p, i) => i ? x.lineTo(p[0], p[1]) : x.moveTo(p[0], p[1])); x.closePath(); x.save(); x.clip(); x.setTransform(1, 0, 0, 1, 0, 0); x.drawImage(s, 0, 0); x.restore(); x.globalCompositeOperation = 'source-atop'; x.lineCap = 'round';
    for (const [w, col] of [[10.6, C.sumi], [7.4, FOOD[list[n]][3]], [2.2, C.sumi]]) { x.lineWidth = w; x.strokeStyle = col; c.P.forEach((p, i) => { if (p[2] < 0) return; const q = c.P[(i + 1) % c.P.length]; x.beginPath(); x.moveTo(p[0], p[1]); x.lineTo(q[0], q[1]); x.stroke(); }); } return o;
  }
  /* にんぽう はやぎり：いちばん おおきい かけらの まんなかを つぎつぎ きる */
  function auto() { if (!G || ready || G.lock) return; const c = [...cells].sort((a, b) => b.n - a.n)[0], v = lines.length % 2 === 0; slice(v ? [c.x, -60] : [-60, c.y], v ? [c.x + .5, 60] : [60, c.y + .5]); if (!ready) later(130, auto); }
  const loc = (x, y) => [(x - X) / K, (y - Y) / K]; size(); start();
  return {
    size, jutsu() { magic = true; G.used = true; auto(); },
    down(x, y) { trail = [[x, y, 0]]; }, move(x, y) { if (!trail.length) return; trail.push([x, y, 0]); if (trail.length > 40) trail.shift(); },
    up(x, y) { if (!trail.length) return; const a = trail[0], b = trail[trail.length - 1]; const L = Math.hypot(b[0] - a[0], b[1] - a[1]); if (L > 24) { Snd.play('slash'); if (!slice(loc(a[0], a[1]), loc(b[0], b[1])) && !ready) say('ざいりょうを よこぎる ように なぞってね'); } trail = []; },
    draw(dt) {
      tick(dt); idle += dt; g.drawImage(back('manaita', W, H, Q, p => { p.fill(box(0, 0, W, H, .1), '#a8683a', 0); for (let y = 8; y < H; y += 22) p.line(smooth([[0, y], [W * .3, y + 4], [W * .7, y - 3], [W, y + 2]], false), 1.4, false, '#7f4c28'); const w = Math.min(W - 26, K * 176), h = Math.min(H - 34, K * 138); p.g.globalAlpha = .25; p.fill(box(X - w / 2 + 5, Y - h / 2 + 8, w, h, 16), C.sumi, 0); p.g.globalAlpha = 1; p.shape(box(X - w / 2, Y - h / 2, w, h, 16), '#ecc98c', 3.2, { raw: 1 }); for (let i = 1; i < 6; i++) p.line(smooth([[X - w / 2 + 8, Y - h / 2 + h * i / 6], [X, Y - h / 2 + h * i / 6 + 4], [X + w / 2 - 8, Y - h / 2 + h * i / 6 - 2]], false), 1.3, false, '#d2a562'); p.shape(ell(X + w / 2 - 22, Y - h / 2 + 22, 9, 9), '#a8683a', 2.4, { raw: 1 }); }), 0, 0, W, H);
      const sp = .1 + lines.length * .025; cells.forEach(c => { const tx = c.x * sp, ty = c.y * sp, e = 1 - Math.exp(-dt * 11); c.ox += (tx - c.ox) * e; c.oy += (ty - c.oy) * e; if (!c.im) c.im = img(c); const p = !ready && lines.length && tooBig(c) ? 1 + Math.sin(T * 6) * .018 : 1, w = 100 * K * 1.16 * p; g.save(); g.translate(X + (c.ox + c.x) * K, Y + (c.oy + c.y) * K - (ready ? Math.abs(Math.sin(T * 9 + c.x)) * 7 : 0)); g.drawImage(c.im, -w / 2 - c.x * K * p, -w / 2 - c.y * K * p, w, w); g.restore(); });
      if (!ready) { const [a, b] = guide(), A = [X + a[0] * K, Y + a[1] * K], B = [X + b[0] * K, Y + b[1] * K]; g.strokeStyle = C.shu; g.lineWidth = 2.6; g.setLineDash([3, 9]); g.lineCap = 'round'; g.beginPath(); g.moveTo(...A); g.lineTo(...B); g.stroke(); g.setLineDash([]); put(g, itemSprite('hocho', 110), A[0], A[1] - 4, 58, lines.length % 2 ? -1 : .2); if (first && idle > 1.2 && lines.length < 3 && !trail.length) { const u = (T * .55) % 1; hand(X + lerp(-58, 58, ease(u)) * K, Y + (lines.length % 2 ? 0 : 20) * K - (lines.length % 2 ? 1 : 0) * lerp(-50, 50, u) * K * .2, Math.sin(u * Math.PI)); } }
      trail.forEach(p => p[2] += dt); if (trail.length > 1) slashLine(trail.map(p => [p[0], p[1]]), 1); if (sl && (sl.t += dt * 4.5) < 1) slashLine([[X + sl.a[0] * K, Y + sl.a[1] * K], [X + sl.b[0] * K, Y + sl.b[1] * K]], 1 - sl.t);
      const s = Math.min(64, H * .2), mx = 12 + s * .62, my = 12 + s * .62; g.drawImage(back('mihon', W, H, Q, p => { p.shape(ell(mx, my, s * .6, s * .6), C.kami, 2.6, { raw: 1 }); }), 0, 0, W, H); put(g, pieceSprite(list[n], 90), mx, my - 3, s * (big ? .78 : .5)); txt('このくらい', mx, my + s * .72, 12.5, C.sumi);
      if (list.length > 1) list.forEach((k, i) => { g.globalAlpha = i === n ? 1 : .45; put(g, foodSprite(k, 60), W - 28 - (list.length - 1 - i) * 38, 28, 34); g.globalAlpha = 1; if (i < n) txt('○', W - 28 - (list.length - 1 - i) * 38, 28, 30, C.shu, { o: 0 }); });
    },
    test: { slice, guide, get cells() { return cells; }, get ready() { return ready; }, geo: () => ({ X, Y, K }), get n() { return n; } },
  };
};
function slashLine(P, a) { if (P.length < 2) return; g.globalAlpha = a; const p = new Pen(g, 2); p.line(P.length > 3 ? smooth(P.filter((_, i) => i % 3 === 0 || i === P.length - 1), false) : straight(P, false), 11, false, '#fff'); p.line(P.length > 3 ? smooth(P.filter((_, i) => i % 3 === 0 || i === P.length - 1), false) : straight(P, false), 3, false, C.ai2); g.globalAlpha = 1; }
function hand(x, y, a = 1) { g.globalAlpha = clamp(a * 1.4, 0, 1); put(g, uiIcon('yubi', 90), x + 9, y + 20, 50); g.globalAlpha = 1; }

/* ---- 3 いれる：えきたい → ちょうみりょう → やさい → おにく ---- */
function potAt(x, s) { const k = Math.min((H - 14) / 386, W / 320) * (s || 1); return { x: x * W, y: H - 8, k }; }
function putPot(p, st) { g.save(); g.translate(p.x, p.y); g.scale(p.k, p.k); drawPot(g, st, Math.min(3, Math.ceil(p.k * Q * 2) / 2)); g.restore(); }
function bitsMove(st, dt) { const lvY = potY(st.ml); for (const b of st.bits) { if (b.y < lvY - 4 && !b.in) { b.vy += 900 * dt; b.y += b.vy * dt; b.r += dt * 3; if (b.y >= lvY - 4) { b.in = 1; b.vy = 0; b.hit = 1; } } else { b.y += (lerp(lvY + 12, POT.y0 - 14, b.d) - b.y) * Math.min(1, dt * 2.4); b.x += Math.sin(T * 1.3 + b.d * 9) * dt * 4; b.r += Math.sin(T + b.d * 7) * dt * .3; } } }
/* ちょうみりょうを いれた あとの いろ（まざる まえの スープ） */
const soupBase = d => mix({ mizu: '#f6ecd0', gyunyu: '#fffaf0', tomatoj: '#df452f' }[d.l], FOOD[d.s][3], { consomme: .35, miso: .62, shoyu: .24, curry: .72, cocoa: .68, butter: .3, sato: 0 }[d.s] * (d.l === 'tomatoj' ? .3 : 1));
const dropBits = (st, k, n) => { for (let i = 0; i < n; i++) st.bits.push({ k, x: -POT.R + 18 + Math.random() * (POT.R * 2 - 36), y: POT.top - 40 - i * 34, vy: 60, r: Math.random() * 6, s: 1, d: .06 + Math.random() * .88 }); };
STEP.pot = () => {
  const d = G.d, st = G.pot, kinds = ['L', 'S', 'V', ...(d.mt ? ['M'] : [])], ofKind = t => needs(d).filter(k => FOOD[k][1] === t), tol = (easy() ? 48 : 26) + lv('otama') * 7, band = [d.ml - tol, d.ml + tol], done = {}; let cur = 0, pouring = false, miss = 0, liq = 100, over = 0, fallS = [], seen = 0, end = false, dyed = 0, P;
  Object.assign(st, { ml: 0, bits: [], lid: 1, mood: 'normal', col: FOOD[d.l][3], line: band }); const B = {};
  const body = needs(d).map(k => { const L = FOOD[k][1] === 'L', kids = [pic(foodSprite(k, 120), 46), el('span', {}, nameOf(k)), L ? el('small', {}, 'おしつづける') : null]; return B[k] = L ? hold('', () => pour(true), () => pour(false), 'tile') : el('button', { type: 'button', cls: 'tile', on: { click: () => put2(k) } }), B[k].append(...kids.filter(Boolean)), B[k]; });
  deck('', body, { cls: 'tiles nabe n' + body.length }); const tell = () => { const t = kinds[cur]; say(t === 'L' ? `${nameOf(d.l)}を みどりの せんまで いれよう` : t ? `つぎは ${kindOf(d, t)}` : 'ぜんぶ はいった！'); body.forEach(b => b.classList.remove('glow')); if (t && (easy() || !S.hint.pot)) ofKind(t).forEach(k => !done[k] && B[k].classList.add('glow')); };
  const wrong = k => { miss++; st.mood = 'worry'; seen = T + 1; Snd.play('ng'); B[k].classList.remove('ng'); void B[k].offsetWidth; B[k].classList.add('ng'); say(`まだだよ。${kindOf(d, kinds[cur])}が さき`); };
  function pour(v) { if (G.lock || end) return; if (v) { if (cur !== 0 || wiping) return; pouring = true; Snd.hum('pour'); return; } if (!pouring) return; pouring = false; Snd.hum(); if (st.ml >= band[0]) { const o = Math.max(0, st.ml - band[1]); liq = easy() ? 100 : clamp(100 - o * .7, 50, 100); if (o) say('ちょっと おおいけど だいじょうぶ'); done[d.l] = 1; B[d.l].disabled = true; B[d.l].classList.add('got'); st.line = null; Snd.play(o ? 'ok' : 'good'); if (!o) stars(P.x, P.y + potY(st.ml) * P.k, 8); nextKind(); } else say('もう すこし いれて'); }
  function put2(k) { if (G.lock || end || wiping || done[k]) return; Snd.unlock(); const t = FOOD[k][1]; if (t !== kinds[cur]) return wrong(k); done[k] = 1; B[k].disabled = true; B[k].classList.add('got'); if (t === 'S') { Snd.play('shake'); pops('ぱらぱら', P.x - 26 * P.k, P.y + (POT.top - 84) * P.k, C.ai, 18); for (let i = 0; i < 26; i++) fallS.push({ x: (Math.random() - .5) * 60, y: POT.top - 60 - Math.random() * 40, v: 80 + Math.random() * 90, c: FOOD[k][3], k }); } else { dropBits(st, k, k === 'kome' ? 5 : k === 'corn' ? 8 : 6); later(420, () => { if (G) pops(pick(['ぽちゃん！', 'とぽん！', 'ころころ']), P.x, P.y + (POT.top + 8) * P.k, C.ai, 18); }); } nextKind(); }
  function nextKind() { while (kinds[cur] && ofKind(kinds[cur]).every(k => done[k])) cur++; if (cur >= kinds.length) { end = true; say('ぜんぶ はいった！'); body.forEach(b => b.classList.remove('glow')); const me = G; later(1250, () => { if (G === me) { st.mood = 'normal'; finish(clamp(liq * .5 + 50 - miss * 9, 40, 100)); } }); } else later(150, tell); if (byKey) ofKind(kinds[cur] || 'L').map(k => B[k]).find(b => !b.disabled)?.focus({ preventScroll: true }); }
  tell();
  return {
    size() { P = potAt(W > 520 ? .44 : .34); }, down() { if (cur === 0) pour(true); }, up() { pour(false); },
    draw(dt) {
      tick(dt); kitchen(); st.t = T; if (pouring) { st.ml = Math.min(600, st.ml + (easy() ? 92 : 128) * dt); if (st.ml >= 600) pour(false); } if (seen && T > seen) { seen = 0; st.mood = 'normal'; }
      bitsMove(st, dt); st.bits.forEach(b => { if (b.hit) { b.hit = 0; Snd.play('plop'); st.ml = Math.min(585, st.ml + (600 - 560 + 60) / st.bits.length * .28 + 1.4); burst(P.x + b.x * P.k, P.y + potY(st.ml) * P.k, 3, () => ({ k: 'dot', c: st.col, s: 3 })); } });
      fallS = fallS.filter(s => { s.y += s.v * dt; s.v += 420 * dt; if (s.y > potY(st.ml)) { st.col = mix(FOOD[d.l][3], soupBase(d), Math.min(1, ++dyed / 22)); return false; } return true; }); if (d.s === 'butter' && done.butter && !st.bt) { st.bt = 1; }
      if (pouring) { const x0 = P.x - 30 * P.k, y0 = P.y + (POT.top - 34) * P.k, y1 = P.y + potY(st.ml) * P.k; put(g, foodSprite(d.l, 140), x0 - 40 * P.k, y0 - 10 * P.k, 92 * P.k, .95); const p = new Pen(g, Math.floor(T * 9)); g.save(); p.fill([[x0 - 5 * P.k, y0], [x0 + 7 * P.k, y0 - 3], [x0 + 6 * P.k, y1], [x0 - 6 * P.k, y1]], FOOD[d.l][3], 0); p.line(straight([[x0 - 6 * P.k, y0], [x0 - 7 * P.k, y1]]), 2); p.line(straight([[x0 + 8 * P.k, y0], [x0 + 7 * P.k, y1]]), 2); g.restore(); if (Math.random() < .5) add({ k: 'dot', c: FOOD[d.l][3], x: x0, y: y1, vx: (Math.random() - .5) * 90, vy: -70 - Math.random() * 50, g: 420, s: 3, d: .4 }); }
      putPot(P, st); g.save(); g.translate(P.x, P.y); g.scale(P.k, P.k); fallS.forEach(s => { g.fillStyle = s.c; g.strokeStyle = C.sumi; g.lineWidth = .8; g.fillRect(s.x, s.y, 4.4, 4.4); g.strokeRect(s.x, s.y, 4.4, 4.4); }); if (st.line) { const y = potY((band[0] + band[1]) / 2); txt('ここまで', 0, y, 15, C.matsu, { o: 'rgba(255,255,255,.75)' }); } g.restore();
      const w = Math.min(132, W * .36), rh = Math.min(48, (H - 40) / (kinds.length + .7)), sx = W - w - 10, sy = Math.max(12, H * .5 - rh * (kinds.length + .7) / 2); g.drawImage(back('jun' + kinds.length + cur, W, H, Q, p => { sheetOf(p, sx, sy, w, rh * (kinds.length + .6)); if (cur < kinds.length) p.fill(box(sx + 5, sy + rh * (.55 + cur), w - 10, rh - 3, 5), '#ffe39a', 0); }), 0, 0, W, H); txt('いれる じゅんばん', sx + w / 2, sy + rh * .3, Math.min(12.5, w / 9.6), C.ai, { o: 0 });
      kinds.forEach((t, i) => { const y = sy + rh * (i + 1.03), k = ofKind(t); put(g, foodSprite(k[0], 90), sx + 23, y, rh * .74); fitTxt(kindOf(d, t), sx + 42, y, 13.5, w - 48, i < cur ? C.nezu : C.sumi, { o: 0, a: 'left' }); if (i < cur) { g.strokeStyle = C.shu; g.lineWidth = 3; g.beginPath(); g.arc(sx + 23, y, rh * .36, 0, TAU); g.stroke(); } });
      if (cur === 0 && !pouring && !S.hint.pot && T % 2 < 1.4) hand(P.x, P.y + (POT.y0 - 60) * P.k, 1);
    },
    test: { pour, put2, band, st, kinds, get cur() { return cur; } },
  };
};

/* ---- 4 モード ---- */
STEP.mode = () => {
  const d = G.d, st = G.pot; let sel = '', miss = 0, P, shut = 0; st.line = null; const B = {};
  const start = btn('スタート', () => { if (!sel || G.lock || wiping) return; if (sel !== d.m) { miss++; st.mood = 'worry'; Snd.play('ng'); B[sel].classList.remove('ng'); void B[sel].offsetWidth; B[sel].classList.add('ng'); say(`${d.n}は 「${MODE[d.m].d}」だよ`); later(900, () => { st.mood = 'normal'; }); return; } Snd.play('start'); st.mood = 'happy'; finish(100 - miss * 18); }, 'main', { disabled: true });
  const body = [el('div', { cls: 'modes', role: 'group', 'aria-label': 'モード' }, Object.keys(MODE).map(m => B[m] = el('button', { type: 'button', cls: 'mode', 'aria-pressed': 'false', css: `--c:${MODE[m].c}`, on: { click: () => { if (G.lock) return; sel = m; Snd.unlock(); Snd.play('pi'); for (const k in B) B[k].setAttribute('aria-pressed', String(k === m)); start.disabled = false; say(`${MODE[m].yomi || MODE[m].n}。${MODE[m].d}`); if (byKey) start.focus({ preventScroll: true }); } } }, pic(modeIcon(m), 40), el('span', {}, el('b', {}, MODE[m].yomi ? el('ruby', {}, MODE[m].n, el('rt', {}, MODE[m].yomi)) : MODE[m].n), el('small', {}, MODE[m].d))))), start];
  deck(`${d.n}は どの モード？`, body, { cls: 'modebox' }); if (easy() && !S.book[d.id]) B[d.m].classList.add('glow');
  return {
    size() { P = potAt(W > 520 ? .5 : .34); }, draw(dt) {
      tick(dt); kitchen(); shut = Math.min(1, shut + dt * 2.4); if (st.lid > 0 && shut >= 1) Snd.play('tap'); st.lid = 1 - ease(shut); st.t = T; bitsMove(st, dt); putPot(P, st);
      const w = Math.min(172, W * .42), x = W - w - 10, h = Math.min(H - 24, w * 1.12), y = Math.max(10, H * .46 - h / 2); g.drawImage(back('chumon', W, H, Q, p => sheetOf(p, x, y, w, h)), 0, 0, W, H); fitTxt(d.n, x + w / 2, y + 20, 14, w - 14, C.shu, { o: 0 }); drawDish(g, d, x + w / 2, y + h * .54, Math.min(w * .92, h * .8), null, Q); if (h > 120) fitTxt(MODE[d.m].d, x + w / 2, y + h - 15, 14, w - 16, C.sumi, { o: 0 });
    }, test: { B, start },
  };
};
const modeIcon = m => wide('mode-' + m, 100, 100, 50, 50, 1.2, p => {
  p.shape(ell(0, 4, 44, 40), { P: '#efab3c', S: '#d9502f', N: '#f1e2bd', J: '#f3a3ac' }[m], 4, { raw: 1 }); if (m === 'P') { const q = []; for (let i = 0; i < 30; i++) { const a = i * .42; q.push([Math.cos(a) * i, 4 + Math.sin(a) * i * .9]); } p.line(smooth(q, false), 7, false, '#fffaf0'); }
  if (m === 'S') [[-18, -8], [12, -14], [2, 10], [-14, 20], [22, 12]].forEach(([x, y], i) => put(p.g, pieceSprite(['ninjin', 'cabbage', 'jagaimo'][i % 3], 60), x, y, 21, i)); if (m === 'N') [[-17, -6], [16, -10], [-6, 20], [20, 17]].forEach(([x, y], i) => put(p.g, pieceSprite(['jagaimo', 'ninjin', 'tori', 'broccoli'][i], 60), x, y, 33, i * .7)); if (m === 'J') { p.shape([[-17, -22], [17, -22], [13, 28], [-13, 28]], '#fff3ee', 3.4); p.fill([[-14, -8], [14, -8], [11, 25], [-11, 25]], '#e2566a', 0); p.stroke([[3, -10], [11, -36]], 5, C.ai2); p.shape(box(-9, 0, 9, 9, 2), '#ffffff', 2, { raw: 1 }); }
}, 9);

/* ---- 5 まつ：つまみぐいを おいはらう ---- */
STEP.wait = () => {
  const d = G.d, st = G.pot, D = easy() ? 8.2 : 7.6, total = MODE[d.m].min, c0 = st.col, blend = d.m !== 'N'; let t = 0, P, n = easy() ? 3 : 5, th = [], stolen = 0, shoo = 0, end = false, jump = null, hum = 1.1; st.lid = 0; st.mood = blend ? 'spin' : 'happy'; st.run = blend ? 1 : 0; st.foam = !blend; Snd.hum(blend ? 'run' : 'boil');
  for (let i = 0; i < n; i++) th.push({ k: i % 2 ? 'nezumi' : 'karasu', side: Math.random() < .5 ? -1 : 1, at: .7 + (D - 3.4) * i / Math.max(1, n - 1) + Math.random() * .3, u: 0, st: 0, x: 0, y: 0 }); if (Math.random() < .5) th.forEach(a => { a.k = a.k === 'karasu' ? 'nezumi' : 'karasu'; });
  const hit = a => { if (a.st) return; a.st = 1; a.vx = a.side * 340; a.vy = -260; shoo++; S.shoo++; Snd.play('shoo'); smoke(a.x, a.y, 1.1); pops(pick(['ドロン！', 'しっしっ！', 'えいっ！']), a.x, a.y - 34, C.ai, 22); jump = { x: a.x, y: a.y, t: 0 }; };
  const near = () => th.filter(a => !a.st && a.u > .02).sort((a, b) => b.u - a.u)[0]; const main = btn('しっしっ！', () => { const a = near(); if (a) hit(a); else Snd.play('tap'); }, 'main');
  deck(blend ? 'まぜて いるよ。つまみぐいを おいはらえ！' : 'ことこと にているよ。つまみぐいを おいはらえ！', [el('p', { cls: 'tip' }, 'からすや ねずみを タッチ！'), main]);
  return {
    size() { P = potAt(.5, .9); }, down(x, y) { const a = th.filter(a => !a.st && a.u > .01).map(a => [Math.hypot(a.x - x, a.y - y), a]).sort((p, q) => p[0] - q[0])[0]; if (a && a[0] < 66) hit(a[1]); },
    draw(dt) {
      if (!G.lock) t += dt; tick(0); const u = clamp(t / D, 0, 1); kitchen(); st.t = T; st.col = mix(c0, d.c, ease(u)); st.ml = Math.min(590, st.ml);
      hum -= G.lock || end ? 0 : dt; if (hum < 0) { hum = 1.7; add({ k: 'txt', v: blend ? pick(['ぐるぐる', 'ぶいーん']) : pick(['ことこと', 'ぐつぐつ']), x: P.x + (Math.random() < .5 ? -1 : 1) * 96 * P.k, y: P.y + (POT.top - 6 + Math.random() * 60) * P.k, vy: -16, s: 17, c: C.ai2, d: 1.3 }); }
      for (const b of st.bits) { b.s = d.m === 'P' || d.m === 'J' ? clamp(1 - u * 1.35, 0, 1) : d.m === 'S' ? 1 - .55 * u : 1 - .15 * u; if (blend) { b.a = (b.a ?? b.d * 9) + dt * (7 + b.d * 3); b.x = Math.cos(b.a) * POT.R * (.3 + b.d * .5); b.y = lerp(potY(st.ml) + 16, POT.y0 - 12, .5 + .45 * Math.sin(b.a * .37 + b.d * 7)); b.r += dt * 9; } else { b.y = lerp(potY(st.ml) + 14, POT.y0 - 14, b.d) + Math.sin(T * 3 + b.d * 20) * 5; b.r += Math.sin(T * 2 + b.d * 9) * dt; } }
      const sx = P.x + (G.lock ? 0 : Math.sin(T * 43) * (blend ? 1 : .3)); putPot({ ...P, x: sx }, st); if (d.m !== 'J' && Math.random() < dt * (blend ? 4 : 7)) steam(P.x, P.y + (POT.top - 70) * P.k, 60, 1);
      const r = Math.min(30, H * .09), cx = 14 + r, cy = 14 + r; g.drawImage(back('tokei', W, H, Q, p => { p.shape(ell(cx, cy, r, r), C.kami, 3, { raw: 1 }); for (let i = 0; i < 12; i++) p.dot(cx + Math.cos(i * TAU / 12) * r * .8, cy + Math.sin(i * TAU / 12) * r * .8, 1.4); }), 0, 0, W, H); g.fillStyle = MODE[d.m].c; g.globalAlpha = .55; g.beginPath(); g.moveTo(cx, cy); g.arc(cx, cy, r * .78, -Math.PI / 2 + u * TAU, Math.PI * 1.5); g.fill(); g.globalAlpha = 1; g.strokeStyle = C.sumi; g.lineCap = 'round'; g.lineWidth = 3; g.beginPath(); g.moveTo(cx, cy); g.lineTo(cx + Math.cos(-Math.PI / 2 + u * TAU) * r * .66, cy + Math.sin(-Math.PI / 2 + u * TAU) * r * .66); g.stroke(); txt(`あと ${Math.ceil(total * (1 - u))}ふん`, cx, cy + r + 14, 14, C.sumi);
      for (const a of th) {
        if (a.st === 1) { a.vy += 700 * dt; a.x += a.vx * dt; a.y += a.vy * dt; if (a.y < H + 90) put(g, thiefSprite(a.k, 120), a.x, a.y, 62, T * 9); continue; } if (a.st === 2) { a.x += a.side * 210 * dt; a.y -= a.k === 'karasu' ? 60 * dt : 0; put(g, thiefSprite(a.k, 120), a.x, a.y, 66, 0, a.side < 0 ? -1 : 1); if (d.v[0]) put(g, pieceSprite(d.v[0], 50), a.x - a.side * 6, a.y - 34, 24); continue; }
        if (t < a.at || end) continue; a.u += dt / (easy() ? 3 : 2.15); const v = clamp(a.u, 0, 1), gx = P.x + a.side * 74 * P.k, x0 = a.side < 0 ? -34 : W + 34; if (a.k === 'karasu') { a.x = lerp(x0, gx, v); a.y = lerp(H * .16, P.y + (POT.top + 46) * P.k, v * v) + Math.sin(T * 7) * 7; } else { a.x = lerp(x0, gx + a.side * 14, v); a.y = P.y - 20 - Math.abs(Math.sin(T * 9)) * 6; }
        put(g, thiefSprite(a.k, 120), a.x, a.y, 68, Math.sin(T * 8) * .1, a.side < 0 ? 1 : -1); if (!S.hint.wait && a === near()) hand(a.x, a.y, .8); if (a.u >= 1) { a.st = 2; stolen++; Snd.play('steal'); pops('つまみぐい！', a.x, a.y - 40, C.shu, 20); }
      }
      if (jump) { jump.t += dt * 2.6; if (jump.t < 1) put(g, ninjaSprite('happy', 130), jump.x - 34, jump.y - Math.sin(jump.t * Math.PI) * 34, 78, Math.sin(jump.t * 6) * .2); else jump = null; }
      if (u >= 1 && !end) { end = true; st.run = 0; st.foam = 0; st.mood = 'happy'; st.bits = st.bits.filter(b => b.s > .1); Snd.hum(); Snd.play('done'); say('できあがり！'); main.disabled = true; const me = G; later(900, () => { if (G === me) finish(100 - stolen * (easy() ? 9 : 13)); }); } if (end) { st.lid = lerp(st.lid, .55, Math.min(1, dt * 6)); if (d.m !== 'J' && Math.random() < dt * 14) steam(P.x - 20, P.y + (POT.top - 10) * P.k, 80, 1.3); }
    }, test: { th, near, main },
  };
};

/* ---- 6 よそう：うつわの えを、なかみの たかさを かえて 描く ---- */
const BOWL_TOP = { wan: -14, ramen: -20, pasta: -8, rice: -2, glass: -74 };
function drawFill(d, x, y, w, u) {
  const k = w / 250, e = { ...d, bits: [], top: null, deco: null }, v = clamp(u, 0, 1.06), p = new Pen(g, 6), q = Math.max(1, Math.min(3, Math.ceil(k * Q * 2) / 2)); g.save(); g.translate(x, y); g.scale(k, k);
  if (d.b === 'glass') { stamp(g, wide('kara-glass', 260, 230, 130, 132, q, p => { p.g.globalAlpha = .16; p.shape(ell(0, 88, 48, 10), C.sumi, 0, { raw: 1 }); p.g.globalAlpha = 1; p.shape([...straight([[-45, -80], [45, -80], [35, 70]], false), ...ell(0, 70, 35, 13, 0, 0, Math.PI), ...straight([[-35, 70], [-45, -80]], false)], '#f4faf9', 3.2, { raw: 1 }); })); if (v > .01) { const t = lerp(74, -70, v), a = 32 + (74 - t) / 144 * 9; p.fill([...straight([[-a, t], [a, t], [32, 66]], false), ...ell(0, 66, 32, 11, 0, 0, Math.PI), ...straight([[-32, 66], [-a, t]], false)], d.c, 0); p.shape(ell(0, t, a, a * .26), mix(d.c, '#ffffff', .25), 2, { raw: 1 }); } g.globalAlpha = .6; p.stroke([[-27, -50], [-22, 44]], 7, '#fff'); g.globalAlpha = 1; p.line(ell(0, -80, 45, 12), 3, true); g.restore(); return; }
  if (d.b === 'pasta' || d.b === 'rice') { stamp(g, wide('kara-' + d.b, 260, 230, 130, 132, q, p => dishBase(p, { ...e, dry: 1, id: 'kara' }), 5)); if (v > .02) { const cx = d.b === 'rice' ? 40 : 0, S0 = d.b === 'pasta' ? [[-60, -4], [-44, -28], [-10, -30], [24, -34], [54, -16], [58, 6], [30, 20], [6, 17], [-24, 24], [-50, 14]] : [[-22, -36], [30, -38], [82, -22], [88, 6], [66, 28], [14, 36], [-28, 30], [-12, 4]], a = Math.sqrt(v); p.shape(S0.map(([m, n]) => [cx + (m - cx) * a, -3 + (n + 3) * a]), d.c, 2.6); } g.restore(); return; }
  stamp(g, wide('kara-' + d.b + (d.w || 0), 260, 230, 130, 132, q, p => dishBase(p, { ...e, b: d.b === 'ramen' ? 'wan' : d.b, w: d.b === 'ramen' ? 1 : d.w, c: '#d9ccae', id: 'kara' }), 5)); const [sx, sy, rx, ry] = SURF.wan; if (v > .01) p.clip(ell(sx, sy, rx, ry), () => { const m = lerp(.42, 1, Math.sqrt(v)); p.shape(ell(sx, sy + (1 - v) * 26, rx * m, ry * m), d.c, 2.2, { raw: 1 }); g.globalAlpha = .5; p.line(ell(sx, sy + (1 - v) * 26, rx * m * .84, ry * m * .8, 0, 2.5, 3.6), 5, false, '#fff'); g.globalAlpha = 1; }); g.restore();
}
/* かたむけた なべ。口（ひだり上の かど）を x,y に あわせる */
function drawJug(x, y, k, a, ml, col, bits) {
  const { R, y0, top } = POT, lx = -R - 8, q = Math.min(2.5, Math.ceil(k * Q * 2) / 2); g.save(); g.translate(x, y); g.rotate(a); g.scale(k, k); g.translate(-lx, -top); stamp(g, wide('totte', 230, 256, 100, 246, q, p => { p.shape([[70, -210], [104, -204], [110, -150], [98, -100], [70, -96]], null, 11); p.shape([[70, -210], [104, -204], [110, -150], [98, -100], [70, -96]], null, 5, { ink: C.ai2 }); p.shape(box(-R - 6, y0 - 4, R * 2 + 12, 17, 6), C.ai, 3, { raw: 1 }); }));
  g.beginPath(); g.moveTo(-R - 6, top); g.lineTo(-R, y0); g.lineTo(R, y0); g.lineTo(R + 6, top); g.closePath(); g.fillStyle = '#f2f7f4'; g.fill(); g.save(); g.clip(); g.translate(lx, top); g.rotate(-a); const v = clamp(ml, 0, 1), d = lerp(212, 6, v) * Math.cos(a) * .5 + (1 - v) * 30; g.fillStyle = col; g.fillRect(-60, d, 700, 700); g.fillStyle = C.sumi; g.globalAlpha = .7; g.fillRect(-60, d - 1, 700, 2); g.globalAlpha = 1; g.restore();
  stamp(g, wide('glass', 170, 240, 85, 275, q, potGlass)); g.restore();
}
STEP.pour = () => {
  const d = G.d, st = G.pot, w0 = lv('otama') * .025, band = easy() ? [.6 - w0, .98] : [.74 - w0, .93 + w0]; let u = 0, on = false, a = 0, end = false, bx, by, bw; st.bits = [];
  const main = hold('おして そそぐ', () => go2(true), () => go2(false)); deck('みどりの ところまで よそおう', [el('p', { cls: 'tip' }, 'ゆびを はなすと とまるよ'), main]);
  function go2(v) { if (G.lock || end) return; if (v) { if (wiping) return; on = true; Snd.hum('pour'); return; } if (!on) return; on = false; Snd.hum(); if (u >= band[0]) stop(); else say('もう すこし！'); }
  function stop() { end = true; on = false; Snd.hum(); const o = u - band[1]; const s = o <= 0 ? 100 : clamp(100 - o * 260, 50, 95); say(o > 0 ? 'おっとっと、いれすぎ！' : 'ぴったり！'); if (o <= 0) stars(bx, by - bw * .2, 10); main.disabled = true; const me = G; later(620, () => { if (G === me) finish(s); }); }
  return {
    size() { bw = Math.min(W * .74, H * .72, 380); bx = Math.max(W * .5, bw / 2 + 54); by = H - bw * (d.b === 'glass' ? .4 : d.b === 'pasta' || d.b === 'rice' ? .3 : .4); }, down() { go2(true); }, up() { go2(false); },
    draw(dt) {
      tick(dt); kitchen(); a += ((on ? 1 : 0) - a) * Math.min(1, dt * 9); if (on) { u += dt * (easy() ? .34 : .46); if (u >= 1.12) stop(); } const k = Math.min((W - bx - 6) / 246, H * .3 / 128, .95), lx = bx + 6, ly = Math.max(134 * k, H * .27), ang = -lerp(.62, 1.2, a), ty = by + BOWL_TOP[d.b] * bw / 250 + 8;
      drawFill(d, bx, by, bw, u); if (a > .5 && (on || a > .72)) { const p = new Pen(g, Math.floor(T * 10)), z = d.b === 'glass' ? by + lerp(70, -70, clamp(u, 0, 1)) * bw / 250 : ty; p.fill([[lx - 6, ly], [lx + 5, ly - 2], [lx + 4, z], [lx - 7, z]], d.c, 0); p.line(straight([[lx - 7, ly], [lx - 8, z]]), 2); p.line(straight([[lx + 6, ly], [lx + 5, z]]), 2); if (Math.random() < .6) add({ k: 'dot', c: d.c, x: lx, y: z, vx: (Math.random() - .5) * 90, vy: -60 - Math.random() * 40, g: 400, s: 2.6, d: .35 }); }
      drawJug(lx, ly, k, ang, 1 - clamp(u, 0, 1) * .5, d.c); if (u > .1 && d.m !== 'J' && Math.random() < dt * 5) steam(bx, by - bw * .16, bw * .4, 1);
      const gh = Math.min(H * .62, 220), gx = 28, gy = H - 20, y = v => gy - v / 1.12 * gh; g.drawImage(back('take' + band[0].toFixed(2), W, H, Q, p => { p.shape(box(gx - 13, gy - gh - 5, 26, gh + 10, 9), '#f3ecd2', 3, { raw: 1 }); p.fill(box(gx - 11, y(band[1]), 22, y(band[0]) - y(band[1]), 2), '#9cc65c', 0); p.line(straight([[gx - 12, y(band[1])], [gx + 12, y(band[1])]]), 2, false, C.matsu); p.line(straight([[gx - 12, y(band[0])], [gx + 12, y(band[0])]]), 2, false, C.matsu); }), 0, 0, W, H); g.fillStyle = d.c; g.fillRect(gx - 7, y(u), 14, gy - y(u)); const p = new Pen(g, 4); p.shape([[gx + 12, y(u)], [gx + 26, y(u) - 9], [gx + 26, y(u) + 9]], C.shu, 2.2, { raw: 1 }); if (!S.hint.pour && !on && u < .1 && T % 1.8 < 1.2) hand(bx, by, 1);
    }, test: { band, get u() { return u; }, go2 },
  };
};

/* ---- 7 かざる ---- */
const ZU = [() => Array.from({ length: 48 }, (_, i) => { const a = i / 47 * TAU * 2.2, r = .12 + i / 47 * .8; return [Math.cos(a) * r, Math.sin(a) * r]; }), () => Array.from({ length: 44 }, (_, i) => { const a = i / 43 * TAU; return [.052 * 16 * Math.pow(Math.sin(a), 3), -.052 * (13 * Math.cos(a) - 5 * Math.cos(2 * a) - 2 * Math.cos(3 * a) - Math.cos(4 * a)) - .08]; }), () => Array.from({ length: 51 }, (_, i) => { const k = i / 10, m = Math.floor(k), t = k - m, v = n => { const a = -Math.PI / 2 + n * TAU * 2 / 5; return [Math.cos(a) * .9, Math.sin(a) * .9]; }, p = v(m), q = v(m + 1); return [lerp(p[0], q[0], t), lerp(p[1], q[1], t)]; }), () => Array.from({ length: 61 }, (_, i) => { const a = i / 60 * TAU, r = .5 + .36 * Math.cos(a * 5); return [Math.cos(a - Math.PI / 2) * r, Math.sin(a - Math.PI / 2) * r]; }), () => Array.from({ length: 40 }, (_, i) => { const x = -.9 + i / 39 * 1.8; return [x, Math.sin(x * 9) * .42]; })];
STEP.top = () => {
  const d = G.d, t = d.top, [sx, sy, rx, ry] = SURF[d.b], o = { sw: [], sp: [], pl: [] }, zu = ZU[Math.floor(Math.random() * ZU.length)]().map(([a, b]) => [sx + a * rx * .8, sy + b * ry * .8]); let X, Y, K, dw, line = null, len = 0, auto = false, ai = 0, shakes = 0, miss = 0, dip = 0, fall = [], end = false, cur = [0, -60]; const MAX = 640, MIN = 170;
  const ok = btn('できた！', () => { if (end || G.lock || wiping) return; end = true; G.top = { sw: o.sw.map(q => q.map(p => p.map(Math.round))), sp: o.sp.map(p => [Math.round(p[0]), Math.round(p[1]), +p[2].toFixed(1)]), pl: o.pl.map(p => [Math.round(p[0]), Math.round(p[1]), +p[2].toFixed(1)]) }; finish(100 - miss * 12); }, 'main', { disabled: true }), redo = btn('やりなおす', () => { if (end || G.lock) return; o.sw = []; o.sp = []; o.pl = []; len = shakes = ai = 0; fall = []; ok.disabled = true; Snd.play('tap'); for (const b of [act]) b.disabled = false; tell(); }, 'sub');
  const act = t.t === 'swirl' ? hold('おして くるくる', () => { auto = true; line = null; }, () => { auto = false; line = null; }, 'sec') : btn(t.t === 'shake' ? 'いまだ！ ふる' : 'ここに おく', () => t.t === 'shake' ? shake() : place(), 'sec');
  const tell = () => say(t.t === 'swirl' ? `${nameOf(t.k)}で すきな えを かこう` : t.t === 'shake' ? `${nameOf(t.k)}を ふりかけよう あと ${3 - shakes}かい` : `${nameOf(t.k)}を のせよう あと ${t.n - o.pl.length}こ`); deck('', [act, redo, ok], { cls: 'topbox' }); tell();
  const inside = (x, y, m = .92) => { const u = (x - sx) / rx, v = (y - sy) / ry, r = Math.hypot(u, v); return r <= m ? [x, y] : [sx + u / r * m * rx, sy + v / r * m * ry]; }, loc = (x, y) => [(x - X) / K, (y - Y) / K];
  function ink(x, y) { [x, y] = inside(x, y, .86); if (len >= MAX) return; if (!line) { line = [[x, y]]; o.sw.push(line); if (o.sw.length > 8) o.sw.shift(); cur = [x, y]; return; } const p = line[line.length - 1], m = Math.hypot(x - p[0], y - p[1]); if (m < 5) return; line.push([x, y]); len += m; cur = [x, y]; if (line.length > 86) line = null; if (len > MIN && ok.disabled) { ok.disabled = false; say('いいかんじ！ できたら おしてね'); Snd.play('ok'); } if (len >= MAX) { say('クリームが なくなった！'.replace('クリーム', nameOf(t.k))); act.disabled = true; } }
  const swing = () => Math.sin(T * (easy() ? 1.5 : 2.2)) * 1.22;
  function shake() { if (shakes >= 3 || end || wiping) return; Snd.unlock(); Snd.play('shake'); dip = 1; const v = swing(), x = sx + v * rx; shakes++; if (Math.abs(v) > .98) { miss++; pops('おっと！', X + x * K, Y + (sy - 70) * K, C.shu, 20); } for (let i = 0; i < 13; i++) { const a = Math.random() * TAU, r = Math.sqrt(Math.random()) * 26, p = [x + Math.cos(a) * r, sy + Math.sin(a) * r * .7 + (Math.random() - .5) * ry * .7]; fall.push({ x: p[0], y: sy - 92, ty: p[1], v: 60 + Math.random() * 80, r: Math.random() * 3 }); } if (shakes >= 3) { act.disabled = true; later(620, () => { if (G && !end) { ok.disabled = false; say('おいしそう！'); if (byKey) ok.focus({ preventScroll: true }); } }); } else tell(); }
  function place(x, y) { if (o.pl.length >= t.n || end || wiping) return; Snd.unlock(); if (x === undefined) { const q = idealTop(d).pl[o.pl.length] || [sx, sy, 0]; [x, y] = q; } [x, y] = inside(x, y, .72); o.pl.push([x, y, (Math.random() - .5) * .7]); Snd.play('plop'); burst(X + x * K, Y + y * K, 6, () => ({ k: 'dot', c: d.c, s: 3 })); if (o.pl.length >= t.n) { act.disabled = true; ok.disabled = false; say('おいしそう！'); if (byKey) ok.focus({ preventScroll: true }); } else tell(); }
  return {
    size() { dw = Math.min(W * .96, H * 1.12, 520); K = dw / 250; X = W / 2; Y = H * (d.b === 'wan' || d.b === 'ramen' ? .55 : .56); },
    down(x, y) { const p = loc(x, y); if (t.t === 'swirl') { line = null; ink(...p); } else if (t.t === 'shake') shake(); else place(...p); }, move(x, y) { if (t.t === 'swirl') ink(...loc(x, y)); }, up() { line = null; },
    draw(dt) {
      tick(dt); g.drawImage(back('zen', W, H, Q, p => { p.fill(box(0, 0, W, H, .1), '#2b4a78', 0); for (let y = 10; y < H + 20; y += 22) for (let x = (y / 22 | 0) % 2 * 20 - 10; x < W + 20; x += 40) [16, 10, 4].forEach(r => p.line(ell(x, y + 8, r, r, 0, Math.PI, TAU), 1.4, false, '#5f82ad')); p.shape(box(W / 2 - Math.min(W / 2 - 8, dw * .54), H * .12, Math.min(W - 16, dw * 1.08), H * .8, 14), '#8c2f22', 3.4, { raw: 1 }); p.line(box(W / 2 - Math.min(W / 2 - 15, dw * .52), H * .12 + 7, Math.min(W - 30, dw * 1.04), H * .8 - 14, 10), 2, true, C.kin); }), 0, 0, W, H);
      if (auto && !end) { ai += dt * 24; while (o._n === undefined || o._n < ai) { o._n = (o._n ?? 0) + 1; const p = zu[Math.min(zu.length - 1, o._n)]; if (o._n >= zu.length) { auto = false; line = null; break; } ink(...p); } } if (!o.sw.length) { o._n = undefined; ai = 0; }
      const all = { sw: o.sw, sp: o.sp, pl: o.pl }; drawDish(g, d, X, Y, dw, all, Q); g.save(); g.translate(X, Y); g.scale(K, K);
      if (t.t === 'swirl' && len < MIN) { g.strokeStyle = 'rgba(42,33,28,.4)'; g.lineWidth = 2.6; g.setLineDash([1, 8]); g.lineCap = 'round'; g.beginPath(); zu.forEach((p, i) => i ? g.lineTo(...p) : g.moveTo(...p)); g.stroke(); g.setLineDash([]); }
      if (t.t === 'shake') { fall = fall.filter(f => { f.v += 500 * dt; f.y += f.v * dt; if (f.y >= f.ty) { const u = (f.x - sx) / rx, v = (f.ty - sy) / ry; if (u * u + v * v < .9) o.sp.push([f.x, f.ty, f.r]); return false; } drawTop(new Pen(g, 3), d, { sp: [[f.x, f.y, f.r]] }); return true; }); if (shakes < 3) { dip = Math.max(0, dip - dt * 4); const x = sx + swing() * rx; put(g, foodSprite(t.k, 130), x, sy - 98 + Math.sin(dip * 9) * 10, 62, 2.6 + dip * .3); g.strokeStyle = 'rgba(42,33,28,.35)'; g.setLineDash([2, 7]); g.lineWidth = 2; g.beginPath(); g.moveTo(x, sy - 66); g.lineTo(x, sy - 6); g.stroke(); g.setLineDash([]); } }
      if (t.t === 'swirl' && len < MAX && !end) { put(g, foodSprite(t.k, 130), cur[0] + 26, cur[1] - 42, 54, line || auto ? -.5 : -.2 + Math.sin(T * 2) * .05); const m = 1 - len / MAX; g.fillStyle = C.kami; g.strokeStyle = C.sumi; g.lineWidth = 2; g.fillRect(-60, 96, 120, 9); g.fillStyle = t.c; g.fillRect(-60, 96, 120 * m, 9); g.strokeRect(-60, 96, 120, 9); }
      g.restore(); if (t.t === 'place' && o.pl.length < t.n) put(g, foodSprite(t.k, 130), W - 42, 40 + Math.sin(T * 3) * 4, 56); if (d.m !== 'J' && Math.random() < dt * 3) steam(X, Y + (sy - 30) * K, rx * K, 1.2); if (!S.hint.top && !line && !auto && len < 40 && !o.pl.length && t.t !== 'shake') { const p = zu[Math.floor((T * 9) % zu.length)]; hand(X + p[0] * K, Y + p[1] * K, 1); }
    }, test: { t, ink, shake, place, ok, act, geo: () => ({ X, Y, K, sx, sy, rx, ry }), zu, swing },
  };
};
