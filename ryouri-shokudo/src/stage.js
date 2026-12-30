/* ===== ぶたい（キャンバス） ===== */
const cv = $('#cv'), g = cv.getContext('2d');
let W = 390, H = 330, Q = 2, scene = null, T = 0, raf = 0, prev = 0, fx = [], wiping = null, byKey = false;
const FONT = getComputedStyle(document.body).fontFamily;
/* SA：画面の うえの きりかき（ノッチ）の はば */
let SA = 0;
function fit() { SA = parseFloat(getComputedStyle($('#app')).paddingTop) || 0; const r = $('#stage').getBoundingClientRect(), w = Math.max(160, Math.round(r.width)), h = Math.max(100, Math.round(r.height)), q = dpr(); if (w !== W || h !== H || q !== Q || cv.width !== Math.round(w * q)) { W = w; H = h; Q = q; dens = clamp(q * .6, 1, 1.5); cv.width = Math.round(w * q); cv.height = Math.round(h * q); scene?.size?.(); } }
/* えの まちがいで ゲームが とまらない ように、ここで うけとめる */
function act(dt) { try { scene?.draw(modal ? 0 : dt); } catch (e) { g.setTransform(Q, 0, 0, Q, 0, 0); console.error(e); } }
function paint(dt = 0) { g.setTransform(Q, 0, 0, Q, 0, 0); g.globalAlpha = 1; g.clearRect(0, 0, W, H); act(dt); drawFx(dt); drawWipe(dt); }
/* りょうりちゅうは なめらかに、ほかの ばめんは でんちを つかいすぎない ように 1びょう30かい */
function loop(n) { raf = requestAnimationFrame(loop); if (n - prev < (S && S.phase === 'cook' || wiping ? 5 : 30)) return; const dt = clamp((n - prev) / 1000 || 0, 0, .05); prev = n; T += dt; tickDay(dt); paint(dt); }
const run = () => { if (!raf) { prev = performance.now(); raf = requestAnimationFrame(loop); } }, halt = () => { cancelAnimationFrame(raf); raf = 0; };
const layer = (key, f) => g.drawImage(back(key, W, H, Q, p => f(p, W, H)), 0, 0, W, H);
/* キャンバスの もじ。ふちどりは かみの いろ */
function txt(s, x, y, px = 16, c = C.sumi, o = {}) { g.font = `800 ${px}px ${FONT}`; g.textAlign = o.a || 'center'; g.textBaseline = 'middle'; if (o.o !== 0) { g.lineJoin = 'round'; g.lineWidth = o.w || px * .28; g.strokeStyle = o.o || C.kami; g.strokeText(s, x, y); } g.fillStyle = c; g.fillText(s, x, y); }
/* はばに おさまる もじ。ながい ときは ことばの あき（みえない くぎり）で 2ぎょうに する */
const fitTxt = (s, x, y, px, max, c, o) => { s = tr(s); g.font = `800 ${px}px ${FONT}`; const one = s.replace(/\u200b/g, ''), w = g.measureText(one).width, i = s.search(/[\u200b ]/); if (w > max * 1.12 && i > 0 && px < 17) { const a = s.slice(0, i), b = s.slice(i + 1).replace(/\u200b/g, ''), m = Math.max(g.measureText(a).width, g.measureText(b).width), z = Math.min(px * .9, px * max / m); txt(a, x, y - z * .5, z, c, o); txt(b, x, y + z * .62, z, c, o); return; } txt(one, x, y, w > max ? px * max / w : px, c, o); };
const sheetOf = (p, x, y, w, h, c = C.kami) => { p.g.globalAlpha = .18; p.fill(box(x + 4, y + 5, w, h, 4), C.sumi, 0); p.g.globalAlpha = 1; p.shape(box(x, y, w, h, 4), c, 2.6, { raw: 1 }); };

