/* なべの「スーピー」、うつわ、お店、題字。 */

/* ---- 切った あとの かけら ---- */
function piece(p, kind, c, rim) {
  if (kind === 'cube') { const o = [[-34, -16], [2, -32], [36, -18], [34, 16], [0, 33], [-32, 18]]; p.fill(o, c); p.fill([[-32, 10], [0, 24], [34, 9], [34, 16], [0, 33], [-32, 18]], rim, .4); p.line(straight([[-34, -16], [0, -3], [36, -18]]), 3.6); p.line(straight([[0, -3], [0, 31]]), 3.6); p.line(straight(o, true), 5.8, true); }
  else if (kind === 'coin') { p.shape(ell(0, 0, 34, 27, -.2), c, 6.4, { raw: 1 }); p.line(ell(0, 0, 26, 20, -.2), 4, true, rim); }
  else if (kind === 'arc') { p.shape([[-32, 14], [-18, -20], [18, -22], [34, 10], [20, 8], [0, -6], [-18, 6]], c, 5.4); p.stroke([[-22, 2], [0, -14], [23, -2]], 3, rim); }
  else if (kind === 'kernel') { p.shape([[-20, 12], [-14, -22], [12, -24], [22, 8], [4, 26]], c, 6); p.stroke([[-6, -10], [4, -12]], 5, '#ffe9a6'); }
  else if (kind === 'floret') { p.shape([[-8, 6], [8, 6], [9, 34], [-9, 34]], '#bcd07e', 5); p.shape([[-34, 2], [-26, -22], [0, -32], [26, -22], [34, 2], [14, 12], [-14, 12]], c, 6); [[-14, -10], [8, -16], [16, -2], [-4, 0]].forEach(([x, y]) => p.dot(x, y, 4, '#a5c86a')); }
  else if (kind === 'leaf') { p.shape([[-34, 6], [-16, -24], [18, -22], [34, 4], [12, 24], [-14, 20]], c, 5.4); p.stroke([[-24, 8], [2, -2], [24, -6]], 3.4, '#eef4cf'); }
  else if (kind === 'strip') { const w = d => [[-36, d + 4], [-12, d - 7], [12, d + 5], [36, d - 4]], q = smooth([...w(-12), ...w(12).reverse()], true); p.fill(q, c); p.clip(q, () => p.line(smooth(w(0), false), 7, false, '#fbe6da')); p.line(q, 5.4, true); }
  else if (kind === 'crumb') { [[-14, -8, 15], [12, -4, 14], [-2, 13, 14]].forEach(([x, y, r]) => p.shape(ell(x, y, r, r * .85, p.r()), c, 5, { raw: 1 })); }
  else if (kind === 'grain') { [[-16, -8, .5], [12, -12, -.4], [0, 8, .2], [-14, 16, 1.2], [19, 12, .9]].forEach(([x, y, r]) => p.shape(ell(x, y, 12, 6.6, r), c, 4, { raw: 1 })); }
  else if (kind === 'half') { p.shape([[-32, -14], [0, -20], [32, -14], [24, 14], [0, 28], [-24, 14]], c, 6); p.shape([[-20, -8], [0, -12], [20, -8], [14, 8], [0, 18], [-14, 8]], '#fbd3c9', 0); p.stroke([[0, -10], [0, 12]], 3.4, c); }
  else if (kind === 'ring') { p.shape(ell(0, 0, 26, 21), c, 6, { raw: 1 }); p.shape(ell(0, 0, 12, 9), '#eef6d6', 4, { raw: 1 }); }
  else if (kind === 'slice') { p.shape([[-34, -2], [-24, -24], [0, -30], [24, -24], [34, -2], [12, 4], [11, 28], [-11, 28], [-12, 4]], c, 5.6); p.stroke([[-30, -4], [-20, -21], [0, -26], [20, -21], [30, -4]], 6, rim); }
}
const pieceSprite = (k, px) => { const f = FOOD[k]; return sprite('p:' + k, px, p => piece(p, f[2], f[3], f[4]), seedOf(k)); };

