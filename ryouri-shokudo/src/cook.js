/* ===== 調理の こうてい。手じゅん・点数・時間は 前の版と おなじで、絵と 画面だけ 新しい ===== */
let S = null;                                            // きょうの ようす
const STEP = {}, app = $('#app');
const timeScore = (sec, target) => sec <= target ? 100 : Math.max(45, 100 - (sec - target) * 12);
const chipOf = s => s.t === 'select' ? 'ざいりょう' : s.chip, first = k => !save.hint?.[k];
/* つくりはじめの お皿の ようす */
const START = { toast: () => ({ k: 0, spread: [] }), onigiri: () => ({ k: 0, nori: 0, salt: [] }), medamayaki: () => ({ soy: 0 }), medamayaki_shio: () => ({ grains: [] }), pancake: () => ({ butter: 0, syrup: 0 }), omurice: () => ({ paths: [] }), curry: () => ({ rice: 0 }), hamburg: () => ({ paths: [] }), ramen: () => ({ soup: 0, tops: [] }) };
const startOf = r => (START[artOf(r)] || START[r.id] || (() => ({})))();

/* ---- したの だい（せつめいと ボタン） ---- */
function deck(say, body, cls = '') {
  const L = S.cust.r.steps, k = S.step; fill($('#deck'), el('div', { cls: 'sayrow' }, el('p', { id: 'say', role: 'status', 'aria-live': 'polite' }, say)), el('ol', { cls: 'dots', 'aria-label': `${k + 1} / ${L.length}` }, L.map((s, i) => el('li', { cls: i < k ? 'ok' : i === k ? 'on' : '', 'aria-hidden': 'true' }, i === k ? chipOf(s) : ''))), el('div', { cls: 'body ' + cls, id: 'panel' }, body));
  fit(); if (byKey) ($('#panel button.main:not([disabled])') || $('#panel button:not([disabled])'))?.focus({ preventScroll: true });
}
const say = t => { const e = $('#say'); if (e && e.dataset.t !== t) { e.dataset.t = t; e.textContent = t; } }, tip = (t, id) => el('p', { cls: 'tip', id }, t);
/* さわった しゅんかんに きく ボタン（れんだ よう）。キーボードでも おなじ */
const tapBtn = (label, f, cls = 'main', id) => el('button', { type: 'button', cls: 'b ' + cls, id, on: { pointerdown: e => { if (e.button) return; audio(); e.preventDefault(); e.currentTarget.classList.add('press'); f(); }, pointerup: e => e.currentTarget.classList.remove('press'), pointercancel: e => e.currentTarget.classList.remove('press'), pointerleave: e => e.currentTarget.classList.remove('press'), click: e => { if (e.detail === 0) f(); } } }, el('span', {}, label));
/* おしている あいだ うごく ボタン */
function hold(label, on, off, cls = 'main', id) {
  let act = false; const a = e => { if (act || b.disabled) return; act = true; b.classList.add('press'); audio(); on(); e.preventDefault?.(); }, z = () => { if (!act) return; act = false; b.classList.remove('press'); off(); };
  const b = el('button', { type: 'button', id, cls: 'b hold ' + cls, on: { pointerdown: e => { if (e.button) return; try { b.setPointerCapture(e.pointerId); } catch { } a(e); }, pointerup: z, pointercancel: z, lostpointercapture: z, contextmenu: e => e.preventDefault(), keydown: e => { if ((e.key === ' ' || e.key === 'Enter') && !e.repeat) a(e); else if (e.key === ' ') e.preventDefault(); }, keyup: e => { if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); z(); } }, blur: z } }, el('span', {}, label)); b.stopHold = z; return b;
}
const gauge = id => el('span', { cls: 'pat wide' }, el('i', { id, css: 'width:0%' }));

/* ---- すすめる ---- */
const timers = new Set(), later = (ms, f) => { const t = setTimeout(() => { timers.delete(t); f(); }, ms); timers.add(t); return t; };
function clearAll() { timers.forEach(clearTimeout); timers.clear(); sizzleOff(); $('#pop').textContent = ''; fx = []; }
function popUp(w, cls) { const p = $('#pop'); p.className = cls; p.textContent = w; p.style.animation = 'none'; void p.offsetWidth; p.style.animation = ''; }
function runStep(k) { const r = S.cust.r; S.step = k; S.finishing = false; $('#pop').textContent = ''; scene = null; if (k >= r.steps.length) return serve(); scene = STEP[r.steps[k].t](r.steps[k], r); scene.size?.(); fit(); strip(); run(); }
function finishStep(score) {
  if (!S || S.phase !== 'cook' || S.finishing) return; S.finishing = true; sizzleOff(); score = Math.round(clamp(score, 0, 100)); S.scores.push(score); const s = S.cust.r.steps[S.step], [w, c] = score >= 90 ? ['パーフェクト！', 'p1'] : score >= 70 ? ['いいね！', 'p2'] : score >= 45 ? ['まあまあ', 'p3'] : ['うーん…', 'p4'];
  popUp(w, c); if (score >= 70) stars(W / 2, H * .4, score >= 90 ? 14 : 8); score >= 70 ? SND.ok() : score >= 45 ? SND.pop() : SND.ng(); if (!save.hint?.[s.t + (s.tool || '')]) save.hint = { ...save.hint, [s.t + (s.tool || '')]: 1 }; document.querySelectorAll('#deck button').forEach(b => { b.stopHold?.(); b.disabled = true; });
  const me = S.cust, k = S.step; later(calm() ? 450 : 780, () => { if (S?.cust !== me || S.step !== k) return; wipe(() => { if (S?.cust === me && S.step === k) runStep(k + 1); }); });
}
const busy = () => !S || S.finishing || !!wiping || !!modal;
const hand = (x, y, a = 1) => { g.globalAlpha = clamp(a * 1.4, 0, 1); put(g, uiIcon('yubi', 90), x + 9, y + 20, 50); g.globalAlpha = 1; };
const trayAt = (dw, y) => ({ x: Math.max(8, W / 2 - dw * .54), y: Math.max(8, y), w: Math.min(W - 16, dw * 1.08), h: H - Math.max(8, y) - 14 }), tray = (o, d, r) => { const u = (r.custom ? r.custom.vessel !== 'plate' : ['omurice', 'curry', 'misoshiru'].includes(r.id)) ? 'saji' : 'fork'; layer('mat' + u + [o.w, o.y, d.y, d.w].map(Math.round), (p, w, h) => { clothScene(p, w, h, o); matProps(p, o, d, u); }); };

/* ---- 1 ざいりょうを えらぶ ---- */
STEP.select = (s, r) => {
  const need = r.ings.slice(), other = (r.opts || []).map(o => o.opt).filter(x => !need.includes(x)), extra = other.concat(shuffle(ING_ALL.filter(x => !need.includes(x) && !other.includes(x)))).slice(0, 8 - need.length), got = {}, tiles = {}; let miss = 0, fly = [], mood = 'normal', mt = 0, P = [];
  const body = shuffle(need.concat(extra)).map(k => tiles[k] = el('button', { type: 'button', cls: 'tile' + (long(k) ? ' sm' : ''), 'data-i': k, 'aria-label': k, on: { click: () => choose(k) } }, pic(foodSprite(k, 120), 50), el('span', {}, nm(k))));
  function choose(k) {
    if (busy() || got[k]) return; const t = tiles[k], i = need.indexOf(k); audio(); if (i < 0) { miss++; mood = 'wait'; mt = .9; SND.ng(); t.classList.remove('ng'); void t.offsetWidth; t.classList.add('ng'); return; }
    got[k] = 1; t.disabled = true; t.classList.add('got'); mood = 'happy'; mt = .8; SND.pop(); const a = t.getBoundingClientRect(), b = cv.getBoundingClientRect(); fly.push({ k, i, x: a.left + a.width / 2 - b.left, y: Math.min(H + 30, a.top + 20 - b.top), t: 0 }); if (byKey) $('#deck .tile:not([disabled])')?.focus({ preventScroll: true }); if (need.every(x => got[x])) { const me = S.cust; later(430, () => { if (S?.cust === me) finishStep(100 - miss * 20); }); }
  }
  deck('ざいりょうを えらぼう', body, 'tiles');
  return {
    size() { const n = need.length, w = Math.min(W - 24, 460), z = Math.min(66, (w - 16) / n), y = H - z * .5 - 34; P = need.map((k, i) => ({ k, x: W / 2 + (i - (n - 1) / 2) * z, y, z })); },
    draw(dt) {
      mt -= dt; const z = P[0]?.z || 60, pw = Math.min(W - 16, 560), top = 10, ph = H - 20; layer('daidoko', kitchenScene); g.drawImage(back('memo' + need.length, W, H, Q, p => { sheetOf(p, W / 2 - pw / 2, top, pw, ph); const L = (y, w, c) => p.line(straight([[W / 2 - pw / 2 + 12, y], [W / 2 + pw / 2 - 12, y]]), w, false, c); L(top + 37, 3, C.tan); L(top + 41.5, 1.4, C.tan); L(H - z - 44, 1.8, C.nezu); p.shape(box(W / 2 - 24, top - 9, 48, 15, 4), C.kin, 2.4, { raw: 1 }); p.shape(ell(W / 2, top - 6, 7, 6), C.kin, 2.2, { raw: 1 }); }), 0, 0, W, H);
      const area = H - z - 60, dw = Math.min(pw * .82, (area - 26) * 1.26); fitTxt(r.name, W / 2, top + 22, 20, pw - 80, C.shu, { o: 0 }); drawDish(g, r, W / 2, top + 40 + (area - 30) * .56, dw, Q); if (H > 290 && W > 330) put(g, chefSprite(mt > 0 ? mood : 'normal', 150), W / 2 + pw / 2 - 40, H - z - 80, 74, mt > 0 && mood === 'wait' ? Math.sin(T * 30) * .06 : 0);
      P.forEach((q, i) => { const on = got[q.k] && !fly.some(f => f.i === i); g.strokeStyle = on ? C.kusa : C.nezu; g.lineWidth = 2; g.setLineDash(on ? [] : [5, 5]); g.beginPath(); g.arc(q.x, q.y, q.z * .43, 0, TAU); g.fillStyle = on ? '#e9f1d2' : '#f6eed8'; g.fill(); g.stroke(); g.setLineDash([]); g.globalAlpha = on ? 1 : .42; put(g, foodSprite(q.k, 120), q.x, q.y, q.z * .74); g.globalAlpha = 1; fitTxt(nm(q.k), q.x, q.y + q.z * .43 + 14, 12.5, q.z - 2, on ? C.matsu : C.sumi, { o: 0 }); });
      fly = fly.filter(f => (f.t += dt / .4) < 1 || (stars(P[f.i].x, P[f.i].y, 5), false)); fly.forEach(f => { const q = P[f.i], u = out(f.t); put(g, foodSprite(f.k, 120), lerp(f.x, q.x, u), lerp(f.y, q.y, u) - Math.sin(f.t * Math.PI) * 60, lerp(66, q.z * .74, u), (1 - u) * 2); });
    }, test: { need, choose },
  };
};