/* ---- こまかい うごき ---- */
const add = o => { if (fx.length < 260) fx.push({ t: 0, d: .7, vx: 0, vy: 0, g: 0, r: 0, vr: 0, s: 1, ...o }); };
function drawFx(dt) {
  fx = fx.filter(o => (o.t += dt) < o.d);
  for (const o of fx) {
    if (o.t < 0) continue; o.vy += o.g * dt; o.x += o.vx * dt; o.y += o.vy * dt; o.r += o.vr * dt; const u = o.t / o.d; g.save(); g.translate(o.x, o.y); g.rotate(o.r); g.globalAlpha = o.k === 'img' || o.k === 'coin' ? Math.min(1, (1 - u) * 4) : 1 - u;
    if (o.k === 'dot') { g.beginPath(); g.arc(0, 0, o.s * (1 - u * .5), 0, TAU); g.fillStyle = o.c; g.fill(); }
    else if (o.k === 'puff') { g.beginPath(); g.arc(0, 0, o.s * (.5 + u), 0, TAU); g.fillStyle = o.c || '#fffdf6'; g.fill(); g.lineWidth = 2; g.strokeStyle = C.sumi; g.globalAlpha *= .5; g.stroke(); }
    else if (o.k === 'kemuri') { g.globalAlpha = Math.sin(Math.min(1, u * 1.15) * Math.PI) * .75; g.beginPath(); g.arc(0, 0, o.s * (.6 + u * 1.1), 0, TAU); g.fillStyle = '#ffffff'; g.fill(); }
    else if (o.k === 'steam') { g.globalAlpha = Math.sin(u * Math.PI) * .6; g.strokeStyle = o.c || '#fffdf6'; g.lineWidth = o.s; g.lineCap = 'round'; g.beginPath(); for (let i = 0; i < 9; i++) g.lineTo(Math.sin(i * .8 + o.p + o.t * 2) * 6, -i * 5); g.stroke(); }
    else if (o.k === 'star') { g.fillStyle = o.c || C.ki; g.strokeStyle = C.sumi; g.lineWidth = 1.6; g.beginPath(); for (let i = 0; i < 10; i++) { const a = i * Math.PI / 5 - Math.PI / 2, m = o.s * (i % 2 ? .45 : 1); g.lineTo(Math.cos(a) * m, Math.sin(a) * m); } g.closePath(); g.fill(); g.stroke(); }
    else if (o.k === 'coin') { g.fillStyle = C.ki; g.strokeStyle = C.sumi; g.lineWidth = 2; g.beginPath(); g.ellipse(0, 0, o.s * Math.abs(Math.cos(o.t * 9)) + 1, o.s, 0, 0, TAU); g.fill(); g.stroke(); g.lineWidth = 1.4; g.strokeStyle = '#b3701f'; g.beginPath(); g.ellipse(0, 0, o.s * .58 * Math.abs(Math.cos(o.t * 9)) + .5, o.s * .58, 0, 0, TAU); g.stroke(); }
    else if (o.k === 'heart') { g.fillStyle = C.tan; g.strokeStyle = C.sumi; g.lineWidth = 1.8; const s = o.s; g.beginPath(); g.moveTo(0, s); g.bezierCurveTo(-s * 1.7, -s * .2, -s * .9, -s * 1.3, 0, -s * .5); g.bezierCurveTo(s * .9, -s * 1.3, s * 1.7, -s * .2, 0, s); g.fill(); g.stroke(); }
    else if (o.k === 'txt') { g.globalAlpha = Math.min(1, (1 - u) * 3); txt(o.v, 0, 0, o.s, o.c || C.shu); }
    else if (o.k === 'img') put(g, o.c, 0, 0, o.s, 0);
    else if (o.k === 'petal') { g.fillStyle = o.c; g.strokeStyle = C.sumi; g.lineWidth = 1; g.beginPath(); g.ellipse(0, 0, o.s, o.s * .55, 0, 0, TAU); g.fill(); g.stroke(); }
    g.restore();
  }
  g.globalAlpha = 1;
}
const burst = (x, y, n, f) => { if (calm()) n = Math.ceil(n / 4); for (let i = 0; i < n; i++) { const a = Math.random() * TAU, v = 60 + Math.random() * 150; add({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 60, g: 320, vr: (Math.random() - .5) * 8, d: .5 + Math.random() * .5, ...f(i) }); } };
const stars = (x, y, n = 12) => burst(x, y, n, i => ({ k: 'star', s: 5 + Math.random() * 6, c: [C.ki, C.kami, C.tan][i % 3] }));
const smoke = (x, y, s = 1) => { for (let i = 0; i < 9; i++) { const a = i / 9 * TAU; add({ k: 'puff', x: x + Math.cos(a) * 10 * s, y: y + Math.sin(a) * 8 * s, vx: Math.cos(a) * 60 * s, vy: Math.sin(a) * 42 * s - 12, s: (9 + Math.random() * 9) * s, d: .55 + Math.random() * .2 }); } };
const steam = (x, y, w, s = 1) => add({ k: 'steam', x: x + (Math.random() - .5) * w, y, vy: -26 * s, s: 5 * s, p: Math.random() * 6, d: 1.5 });
const pops = (v, x, y, c, s = 24, d = 1.1) => add({ k: 'txt', v, x, y, vy: -34, s, c, d });