/* ---- スーピー（なべの にんじゃ） ---- */
const POT = { R: 62, y0: -46, k: .31, top: -262 };           // うちがわの はんぶんの はば、そこ、1ml の たかさ、ふち
const potY = ml => POT.y0 - ml * POT.k;
function potShell(p) {
  p.shape([[70, -210], [104, -204], [110, -150], [98, -100], [70, -96]], null, 11); p.shape([[70, -210], [104, -204], [110, -150], [98, -100], [70, -96]], null, 5, { ink: C.ai2 });
  p.shape([[-80, 0], [-72, -42], [72, -42], [80, 0], [0, 4]], C.ai, 3.4); p.shape(box(-30, -31, 60, 19, 7), C.kami, 2.4, { raw: 1 }); [-17, -5.5, 5.5, 17].forEach((x, i) => p.dot(x, -21.5, 4, [MODE.P.c, MODE.S.c, MODE.N.c, MODE.J.c][i]));
}
function potLid(p, mood) {
  p.shape([[-76, 6], [-74, -8], [74, -8], [76, 6], [0, 9]], C.ai2, 3); p.shape([[-68, -6], [-66, -38], [-40, -66], [0, -74], [40, -66], [66, -38], [68, -6]], C.ai, 3.4);
  p.shape([[-52, -20], [-42, -36], [0, -40], [42, -36], [52, -20], [42, -10], [0, -7], [-42, -10]], C.kami, 2.8);
  p.shape([[-62, -44], [0, -56], [62, -44], [61, -36], [0, -47], [-61, -36]], C.tan, 2.6); p.shape([[60, -44], [80, -56], [78, -42], [90, -34], [62, -36]], C.tan, 2.6); p.shape(ell(0, -51, 12, 11), C.kin, 2.6, { raw: 1 }); [-4, 0, 4].forEach(x => p.stroke([[x, -46], [x + 1.6, -50], [x - .6, -53], [x + 1, -57]], 1.7));
  const e = 21, y = -23;
  [-1, 1].forEach(k => {
    const x = e * k;
    if (mood === 'happy') p.stroke([[x - 9, y + 4], [x, y - 6], [x + 9, y + 4]], 4.4);
    else if (mood === 'worry') { p.stroke([[x - 8 * k, y - 7], [x + 6 * k, y], [x - 8 * k, y + 7]], 4.4); }
    else if (mood === 'spin') { const q = []; for (let i = 0; i < 22; i++) q.push([x + Math.cos(i * .62) * i * .42, y + Math.sin(i * .62) * i * .4]); p.stroke(q, 2.6); }
    else if (mood === 'sleep') p.stroke([[x - 8, y], [x, y + 3], [x + 8, y]], 4);
    else { p.shape(ell(x, y, 8, 9.6), C.sumi, 0, { raw: 1, off: 0 }); p.dot(x + 2.6, y - 3.4, 3, '#fff'); }
  });
  p.g.globalAlpha = .8; [-1, 1].forEach(k => p.shape(ell(40 * k, -17, 6, 4), C.momo, 0, { raw: 1, off: 0 })); p.g.globalAlpha = 1;
}
const wide = (key, w, h, ox, oy, s, draw, seed = 4) => { const id = key + '@' + s; let c = recall(id); if (c) return c; c = mk(w * s, h * s); const g = c.getContext('2d'); g.scale(s, s); g.translate(ox, oy); draw(new Pen(g, seed)); printed(g, c.width, c.height); c.w = w; c.h = h; c.ox = ox; c.oy = oy; return keep(id, c); };
const stamp = (g, c, x = 0, y = 0) => g.drawImage(c, x - c.ox, y - c.oy, c.w, c.h);
/* st：ml, col, bits[{k,x,y,r,s}], lid(0 とじ〜1 あけ), mood, t, run(0〜1), foam, line(めやすの みどり [a,b]) */
function drawPot(g, st, q = 2) {
  const { R, y0, top } = POT, t = st.t || 0, lv = potY(Math.max(0, st.ml));
  stamp(g, wide('shell', 230, 256, 100, 246, q, potShell));
  g.save(); g.beginPath(); g.moveTo(-R - 6, top); g.lineTo(-R, y0 - 10); g.quadraticCurveTo(-R, y0 + 4, -R + 16, y0 + 5); g.lineTo(R - 16, y0 + 5); g.quadraticCurveTo(R, y0 + 4, R, y0 - 10); g.lineTo(R + 6, top); g.closePath(); g.fillStyle = '#f2f7f4'; g.fill(); g.clip();
  if (st.ml > 0) {
    const w = st.run ? 7 : 2.4, W = x => lv + Math.sin(x * .06 + t * (st.run ? 9 : 2)) * w * (st.run ? .6 : .5);
    g.beginPath(); g.moveTo(-R - 8, y0 + 8); for (let x = -R - 8; x <= R + 8; x += 6) g.lineTo(x, W(x)); g.lineTo(R + 8, y0 + 8); g.closePath(); g.fillStyle = st.col; g.fill();
    if (st.run) { g.globalAlpha = .3; g.strokeStyle = '#fff'; g.lineWidth = 4; for (let i = 0; i < 4; i++) { const y = lv + 22 + i * (y0 - lv - 30) / 4, a = t * 6 + i; g.beginPath(); g.ellipse(0, y, R * .86, 8, 0, a, a + 2.4); g.stroke(); } g.globalAlpha = 1; }
    for (const b of st.bits || []) if (b.s > .06) put(g, pieceSprite(b.k, 60), b.x, b.y, 27 * b.s, b.r);
    if (st.foam) { g.fillStyle = 'rgba(255,255,255,.62)'; for (let i = 0; i < 9; i++) { const a = (t * .9 + i * .37) % 1, x = Math.sin(i * 2.4) * R * .8; g.beginPath(); g.arc(x, y0 - (y0 - lv) * a, 2 + (i % 3) * 1.4, 0, TAU); g.fill(); } }
    g.beginPath(); for (let x = -R - 8; x <= R + 8; x += 6) g.lineTo(x, W(x)); g.strokeStyle = C.sumi; g.lineWidth = 2; g.globalAlpha = .8; g.stroke(); g.globalAlpha = 1;
  }
  if (st.line) { const a = potY(st.line[0]), b = potY(st.line[1]); g.fillStyle = 'rgba(110,170,60,.42)'; g.fillRect(-R - 8, b, R * 2 + 16, a - b); }
  /* はね */
  g.save(); g.translate(0, y0 + 1); const sp = st.run ? Math.cos(t * 26) : .96; g.fillStyle = '#8f9bb0'; g.strokeStyle = C.sumi; g.lineWidth = 1.8; [-1, 1].forEach(k => { g.beginPath(); g.moveTo(0, -4); g.quadraticCurveTo(22 * k * sp, -20, 40 * k * sp, -12); g.quadraticCurveTo(24 * k * sp, -6, 0, 0); g.closePath(); g.fill(); g.stroke(); }); g.beginPath(); g.arc(0, -3, 6, 0, TAU); g.fill(); g.stroke(); g.restore();
  g.restore();
  stamp(g, wide('glass', 170, 240, 85, 275, q, potGlass));
  const o = st.lid || 0; g.save(); g.translate(o * 58, top - o * 40 + (st.run ? Math.sin(t * 40) * 1.2 : 0)); g.rotate(o * .3); stamp(g, wide('lid-' + (st.mood || 'normal'), 190, 100, 86, 86, q, p => potLid(p, st.mood || 'normal'))); g.restore();
}
/* ガラスの わくと めもり */
function potGlass(p) {
    const { R, y0, top } = POT, o = [[-R - 8, top], [-R - 2, y0 - 8], [-R + 12, y0 + 8], [R - 12, y0 + 8], [R + 2, y0 - 8], [R + 8, top]]; p.line(smooth(o, false), 4); p.line(straight([[-R - 9, top], [R + 9, top]]), 3);
    const M = potY(600), H = potY(300); p.line(straight([[-R - 4, M], [R + 4, M]]), 3.4, false, C.shu); for (let x = -R; x < R; x += 11) p.line(straight([[x, H], [x + 6, H]]), 2.2, false, C.ai); [100, 200, 400, 500].forEach(v => p.line(straight([[-R, potY(v)], [-R + 9, potY(v)]]), 1.6)); p.g.globalAlpha = .7; p.stroke([[-R + 12, top + 24], [-R + 9, -130], [-R + 13, -84]], 7, '#fff'); p.stroke([[-R + 23, top + 26], [-R + 21, -190]], 4, '#fff'); p.g.globalAlpha = 1;
}