/* ---- 2 きる・にぎる。れんだは よやくして、1かいずつ たしかに うごかす ---- */
const FLESH = { 'にんじん': '#ffbb66', 'たまねぎ': '#fff8e4', 'じゃがいも': '#fbe8ae', 'ねぎ': '#eaf4c6', 'とうふ': '#fffdf6', 'りんご': '#fff3d2', 'いちご': '#fbd3c9', 'バナナ': '#fff3c6', 'ぶどう': '#cdb2dc', 'ピーマン': '#d6e8a8', 'きのこ': '#fbf0d8', 'ブロッコリー': '#cfe09a', 'とうもろこし': '#fff0ae', 'おにく': '#e58a7c', 'チャーシュー': '#f6cdb6', 'しょくパン': '#fbeccd', 'チーズ': '#ffe28a', 'バター': '#fff0b0', 'たまご': '#ffd15c', 'のり': '#4d7d58' };
STEP.chop = (s, r) => s.tool === 'hands' ? squeeze(s, r) : cutting(s, r);
function beat(n, dur, hit, end) {                         // れんだの うけつけ
  let q = 0, c = 0, t = 0, all = 0, last = 0, struck = false; return {
    get c() { return c; }, get t() { return t; }, tap() { if (q >= n || busy()) return false; q++; last = all; return true; },
    move(dt) { if (S?.finishing || wiping) return; all += dt; if (c >= q) return; t = Math.min(1, t + dt / (calm() ? .045 : q - c > 1 ? dur * .66 : dur)); if (!struck && t >= .38) { struck = true; hit(c + 1); } if (t < 1) return; c++; t = 0; struck = false; if (c === n) end(last); },
  };
}
function cutting(s, r) {
  const n = Math.max(3, s.n - save.up.knife), name = s.uses[0], L = layOf(name), stp = L.w / (n + 1), gap = Math.min(13, 84 / n), pw = L.w + 76, ph = 196, hint = first('chopknife'); let X, Y, K, kk = 1, B, parts = [], rest = null, restN = -1, q = 2, fade = 1;
  const cnt = tip(`あと${n}かい`, 'cnt'), b = beat(n, .215, c => { SND.chop(); cnt.textContent = c === n ? 'できた！' : `あと${n - c}かい`; const x = X + (L.w / 2 - stp * c) * K; pops('トン！', x + (c % 2 ? 46 : -50), Y - L.h * .5 * K - 16 - c % 3 * 12, C.shu, 21, .6); burst(x, Y, 6, () => ({ k: 'dot', c: FLESH[name] || '#fff3d6', s: 2 + Math.random() * 3 })); }, last => finishStep(timeScore(last, n * .38 + 1.2))), tap = () => b.tap();
  deck(s.title, [cnt, tapBtn('トントン きる', tap, 'main', 'board')]);
  const base = () => wide('ne:' + name, pw, ph, pw / 2, ph / 2, q, p => L.draw(p), seedOf(name));
  const fw = clamp(stp * .34, 4, 8), lw = clamp(stp * .09, 1.3, 2.4), face = (k, x, d) => { k.fillStyle = FLESH[name] || '#fff3d6'; k.fillRect(d > 0 ? x : x - fw, -ph / 2, fw, ph); k.fillStyle = C.sumi; k.fillRect(d > 0 ? x : x - lw, -ph / 2, lw, ph); k.globalAlpha = .55; k.fillRect(d > 0 ? x + fw : x - fw - lw * .6, -ph / 2, lw * .6, ph); k.globalAlpha = 1; }, edge = (k, x) => { k.fillStyle = C.sumi; k.fillRect(x - lw, -ph / 2, lw, ph); };
  const cutOf = (a, z, l, e) => { const c = mk((z - a) * q, ph * q), k = c.getContext('2d'); k.scale(q, q); k.translate(-a, ph / 2); stamp(k, base()); k.globalCompositeOperation = 'source-atop'; if (l) face(k, a, 1); if (e) l ? edge(k, z) : face(k, z, -1); return { c, a, w: z - a }; };
  const lay = (o, x, y) => g.drawImage(o.c, X + (o.a + x) * K, Y + (y - ph / 2) * K, o.w * K, ph * K);
  return {
    size() { const w = Math.min(W - 26, H * 1.42), h = Math.min(H - 34, w * .8); B = { x: W / 2 - w / 2, y: (H - h) / 2, w, h }; K = Math.min(w * .92 / (L.w + (L.ox || 0) * 2.4 + gap * n * .9), h * .82 / L.h, 2.3); kk = clamp(L.h * K / 132, .92, H / 222); X = W / 2; Y = B.y + h * .54; X += (L.ox || 0) * K; q = Math.min(3, Math.max(1, Math.round(K * Q * 2) / 2)); parts = Array.from({ length: n + 1 }, (_, i) => cutOf(i ? -L.w / 2 + stp * i : -pw / 2, i < n ? -L.w / 2 + stp * (i + 1) : pw / 2, i > 0, i < n)); restN = -1; },
    down: tap, draw(dt) {
      b.move(dt); layer('manaita', (p, w, h) => boardScene(p, w, h, B)); const c = b.c, t = b.t, hitN = Math.min(n, c + (t >= .38 ? 1 : 0)), split = c + step01((t - .38) / .45), mv = gap * split / 2; if (hitN < n && restN !== hitN) { restN = hitN; rest = cutOf(-pw / 2, hitN ? L.w / 2 - stp * hitN : pw / 2, false, hitN > 0); }
      if (hitN < n) lay(rest, -mv, 0); parts.forEach((o, i) => { if (hitN < n && i <= n - hitN) return; const u = split - (n - i); lay(o, -mv + gap * Math.max(0, u), (i % 2 ? 3 : -3) * clamp(u, 0, 1) - (S.finishing ? Math.abs(Math.sin(T * 9 + i)) * 5 : 0)); });
      const u = c + step01((t - .62) / .38), kx = L.w / 2 - stp * (u + 1) - gap * u / 2, up = 1 - step01(t / .38) + step01((t - .44) / .36); fade = c >= n ? Math.max(0, fade - dt * 4) : c === n - 1 ? 1 - step01((t - .55) / .4) : 1; if (fade > 0) { g.globalAlpha = fade; g.strokeStyle = C.shu; g.lineWidth = 2.6; g.setLineDash([3, 9]); g.lineCap = 'round'; g.beginPath(); g.moveTo(X + kx * K, Y - 74 * kk); g.lineTo(X + kx * K, Y + 78 * kk); g.stroke(); g.setLineDash([]); g.save(); g.translate(X + (kx + 13 * up) * K, Y - 20 * up * kk); g.rotate(-.05 * up); g.scale(kk, kk); stamp(g, wide('hocho', 80, 240, 14, 140, Math.min(3, Math.ceil(kk * Q * 2) / 2), blade)); g.restore(); g.globalAlpha = 1; }
      if (hint && !c && !t && T % 1.6 < 1.1) hand(X - 20, Y + 30 + Math.abs(Math.sin(T * 6)) * 8); for (let i = 0; i < n; i++) { const x = W / 2 + (i - (n - 1) / 2) * 17, y = H - 13; g.beginPath(); g.arc(x, y, 5, 0, TAU); g.fillStyle = i < hitN ? C.kusa : C.kami; g.fill(); g.lineWidth = 2; g.strokeStyle = C.sumi; g.stroke(); }
    }, test: { tap, n },
  };
}
function squeeze(s, r) {
  const n = Math.max(3, s.n - save.up.knife), name = s.uses[0], rice = name === 'ごはん', st = S.cust.st, hint = first('chophands'); let X, Y, dw, o; const cnt = tip(`あと${n}かい`, 'cnt'), b = beat(n, .24, c => { SND.pop(); cnt.textContent = c === n ? 'できた！' : `あと${n - c}かい`; pops('ぎゅっ！', X + (c % 2 ? 78 : -78), Y - dw * .3 - c % 3 * 10, C.shu, 21, .6); }, last => { st.k = 1; finishStep(timeScore(last, n * .38 + 1.2)); }), tap = () => b.tap();
  deck(s.title, [cnt, tapBtn(rice ? 'ぎゅっと にぎる' : 'ころころ まるめる', tap, 'main', 'board')]);
  return {
    size() { dw = Math.min(W * .94, H * 1.12, 500); X = W / 2; Y = H * .6; o = trayAt(dw, H * .06); }, down: tap, draw(dt) {
      b.move(dt); tray(o, { x: X, y: Y, w: dw }, r); const k = Math.min(1, (b.c + Math.min(1, b.t * 1.6)) / n), press = calm() ? 0 : Math.sin(Math.PI * b.t); if (rice) drawPlate(g, { id: 'onigiri' }, { k, press, nori: 0, salt: [] }, Math.round(k * 48) + '/' + Math.round(press * 5), X, Y, dw, Q); else { drawPlate(g, { id: 'sara', art: 'sara' }, {}, 0, X, Y, dw, Q); g.save(); g.translate(X, Y - dw * .02); g.scale(dw / 250 * (1 - press * .06), dw / 250 * (1 + press * .03)); stamp(g, live('dango', name + Math.round(k * 24), 260, 236, 130, 138, dishQ(dw, Q), p => [[0, -22], [-34, 12], [34, 12]].forEach(([x, y]) => p.at(x, y, 1.36, 0, () => lump(p, ING_COLOR[name], k))))); g.restore(); }
      const done = b.c >= n, u = done ? 1 : 0, px = dw * (.36 - .06 * k - .045 * press), py = Y + dw * (.06 - .1 * k); if (!done || S.finishing) { const away = S.finishing ? 1 : u; g.globalAlpha = 1 - away; [-1, 1].forEach(m => put(g, pawSprite(260), X + m * px, py, dw * .3, m * -(.3 + .26 * press), m, 1)); g.globalAlpha = 1; } if (hint && !b.c && !b.t && T % 1.6 < 1.1) hand(X - 20, Y - 10 + Math.abs(Math.sin(T * 6)) * 8);
    }, test: { tap, n },
  };
}
DISHES.sara = p => plate(p);