/* ---- ばめんの つなぎ：しましまの 日よけが おりて、また あがる ---- */
const shutter = (p, w, h) => {
  const n = Math.max(5, Math.round(w / 74)) | 1, z = w / n, r = z / 2; for (let i = 0; i < n; i++) { const x = z * i, q = [[x, 0], [x + z, 0], [x + z, h], ...ell(x + r, h, r, r * .8, 0, 0, Math.PI), [x, h]]; p.fill(q, i % 2 ? C.kami : C.tan, 0); p.g.globalAlpha = .16; p.fill([[x, 0], [x + z * .24, 0], [x + z * .24, h + r * .5], [x, h + r * .3]], i % 2 ? C.kin : '#ffffff', 0); p.g.globalAlpha = 1; p.line(q, 2.8, true); }
  p.at(w / 2, h * .5, clamp(Math.min(w, h) / 230, .8, 2.2), 0, () => { p.shape(ell(0, 0, 46, 46), C.ai, 3.2, { raw: 1 }); p.line(ell(0, 0, 38, 38), 2.2, true, C.kin); cutlery(p, 1.85); });
};
function drawWipe(dt) {
  const w = wiping; if (!w) return; w.t += dt / .66; if (w.t >= .5 && w.f) { const f = w.f; w.f = null; fx = []; f(); fit(); g.setTransform(Q, 0, 0, Q, 0, 0); g.clearRect(0, 0, W, H); act(0); }
  if (w.t >= 1) { wiping = null; return; }
  const a = clamp(w.t / .4, 0, 1), b = clamp((w.t - .58) / .42, 0, 1), y = (1 - out(a)) * (H + 60) + b * b * (H + 60), c = wide('hiyoke' + W + 'x' + H, W, H + 62, 0, 0, Math.min(Q, 1.5), p => shutter(p, W, H + 6)); g.drawImage(c, 0, -y, W, H + 62);
}
function wipe(f) { if (calm()) { fx = []; f(); return; } if (wiping?.f) { const o = wiping.f; wiping.f = null; o(); } wiping = { t: 0, f }; run(); }

/* ---- ゆび・ペン・マウス ---- */
const at = e => { const r = cv.getBoundingClientRect(); return [(e.clientX - r.left) * W / r.width, (e.clientY - r.top) * H / r.height]; };
let down = null;
cv.addEventListener('pointerdown', e => { if (down !== null || (e.pointerType === 'mouse' && e.button)) return; byKey = false; audio(); down = e.pointerId; try { cv.setPointerCapture(e.pointerId); } catch { } if (!wiping) scene?.down?.(...at(e)); });
cv.addEventListener('pointermove', e => { if (e.pointerId === down && !wiping) { const l = e.getCoalescedEvents?.() || []; (l.length ? l : [e]).forEach(m => scene?.move?.(...at(m))); } });
const lift = e => { if (e.pointerId !== down) return; down = null; scene?.up?.(...at(e)); };
cv.addEventListener('pointerup', lift); cv.addEventListener('pointercancel', lift);
addEventListener('keydown', () => { byKey = true; }, true); addEventListener('pointerdown', () => { byKey = false; }, true);
new ResizeObserver(() => { fit(); if (!raf) paint(0); }).observe($('#stage'));