/* ---- うつわ。-120〜120 の はばで描く ---- */
const WAN = [['#1f4b86', 'waves'], ['#d2482e', 'dots'], ['#3f7a4c', 'asa'], ['#e08aa0', 'sakura'], ['#6a3a26', 'plain'], ['#a8241c', 'gold']];
const SURF = { wan: [0, -14, 92, 45], pasta: [0, 2, 92, 45], rice: [0, 2, 92, 45], ramen: [0, -20, 100, 49], glass: [0, -74, 38, 11] };
function wanBody(p, w) {
  const [c, pat] = WAN[w || 0], Q = [[-104, -16], [-96, 26], [-66, 60], [-34, 72], [34, 72], [66, 60], [96, 26], [104, -16]];
  p.shape([[-36, 66], [36, 66], [33, 84], [-33, 84]], c, 3.2); const q = smooth(Q, true); p.fill(q, c);
  p.clip(q, () => {
    if (pat === 'waves') for (let y = 0; y < 82; y += 15) for (let x = -112 + (y / 15 % 2) * 13; x < 118; x += 26) [11, 7, 3].forEach(r => p.line(ell(x, y + 14, r, r, 0, Math.PI, TAU), 1.8, false, '#a9cbe4'));
    if (pat === 'dots') for (let y = 6; y < 80; y += 17) for (let x = -108 + (y % 2) * 13; x < 112; x += 26) p.dot(x, y, 5, C.kami);
    if (pat === 'asa') for (let x = -112; x < 120; x += 32) for (let y = 2; y < 80; y += 28) for (let a = 0; a < 6; a++) p.line(straight([[x + (y % 56 ? 16 : 0), y], [x + (y % 56 ? 16 : 0) + Math.cos(a * TAU / 6) * 15, y + Math.sin(a * TAU / 6) * 15]]), 1.8, false, '#cfe0b0');
    if (pat === 'sakura') for (let i = 0; i < 9; i++) p.at(-88 + i * 22, 20 + (i % 2) * 24, 1, i, () => { for (let k = 0; k < 5; k++) p.dot(Math.cos(k / 5 * TAU) * 6, Math.sin(k / 5 * TAU) * 6, 4.6, C.kami); p.dot(0, 0, 2.6, C.ki); });
    if (pat === 'gold') { [14, 22].forEach(y => p.line(smooth([[-112, y - 14], [0, y + 22], [112, y - 14]], false), 3.4, false, C.kin)); [-52, 0, 52].forEach(x => p.at(x, x ? 44 : 54, 1, 0, () => { for (let k = 0; k < 3; k++) p.shape(ell(0, -7, 5, 9, 0).map(([a, b]) => { const u = k * TAU / 3; return [a * Math.cos(u) - b * Math.sin(u), a * Math.sin(u) + b * Math.cos(u)]; }), C.kin, 0, { raw: 1, off: 0 }); })); }
  });
  p.line(q, 3.4, true);
}
function surface(p, x, y, rx, ry, c) { p.shape(ell(x, y, rx + 12, ry + 8), C.kami, 3.2, { raw: 1 }); const q = ell(x, y, rx, ry); p.fill(q, c, 0); p.clip(q, () => { p.g.globalAlpha = .16; p.fill(ell(x, y - ry * 1.25, rx * 1.1, ry * .85), C.sumi, 0); p.g.globalAlpha = 1; }); p.line(q, 2.4, true); p.g.globalAlpha = .55; p.line(ell(x, y, rx * .86, ry * .82, 0, 2.5, 3.6), 5, false, '#fff'); p.g.globalAlpha = 1; }
const noodles = (p, x, y, rx, ry, c = '#f6d98a') => { p.shape(ell(x, y, rx, ry), c, 2.6, { raw: 1 }); p.clip(ell(x, y, rx, ry), () => { for (let i = 0; i < 13; i++) { const a = p.r() * TAU, d = p.r() * .5; p.line(ell(x + Math.cos(a) * rx * d, y + Math.sin(a) * ry * d, rx * (.35 + p.r() * .5), ry * (.35 + p.r() * .5), 0, a, a + 3.6), 2, false, i % 3 ? '#c9952e' : '#fff0c0'); } }); };
/* 料理の土台（かざりは のせない） */
function dishBase(p, d) {
  const [x, y, rx, ry] = SURF[d.b], bits = d.bits || [], r = rng(seedOf(d.id));
  p.g.globalAlpha = .16; p.shape(ell(0, d.b === 'glass' ? 88 : d.b === 'wan' || d.b === 'ramen' ? 86 : 52, d.b === 'glass' ? 48 : 92, 10), C.sumi, 0, { raw: 1 }); p.g.globalAlpha = 1;
  if (d.b === 'glass') {
    p.shape([...straight([[-45, -80], [45, -80], [35, 70]], false), ...ell(0, 70, 35, 13, 0, 0, Math.PI), ...straight([[-35, 70], [-45, -80]], false)], '#f4faf9', 3.2, { raw: 1 }); const q = [...straight([[-41, -72], [41, -72], [32, 66]], false), ...ell(0, 66, 32, 11, 0, 0, Math.PI), ...straight([[-32, 66], [-41, -72]], false)]; p.fill(q, d.c, 0); p.line(q, 1.8, true); p.shape(ell(0, -74, 41, 11), d.c, 2.4, { raw: 1 }); p.shape(ell(0, -80, 45, 12), null, 3, { raw: 1 }); p.g.globalAlpha = .6; p.stroke([[-27, -50], [-22, 44]], 7, '#fff'); p.g.globalAlpha = 1;
    p.stroke([[12, -76], [27, -124]], 8, C.sumi); p.stroke([[12, -76], [27, -124]], 5, C.tan); return;
  }
  if (d.b === 'pasta' || d.b === 'rice') {
    p.shape(ell(0, 6, 118, 60), C.shiro, 3.4, { raw: 1 }); p.line(ell(0, 5, 106, 52), 3, true, C.ai2); p.line(ell(0, 4, 94, 45), 1.8, true, '#cfc6ae');
    if (d.b === 'pasta') { noodles(p, 0, -4, 84, 40); if (d.dry) return; const q = smooth([[-60, -4], [-44, -28], [-10, -30], [24, -34], [54, -16], [58, 6], [30, 20], [6, 17], [-24, 24], [-50, 14]], true); p.fill(q, d.c); p.line(q, 2.6, true); }
    else { if (!d.dry) { const q = smooth([[-22, -36], [30, -38], [82, -22], [88, 6], [66, 28], [14, 36], [-28, 30], [-12, 4]], true); p.fill(q, d.c); p.line(q, 2.6, true); } p.shape([[-88, 6], [-82, -22], [-50, -40], [-16, -34], [-4, -8], [-16, 16], [-46, 28], [-78, 22]], C.shiro, 2.8); for (let i = 0; i < 22; i++) p.line(ell(-46 + (r() - .5) * 62, -6 + (r() - .5) * 42, 3.6, 2, r() * 3), 1.1, true, '#b9ad90'); }
  } else { if (d.b === 'ramen') p.at(0, 0, 1.08, 0, () => wanBody(p, 1)); else wanBody(p, d.w); surface(p, x, y, rx, ry, d.c); if (d.b === 'ramen') { p.g.globalAlpha = .92; noodles(p, x, y + 2, rx * .7, ry * .62); p.g.globalAlpha = 1; } }
  bits.forEach((k, i) => { const a = i / bits.length * TAU + r(), u = .34 + r() * .36, cx = d.b === 'rice' ? 38 : x, w = d.b === 'rice' ? 42 : d.b === 'pasta' ? 48 : rx * .86, h = d.b === 'pasta' || d.b === 'rice' ? 24 : ry * .8; const c = pieceSprite(k, 60); put(p.g, c, cx + Math.cos(a) * w * u, y - 4 + Math.sin(a) * h * u * 1.1, k === 'corn' || k === 'negi' || k === 'kome' ? 20 : 29, r() * TAU); });
}
/* かざりの おてほん */
function idealTop(d) {
  const t = d.top, o = { sw: [], pl: [], sp: [] }; if (!t) return o; const [x, y, rx, ry] = SURF[d.b], r = rng(seedOf(d.id) + 3);
  if (t.t === 'swirl') { const q = []; for (let i = 0; i <= 54; i++) { const a = i / 54 * TAU * 2.4, u = .1 + i / 54 * .58; q.push([x + Math.cos(a) * rx * u, y + Math.sin(a) * ry * u]); } o.sw.push(q); }
  if (t.t === 'place') for (let i = 0; i < t.n; i++) { const a = -2.2 + i * TAU / t.n; o.pl.push([t.n === 1 ? x : x + Math.cos(a) * rx * .34, t.n === 1 ? y - 2 : y - 4 + Math.sin(a) * ry * .36, (r() - .5) * .7]); }
  if (t.t === 'shake') for (let i = 0; i < 34; i++) { const a = r() * TAU, u = Math.sqrt(r()) * .62; o.sp.push([x + Math.cos(a) * rx * u, y - 2 + Math.sin(a) * ry * u, r() * 3]); }
  return o;
}
function drawTop(p, d, o) {
  const t = d.top; if (!t || !o) return;
  for (const q of o.sw || []) if (q.length > 1) { const Q = q.length > 3 ? smooth(q, false) : straight(q, false); p.g.globalAlpha = .25; p.line(Q.map(([a, b]) => [a + 1.6, b + 2.4]), 10, false, C.sumi); p.g.globalAlpha = 1; p.line(Q, 9, false, t.c); if (t.k === 'tamago') p.line(Q, 3, false, '#fff3c4'); }
  for (const [x, y, a] of o.sp || []) p.at(x, y, 1, a, () => { if (t.k === 'konegi') { p.shape(ell(0, 0, 4.6, 3.6), t.c, 1.3, { raw: 1, off: 0 }); p.dot(0, 0, 1.4, '#eef6d6'); } else p.shape(box(-2.6, -1.4, 5.2, 2.8, 1), t.c, .9, { raw: 1, off: 0, ink: t.k === 'konachi' ? '#c9a24a' : C.sumi }); });
  for (const [x, y, a] of o.pl || []) { if (t.k === 'cheese') p.at(x, y, .52, a, () => { p.shape([[-34, -18], [28, -26], [38, 14], [30, 30], [-6, 26], [-30, 30]], '#ffd258', 4.6); p.stroke([[-18, -6], [14, -10]], 6, '#fff0b4'); }); else if (t.k === 'broccoli') put(p.g, pieceSprite('broccoli', 80), x, y - 6, 42, a * .5); else put(p.g, foodSprite(t.k, 120), x, y - 5, t.k === 'mochi' ? 46 : 36, a); }
}
const dishKey = d => d.id + d.c + d.b;
/* w：はば(px)。top を渡さなければ おてほん */
function drawDish(g, d, x, y, w, top, q = 2) {
  const c = wide('dish-' + dishKey(d), 260, 230, 130, 132, Math.max(1, Math.min(3, Math.ceil(w * q / 250 * 2) / 2)), p => dishBase(p, d), seedOf(d.id));
  g.save(); g.translate(x, y); g.scale(w / 250, w / 250); stamp(g, c); drawTop(new Pen(g, 5), d, top || idealTop(d)); if (d.deco) put(g, foodSprite(d.deco, 90), -34, -84, 46, -.3); g.restore();
}