/* ---- 3 ふる：びんが みどりの ところに きたら。3かい ---- */
const dummy = () => new Pen(mk(4, 4).getContext('2d'), 5);
STEP.shake = (s, r) => {
  const N = 3, pepper = s.shaker === 'しおコショウ', st = S.cust.st, rice = r.id === 'onigiri', key = rice ? 'salt' : 'grains', L = st[key] = [], spot = r.custom ? composeArt(dummy(), s.part).spot : rice ? [0, -24, 42, 32] : [0, 0, 62, 28], TT = 2.6, scores = []; let t = -TT / 4 + Math.random() * .3, k = 0, wait = 0, dip = 0, fall = [], end = 0, done = false, ver = 0, X, Y, dw, z, A, hw, cx, top, o; const view = r.custom ? { ...r, custom: s.part } : r; if (r.custom) st.part = s.part;
  const cnt = tip('びんが みどりのところに きたら タップ！'), xNow = () => X + A * (2 / Math.PI) * Math.asin(Math.sin(2 * Math.PI * t / TT));
  function land(gx) { let x = (gx - X) / z + (Math.random() - .5) * 24, y = spot[1] + (Math.random() - .5) * 2 * spot[3] * .85; if (rice) { x = clamp(x, -108, 108); return Math.abs(x) < 56 ? [x, clamp(y, -62 + Math.abs(x) * 1.5, 22)] : [x, clamp(y, -14, 34)]; } if (r.custom?.vessel === 'glass') return [clamp(x, -48, 48), clamp(y, -78, -62)]; const E = r.custom?.vessel === 'bowl' ? [0, -14, 88, 42] : [0, 4, 104, 48]; x = clamp(x, -E[2], E[2]); const d = E[3] * Math.sqrt(Math.max(0, 1 - (x / E[2]) ** 2)) * .9; return [x, clamp(y, E[1] - d, E[1] + d)]; }
  function shake() { if (busy() || done || wait > 0) return; wait = .24; dip = 1; const x = xNow(), d = Math.abs(x - cx) / hw; scores.push(d <= 1 ? 100 - 18 * d : Math.max(15, 78 - 60 * (d - 1))); SND.shake(); d <= 1 ? SND.pop() : (tone(330, .09, 'triangle', .08), pops('おっと！', x, top + 96, C.shu, 20)); for (let i = 0; i < 9; i++) { const gx = x + (Math.random() - .5) * 16, [tx, ty] = land(gx); fall.push({ x0: gx, y0: top + 78, x1: X + tx * z, y1: Y + ty * z, tx, ty, t: -i * .02, k: pepper && i % 3 !== 2 ? 1 : 0, a: Math.random() * 3 }); } if (++k >= N) done = true; dotsNow(); }
  const marks = el('span', { cls: 'marks3', 'aria-hidden': 'true' }), dotsNow = () => fill(marks, [0, 1, 2].map(i => el('i', { cls: i < k ? 'ok' : '' }))); dotsNow(); deck(s.title, [cnt, marks, tapBtn('ふる', shake, 'main', 'fb')]);
  return {
    size() { dw = Math.min(W * .92, (H - 84) * 1.28, 480); z = dw / 250; X = W / 2; Y = H - dw * (r.custom?.vessel === 'glass' ? .4 : .3) - 10; top = Math.max(6, Math.min(H * .06, 24)); A = Math.min(dw * .47, W / 2 - 34); hw = spot[2] * z + 5 * save.up.pan; cx = X + spot[0] * z; o = trayAt(dw, H * .3); },
    down: shake, draw(dt) {
      if (!done && !busy()) t += dt; wait = Math.max(0, wait - dt); dip = Math.max(0, dip - dt * 4); tray(o, { x: X, y: Y, w: dw }, r); drawPlate(g, view, { ...st, [key]: L, nori: 0 }, 'f' + ver, X, Y, dw, Q); g.drawImage(back('sao' + Math.round(hw) + (spot[0] | 0), W, H, Q, p => { p.shape(box(X - A - 26, top, A * 2 + 52, 17, 7), '#efd6a4', 3, { raw: 1 }); p.clip(box(X - A - 26, top, A * 2 + 52, 17, 7), () => { p.fill(box(cx - hw, top - 4, hw * 2, 26, 2), '#8fbf4f', 0); [-1, 1].forEach(m => p.line(straight([[cx + m * hw, top - 2], [cx + m * hw, top + 20]]), 2.4, false, C.matsu)); }); p.line(box(X - A - 26, top, A * 2 + 52, 17, 7), 3, true); }), 0, 0, W, H);
      const x = xNow(), hit = Math.abs(x - cx) <= hw; if (!done || end < .4) { g.strokeStyle = 'rgba(255,246,220,.6)'; g.setLineDash([2, 7]); g.lineWidth = 2.4; g.beginPath(); g.moveTo(x, top + 84); g.lineTo(x, Y - 6); g.stroke(); g.setLineDash([]); const p = new Pen(g, 4); p.shape([[x - 9, top + 3], [x + 9, top + 3], [x, top + 15]], hit ? C.shu : C.sumi, 0, { raw: 1, off: 0 }); put(g, foodSprite(s.shaker, 130), x, top + 50 + Math.sin(dip * 12) * 9, 66, Math.PI + Math.sin(dip * 18) * .22 * dip); }
      const was = fall.length; fall = fall.filter(f => { f.t += dt / .34; if (f.t < 0) return true; if (f.t >= 1) { L.push([f.tx, f.ty, f.k, f.a]); return false; } const u = f.t * f.t; g.fillStyle = f.k ? '#33261f' : '#fff'; g.strokeStyle = '#7e98a8'; g.lineWidth = .8; g.beginPath(); g.arc(lerp(f.x0, f.x1, f.t), lerp(f.y0, f.y1, u), 2.4, 0, TAU); g.fill(); if (!f.k) g.stroke(); return true; }); if (fall.length !== was) ver++; if (done && !S.finishing && (end += dt) > .62) finishStep(scores.reduce((a, b) => a + b, 0) / N);
    }, test: { shake, near: () => Math.abs(xNow() - cx) < hw * .3 },
  };
};

/* ---- 4 のりを まく：下から 上へ なぞる ---- */
function wrapping(s, r) {
  const st = S.cust.st, salt = st.salt || []; let X, Y, dw, o, f = 0, goal = 0, y0 = null, moved = false, done = false; const main = btn('のりを まく', () => { if (busy() || done) return; goal = 1; y0 = null; main.disabled = true; SND.pop(); }, 'main', { id: 'add-material' }); deck(s.title, [tip('のりを 下から 上へ なぞろう！'), main]);
  return {
    size() { dw = Math.min(W * .94, H * 1.1, 500); X = W / 2; Y = H * .56; o = trayAt(dw, H * .06); }, down(x, y) { if (busy() || done || goal || y < Y - dw * .06 || Math.abs(x - X) > dw * .3) return; y0 = y; moved = false; },
    move(x, y) { if (y0 === null) return; const d = y0 - y; if (Math.abs(d) > 5) moved = true; f = clamp(d / (dw * .3), 0, 1); if (f >= .97) { goal = 1; y0 = null; main.disabled = true; SND.pop(); } }, up() { if (y0 === null) return; y0 = null; if (!moved || f >= .52) { goal = 1; main.disabled = true; SND.pop(); } },
    draw(dt) {
      if (y0 === null && !done && f !== goal) f = clamp(f + (goal ? 1 : -1) * dt * (goal ? 1.7 : 3.4), 0, 1); tray(o, { x: X, y: Y, w: dw }, r); drawPlate(g, { id: 'onigiri' }, { k: 1, nori: Math.max(.001, f), salt }, Math.round(f * 40), X, Y, dw, Q); if (f >= 1 && !done) { done = true; st.nori = 1; finishStep(100); }
      if (f < .06 && !goal) { const u = (T * .7) % 1, p = new Pen(g, 3), a = Math.sin(u * Math.PI); g.globalAlpha = a; p.line(straight([[X, Y + dw * .2], [X, Y - dw * .06]]), 13, false, C.kami); p.line(straight([[X, Y + dw * .2], [X, Y - dw * .06]]), 6, false, C.shu); p.shape([[X - 13, Y - dw * .05], [X + 13, Y - dw * .05], [X, Y - dw * .13]], C.shu, 2.4, { raw: 1 }); g.globalAlpha = 1; hand(X + 6, lerp(Y + dw * .2, Y - dw * .08, ease(u)), a); }
    }, test: { get f() { return f; } },
  };
}