/* ---- 金の雲（絵巻の すやり霞） ---- 棒をかさねて、外がわだけに線をのこす */
function cloud(p, x, y, w, h, seed = 1) {
  const r = rng(seed), n = Math.max(2, Math.round(h / 26)), H = h / n, B = [];
  for (let i = 0; i < n; i++) { const a = r() * w * .26, b = r() * w * .26, k = i % 2 ? 1 : .55; B.push([x + a * k, y + i * H * .92, w - (a + b) * k, H * 1.1]); }
  const Q = B.map(b => box(b[0], b[1], b[2], b[3], b[3] / 2 - .1)); Q.forEach(q => p.line(q, 5, true, '#8a5f1c'));
  Q.forEach(q => { p.fill(q, [y, '#f6d98a', y + h, '#dba63c'], 0); p.clip(q, () => { p.g.globalAlpha = .14; for (let a = Math.floor(x / 24) * 24; a < x + w; a += 24) p.line(straight([[a, y - 4], [a, y + h + 6]]), 1.2, false, C.ki3); for (let b = Math.floor(y / 24) * 24; b < y + h + 8; b += 24) p.line(straight([[x, b], [x + w, b]]), 1.2, false, C.ki3); p.g.globalAlpha = 1; }); });
}
const pine = (p, x, y, s) => p.at(x, y, s, 0, () => { p.stroke([[0, 60], [-6, 30], [4, 6], [-2, -20]], 11, C.ki3); p.line(smooth([[0, 60], [-6, 30], [4, 6], [-2, -20]], false), 2); [[-28, 14, 26, 13], [26, 0, 26, 13], [-10, -26, 30, 15]].forEach(([a, b, c, d]) => { const q = []; for (let i = 0; i < 12; i++) { const u = i / 12 * TAU, k = i % 2 ? 1.08 : .92; q.push([a + Math.cos(u) * c * k, b + Math.sin(u) * d * k]); } p.shape(q, C.matsu, 2.4); for (let i = -2; i < 3; i++) p.stroke([[a + i * 8, b + 5], [a + i * 9, b - 5]], 1.4, '#a5c86a'); }); });

/* ---- 筆の題字 ---- */
const FUDE = {
  ニ: [[[22, 33, 10], [40, 30, 8], [76, 28, 11]], [[8, 78, 12], [44, 72, 8], [94, 74, 13]]],
  ン: [[[14, 22, 7], [30, 32, 14]], [[16, 84, 13], [40, 78, 11], [66, 56, 8], [88, 20, 3]]],
  ジ: [[[20, 18, 7], [38, 28, 13]], [[10, 44, 7], [28, 54, 13]], [[14, 88, 13], [40, 82, 11], [66, 62, 8], [86, 32, 3]], [[62, 8, 6], [69, 21, 10]], [[78, 2, 6], [85, 15, 10]]],
  ャ: [[[20, 54, 9], [52, 46, 8], [84, 38, 11], [78, 54, 6], [66, 68, 3]], [[38, 26, 9], [46, 58, 10], [58, 98, 6]]],
  食: [[[52, 2, 10], [34, 24, 8], [4, 46, 4]], [[50, 6, 6], [70, 24, 9], [98, 42, 11]], [[38, 32, 8], [62, 30, 9]], [[28, 44, 9], [27, 70, 9], [26, 94, 10], [52, 84, 4]], [[28, 45, 8], [70, 42, 9], [71, 66, 9]], [[30, 55, 7], [68, 54, 7]], [[30, 67, 7], [68, 66, 7]], [[44, 68, 7], [66, 84, 10], [96, 97, 12]], [[86, 68, 9], [64, 82, 4]]],
  ス: [[[20, 20, 10], [50, 18, 8], [80, 17, 10], [62, 50, 8], [10, 94, 4]], [[50, 58, 6], [70, 74, 10], [92, 94, 12]]],
  ー: [[[6, 52, 12], [50, 46, 9], [96, 52, 13]]],
  プ: [[[12, 24, 10], [48, 22, 8], [80, 20, 10], [70, 56, 8], [26, 96, 4]], [[94, 2, 4], [103, 10, 4], [94, 18, 4], [85, 10, 4], [94, 2, 4]]],
  堂: [[[50, 0, 9], [50, 19, 9]], [[26, 5, 7], [36, 18, 11]], [[76, 3, 9], [63, 18, 4]], [[12, 24, 10], [8, 42, 9]], [[12, 25, 8], [50, 22, 8], [92, 23, 10], [82, 40, 4]], [[30, 38, 8], [33, 58, 8]], [[30, 39, 7], [70, 37, 8], [67, 57, 8]], [[33, 56, 7], [67, 55, 7]], [[22, 72, 9], [78, 70, 10]], [[50, 58, 9], [50, 92, 10]], [[4, 94, 12], [48, 91, 9], [97, 93, 13]]],
};
/* k：0〜1 で書きすすめる */
function fude(p, ch, x, y, s, c, k = 1) {
  const S = FUDE[ch], n = S.length * k;
  S.forEach((P, i) => {
    if (i >= n) return; const Q = smooth(P.map(a => [a[0], a[1]]), false), W = smooth(P.map((a, j) => [a[2], j]), false), m = Math.max(2, Math.ceil(Q.length * Math.min(1, n - i))), L = [], R = [];
    for (let j = 0; j < m; j++) { const a = Q[Math.max(0, j - 1)], b = Q[Math.min(Q.length - 1, j + 1)], dx = b[0] - a[0], dy = b[1] - a[1], d = Math.hypot(dx, dy) || 1, w = (W[Math.min(W.length - 1, Math.round(j / (Q.length - 1) * (W.length - 1)))] || [6])[0] * .62 * (1 + Math.sin(j * 1.7 + i) * .06); L.push([x + (Q[j][0] - dy / d * w) * s, y + (Q[j][1] + dx / d * w) * s]); R.unshift([x + (Q[j][0] + dy / d * w) * s, y + (Q[j][1] - dx / d * w) * s]); }
    p.fill(L.concat(R), c, 0); p.dot(x + Q[0][0] * s, y + Q[0][1] * s, P[0][2] * .6 * s, c);
  });
}