/* ---- 5 レンジ：油を ひく・やく・にる ---- */
function hearth(pot) {                                     // レンジと なべを おく ばしょ
  const R = Math.min(W * .315, H * .315, 190), cx = W * (pot ? .5 : .455), py = Math.max(R * .52 + (H > 330 ? 54 : 14), H * .345); return { cx, py, R, base: pot ? .93 : .65, shelf: H > 330 && py - R * .5 > 48 ? 48 : 0 };
}
function drawHearth(o, pot, lit) {
  g.drawImage(back((pot ? 'nabe' : 'pan') + 'dai', W, H, Q, p => stove(p, W, H, o)), 0, 0, W, H); if (!o.fire) stove(dummy(), W, H, o);
  const n = o.knob; g.save(); g.translate(n.x, n.y); g.rotate(-lit * 1.75); g.scale(n.r / 40, n.r / 40); stamp(g, wide('tsumami', 96, 96, 48, 48, Math.min(3, Math.ceil(n.r / 40 * Q * 2) / 2), knobArt)); g.restore();
  if (lit > 0) { const f = o.fire, z = f.rx * 2.5; g.save(); g.translate(f.x, f.y); g.scale(1, .5); const e = g.createRadialGradient(0, 0, 4, 0, 0, z); e.addColorStop(0, `rgba(255,196,92,${.75 * lit})`); e.addColorStop(.5, `rgba(255,186,80,${.34 * lit})`); e.addColorStop(1, 'rgba(255,180,70,0)'); g.fillStyle = e; g.fillRect(-z, -z, z * 2, z * 2); g.restore(); flames(new Pen(g, 6), f, calm() ? 0 : T, lit); }
  const k = o.R / 100, q = Math.min(3, Math.ceil(k * Q * 2) / 2); g.save(); g.translate(o.cx, o.py); g.scale(k, k); stamp(g, pot ? wide('nabe', 270, 170, 135, 62, q, potArt) : wide('furaipan', 300, 170, 112, 96, q, panArt)); g.restore(); return k;
}
const inPan = (o, f) => { const k = o.R / 100; g.save(); g.translate(o.cx, o.py + 2 * k); g.scale(k, k); f(k); g.restore(); };
/* なべの 中：だしと 具 */
function brothArt(p, names, k, liquid, over) {
  const c = mix(liquid || '#b8e8ef', '#9a5e26', over * .5), e = ell(0, POT.y, POT.rx, POT.ry); p.fill(e, c, 0); p.clip(e, () => {
    p.g.globalAlpha = .14; p.fill(ell(0, POT.y - 44, 96, 34), C.sumi, 0); p.g.globalAlpha = 1; if (names.length === 1 && names[0] === 'たまご') p.at(Math.sin(k * 25) * 9, 2 + Math.sin(k * 22) * 3, .62, -.3 + Math.sin(k * 25) * .2, () => ART['たまご'](p)); else if (names.includes('めん')) noodles(p, 0, POT.y + 2, 62 + 12 * k, 25 + 6 * k, mix('#e6b24a', '#fbe6a6', k)); const V = names.filter(x => BIT[x] && !(names.length === 1 && x === 'たまご') && x !== 'めん');
    for (let i = 0; V.length && i < Math.min(16, V.length * 4 + 3); i++) { const a = i * 2.4 + Math.sin(k * 9 + i) * .12, r = Math.sqrt((i + .6) / Math.min(16, V.length * 4 + 3)) * .84; put(p.g, bitSprite(V[i % V.length], 70), Math.cos(a) * 80 * r, POT.y + Math.sin(a) * 33 * r + Math.sin(k * 14 + i * 7) * 1.6, 27 - 3 * k, i * .9 + k); } const b = clamp(k * 3, 0, 1); for (let i = 0; i < 16; i++) { const a = i * 2.4, r = b * (1.4 + ((k * 5 + i * .18) % 1) * 3.4); if (r > .5) { p.g.globalAlpha = .75; p.shape(ell(Math.cos(a) * 72 * (.5 + i % 3 * .22), POT.y + Math.sin(a) * 29 * (.5 + i % 3 * .22), r, r * .8), 'rgba(255,255,255,.5)', 1, { raw: 1, off: 0 }); p.g.globalAlpha = 1; } }
  }); p.line(e, 2.2, true); gleam(p, [[-66, -6], [-48, -20]], 4, .5);
}
/* フライパンの 中 */
function frying(r, names, k, burn, step) {
  if (r.custom && r.steps.slice(1, step).some(q => q.tool === 'hands' && q.uses[0] === names[0])) { if (names[0] === 'ごはん') return p => p.at(0, 14, .6, 0, () => { riceBall(p); yakime(p, k, burn); }); const c = names[0] === 'こむぎこ' ? '#efe2c6' : ING_COLOR[names[0]]; return p => [[0, -15], [-34, 9], [34, 9]].forEach(([x, y]) => p.at(x, y, 1.06, 0, () => lump(p, toast3(mix(c, '#ffffff', names[0] === 'ひきにく' ? .3 : 0), mix(c, '#7a4020', .45), '#2e1a12', k, burn)))); }
  if (names.length === 1 && names[0] === 'たまご') return r.id === 'omurice' ? p => { const f = step01((k - .46) / .52); p.at(0, 0, .86, 0, () => { p.shape(ell(0, 0, 84, 40), toast3('#ffd34a', '#ffd95e', '#8a4a20', k, burn), 2.8, { raw: 1 }); gleam(p, [[-60, -8], [-42, -24]], 4, .7, '#fff6cf'); if (k > .2) { p.g.globalAlpha = step01((k - .2) / .2); p.at(0, 5 + 3 * f, .78, 0, () => friedRice(p, 1, ['ごはん', 'たまねぎ', 'ケチャップ'])); p.g.globalAlpha = 1; } if (f > .02) { p.g.save(); p.g.beginPath(); p.g.rect(-100, -60, 200, 60 + 40 * f - 6); p.g.clip(); omelet(p, 1, burn); p.g.restore(); if (f < .96) p.line(smooth([[-84, 6], [-40, 36 * f - 2], [0, 42 * f - 4], [40, 36 * f - 2], [84, 6]], false), 3); } }); } : p => p.at(0, 0, .92, 0, () => friedEgg(p, k, burn));
  if (names.includes('しょくパン')) return p => { p.g.save(); p.g.transform(.62, -.03, .08, .36, 0, 0); loaf(p, k, burn); p.g.restore(); }; if (names.includes('ひきにく')) return p => p.at(0, -1, .9, 0, () => patty(p, k, burn)); if (names.includes('こむぎこ')) return p => p.at(0, -3, .94, 0, () => cakeDisc(p, k, burn)); if (names.includes('ごはん')) return p => friedRice(p, k, r.id === 'omurice' ? [...names, 'ケチャップ'] : names, burn);
  const L = names.filter(x => BIT[x]), n = L.length === 1 ? 8 : Math.min(15, L.length * 4); return p => { for (let i = 0; L.length && i < n; i++) { const a = i * 2.4, d = Math.sqrt((i + .5) / n) * .88, x = L[i % L.length]; put(p.g, k > .55 ? grillSprite(x) : bitSprite(x, 90), Math.cos(a) * 72 * d, Math.sin(a) * 32 * d, 36 - 3 * k, i * 1.3); } if (burn > .15) { p.g.globalCompositeOperation = 'source-atop'; p.g.globalAlpha = burn * .6; p.g.fillStyle = '#241208'; p.g.fillRect(-120, -80, 240, 160); p.g.globalCompositeOperation = 'source-over'; p.g.globalAlpha = 1; } };
}
/* 油：びんを タップすると ぐるりと まわす。うごかしても いい */
function oiling(s) {
  let o, t = 0, go = false, off = 0, aim = 0, x0 = null, pts = [], ding = 0; const start = () => { if (go || busy()) return; go = true; main.disabled = true; SND.pop(); }, main = btn('あぶらを ひく', start, 'main', { id: 'add-material' }); deck(s.title, [tip('びんを タップ！ うごかしても いいよ'), main]);
  return {
    size() { o = hearth(false); pts = []; }, down(x) { if (t > 1.5) return; x0 = x; start(); }, move(x) { if (x0 !== null) aim = clamp((x - x0) / (o.R / 100), -46, 46); }, up() { x0 = null; },
    draw(dt) {
      drawHearth(o, false, 0); if (go) { S.cust.left = Math.min(S.cust.total, S.cust.left + dt); t += dt; } const dn = step01(t / .32), u = clamp((t - .32) / 1.13, 0, 1), a = u * 6.28 - 2.6, up = step01((t - 1.45) / .32), sp = step01((t - 1.12) / .56); off += (aim - off) * Math.min(1, dt * 12); const x = clamp(44 * Math.cos(a) + off, -58, 58), y = 20 * Math.sin(a);
      inPan(o, k => {
        const p = new Pen(g, 5); if (t > .4 && u < 1) pts.push([x, y]); if (sp > 0) { oilOn(p, .5 + .5 * sp); } if (pts.length > 1 && sp < 1) { g.globalAlpha = 1 - sp; g.lineCap = g.lineJoin = 'round'; [[11 + 14 * sp, '#e2a11f'], [8 + 12 * sp, '#f7c64a'], [2.4, '#fff3c0']].forEach(([w, c]) => { g.lineWidth = w; g.strokeStyle = c; g.beginPath(); pts.forEach((q, i) => i ? g.lineTo(q[0], q[1]) : g.moveTo(q[0], q[1])); g.stroke(); }); g.globalAlpha = 1; }
        const bx = lerp(0, x - 6, dn), by = lerp(-86, y - 62, dn) - up * 40 + (go ? 0 : Math.sin(T * 3) * 4), rot = lerp(-.2, -1.95, dn) + up * 1.1; if (t > .36 && u < 1) { const e = clamp((t - .36) / .1, 0, 1), q = [[bx - 2, by + 4], [lerp(bx, x, .6), by + 14], [x, lerp(by + 6, y, e)]]; p.stroke(q, 7, '#e2a11f'); p.stroke(q, 4, '#ffd861'); if (e === 1) p.shape(ell(x, y, 8, 4), '#ffe58a', 1.4, { raw: 1 }); }
        g.globalAlpha = 1 - up; g.save(); g.translate(bx, by); g.rotate(rot); put(g, foodSprite('あぶら', 170), 0, 33, 78); g.restore(); g.globalAlpha = 1; void k;
      }); if (go && t > .32 && u < 1 && t >= ding) { tone(350 + u * 180, .085, 'sine', .09); ding = t + .29; } if (!go && first('oil') && T % 1.8 < 1.2) hand(o.cx + 14, o.py - o.R * .5); if (t >= 1.77) { S.cust.oiled = 1; save.hint = { ...save.hint, oil: 1 }; finishStep(100); }
    }, test: { start },
  };
}
STEP.heat = (s, r) => {
  const w = 4 * save.up.pan, lo = 55 - w, hi = 76 + w, mid = (lo + hi) / 2, pot = !!s.pot, st = S.cust.st, k0 = S.step, names = heatNames(s, r, k0), flip = r.id === 'hamburg' || r.id === 'pancake' || (!pot && names.some(x => ['ひきにく', 'こむぎこ'].includes(x))), oiled = r.steps.slice(1, k0).some(q => q.t === 'add' && q.ingredient === 'あぶら'); let o, x = 0, on = false, puffT = 0, lit = 0, over = false, dotT = 0, freeze = null, was = false;
  const nd = el('i', { cls: 'needle', id: 'needle', css: 'left:0%' }), meter = el('div', { cls: 'meter' }, el('div', { cls: 'track' }, el('i', { cls: 'zone', css: `left:${lo}%;width:${hi - lo}%` }), el('i', { cls: 'burn' }), nd), el('div', { cls: 'labels' }, el('span', {}, pot ? 'まだ' : 'なま'), el('span', { cls: 'mid', css: `left:${mid}%` }, 'ちょうどいい'), el('span', { cls: 'end' }, pot ? 'にすぎ' : 'こげ')));
  const main = tapBtn('火をつける', press, 'main', 'hb'); deck(s.title, [meter, main]); const score = () => x >= lo && x <= hi ? 86 + 14 * (1 - Math.abs(x - mid) / ((hi - lo) / 2)) : x < lo ? 25 + 55 * (x / lo) : Math.max(10, 80 - (x - hi) * 4);
  function stop() { on = false; over = true; const ok = x >= lo && x <= hi, k = ok ? 1 : Math.min(1, x / mid), burn = clamp((x - hi) / (100 - hi), 0, 1); freeze = [k, burn]; if (!pot && !(r.id === 'omurice' && names.includes('ごはん'))) { st.k = k; st.burn = burn; } main.className = 'b main'; }
  function press() { if (busy() || over) return; if (!on) { on = true; fill(main, el('span', {}, '火をとめる！')); main.className = 'b main sec'; $('#say').textContent = 'メーターが みどりのところで 火をとめよう'; sizzleOn(); SND.pop(); return; } stop(); finishStep(score()); }
  return {
    size() { o = hearth(pot); }, down(X, Y) { if (Y > o.py - o.R * .6) press(); }, resume() { if (on) sizzleOn(); },
    draw(dt) {
      if (on && !busy()) { x = Math.min(100, x + s.speed * dt * (1 + x / 220)); nd.style.left = x + '%'; const rdy = x >= lo && x <= hi; if (rdy && !was) tone(880, .13, 'sine', .13); was = rdy; main.classList.toggle('ready', rdy); main.classList.toggle('late', x > hi); } lit += ((on ? 1 : 0) - lit) * Math.min(1, dt * 7); if (lit < .02) lit = 0; drawHearth(o, pot, lit);
      const ck = freeze ? freeze[0] + freeze[1] * .5 : x <= mid ? x / mid : 1 + Math.max(0, x - hi) / Math.max(1, 100 - hi) * .5, k = Math.min(1, ck), burn = freeze ? freeze[1] : clamp((ck - 1) * 2, 0, 1), key = Math.round(k * 40) + '/' + Math.round(burn * 14);
      inPan(o, z => {
        const q = Math.min(3, Math.ceil(z * Q * 2) / 2); if (pot) { stamp(g, live('nakami', S.step + key, 190, 100, 95, 50, q, p => brothArt(p, names, k, s.liquid, burn))); return; } if (oiled) stamp(g, wide('abura', 190, 100, 95, 50, q, p => oilOn(p)));
        const turn = flip && !freeze ? step01((k - .36) / .27) : 1, up = Math.sin(turn * Math.PI), sy = Math.max(.1, Math.abs(Math.cos(turn * Math.PI))), ck2 = flip && !freeze ? (turn < .5 ? k * .52 : .62 + k * .38) : k, sw = !flip && names.includes('ごはん') && on ? Math.sin(k * 60) * 5 : 0; g.globalAlpha = .3 * (1 - up * .5); g.fillStyle = C.sumi; g.beginPath(); g.ellipse(0, 9, 70, 30, 0, 0, TAU); g.fill(); g.globalAlpha = 1; g.save(); g.translate(sw, -up * 34); if (flip) g.scale(1, sy); stamp(g, live('yaki', S.step + '/' + Math.round(ck2 * 40) + '/' + Math.round(burn * 14), 190, 110, 95, 55, q, frying(r, names, ck2, burn, k0))); g.restore();
        if (names.includes('ごはん') && on) { g.save(); g.translate(Math.sin(k * 30) * 34, -6 + Math.cos(k * 30) * 14); g.rotate(.5); g.scale(.62, .62); stamp(g, wide('hera', 60, 160, 30, 60, q, spatula)); g.restore(); }
      }); const z = o.R / 100; if (on) { if ((puffT -= dt) < 0 && x > (pot ? 12 : 34)) { const b = Math.sqrt(clamp((x - hi) / (100 - hi), 0, 1)), c = mix('#fffdf6', '#2f2a28', b); puffT = .3 - .16 * b; add({ k: 'puff', x: o.cx + (Math.random() - .5) * 90 * z, y: o.py - 14 * z, vx: (Math.random() - .5) * 20, vy: -44 - Math.random() * 24, s: (6 + Math.random() * 5 + 9 * b) * z, c, d: 1.25 }); } if ((dotT -= dt) < 0) { dotT = .12; const a = Math.random() * TAU; add(pot ? { k: 'dot', c: '#fff', x: o.cx + Math.cos(a) * 70 * z, y: o.py + Math.sin(a) * 26 * z, vy: -24, s: 3, d: .5 } : { k: 'dot', c: '#ffe9a6', x: o.cx + Math.cos(a) * 80 * z, y: o.py + Math.sin(a) * 36 * z, vx: Math.cos(a) * 26, vy: -70, g: 300, s: 2.4, d: .45 }); } if (x >= 100) { stop(); toast(pot ? 'にすぎちゃった！' : 'こげちゃった！'); finishStep(10); } }
      if (!on && !over && first('heat') && T % 1.8 < 1.2) hand(o.knob.x, o.knob.y);
    }, test: { press, get x() { return x; }, lo, hi },
  };
};
/* 自作メニュー：まえに まぜた ものも いっしょに やく */
function heatNames(s, r, i) { const L = [...new Set((s.uses || []).filter(Boolean))]; if (r.custom) { const m = r.steps.slice(1, i).filter(x => x.t === 'stir').at(-1); if (m && L.some(x => m.uses.includes(x)) && L.some(x => ['ごはん', 'ひきにく', 'こむぎこ'].includes(x))) for (const x of m.uses) if (!L.includes(x)) L.push(x); } return L; }

/* ---- 6 まぜる：ぐるぐる なぞる ---- */
function mixArt(p, r, s, u) {
  const v = step01(u), left = 1 - step01((u - .1) / .85), ring = (n, f) => { for (let i = 0; i < n; i++) f(i * 2.4, Math.sqrt((i + .6) / n) * .84, i); }, soup = r.id === 'misoshiru' || r.id === 'curry', Rr = soup ? 96 : 85, disc = (c, k = 1) => p.fill(ell(0, 0, Rr * k, Rr * k), c, 0), swirl = (c, w = 5) => { const q = []; for (let i = 0; i < 34; i++) { const a = i * .36; q.push([Math.cos(a) * i * Rr / 42, Math.sin(a) * i * Rr / 42]); } p.g.globalAlpha = Math.sin(Math.PI * Math.min(1, u * 1.02)) * .7; p.line(smooth(q, false), w, false, c); p.g.globalAlpha = 1; };
  if (soup) { const miso = r.id === 'misoshiru', V = miso ? ['とうふ', 'ねぎ', 'ねぎ'] : ['にんじん', 'じゃがいも', 'おにく', 'たまねぎ']; disc(mix(miso ? '#efd9a0' : '#e3b56e', miso ? '#c98f4c' : '#a65a20', v)); swirl(miso ? '#f3dcae' : '#f0c078'); ring(miso ? 15 : 16, (a, d, i) => put(p.g, bitSprite(V[i % V.length], 90), Math.cos(a) * 84 * d, Math.sin(a) * 84 * d, miso && i % 3 ? 20 : 34, i * .9)); if (left > .03) (miso ? [[0, 0, 1.2]] : [[-10, -8, .9], [22, 6, .8], [-4, 24, .8]]).forEach(([x, y, z]) => put(p.g, bitSprite(miso ? 'みそ' : 'カレールウ', 110), x, y, 56 * z * left, 0)); }
  else if (r.id === 'pancake') { disc(mix('#fffaf0', '#f6dc9c', v)); p.g.globalAlpha = left; p.shape([[-58, 4], [-40, -34], [2, -46], [44, -30], [60, 6], [34, 40], [-20, 44]], '#ffffff', 2.2, { ink: '#c9b892' }); ring(14, (a, d) => p.dot(Math.cos(a) * 48 * d, Math.sin(a) * 40 * d, 2, '#d9c9a4')); p.g.globalAlpha = 1; p.at(12, -4, 1, 0, () => rawEgg(p, u)); swirl('#fff1c4', 7); if (v > .6) gleam(p, [[-52, -24], [-34, -46]], 7, .6); }
  else if (r.id === 'hamburg') { const c = mix('#e58577', '#e39a80', v); p.shape(Array.from({ length: 14 }, (_, i) => { const a = i / 14 * TAU, d = 66 + 8 * Math.sin(i * 2.7) * (1 - v * .7); return [Math.cos(a) * d, Math.sin(a) * d]; }), c, 3); ring(46, (a, d, i) => { p.shape(ell(Math.cos(a) * 60 * d, Math.sin(a) * 60 * d, 5.4 - 2 * v, 3.8 - v, a), i % 3 ? mix('#c9584e', c, v * .6) : '#f6c6b8', 0, { raw: 1, off: 0 }); }); ring(12, (a, d, i) => put(p.g, bitSprite(i % 2 ? 'たまねぎ' : 'パンこ', 70), Math.cos(a + 1) * 58 * d, Math.sin(a + 1) * 58 * d, 22 - 8 * v, i)); p.at(-4, -6, .86, 0, () => rawEgg(p, u)); swirl('#fbd3c4', 6); }
  else { const c = mixAll(s.uses.map(x => ING_COLOR[x]), .2); p.g.globalAlpha = .25 + .75 * v; disc(c, .96); p.g.globalAlpha = 1; swirl(mix(c, '#ffffff', .5)); const V = s.uses, n = Math.min(20, V.length * 5); ring(n, (a, d, i) => put(p.g, bitSprite(V[i % V.length], 90), Math.cos(a) * 74 * d, Math.sin(a) * 74 * d, (V.length > 3 ? 32 : 38) * (1 - .22 * v), i * 1.1)); }
}
STEP.stir = (s, r) => {
  const goal = s.turns * TAU, soup = r.id === 'misoshiru' || r.id === 'curry', hint = first('stir'); let X, Y, z, pr = 0, last = null, el0 = 0, tick = 0, done = false, sp = [0, -40], man = false;
  const add2 = d => { if (done || busy()) return; pr = Math.min(goal, pr + d); $('#sbar').style.width = pr / goal * 100 + '%'; if ((tick += d) > 1) { tick = 0; SND.stir(); } if (goal - pr < 1e-6) { done = true; finishStep(timeScore(el0, s.turns * 1.7 + 1.5)); } }; let to = 0;
  deck(s.title, [tip('ボウルの中を ぐるぐる なぞろう'), gauge('sbar'), tapBtn('ぐるぐる（タップでもOK）', () => { man = false; to = Math.min(goal, Math.max(to, pr) + Math.PI / 2); }, 'main', 'sb')]);
  return {
    size() { const R = Math.min(W * .4, H * .42, 210); z = R / 108; X = W / 2; Y = H * .52; }, down(x, y) { if (busy()) return; man = true; to = 0; last = Math.atan2(y - Y, x - X); }, move(x, y) { if (last === null || done) return; const f = Math.min(1, 52 * z / Math.max(1, Math.hypot(x - X, y - Y))); sp = [(x - X) * f / z, (y - Y) * f / z]; const a = Math.atan2(y - Y, x - X); let d = a - last; last = a; if (d > Math.PI) d -= TAU; if (d < -Math.PI) d += TAU; add2(Math.min(Math.abs(d), Math.PI / 2)); }, up() { last = null; },
    draw(dt) {
      if (!busy()) el0 += dt; if (to > pr && !busy()) add2(Math.min(to - pr, dt * 11)); if (!man) sp = [Math.cos(pr - 1.2) * 42, Math.sin(pr - 1.2) * 42]; layer('tsukue' + soup, (p, w, h) => tableScene(p, w, h, { x: X, y: Y, r: 108 * z, soup })); const q = Math.min(3, Math.ceil(z * Q * 2) / 2), u = pr / goal; g.save(); g.translate(X, Y); g.scale(z, z); stamp(g, wide('bowl' + soup, 270, 240, 135, 116, q, p => mixBowl(p, soup))); g.save(); g.beginPath(); g.arc(0, 0, soup ? 96 : 85, 0, TAU); g.clip(); g.rotate(pr * (calm() ? 0 : 1)); stamp(g, live('maze', S.step + '/' + Math.round(u * 40), 200, 200, 100, 100, q, p => mixArt(p, r, s, u))); g.restore();
      if (!done || !S.finishing) { g.save(); g.translate(sp[0], sp[1]); g.rotate(.5 + Math.sin(pr) * .12); g.globalAlpha = .25; g.fillStyle = C.sumi; g.beginPath(); g.ellipse(5, -20, 18, 24, 0, 0, TAU); g.fill(); g.globalAlpha = 1; g.scale(1.05, 1.05); stamp(g, wide('hera', 60, 160, 30, 60, q, spatula)); g.restore(); } g.restore(); if (hint && !pr && last === null) { const a = T * 3; hand(X + Math.cos(a) * 52 * z, Y + Math.sin(a) * 52 * z); }
    }, test: { add: add2, goal },
  };
};