/* ---- まどの けしき ---- */
const petal = (p, x, y, s, a, c = C.sakura) => p.at(x, y, s, a, () => { for (let k = 0; k < 5; k++) p.shape(ell(Math.cos(k / 5 * TAU) * 6, Math.sin(k / 5 * TAU) * 6, 4.8, 4.8), c, 1.2, { raw: 1 }); p.dot(0, 0, 2.4, C.ki); });
const maple = (p, x, y, s, a, c) => p.at(x, y, s, a, () => { const q = []; for (let i = 0; i < 10; i++) { const u = -Math.PI / 2 + i / 10 * TAU, k = i % 2 ? 4 : 13; q.push([Math.cos(u) * k, Math.sin(u) * k]); } p.shape(q, c, 1.5, { raw: 1 }); p.stroke([[0, 3], [1, 16]], 1.6); });
function niwa(p, k, w, h) {
  const night = [0, '#16305a', h, '#6f9fbd'], r = p.r.bind(p);
  p.clip(box(0, 0, w, h, 3), () => {
    p.fill(box(-4, -4, w + 8, h + 8, 1), k === 'take' ? [0, '#cfe3c0', h, '#f0f3d6'] : k === 'momiji' ? [0, '#f0b45a', h, '#fbe6b8'] : k === 'hanabi' ? [0, '#101f3f', h, '#2f4d7c'] : k === 'yuki' ? [0, '#3f5f86', h, '#b9cfdc'] : night, 0);
    if (k === 'yoru' || k === 'hotaru') { p.shape(ell(w * .72, h * .28, h * .15, h * .15), '#fbefb4', 2, { raw: 1 }); p.shape([[-10, h * .78], [w * .3, h * .5], [w * .55, h * .72], [w + 10, h * .55], [w + 10, h + 10], [-10, h + 10]], '#25476e', 2); }
    if (k === 'yoru') for (let i = 0; i < 7; i++) { const x = w * (.08 + i * .13), y = h; p.stroke([[x, y], [x + 5, y - h * .24], [x + 14, y - h * .4]], 2.4, C.ki2); p.shape([[x + 10, y - h * .36], [x + 18, y - h * .54], [x + 24, y - h * .46], [x + 17, y - h * .34]], '#f0dfb0', 1.2); }
    if (k === 'hotaru') { p.shape([[-10, h * .82], [w * .3, h * .76], [w * .7, h * .86], [w + 10, h * .78], [w + 10, h + 10], [-10, h + 10]], '#4f86a8', 2); for (let i = 0; i < 16; i++) { const x = r() * w, y = h * (.35 + r() * .55); p.g.globalAlpha = .35; p.dot(x, y, 7, '#f6f08a'); p.g.globalAlpha = 1; p.dot(x, y, 2.6, '#fbffb0'); } }
    if (k === 'take') for (let i = 0; i < 9; i++) { const x = w * (i + .3) / 9 + r() * 6; p.shape(box(x, -6, 11, h + 12, 1), i % 2 ? '#7fae5a' : '#5b8f48', 2, { raw: 1 }); for (let y = r() * 20; y < h; y += 34) p.line(straight([[x - 1, y], [x + 12, y]]), 2.4); if (i % 2) leaf(p, x + 5, h * r(), .7, 1.9, C.kusa); }
    if (k === 'momiji') { p.shape([[-10, h * .8], [w * .25, h * .42], [w * .5, h * .74], [w * .8, h * .5], [w + 10, h * .76], [w + 10, h + 10], [-10, h + 10]], '#b85a2c', 2); for (let i = 0; i < 17; i++) maple(p, r() * w, r() * h, .7 + r() * .7, r() * 6, ['#d8402a', '#ec8a2c', '#f0b93a'][i % 3]); }
    if (k === 'yuki') { p.shape([[-10, h * .76], [w * .35, h * .52], [w * .62, h * .74], [w + 10, h * .58], [w + 10, h + 10], [-10, h + 10]], '#f6fafb', 2); [[.2, .7], [.82, .72]].forEach(([a, b]) => { pine(p, w * a, h * b, .55); p.shape(ell(w * a - 4, h * b - 22, 15, 5), '#fff', 1.4, { raw: 1 }); }); for (let i = 0; i < 34; i++) p.dot(r() * w, r() * h, 1.4 + r() * 2, '#fff'); }
    if (k === 'hanabi') { [[.3, .32, '#f6c33b'], [.72, .26, '#ef6a4a'], [.55, .6, '#8fd0e6']].forEach(([a, b, c], j) => { for (let i = 0; i < 16; i++) { const u = i / 16 * TAU, R = h * (.24 - j * .03); p.line(straight([[w * a + Math.cos(u) * R * .25, h * b + Math.sin(u) * R * .25], [w * a + Math.cos(u) * R, h * b + Math.sin(u) * R]]), 2.6, false, c); p.dot(w * a + Math.cos(u) * R * 1.12, h * b + Math.sin(u) * R * 1.12, 2.4, '#fff3c4'); } }); p.shape([[-10, h * .9], [w * .2, h * .8], [w * .5, h * .9], [w * .8, h * .82], [w + 10, h * .92], [w + 10, h + 10], [-10, h + 10]], '#0c1730', 2); }
  });
}
function norenArt(p, k, w, h, panels, word) {
  const c = { ai: C.ai, shu: C.shu, ichimatsu: C.ai2, asanoha: C.matsu, sakura: '#c95b7c' }[k] || C.ai, W = w / panels;
  for (let i = 0; i < panels; i++) {
    const x = i * W, q = smooth([[x + 1, 0], [x + W / 2, 0], [x + W - 1, 0], [x + W - 2, h * .5], [x + W - 1 - (i % 2) * 3, h], [x + W / 2, h + 3], [x + 2 + (i % 2) * 3, h], [x + 2, h * .5]], true); p.fill(q, c);
    p.clip(q, () => {
      if (k === 'ichimatsu') for (let a = 0; a < W; a += 14) for (let b = 0; b < h + 6; b += 14) if ((Math.round(a / 14) + Math.round(b / 14) + i) % 2) p.fill(box(x + a, b, 14, 14, .1), '#e9f0f4', 0);
      if (k === 'asanoha') for (let a = 0; a < W + 16; a += 24) for (let b = 4; b < h + 16; b += 21) for (let m = 0; m < 6; m++) p.line(straight([[x + a + (b % 2) * 12, b], [x + a + (b % 2) * 12 + Math.cos(m * TAU / 6) * 12, b + Math.sin(m * TAU / 6) * 12]]), 1.4, false, '#a9cf9a');
      if (k === 'sakura') for (let a = 0; a < 5; a++) petal(p, x + W * ((a * .37 + .15) % 1), h * ((a * .29 + .2) % 1), .8, a, C.kami);
      if (k === 'ai' || k === 'shu') p.line(straight([[x, h - 8], [x + W, h - 8]]), 2.4, false, C.kami);
    });
    p.line(q, 2.6, true); if (word && word[i]) { if (k === 'ichimatsu' || k === 'asanoha' || k === 'sakura') p.shape(ell(x + W / 2, h * .48, W * .33, W * .33), c, 0, { raw: 1 }); fude(p, word[i], x + W / 2 - W * .27, h * .48 - W * .27, W * .54 / 100, C.kami); }
  }
  p.shape(box(-8, -8, w + 16, 9, 4), C.ki3, 2.6, { raw: 1 });
}
function chochin(p, k) {
  p.stroke([[0, -58], [0, -42]], 2.6); p.shape(box(-13, -44, 26, 8, 2), C.sumi, 0, { raw: 1 }); const c = { aka: C.tan, ki: C.ki, neko: C.shiro, kingyo: '#9fcbe0' }[k] || C.tan;
  p.shape([[-13, -36], [13, -36], [28, -14], [28, 10], [13, 32], [-13, 32], [-28, 10], [-28, -14]], c, 2.8); [-22, -8, 6, 20].forEach(y => p.stroke([[-26, y], [0, y + 4], [26, y]], 1.2)); p.shape(box(-13, 31, 26, 8, 2), C.sumi, 0, { raw: 1 }); p.stroke([[0, 39], [0, 54]], 3, C.tan);
  if (k === 'aka' || k === 'ki') { p.stroke([[-7, 12], [-4, 4], [-8, -4], [-4, -12]], 3.4, k === 'ki' ? C.shu : C.kami); p.stroke([[1, 12], [4, 4], [0, -4], [4, -12]], 3.4, k === 'ki' ? C.shu : C.kami); p.stroke([[9, 12], [12, 4], [8, -4], [12, -12]], 3.4, k === 'ki' ? C.shu : C.kami); }
  if (k === 'neko') { [-1, 1].forEach(s => { p.shape([[8 * s, -34], [24 * s, -46], [25 * s, -20]], C.shiro, 2.4); }); face(p, 'happy', { y: -4, e: 11, s: .8, cheek: C.momo }); }
  if (k === 'kingyo') { p.shape([[-14, -2], [-2, -12], [10, -4], [20, -14], [18, 6], [8, 2], [-4, 8]], C.shu, 2); p.dot(-8, -3, 1.8); [[-14, 16], [6, 18], [16, 12]].forEach(([x, y]) => p.line(ell(x, y, 3, 3), 1.2, true, '#fff')); }
}
/* かざり と どうぐ */
const ITEM = {
  daruma(p) { p.shape([[-34, 14], [-30, -16], [-12, -34], [12, -34], [30, -16], [34, 14], [22, 36], [-22, 36]], C.shu, 3); p.shape([[-20, -4], [-12, -18], [0, -13], [12, -18], [20, -4], [12, 12], [-12, 12]], C.hada, 2.4); [-1, 1].forEach(k => { p.shape(ell(8 * k, -4, 6, 6), '#fff', 1.8, { raw: 1 }); p.stroke([[2 * k, -13], [9 * k, -15], [15 * k, -10]], 3.6); }); p.dot(-7, -4, 3.2); p.stroke([[-5, 6], [0, 8], [5, 6]], 2); p.stroke([[-10, 18], [0, 30], [10, 18]], 3, C.kin); },
  neko(p) { [-1, 1].forEach(k => p.shape([[8 * k, -34], [22 * k, -48], [26 * k, -24]], C.shiro, 2.6)); p.shape([[-24, 40], [-28, 12], [-18, 0], [18, 0], [28, 12], [24, 40]], C.shiro, 2.8); p.shape([[24, 6], [38, -14], [36, -34], [26, -36], [20, -18], [12, 0]], C.shiro, 2.6); p.shape([[-28, -16], [-22, -36], [0, -41], [22, -36], [28, -16], [16, 0], [-16, 0]], C.shiro, 2.8); p.at(0, -20, .8, 0, () => face(p, 'happy', { cheek: C.momo, cat: 1 })); p.shape([[-18, -1], [0, 5], [18, -1], [16, 7], [0, 12], [-16, 7]], C.shu, 2); p.shape(ell(0, 8, 5, 5), C.kin, 1.8, { raw: 1 }); p.shape(ell(-6, 24, 13, 9), C.kin, 2.2, { raw: 1 }); p.stroke([[-11, 24], [-1, 24]], 2); },
  kazaguruma(p) { p.shape(box(-2.5, 0, 5, 46, 2), C.ki2, 2, { raw: 1 }); [C.tan, C.ki, C.ai2, C.kusa].forEach((c, i) => p.at(0, -8, 1, i * TAU / 4, () => p.shape([[0, 0], [4, -30], [30, -30], [16, -8]], c, 2.6, { raw: 1 }))); p.shape(ell(0, -8, 5, 5), C.kami, 2.2, { raw: 1 }); },
  kokeshi(p) { p.shape([[-16, 42], [-19, 2], [19, 2], [16, 42]], C.kami, 2.8); [14, 32].forEach(y => p.stroke([[-17, y], [17, y]], 3.4, C.tan)); petal(p, 0, 23, 1, 0, C.tan); p.shape(ell(0, -18, 25, 23), C.hada, 2.8, { raw: 1 }); p.shape([[-25, -20], [-20, -37], [0, -43], [20, -37], [25, -20], [12, -28], [0, -24], [-12, -28]], C.sumi, 1.4); p.shape([[-8, -43], [0, -38], [8, -43], [6, -34], [-6, -34]], C.tan, 2); p.at(0, -13, .7, 0, () => face(p, 'happy', { mouth: false, cheek: C.momo })); p.stroke([[-3, -4], [0, -2], [3, -4]], 2, C.shu); },
  bonsai(p) { p.shape([[-32, 24], [32, 24], [26, 40], [-26, 40]], C.ai2, 2.8); p.stroke([[-4, 24], [6, 10], [-8, -4], [6, -18]], 8, C.ki3); [[-18, -6, 20, 11], [18, 2, 19, 10], [4, -26, 24, 13]].forEach(([a, b, c, d]) => p.shape(ell(a, b, c, d).map(([x, y], i) => [x, y + (i % 3 ? 0 : 2)]), C.matsu, 2.4, { raw: 1 })); [[-24, -8], [-12, -4], [12, 0], [24, 3], [-4, -28], [12, -24]].forEach(([x, y]) => p.stroke([[x, y + 3], [x + 2, y - 3]], 1.6, '#a5c86a')); },
  kinshachi(p) { p.shape([[-20, 36], [-30, 14], [-20, -4], [-4, -10], [4, -26], [-2, -44], [14, -36], [30, -44], [24, -26], [22, -6], [18, 18], [6, 36]], '#f2c33f', 3); p.shape(ell(-15, 10, 4.6, 5), '#fff', 1.8, { raw: 1 }); p.dot(-15, 11, 2.4); p.stroke([[-28, 20], [-18, 24], [-10, 20]], 2.4); [[4, 4], [12, -4], [4, 18], [12, 12], [10, -16]].forEach(([x, y]) => p.line(ell(x, y, 5, 4, 0, 0, Math.PI), 1.8)); p.shape([[-20, 36], [-26, 44], [20, 44], [10, 36]], C.ai, 2.4); p.stroke([[-8, -2], [-14, -14], [-4, -10]], 2.4); },
  hocho(p) { p.at(0, 0, 1, -.6, () => { p.shape([[-8, 10], [-8, -40], [6, -44], [14, -30], [16, 10]], '#dfe7ea', 2.8, { raw: 1 }); p.stroke([[11, -26], [12, 6]], 1.6, '#8fa3ad'); p.shape(box(-7, 10, 16, 36, 5), C.ki3, 2.8, { raw: 1 }); [20, 32].forEach(y => p.dot(1, y, 2.2, C.kin)); }); },
  otama(p) { p.at(0, 0, 1, .5, () => { p.shape(box(-4, -46, 8, 62, 4), C.ki2, 2.6, { raw: 1 }); p.shape([[-24, 14], [24, 14], [19, 34], [0, 42], [-19, 34]], C.ki2, 2.8); p.shape(ell(0, 14, 24, 7.5), '#efab3c', 2.4, { raw: 1 }); }); },
  zabuton(p) { p.shape([[-42, 2], [-30, -14], [0, -18], [30, -14], [42, 2], [32, 20], [0, 25], [-32, 20]], C.murasaki, 3); p.shape([[-42, 2], [-32, 20], [0, 25], [32, 20], [42, 2], [34, 28], [0, 35], [-34, 28]], '#5b3f70', 2.4); petal(p, 0, 2, 1.1, 0, C.ki); [[-41, 6], [41, 6]].forEach(([x, y]) => p.stroke([[x, y], [x * 1.12, y + 14]], 3.6, C.ki)); },
  seki(p) { p.shape([[-40, -10], [40, -10], [36, 2], [-36, 2]], C.ki2, 2.8, { raw: 1 }); [-26, 26].forEach(x => p.shape(box(x - 5, 2, 10, 34, 2), C.ki3, 2.6, { raw: 1 })); p.line(straight([[-22, 22], [22, 22]]), 5, false, C.ki3); p.shape([[-34, -12], [-26, -24], [26, -24], [34, -12]], C.tan, 2.6); },
};
/* おくりもの */
Object.assign(ITEM, {
  hachimaki(p) { p.shape(box(-36, 26, 72, 12, 3), C.ki2, 2.6, { raw: 1 }); p.shape(ell(0, -4, 26, 27), '#e9ddc0', 2.8, { raw: 1 }); p.shape([[-29, -14], [0, -21], [29, -14], [29, 0], [0, -7], [-29, 0]], C.kami, 2.6); p.shape(ell(0, -13, 7, 7), C.shu, 0, { raw: 1 }); p.shape([[27, -11], [44, -22], [41, -8], [46, 4], [28, -3]], C.kami, 2.6); },
  taiko(p) { p.shape([[-30, -22], [30, -22], [36, 4], [30, 30], [-30, 30], [-36, 4]], C.shu, 3); p.shape(ell(0, -22, 31, 10), C.kami, 2.8, { raw: 1 }); p.shape(ell(0, -22, 9, 3.4), C.ai2, 0, { raw: 1, off: 0 }); [-24, -12, 0, 12, 24].forEach(x => p.dot(x * 1.12, -8 + (576 - x * x) * .008, 2.4, C.kin)); p.shape(ell(0, 6, 12, 11), C.kami, 2.4, { raw: 1 }); p.at(0, 6, .5, 0, () => leaf(p, 0, 13, .9, 0)); [[-20, -46, -.9], [18, -48, .9]].forEach(([x, y, a]) => p.at(x, y, 1, a, () => p.shape(box(-2.6, -8, 5.2, 34, 2.4), C.ki2, 2.2, { raw: 1 }))); },
  suzu(p) { p.stroke([[-24, -40], [-10, -24], [0, -30], [10, -24], [24, -40]], 6, C.shu); p.shape([[-28, 8], [-24, -14], [0, -24], [24, -14], [28, 8], [18, 30], [0, 36], [-18, 30]], C.kin, 3); p.line(smooth([[-28, 6], [0, 12], [28, 6]], false), 3); p.line(smooth([[-27, 12], [0, 18], [27, 12]], false), 2.2); p.dot(0, 24, 4.4); p.line(straight([[0, 24], [0, 34]]), 3.4); p.stroke([[-17, -4], [-11, -13]], 4, '#fff3c4'); },
  kasa(p) { p.line(straight([[0, -30], [0, 34]]), 5, false, C.ki3); p.stroke([[0, 34], [6, 42], [14, 36]], 5, C.ki3); const c = ['#d8402a', '#ec8a2c', '#f3b72f', '#6e9a3c', '#34639c', '#7d5a94']; for (let i = 0; i < 6; i++) { const x = -45 + i * 15; p.shape([[0, -40], [x, 0], [x + 7.5, 5], [x + 15, 0]], c[i], 2.4, { raw: 1 }); } p.dot(0, -41, 4); },
  omen(p) { [-1, 1].forEach(k => { p.shape([[10 * k, -26], [26 * k, -46], [32 * k, -14]], C.shiro, 2.8); p.shape([[17 * k, -28], [25 * k, -38], [27 * k, -20]], C.shu, 0); }); p.shape([[-34, -14], [-18, -30], [0, -33], [18, -30], [34, -14], [24, 12], [8, 36], [-8, 36], [-24, 12]], C.shiro, 3); [-1, 1].forEach(k => { p.stroke([[8 * k, -6], [16 * k, -13], [26 * k, -14]], 4.4); p.stroke([[12 * k, 8], [26 * k, 2]], 3, C.shu); p.stroke([[11 * k, 14], [22 * k, 11]], 3, C.shu); }); p.shape([[-5, 21], [5, 21], [0, 28]], C.sumi, 0); p.shape([[0, -28], [5, -20], [0, -13], [-5, -20]], C.shu, 0); p.stroke([[-6, 33], [0, 30], [6, 33]], 2.2, C.shu); },
  chizu(p) { p.shape(box(-36, 30, 72, 10, 3), C.ki2, 2.6, { raw: 1 }); p.shape([[-34, 6], [28, -30], [34, 4], [34, 30], [-34, 30]], '#ffd258', 3, { raw: 1 }); p.line(straight([[-34, 6], [34, 4]]), 2.8); [[-16, 19, 6], [6, 15, 5], [22, 23, 5.4], [18, -9, 4.6]].forEach(([x, y, r]) => p.shape(ell(x, y, r, r * .85), '#e0a11c', 2.2, { raw: 1 })); [-13, 13].forEach(k => p.shape(ell(-22 + k * .7, -12, 7, 7), C.nezu, 2.2, { raw: 1 })); p.shape(ell(-22, -3, 11, 10), C.nezu, 2.4, { raw: 1 }); p.dot(-26, -5, 1.8); p.dot(-18, -5, 1.8); p.dot(-22, 1, 2, C.tan); },
  kibori(p) { const c = '#a8683a'; p.shape(box(-36, 32, 72, 9, 3), C.ki3, 2.6, { raw: 1 }); p.shape([[-34, 32], [-36, 4], [-22, -14], [6, -18], [28, -10], [34, 10], [32, 32], [20, 32], [18, 18], [-16, 18], [-20, 32]], c, 3); p.shape(ell(24, -16, 16, 14), c, 2.8, { raw: 1 }); [14, 33].forEach(x => p.shape(ell(x, -29, 5, 5), c, 2.4, { raw: 1 })); p.dot(26, -19, 2.4); p.shape(ell(36, -11, 6, 5), '#c98a4e', 2, { raw: 1 }); p.shape([[28, -6], [44, -4], [50, -12], [50, 4], [43, 0], [30, 0]], C.tan, 2); [[-24, 0], [-10, -6], [4, -8], [-18, 10], [-2, 6]].forEach(([x, y]) => p.stroke([[x, y], [x + 7, y + 4]], 2)); },
  ippon(p) { p.shape(box(-30, 32, 60, 10, 3), C.ki3, 2.6, { raw: 1 }); p.shape([[-15, -18], [15, -18], [16, 6], [8, 32], [0, 36], [-8, 32], [-16, 6]], '#fffdf6', 3); [[-9, -6], [4, 4], [-6, 14]].forEach(([x, y]) => p.stroke([[x, y], [x + 7, y + 1]], 2, C.nezu)); [-.7, 0, .7].forEach(a => leaf(p, 0, -16, 1.1, a)); p.shape([[-18, 4], [18, 4], [18, 13], [-18, 13]], C.shu, 2.4, { raw: 1 }); p.shape([[0, 8], [-14, 0], [-15, 17]], C.kin, 2.2); p.shape([[0, 8], [14, 0], [15, 17]], C.kin, 2.2); p.dot(0, 8.5, 4, C.kin); },
  makimono(p) { p.shape(box(-28, -20, 56, 46, 2), '#f1e2bd', 2.8, { raw: 1 }); p.fill(box(-28, -20, 56, 10, 1), '#dcc48c', 0); fude(p, '食', -15, -10, .31, C.sumi); [-23, 27].forEach(y => { p.shape(box(-38, y - 6, 76, 13, 6), C.matsu, 2.8, { raw: 1 }); [-39, 39].forEach(x => p.shape(ell(x, y, 4, 7), C.kin, 2.2, { raw: 1 })); }); p.stroke([[20, 34], [26, 42], [34, 38]], 3, C.shu); },
  ougi(p) { p.at(0, 0, .8, 0, () => { const n = 9; for (let i = 0; i < n; i++) { const a = -2.62 + i * .262, b = a + .262, q = [[Math.cos(a) * 18, 30 + Math.sin(a) * 18], [Math.cos(a) * 62, 30 + Math.sin(a) * 62], [Math.cos(b) * 62, 30 + Math.sin(b) * 62], [Math.cos(b) * 18, 30 + Math.sin(b) * 18]]; p.shape(q, i % 2 ? '#f7c9bf' : '#fbe3dc', 2, { raw: 1 }); p.line(straight([[0, 34], [Math.cos(a) * 18, 30 + Math.sin(a) * 18]]), 2.4, false, C.ki3); } p.shape(ell(12, -10, 11, 11), C.kin, 2, { raw: 1 }); petal(p, -20, -6, 1.1, 0, C.tan); p.dot(0, 33, 4.4, C.kin); p.stroke([[0, 34], [-6, 42], [2, 46]], 3, C.shu); }); },
});
/* おしょうがつの かざり（じきに なると かってに でる） */
ITEM.kagami = p => { p.shape(box(-34, 18, 68, 9, 2), C.ki2, 2.6, { raw: 1 }); p.shape([[-24, 27], [24, 27], [20, 44], [-20, 44]], C.ki2, 2.6, { raw: 1 }); p.shape([[-30, 18], [0, 13], [30, 18], [21, 34], [0, 28], [-21, 34]], C.kami, 2.2, { raw: 1 }); p.shape(ell(0, 8, 31, 12), C.shiro, 2.8, { raw: 1 }); p.shape(ell(0, -9, 23, 10), C.shiro, 2.8, { raw: 1 }); p.shape(ell(0, -26, 11, 10), '#f08a24', 2.6, { raw: 1 }); leaf(p, 2, -34, .55, 1); };
function kadomatsu(p) {
  [[-13, -74, 12], [13, -66, 12], [0, -92, 13]].forEach(([x, y, w], i) => { p.shape([[x - w / 2, y + 12], [x + w / 2, y - 4], [x + w / 2, 0], [x - w / 2, 0]], i === 2 ? '#7fae5a' : '#6b9c4c', 2.8, { raw: 1 }); p.shape(ell(x, y + 5, w / 2 + 1, 7, .5), '#e7efc4', 2.2, { raw: 1 }); p.line(straight([[x - w / 2, y + 40], [x + w / 2, y + 40]]), 2); });
  [[-26, -24, .9], [26, -22, .9], [-17, -38, .7], [18, -36, .7]].forEach(([x, y, s]) => p.at(x, y, s, 0, () => { p.shape(ell(0, 0, 17, 12), C.matsu, 2.4, { raw: 1 }); for (let i = -2; i < 3; i++) p.stroke([[i * 5, 5], [i * 6.4, -6]], 1.5, '#a5c86a'); })); [[-20, -14], [2, -20], [21, -12]].forEach(([x, y]) => petal(p, x, y, .85, 0, C.tan));
  p.shape(box(-24, -14, 48, 26, 3), '#e6cf96', 3, { raw: 1 }); [-6, 2].forEach(y => { p.line(straight([[-24, y], [24, y]]), 4.6, false, C.ki2); }); [-14, 0, 14].forEach(x => p.stroke([[x, -14], [x + 1, 12]], 1.4, C.ki2));
}
/* のぼり：たてがきの はた */
function nobori(p, t) { p.line(straight([[0, 8], [0, -132]]), 5, false, C.ki3); p.line(straight([[-2, -126], [31, -126]]), 4, false, C.ki3); p.shape([[2, -124], [30, -124], [29, -60], [31, -8], [3, -8]], C.shu, 2.8, { raw: 1 }); const g = p.g; g.font = `800 ${Math.min(24, 100 / t.length)}px ${typeof FONT === 'string' ? FONT : 'sans-serif'}`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = C.kami; [...t].forEach((c, i) => g.fillText(c, 16.5, -110 + i * 100 / t.length * .98)); }
const itemSprite = (k, px) => sprite('i:' + k, px, p => ITEM[k](p), seedOf(k));
const chochinSprite = (k, px) => sprite('c:' + k, px, p => chochin(p, k), 6, 1.3);