/* ---- 7 かける・そそぐ：おしている あいだ ---- */
STEP.pour = (s, r) => {
  const lo = 58 - 2 * save.up.pan, hi = 76 + 2 * save.up.pan, name = s.uses[0], st = S.cust.st, key = { medamayaki: 'soy', pancake: 'syrup', ramen: 'soup' }[r.id], hint = first('pour'), max = r.id === 'ramen' ? 1 : 1.2, info = r.custom ? composeArt(dummy(), s.part) : null, at0 = info ? info.pour : { medamayaki: [40, 9], pancake: [2, -30], ramen: [0, -14] }[r.id] || [0, 0], lad = name === 'スープ' || name === 'だし'; let amt = 0, on = false, a = 0, end = false, ver = 0, X, Y, dw, z; if (r.custom) st.part = s.part;
  const main = hold('おして そそぐ', () => go(true), () => go(false), 'main', 'pb'); deck(s.title, [tip('おしている間 そそぐよ。みどりで はなしてね'), main]); const f = () => Math.min(max, .1 + .9 * Math.sqrt(amt / 67));
  function go(v) { if (v) { if (end || busy()) return; on = true; return; } if (!on) return; on = false; stop(); } function stop() { on = false; end = true; if (key) st[key] = f(); const c = (lo + hi) / 2, h = (hi - lo) / 2; finishStep(amt >= lo && amt <= hi ? 86 + 14 * (1 - Math.abs(amt - c) / h) : amt < lo ? 20 + 60 * amt / lo : Math.max(10, 80 - (amt - hi) * 3)); }
  const view = r.custom ? { ...r, custom: s.part } : r, now = () => amt <= 0 ? st : r.custom ? { ...st, pour: { x: name, f: f() } } : { ...st, [key]: f() };
  return {
    size() { dw = Math.min(W - 84, H * .92, 440); z = dw / 250; X = Math.max(W * .54, dw / 2 + 62); Y = H - dw * (r.custom?.vessel === 'glass' ? .4 : .29) - 8; }, down() { go(true); }, up() { go(false); },
    draw(dt) {
      if (on && !busy()) { amt = Math.min(100, amt + 34 * dt); if (amt >= 100) { toast('かけすぎ！'); stop(); } } a += ((on ? 1 : 0) - a) * Math.min(1, dt * 10); layer('daidoko', kitchenScene); drawPlate(g, view, now(), Math.round(amt * .45), X, Y, dw, Q);
      const tx = X + at0[0] * z, ty = Y + at0[1] * z, mx = tx + 4, my = Math.max(20, Math.min(ty - 74, H * .24)) + 6, p = new Pen(g, Math.floor(T * 9)); if (a > .55 && on) { const w = lad ? 6 : name === 'シロップ' ? 3.4 : 2.6; p.fill([[mx - w, my], [mx + w, my], [tx + w * .8, ty], [tx - w * .8, ty]], s.color, 0); p.line(straight([[mx - w, my], [tx - w * .8, ty]]), 2); p.line(straight([[mx + w, my], [tx + w * .8, ty]]), 2); if (Math.random() < .5) add({ k: 'dot', c: s.color, x: tx, y: ty, vx: (Math.random() - .5) * 80, vy: -50 - Math.random() * 40, g: 400, s: 2.4, d: .34 }); }
      g.save(); g.translate(mx, my); if (lad) { g.rotate(lerp(.12, -.62, a)); g.scale(1.25, 1.25); stamp(g, wide('otama' + s.color, 130, 130, 14, 88, 2, p => ladle(p, s.color))); } else { g.rotate(lerp(-.5, -2.05, a)); put(g, foodSprite(name, 190), 0, 46, 104); } g.restore();
      const gh = Math.min(H * .7, 230), gx = 28, gy = H - 18, y = v => gy - v / 100 * gh; g.drawImage(back('take' + lo, W, H, Q, p => { p.shape(box(gx - 13, gy - gh - 5, 26, gh + 10, 9), '#f3ecd2', 3, { raw: 1 }); p.fill(box(gx - 11, y(hi), 22, y(lo) - y(hi), 2), '#9cc65c', 0); [lo, hi].forEach(v => p.line(straight([[gx - 12, y(v)], [gx + 12, y(v)]]), 2, false, C.matsu)); }), 0, 0, W, H); g.fillStyle = s.color; g.fillRect(gx - 7, y(amt), 14, gy - y(amt)); g.strokeStyle = C.sumi; g.lineWidth = 1.4; g.strokeRect(gx - 7, y(amt), 14, gy - y(amt)); new Pen(g, 4).shape([[gx + 12, y(amt)], [gx + 26, y(amt) - 9], [gx + 26, y(amt) + 9]], amt >= lo && amt <= hi ? C.matsu : C.shu, 2.2, { raw: 1 });
      if (hint && !on && !end && T % 1.8 < 1.2) hand(X, Y); if ((r.id === 'ramen' || lad) && amt > 20 && Math.random() < dt * 5) steam(X, Y - dw * .16, dw * .4, 1);
    }, test: { go, get amt() { return amt; } },
  };
};

/* ---- 8 ぬる：すみまで なぞる。ぬれた ひろさで すすむ ---- */
function spreadCells() { const { x, y, w, h, r } = CRUMB, L = []; for (let b = y + 4; b < y + h; b += 8) for (let a = x + 4; a < x + w; a += 8) { const dx = Math.max(x + r - a, 0, a - (x + w - r)), dy = Math.max(y + r - b, 0, b - (y + h - r)); if (dx * dx + dy * dy <= r * r) L.push({ x: a, y: b, on: false }); } return L; }
function coverSpread(L, x, y, R = 14) { let n = 0; for (const c of L) { if (!c.on && (c.x - x) ** 2 + (c.y - y) ** 2 <= R * R) c.on = true; if (c.on) n++; } return n / L.length; }
STEP.spread = (s, r) => {
  const cells = spreadCells(), GOAL = .9, st = S.cust.st, prior = (s.prior || []).map(x => [SPREADS[x], null]), L = [], hint = first('spread'), k = r.custom ? (s.toasted === false ? .08 : 1) : st.k ?? 1, burn = st.burn || 0; let X, Y, z, last = null, line = null, cov = 0, t0 = 0, done = false, auto = false, ai = 0, cur = [0, 0]; const ZIG = []; for (let j = 0; j < 8; j++) (j % 2 ? [66, -66] : [-66, 66]).forEach(x => ZIG.push([x, -52 + j * 15])); const way = straight(ZIG, false);
  function ink(x, y) { if (done || busy()) return; if (!line) { line = [[x, y]]; L.push(line); last = [x, y]; } const d = Math.hypot(x - last[0], y - last[1]), n = Math.max(1, Math.ceil(d / 4)); for (let i = 1; i <= n; i++) cov = coverSpread(cells, last[0] + (x - last[0]) * i / n, last[1] + (y - last[1]) * i / n); if (d > 1.5 || line.length < 2) line.push([x, y]); last = cur = [x, y]; const pc = Math.min(100, Math.floor(cov / GOAL * 100)); $('#spread-bar').style.width = pc + '%'; if (cov >= GOAL) { done = true; (st.spread ||= []).push([s.color, L.map(q => q.map(p => [...p]))]); say('できた！'); finishStep(timeScore(t0, 12)); } }
  const main = hold('おして ぬりぬり', () => { auto = true; line = null; }, () => { auto = false; line = null; }, 'main', 'nuri'); deck(s.title, [tip('パンを なぞって すみまで ぬろう！'), gauge('spread-bar'), main]);
  return {
    size() { z = Math.min(W * .84 / 214, (H - 24) / 190, 2.3); X = W / 2; Y = H / 2 + 6 * z; }, down(x, y) { line = null; ink((x - X) / z, (y - Y) / z); }, move(x, y) { if (last !== null && line) ink((x - X) / z, (y - Y) / z); }, up() { line = null; last = null; },
    draw(dt) {
      if (!busy()) t0 += dt; if (auto && !done) { ai += dt * 74; for (let i = 0; i < 40 && ai >= 1 && !done; i++, ai--) { const i2 = (ink.n = (ink.n ?? -1) + 1) % way.length; if (i2 === 0) line = null; ink(way[i2][0], way[i2][1]); } } const bw = Math.min(W - 26, z * 236), bh = Math.min(H - 20, z * 206); layer('manaita2', (p, w, h) => boardScene(p, w, h, { x: W / 2 - bw / 2, y: (H - bh) / 2, w: bw, h: bh })); const q = Math.min(3, Math.ceil(z * Q * 2) / 2);
      g.save(); g.translate(X, Y); g.scale(z, z); stamp(g, live('loaf', k + '/' + burn.toFixed(2) + prior.length, 240, 210, 120, 112, q, p => { loaf(p, k, burn); prior.forEach(([c, a]) => spreadOn(p, c, a)); })); if (L.length) spreadOn(new Pen(g, 3), s.color, L); if (!done && (line || auto)) { g.save(); g.translate(cur[0], cur[1]); g.rotate(-.6); const p = new Pen(g, 4); p.shape(box(-32, -8, 44, 15, 7), '#dfe7ea', 2.4, { raw: 1 }); p.shape(box(-28, -5, 26, 7, 3), s.color, 0, { raw: 1, off: 0 }); p.shape(box(10, -6, 48, 11, 5), C.ki2, 2.4, { raw: 1 }); g.restore(); } g.restore();
      put(g, foodSprite(s.ingredient, 130), W - 38, 40, 58); if (hint && !L.length && !auto) { const p = way[Math.floor(T * 34) % way.length]; hand(X + p[0] * z, Y + p[1] * z); }
    }, test: { ink, way, get cov() { return cov; } },
  };
};

/* ---- 9 おえかき：ケチャップ・ソース ---- */
const PICS = [() => Array.from({ length: 44 }, (_, i) => { const a = i / 43 * TAU; return [.052 * 16 * Math.pow(Math.sin(a), 3), -.052 * (13 * Math.cos(a) - 5 * Math.cos(2 * a) - 2 * Math.cos(3 * a) - Math.cos(4 * a)) - .08]; }), () => Array.from({ length: 51 }, (_, i) => { const k = i / 10, m = Math.floor(k), t = k - m, v = n => { const a = -Math.PI / 2 + n * TAU * 2 / 5; return [Math.cos(a) * .9, Math.sin(a) * .9]; }, p = v(m), q = v(m + 1); return [lerp(p[0], q[0], t), lerp(p[1], q[1], t)]; }), () => Array.from({ length: 48 }, (_, i) => { const a = i / 47 * TAU * 2.2, r = .12 + i / 47 * .8; return [Math.cos(a) * r, Math.sin(a) * r]; }), () => Array.from({ length: 40 }, (_, i) => { const x = -.9 + i / 39 * 1.8; return [x, Math.sin(x * 9) * .5]; })];
STEP.drizzle = (s, r) => {
  const st = S.cust.st, [ex, ey, rx, ry] = r.id === 'hamburg' ? [0, -4, 64, 30] : [0, -4, 80, 31], hint = first('drizzle'), zu = pick(PICS)().map(([a, b]) => [ex + a * rx * .78, ey + b * ry * .84]); let L = [], line = null, ver = 0, X, Y, z, dw, o, done = false, auto = false, ai = 0, an = 0, cur = [30, -50]; st.paths = [];
  const undo = btn('ひとつ もどす', () => { if (done) return; line = null; L.pop(); an = 0; upd(); SND.pop(); }, 'sub', { id: 'sauce-undo', disabled: true }), clr = btn('やりなおす', () => { if (done) return; line = null; L = []; an = 0; upd(); SND.pop(); }, 'sub', { id: 'sauce-clear', disabled: true }), ok = btn('できあがり！', () => { if (done || busy() || !L.length) return; done = true; st.paths = L.map(q => q.map(p => [+p[0].toFixed(1), +p[1].toFixed(1)])); finishStep(100); }, 'main', { id: 'sauce-done', disabled: true }), act = hold('おして くるくる', () => { auto = true; line = null; if (an >= zu.length) an = 0; }, () => { auto = false; line = null; }, 'sec');
  const upd = () => { ver++; const h = L.length > 0; undo.disabled = clr.disabled = ok.disabled = !h || done; }; deck(s.title, [act, undo, clr, ok], 'topbox');
  function ink(x, y) { if (done || busy()) return; if (((x - ex) / rx) ** 2 + ((y - ey) / ry) ** 2 > 1) { line = null; return; } if (!line) { line = [[x, y]]; L.push(line); } else { const p = line[line.length - 1]; if (Math.hypot(x - p[0], y - p[1]) < 1.6) return; line.push([x, y]); } cur = [x, y]; upd(); }
  return {
    size() { dw = Math.min(W * .97, H * 1.3, 560); z = dw / 250; X = W / 2; Y = H * .57; o = trayAt(dw, H * .06); }, down(x, y) { line = null; ink((x - X) / z, (y - Y) / z); }, move(x, y) { ink((x - X) / z, (y - Y) / z); }, up() { line = null; },
    draw(dt) {
      if (auto && !done) { ai += dt * 26; while (ai >= 1 && an < zu.length) { ai--; ink(...zu[an++]); } } tray(o, { x: X, y: Y, w: dw }, r); drawPlate(g, r, { ...st, paths: [] }, 'moto', X, Y, dw, Q); g.save(); g.translate(X, Y); g.scale(z, z); if (L.length) stamp(g, live('tare', ver, 260, 160, 130, 90, dishQ(dw, Q), p => sauceLine(p, L, r.id === 'hamburg' ? DEMI : s.color, r.id === 'hamburg' ? 10 : 8), 9)); else { g.strokeStyle = r.id === 'hamburg' ? 'rgba(255,240,214,.75)' : 'rgba(42,33,28,.42)'; g.lineWidth = 2.6; g.setLineDash([5, 7]); g.lineCap = 'round'; g.beginPath(); zu.forEach((p, i) => i ? g.lineTo(...p) : g.moveTo(...p)); g.stroke(); g.setLineDash([]); } g.restore();
      if (!done) { const w = line || auto; g.save(); g.translate(X + cur[0] * z, Y + cur[1] * z - (w ? 0 : 6 + Math.sin(T * 2) * 3)); g.rotate(Math.PI + .5); put(g, foodSprite(s.uses[0], 160), 0, 42, 92); g.restore(); } if (hint && !L.length && !auto) { const p = zu[Math.floor((T * 10) % zu.length)]; hand(X + p[0] * z, Y + p[1] * z); }
    }, test: { ink, ok, zu, get L() { return L; } },
  };
};

/* ---- 10 いれる・のせる ---- */
STEP.add = (s, r) => {
  const x = s.ingredient; if (s.target === 'pan' && x === 'あぶら') return oiling(s, r); if (s.chip === 'まく' && x === 'のり') return wrapping(s, r);
  const pot = s.target === 'pot', pan = s.target === 'pan', st = S.cust.st, cut = r.id === 'ramen' && (x === 'たまご' || x === 'ねぎ'), before = [...new Set(r.steps.slice(1, S.step).flatMap(q => q.uses || []))]; let o, X, Y, dw, z, fly = null, in1 = false, bob = 0; const to = { 'チャーシュー': [-38, -16], 'たまご': [44, -18], 'ねぎ': [8, -26], 'ごはん': [-46, -6], 'バター': [2, -30] }[x], target = r.custom ? [0, -10] : to || [0, 0];
  const go = () => { if (busy() || fly || in1) return; audio(); b.disabled = true; b.classList.add('got'); SND.pop(); fly = { t: 0 }; }, b = el('button', { type: 'button', cls: 'tile solo glow', id: 'add-material', 'aria-label': x, on: { click: go } }, pic(cut ? bitSprite(x, 170) : foodSprite(x, 170), 74), el('span', {}, x)); deck(s.title, [tip('ざいりょうを タップして つかおう'), b], 'addbox');
  const landed = () => { in1 = true; if (r.custom) { const c = s.part; st.part = { ...c, ings: [...c.ings, x], plan: [...c.plan, { v: 'add', x }] }; } else if (r.id === 'ramen') st.tops = [...(st.tops || []), x]; else if (x === 'バター') st.butter = 1; else if (x === 'ごはん') st.rice = 1; const [px, py] = pt(); burst(px, py, 10, () => ({ k: 'dot', c: ING_COLOR[x], s: 3 })); pops(pot ? 'ぽちゃん！' : 'ぽん！', px, py - 40, C.ai, 22); SND.ok(); finishStep(100); }, pt = () => pot || pan ? [o.cx, o.py] : [X + target[0] * z, Y + target[1] * z];
  if (r.custom && !st.part) st.part = s.part;
  return {
    size() { o = hearth(pot); dw = Math.min(W * .9, H * 1.05, 460); z = dw / 250; X = W / 2; Y = H - dw * (r.custom?.vessel === 'glass' ? .42 : .33) - 6; }, down: go,
    draw(dt) {
      bob += dt; if (pot || pan) { drawHearth(o, pot, 0); inPan(o, k => { const q = Math.min(3, Math.ceil(k * Q * 2) / 2); if (pot) stamp(g, live('nakami', 'add' + S.step + in1, 190, 100, 95, 50, q, p => brothArt(p, in1 ? [...before, x] : before, 0, '#ebc47a', 0))); else if (in1) stamp(g, wide('abura', 190, 100, 95, 50, q, p => oilOn(p))); }); } else { tray(trayAt(dw, H * .06), { x: X, y: Y, w: dw, b: r.custom?.vessel === 'glass' ? .4 : .28 }, r); drawPlate(g, r.custom ? { ...r, custom: st.part } : r, st, 'a' + S.step + in1, X, Y, dw, Q); }
      const [px, py] = pt(), hx = W / 2 + (pot || pan ? (o.cx - W / 2) : 0), hy = Math.max(46, py - Math.min(150, H * .34)), w = Math.min(92, H * .26), item = (a, b, s, t) => { if (cut && x === 'ねぎ') [[0, 0], [-.42, -.16], [.4, -.24], [-.2, .36], [.32, .3]].forEach(([i, j], n) => put(g, bitSprite(x, 90), a + i * s, b + j * s, s * .42, t + n)); else put(g, cut ? bitSprite(x, 170) : foodSprite(x, 190), a, b, cut ? s * .8 : s, t); }; if (fly) { fly.t += dt / .34; const u = Math.min(1, fly.t), e = u * u; item(lerp(hx, px, u), lerp(hy, py, e) - Math.sin(u * Math.PI) * 26, lerp(w, w * .5, e), u * .7); if (fly.t >= 1) { fly = null; landed(); } } else if (!in1) { item(hx, hy + Math.sin(bob * 3) * 5, w, 0); const p = new Pen(g, 3); g.globalAlpha = .8; p.shape([[hx - 9, hy + w * .62 + Math.sin(bob * 5) * 3], [hx + 9, hy + w * .62 + Math.sin(bob * 5) * 3], [hx, hy + w * .62 + 13 + Math.sin(bob * 5) * 3]], C.shu, 2, { raw: 1 }); g.globalAlpha = 1; }
    }, test: { go },
  };
};