/* ---- ばめん（大きさと かざりごとに、1まいの えに して ためる） ---- */
const wood = (p, x, y, w, h, c = '#c98a4e') => { p.shape(box(x, y, w, h, 2), c, 3, { raw: 1 }); p.clip(box(x, y, w, h, 2), () => { const n = Math.max(2, Math.round(h / 15)); for (let i = 1; i < n; i++) { const b = y + h * i / n; p.line(smooth([[x, b], [x + w * .3, b + 3], [x + w * .6, b - 2], [x + w, b + 2]], false), 1.4, false, '#94582a'); } }); };
const backs = new Map(), noBacks = () => { for (const c of backs.values()) c.width = c.height = 0; backs.clear(); };
function back(key, W, H, q, f) { const id = key + W + 'x' + H + '@' + q; let c = backs.get(id); if (!c) { if (backs.size > 7) noBacks(); c = mk(W * q, H * q); const g = c.getContext('2d'); g.scale(q, q); f(new Pen(g, 21)); printed(g, c.width, c.height); backs.set(id, c); } return c; }
/* みせの なか（おきゃくさんの せき） */
function counterScene(p, W, H, D) {
  const cy = H - 58; p.fill(box(0, 0, W, H, .1), [0, '#ecd6a4', H, '#f8ebc9'], 0);
  const ww = Math.min(W * .58, 330), wh = Math.min(H * .5, 200), wx = W / 2 - ww / 2, wy = 48 + Math.max(0, H - 430) * .3; p.shape(box(wx - 9, wy - 9, ww + 18, wh + 18, 3), C.ki3, 3, { raw: 1 }); p.at(wx, wy, 1, 0, () => niwa(p, D.niwa || 'yoru', ww, wh)); [1 / 4, 1 / 2, 3 / 4].forEach(k => p.line(straight([[wx + ww * k, wy], [wx + ww * k, wy + wh]]), 3.4, false, C.ki3)); p.line(straight([[wx, wy + wh * .5], [wx + ww, wy + wh * .5]]), 3.4, false, C.ki3); p.line(box(wx, wy, ww, wh, 2), 2.6, true);
  [0, W - 17].forEach(x => p.shape(box(x, -4, 17, H, 1), C.ki2, 3, { raw: 1 }));
  const o = D.oki || [], sy = wy + wh + 46; if (sy < cy - 6 || o.length) { const y = Math.min(sy, cy - 14), L = o.slice(0, 3), R = o.slice(3, 6); [[L, 20], [R, W - 20 - Math.min(110, (W - 60) / 2.9)]].forEach(([l, x]) => { if (!l.length) return; const w = Math.min(110, (W - 60) / 2.9), s = w / 3; l.forEach((k, i) => put(p.g, itemSprite(k, 90), x + s * (i + .5), y - s * .46, s * 1.12)); p.shape(box(x - 2, y, w + 4, 7, 2), C.ki3, 2.4, { raw: 1 }); }); }
  p.at(0, 6, 1, 0, () => norenArt(p, D.noren || 'ai', W, 30, Math.max(5, Math.round(W / 64)))); put(p.g, chochinSprite(D.chochin || 'aka', 110), 36, 76, 52); put(p.g, chochinSprite(D.chochin || 'aka', 110), W - 36, 76, 52);
}
function counterFront(p, W, H) { wood(p, -4, H - 60, W + 8, 24, '#d99a5c'); wood(p, -4, H - 38, W + 8, 44, '#a8683a'); }
/* だいどころ */
function kitchenScene(p, W, H) {
  const ty = Math.round(H * .74); p.fill(box(0, 0, W, H, .1), [0, '#bcd6cf', ty, '#e6efe0'], 0); p.g.globalAlpha = .5; for (let y = 10; y < ty; y += 36) for (let x = (y / 36 | 0) % 2 * 21 - 10; x < W + 40; x += 42) for (let m = 0; m < 6; m++) p.line(straight([[x, y], [x + Math.cos(m * TAU / 6 + .52) * 20, y + Math.sin(m * TAU / 6 + .52) * 20]]), 1.3, false, '#a5c3ba'); p.g.globalAlpha = 1;
  wood(p, -4, ty, W + 8, H - ty + 8, '#d9a066'); p.line(straight([[-4, ty + 12], [W + 4, ty + 12]]), 2, false, '#94582a');
}
/* みせの そと（タイトル） */
function shopFront(p, D) {
  p.shape(box(-150, -196, 300, 196, 2), '#ecd6a4', 3.2, { raw: 1 }); p.fill(box(-134, -184, 268, 126, 2), [-184, '#ffc95c', -58, '#ffe9b0'], 0); (D.oki || []).slice(0, 6).forEach((k, i) => put(p.g, itemSprite(k, 60), -116 + i * 26 + (i > 2 ? 104 : 0), -98 - 44 + 40, 26)); 
  p.line(box(-134, -184, 268, 126, 2), 2.8, true); [-150, 134].forEach(x => p.shape(box(x, -198, 16, 198, 1), C.ki3, 2.8, { raw: 1 }));
}
function shopCounter(p) { wood(p, -142, -62, 284, 14, '#d99a5c'); wood(p, -138, -48, 276, 50, '#a8683a'); }
function shopRoof(p) {
  p.shape([[-196, -184], [-172, -200], [-134, -256], [-118, -270], [118, -270], [134, -256], [172, -200], [196, -184], [150, -190], [0, -192], [-150, -190]], '#33557f', 3.4); const q = smooth([[-196, -184], [-172, -200], [-134, -256], [-118, -270], [118, -270], [134, -256], [172, -200], [196, -184], [150, -190], [0, -192], [-150, -190]], true);
  p.clip(q, () => { for (let i = -9; i <= 9; i++) p.stroke([[i * 13, -272], [i * 19.5, -186]], 2.2); for (let y = -254; y < -186; y += 17) for (let i = -11; i <= 11; i++) p.line(ell(i * 17.5 * (1 + (y + 254) / 190), y, 9, 6, 0, 0, Math.PI), 1.6); }); p.line(q, 3.4, true); p.shape(box(-128, -282, 256, 15, 7), C.ai, 3, { raw: 1 }); [-128, 128].forEach(x => p.shape(ell(x, -276, 11, 11), C.ai, 3, { raw: 1 }));
}
function skyScene(p, W, H, mx, my, mr) {
  p.fill(box(0, 0, W, H, .1), [0, '#14284f', H * .62, '#86b3c6'], 0); p.g.globalAlpha = .16; p.fill(ell(mx, my, mr * 1.7, mr * 1.7), '#fbefb4', 0); p.g.globalAlpha = 1; p.shape(ell(mx, my, mr, mr), '#fbefb4', 2.4, { raw: 1 }); for (let i = 0; i < 26; i++) p.dot(p.r() * W, p.r() * H * .3, .8 + p.r() * 1.2, '#f4ecc8');
  const b = H * .62; p.shape([[-20, b + 30], [W * .14, b - 86], [W * .3, b - 20], [W * .52, b - 120], [W * .74, b - 26], [W * .9, b - 92], [W + 20, b + 20], [W + 20, H + 20], [-20, H + 20]], '#4f7f93', 2.4); p.shape([[-20, b + 20], [W * .3, b - 18], [W * .7, b + 4], [W + 20, b - 26], [W + 20, H + 20], [-20, H + 20]], '#7fa65a', 2.6); p.shape([[W * .3, H + 20], [W * .42, b + 30], [W * .58, b + 30], [W * .74, H + 20]], '#ecd3a0', 2.4);
}
