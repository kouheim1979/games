/* ---- 切った かけら（なべ・うつわ・自作メニューで つかう）。だいたい -36〜36 ---- */
const BIT = {
  'しょくパン': ['bread', '#f7dfae', '#b9742f'], 'ごはん': ['grain', '#fffdf6'], 'のり': ['nori', '#2b5038'], 'たまご': ['egg', '#fffdf6', '#f3a427'], 'とうふ': ['cube', '#fffdf6', '#d9cfb8'], 'ねぎ': ['ring', '#8cc04f'], 'たまねぎ': ['arc', '#fbf3d9', '#cdb98a'], 'じゃがいも': ['cube', '#f5dc92', '#c9985a'],
  'にんじん': ['coin', '#ee7a2b', '#c9561a'], 'おにく': ['cube', '#a9563b', '#6e2f1f'], 'ひきにく': ['crumb', '#a8553f'], 'めん': ['noodle', '#f3d27a'], 'チャーシュー': ['roll', '#f0b79c', '#c9683f'], 'いちご': ['half', '#e2374a'], 'バナナ': ['coin', '#f8e7ad', '#e0a11c'], 'ぶどう': ['ball', '#7a4f98', '#d9c4e6'], 'ピーマン': ['loop', '#4f963e'],
  'きのこ': ['slice', '#f3e3c3', '#a9693a'], 'チーズ': ['cube', '#ffd04a', '#e2a11f'], 'ブロッコリー': ['floret', '#5b9440'], 'りんご': ['cube', '#fbeeb8', '#d8332e'], 'とうもろこし': ['kernel', '#f3b72f'], 'バター': ['cube', '#fde68c', '#e8b93a'], 'こむぎこ': ['crumb', '#f3e6c8'], 'パンこ': ['crumb', '#e9b860'],
  'しお': ['dust', '#ffffff'], 'しおコショウ': ['dust', '#3a2c24'], 'みそ': ['blob', '#a5652f'], 'カレールウ': ['cube', '#9a5a25', '#5f3517'],
};
function piece(p, kind, c, rim) {
  if (kind === 'cube') { const o = [[-34, -16], [2, -32], [36, -18], [34, 16], [0, 33], [-32, 18]]; p.fill(o, c); p.fill([[-32, 10], [0, 24], [34, 9], [34, 16], [0, 33], [-32, 18]], rim, .4); p.line(straight([[-34, -16], [0, -3], [36, -18]]), 3.6); p.line(straight([[0, -3], [0, 31]]), 3.6); p.line(straight(o, true), 5.8, true); }
  else if (kind === 'coin') { p.shape(ell(0, 0, 34, 27, -.2), c, 6.4, { raw: 1 }); p.line(ell(0, 0, 26, 20, -.2), 4, true, rim); }
  else if (kind === 'arc') { p.shape([[-32, 14], [-18, -20], [18, -22], [34, 10], [20, 8], [0, -6], [-18, 6]], c, 5.4); p.stroke([[-22, 2], [0, -14], [23, -2]], 3, rim); }
  else if (kind === 'kernel') { [[-13, -10, .3], [14, -8, -.2], [0, 14, .1]].forEach(([x, y, a]) => p.at(x, y, .62, a, () => { p.shape([[-20, 12], [-14, -22], [12, -24], [22, 8], [4, 26]], c, 7); p.stroke([[-6, -10], [4, -12]], 6, '#ffe9a6'); })); }
  else if (kind === 'floret') { p.shape([[-8, 6], [8, 6], [9, 34], [-9, 34]], '#bcd07e', 5); p.shape([[-34, 2], [-26, -22], [0, -32], [26, -22], [34, 2], [14, 12], [-14, 12]], c, 6); [[-14, -10], [8, -16], [16, -2], [-4, 0]].forEach(([x, y]) => p.dot(x, y, 4, '#a5c86a')); }
  else if (kind === 'crumb') { [[-14, -8, 15], [12, -4, 14], [-2, 13, 14]].forEach(([x, y, r]) => p.shape(ell(x, y, r, r * .85, p.r()), c, 5, { raw: 1 })); }
  else if (kind === 'grain') { [[-16, -8, .5], [12, -12, -.4], [0, 8, .2], [-14, 16, 1.2], [19, 12, .9]].forEach(([x, y, r]) => p.shape(ell(x, y, 12, 6.6, r), c, 4, { raw: 1 })); }
  else if (kind === 'half') { p.shape([[-32, -14], [0, -20], [32, -14], [24, 14], [0, 28], [-24, 14]], c, 6); p.shape([[-20, -8], [0, -12], [20, -8], [14, 8], [0, 18], [-14, 8]], '#fbd3c9', 0); p.stroke([[0, -10], [0, 12]], 3.4, c); }
  else if (kind === 'ring') { p.shape(ell(0, 0, 26, 21), c, 6, { raw: 1 }); p.shape(ell(0, 0, 12, 9), '#eef6d6', 4, { raw: 1 }); }
  else if (kind === 'loop') { const o = [[-28, -4], [-18, -22], [0, -17], [18, -22], [29, -4], [18, 20], [0, 15], [-18, 20]]; p.shape(o, c, 5.4); p.shape(o.map(([x, y]) => [x * .56, y * .5]), '#dcebb8', 3.6); }
  else if (kind === 'slice') { p.shape([[-34, -2], [-24, -24], [0, -30], [24, -24], [34, -2], [12, 4], [11, 28], [-11, 28], [-12, 4]], c, 5.6); p.stroke([[-30, -4], [-20, -21], [0, -26], [20, -21], [30, -4]], 6, rim); }
  else if (kind === 'roll') { p.shape(ell(0, 0, 36, 29), c, 5.4, { raw: 1 }); p.line(ell(0, 0, 30, 23.5), 5, true, rim); const q = []; for (let i = 0; i < 20; i++) { const t = i * .46; q.push([Math.cos(t) * (2 + i), Math.sin(t) * (2 + i * .8)]); } p.line(smooth(q, false), 4.4, false, '#d07a55'); }
  else if (kind === 'egg') { p.shape(ell(0, 0, 34, 27), c, 5.4, { raw: 1 }); p.shape(ell(1, 1, 18, 14.5), rim, 3, { raw: 1 }); p.stroke([[-8, -3], [-1, -8]], 4, '#ffe3a0'); }
  else if (kind === 'ball') { [[-14, -8], [14, -8], [0, 13]].forEach(([x, y]) => { p.shape(ell(x, y, 16, 15), c, 4.6, { raw: 1 }); p.dot(x - 5, y - 5, 3.6, rim); }); }
  else if (kind === 'noodle') { [-12, 0, 12].forEach((y, i) => { const q = [[-36, y], [-18, y - 9], [0, y + 6], [18, y - 9], [36, y + 2]]; p.stroke(q, 12); p.stroke(q, 7.4, i % 2 ? '#ffe9ad' : c); }); }
  else if (kind === 'nori') { p.shape([[-26, -18], [24, -22], [27, 17], [-23, 21]], c, 5, { raw: 1 }); p.stroke([[-18, 6], [16, -12]], 3, '#6d9a66'); }
  else if (kind === 'bread') { p.shape([[-30, -16], [-16, -27], [18, -26], [31, -14], [26, 22], [-25, 23]], rim, 5.4); p.shape([[-22, -12], [-12, -19], [13, -19], [22, -10], [18, 15], [-17, 16]], c, 0); }
  else if (kind === 'blob') { p.shape([[-32, 6], [-20, -16], [4, -20], [28, -8], [30, 12], [4, 22], [-20, 20]], c, 5); p.stroke([[-14, -6], [2, -10]], 5, '#d39a5c'); }
  else if (kind === 'dust') { for (let i = 0; i < 14; i++) p.dot(-26 + p.r() * 52, -18 + p.r() * 36, 3.4, i % 3 ? c : '#fffdf6'); }
}
const bitSprite = (k, px) => { const [kind, c, rim] = BIT[k] || ['blob', ING_COLOR[k] || '#d9b78e']; return sprite('b:' + k, px, p => piece(p, kind, c, rim), seedOf(k)); };

/* ---- 大きい えを ためておく（原点つき） ---- */
const wide = (key, w, h, ox, oy, s, draw, seed = 4) => { const id = key + '@' + s; let c = recall(id); if (c) return c; c = mk(w * s, h * s); const g = c.getContext('2d'); g.scale(s, s); g.translate(ox, oy); draw(new Pen(g, seed)); printed(g, c.width, c.height); c.w = w; c.h = h; c.ox = ox; c.oy = oy; return keep(id, c); };
const stamp = (g, c, x = 0, y = 0) => g.drawImage(c, x - c.ox, y - c.oy, c.w, c.h);
/* やけていく えは、だんかいが 変わった ときだけ 描きなおす */
/* 花もようの うつわは 手が かかるので、おなじ 大きさなら 1かいだけ 描いて うつす */
const scaleOf = g => { const m = g.getTransform ? g.getTransform() : null; return m ? Math.hypot(m.a, m.b) : 0; };
function baked(p, key, draw) {
  const s = scaleOf(p.g); if (!s) { draw(p); return; } const q = Math.max(.5, Math.min(4, Math.ceil(s * 2 - .01) / 2)), id = 'u:' + key + '@' + q; let c = recall(id);
  if (!c) { c = mk(260 * q, 178 * q); const g = c.getContext('2d'); g.scale(q, q); g.translate(130, 78); draw(new Pen(g, 4)); c.w = 260; c.h = 178; c.ox = 130; c.oy = 78; keep(id, c); } stamp(p.g, c);
}
const lives = new Map(); let liveNo = 0;                     // liveNo：お客さんが かわるたびに ふやす（前の 料理の 絵を つかわない）
function live(key, lv, w, h, ox, oy, s, draw, seed = 4) { lv = liveNo + ':' + lv; let o = lives.get(key); if (!o || o.s !== s || o.w !== w || o.h !== h) { if (lives.size > 8) lives.clear(); o = { s, w, h, c: mk(w * s, h * s), lv: null }; lives.set(key, o); } if (o.lv !== lv) { o.lv = lv; const q = o.c.getContext('2d'); q.setTransform(1, 0, 0, 1, 0, 0); q.clearRect(0, 0, o.c.width, o.c.height); q.scale(s, s); q.translate(ox, oy); draw(new Pen(q, seed)); printed(q, o.c.width, o.c.height); } const c = o.c; c.w = w; c.h = h; c.ox = ox; c.oy = oy; return c; }

const hexOf = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16)), toHex = a => '#' + a.map(v => Math.min(255, Math.max(0, Math.round(v))).toString(16).padStart(2, '0')).join('');
const mix = (a, b, t) => { const p = hexOf(a), q = hexOf(b), k = Math.min(1, Math.max(0, t)); return toHex(p.map((v, i) => v + (q[i] - v) * k)); };
const toast3 = (a, b, c, k, burn) => mix(mix(a, b, k), c, burn);          // なま → やけた → こげた
const mixAll = (L, light = 0) => toHex(L.map(hexOf).reduce((a, b) => a.map((v, i) => v + b[i]), [0, 0, 0]).map(v => v / L.length).map(v => v + (255 - v) * light));

/* ---- うつわ。-120〜120 の はばで描く ---- */
const shade = (p, y, rx) => { p.g.globalAlpha = .16; p.shape(ell(0, y, rx, 10), C.sumi, 0, { raw: 1 }); p.g.globalAlpha = 1; };
/* 花と 葉の かざり。at(t)：0〜1 の 場所 [x, y, かたむき] */
const garland = (p, n, at, s = 1, c = C.tan) => { for (let i = 0; i < n; i++) { const [x, y, a] = at((i + .5) / n); p.at(x, y, s, a, () => { [[-1, -.5], [1, .5]].forEach(([m, r]) => p.shape(smooth([[2.4 * m, .6], [7 * m, -3.6], [12.5 * m, -.4], [7 * m, 2.6]], true).map(([u, v]) => [u, v + r]), C.kusa, 0)); p.shape(ell(0, 0, 3.7, 3.4), c, 0, { raw: 1, off: 0 }); p.dot(0, 0, 1.4, C.ki); }); } };
/* 洋食の お皿：ふちに 赤い 線と、花と 葉の かざり */
const plate = p => baked(p, 'sara', plateArt), wanBody = (p, k) => baked(p, 'wan-' + k, q => wanArt(q, k));
function plateArt(p) {
  shade(p, 60, 96); p.shape(ell(0, 12, 116, 57), '#ddd2bb', 3.2, { raw: 1 }); p.shape(ell(0, 6, 118, 58), C.shiro, 3.4, { raw: 1 }); p.line(ell(0, 5.7, 112.5, 54.4), 3.6, true, C.tan); garland(p, 18, t => { const a = t * TAU; return [Math.cos(a) * 101, 5 + Math.sin(a) * 47.6, Math.atan2(Math.cos(a) * 47.6, -Math.sin(a) * 101)]; }, .86); p.line(ell(0, 4, 88, 40.6), 1.7, true, '#d8cfba'); gleam(p, [[-103, 21], [-109, 6], [-103, -9]], 2.6, .8);
}
/* 深い うつわ。cup：りょう手の スープカップと ソーサー、men：ふちの 広い パスタざら、ao：空色の スープざら。どれも 水面は RIM */
const RIM = [0, -14, 92, 45];
const WIDE = { men: [C.shiro, '#e7dcc4'], ao: ['#8ccbe2', '#6aadc6'] };
function wanArt(p, k) {
  if (k === 'cup') {
    shade(p, 90, 92); p.shape(ell(0, 73, 104, 20), '#ddd2bb', 3, { raw: 1 }); p.shape(ell(0, 68, 106, 21), C.shiro, 3.2, { raw: 1 }); p.line(ell(0, 67.4, 97, 17.6), 3, true, C.tan); p.g.globalAlpha = .14; p.fill(ell(3, 71, 64, 11), C.sumi, 0); p.g.globalAlpha = 1;
    two(m => { const h = smooth([[88 * m, -9], [109 * m, -17], [125 * m, -7], [122 * m, 11], [104 * m, 23], [82 * m, 28]], false); p.line(h, 12.5); p.line(h, 7, false, C.shiro); });
    const q = smooth([[-103, -18], [-99, 12], [-84, 40], [-58, 61], [-38, 68], [38, 68], [58, 61], [84, 40], [99, 12], [103, -18]], true); p.fill(q, C.shiro); const at = (x, d) => [x, -14 + 53 * Math.sqrt(Math.max(0, 1 - (x / 106) ** 2)) + d];
    p.clip(q, () => { p.fill([[70, -20], [110, -20], [110, 80], [22, 80], [58, 56]], '#ece3cf', 0); [[7, 3], [24, 1.8]].forEach(([y, w], i) => p.line(smooth([-104, -78, -40, 0, 40, 78, 104].map(x => at(x, y)), false), w, false, i ? C.kin : C.tan)); garland(p, 7, t => { const x = lerp(-84, 84, t); return [...at(x, 15.6), Math.atan(-x * .0052)]; }, 1.02); }); p.line(q, 3.3, true); gleam(p, [[-90, 6], [-80, 28], [-66, 43]], 4.6, .8); return;
  }
  const [c, dark] = WIDE[k]; shade(p, 62, 70); p.shape([[-104, 2], [-88, 32], [-60, 55], [-42, 59], [42, 59], [60, 55], [88, 32], [104, 2]], dark, 3.2); p.shape(ell(0, -8.5, 122.5, 59.6), dark, 3.2, { raw: 1 }); p.shape(ell(0, -13, 124, 60), c, 3.4, { raw: 1 });
  if (k === 'men') { p.line(ell(0, -13, 118.5, 56.6), 4.2, true, C.tan); garland(p, 20, t => { const a = t * TAU, x = Math.cos(a) * 107, y = -13.4 + Math.sin(a) * 51.4; return [x, y, Math.atan2(Math.cos(a) * 51.4, -Math.sin(a) * 107)]; }, .84); } else { p.line(ell(0, -13, 118, 56.4), 3, true, C.kami); for (let i = 0; i < 30; i++) { const a = i / 30 * TAU; p.dot(Math.cos(a) * 107, -13.4 + Math.sin(a) * 51.2, 2.6 + Math.sin(a) * .5, C.kami); } }
  gleam(p, [[-112, -3], [-116, -16], [-110, -30]], 3, .8);
}
/* 深い うつわの 中（c が ない ときは から） */
function pool(p, c, f = 1, k = 'men') {
  const [x, y, rx, ry] = RIM; if (k === 'cup') p.shape(ell(x, y, rx + 11, ry + 7.4), C.shiro, 3.2, { raw: 1 }); else p.fill(ell(x, y, rx + 4, ry + 2.6), k === 'ao' ? '#fffdf6' : '#efe6d2', 0); const q = ell(x, y, rx, ry); p.fill(q, '#e4d9c0', 0);
  p.clip(q, () => { if (c && f > .02) { const m = .42 + .58 * Math.sqrt(Math.min(1, f)), dy = (1 - Math.min(1, f)) * 24, e = ell(x, y + dy, rx * m, ry * m); p.fill(e, c, 0); if (f < 1) p.line(e, 2, true); p.g.globalAlpha = .5; p.line(ell(x, y + dy, rx * m * .86, ry * m * .82, 0, 2.5, 3.6), 5, false, '#fff'); p.g.globalAlpha = 1; } p.g.globalAlpha = .13; p.fill(ell(x, y - ry * 1.25, rx * 1.1, ry * .85), C.sumi, 0); p.g.globalAlpha = 1; }); p.line(q, 2.4, true);
}
/* パフェの グラス。中みは 下から しまもよう */
const CUP = [[-58, -84], [-55, -40], [-38, -8], [-10, 12], [10, 12], [38, -8], [55, -40], [58, -84]];
function glassBack(p) { shade(p, 82, 46); p.shape(box(-5.5, 8, 11, 60, 3), '#dcebf0', 2.6, { raw: 1 }); p.shape([[-42, 76], [0, 62], [42, 76], [0, 84]], '#e6f1f4', 2.8); const q = smooth(CUP, false); p.fill(q, '#eef7f8', 0); }
function glassFill(p, L) {
  const q = smooth(CUP, false); p.clip(q, () => { const top = -70, bot = 14, h = (bot - top) / L.length; L.forEach((c, i) => { const y = bot - h * (i + 1); p.fill([[-70, y], ...smooth([[-70, y], [-24, y + 5], [24, y + 5], [70, y]], false), [70, y + h + 9], [-70, y + h + 9]], c, 0); if (i < L.length - 1) p.line(smooth([[-70, y], [-24, y + 5], [24, y + 5], [70, y]], false), 1.6); }); }); p.shape(ell(0, -70, 55, 12), mix(L[L.length - 1], '#ffffff', .28), 2.2, { raw: 1 });
}
function glassFront(p) { const q = smooth(CUP, false); p.line(q, 3.2, false); p.shape(ell(0, -84, 58, 12.5), null, 2.8, { raw: 1 }); gleam(p, [[-44, -66], [-40, -34], [-26, -10]], 6, .65); gleam(p, [[43, -62], [40, -40]], 3.4, .55); }
function vessel(p, v, c) { if (v === 'plate') plate(p); else if (v === 'bowl') { wanBody(p, 'ao'); pool(p, c, 1, 'ao'); } else { glassBack(p); if (!c) glassFront(p); } }

/* ---- 料理の もと。中心は (0,0)、上から すこし ななめに 見た かたち ---- */
const EGGW = [[-70, 5], [-63, -17], [-42, -29], [-16, -26], [7, -37], [35, -31], [47, -19], [68, -12], [74, 8], [57, 21], [38, 23], [21, 36], [-9, 31], [-36, 35], [-57, 25]];
function friedEgg(p, k = 1, burn = 0) {
  const q = smooth(EGGW, true), edge = toast3('#e6dcc0', '#d98a34', '#3b2218', k, burn), g = p.g; g.globalAlpha = .3 + .7 * k; p.fill(q, toast3('#fdf9ea', '#fffdf6', '#9a6a40', k, burn)); g.globalAlpha = 1;
  p.clip(q, () => { g.globalAlpha = k * .8; p.line(q, 9 + burn * 8, true, edge); g.globalAlpha = 1; if (k > .5) for (let i = 0; i < 16; i++) { const a = i / 16 * TAU, r = .84 + .08 * Math.sin(i * 5); p.shape(ell(Math.cos(a) * 66 * r, 1 + Math.sin(a) * 31 * r, 2 + i % 3, 1.6 + i % 2), i % 2 ? edge : '#fff5dc', 0, { raw: 1, off: 0 }); } }); p.line(q, 2.8, true, mix('#8a7a64', C.sumi, k)); gleam(p, [[-52, 6], [-46, -8], [-30, -17]], 4, .8);
  p.shape(ell(1, 1, 25, 18), mix('#e8921d', '#6b3418', burn), 0, { raw: 1 }); p.shape(ell(0, -3, 25, 18.5), toast3('#ffc22e', '#f6a81f', '#9a4e1c', k, burn), 2.6, { raw: 1 }); p.stroke([[-13, -8], [-4, -14]], 4.6, '#fff0b8'); p.dot(-16, -1, 2, '#fff0b8');
}
/* なまたまご。u が すすむと 黄みが くずれて まざる */
function rawEgg(p, u) {
  const g = p.g, a = 1 - step01((u - .12) / .68), b = step01((u - .06) / .26), Y = '#f8ae1f'; if (a <= .01) return; const q = smooth([[-36, 4], [-28, -20], [0, -28], [28, -21], [38, 2], [23, 24], [-6, 28], [-30, 21]], true); g.globalAlpha = .7 * a; p.fill(q, '#fffbe9', 0); g.globalAlpha = a; p.line(q, 1.9, true, '#cdbb8c');
  if (b > 0) { g.globalAlpha = a * b; [[24, .2, 3.6, 8], [40, 2.4, 5.9, 7], [56, 4.4, 7.6, 6]].forEach(([r, c, d, w]) => p.line(ell(0, 0, r, r * .92, 0, c, d), w, false, Y)); } if (b < 1) { g.globalAlpha = a * (1 - b * b); p.shape(ell(2, -2, 16 + 7 * b, 15 - 3 * b), Y, 2.4, { raw: 1 }); p.stroke([[-6, -7], [0, -11]], 3.4, '#fff0b8'); } g.globalAlpha = 1;
}
function patty(p, k = 1, burn = 0) {
  const top = [[-72, -4], [-64, -24], [-38, -36], [-6, -40], [30, -37], [60, -26], [73, -5], [64, 14], [36, 27], [0, 31], [-38, 27], [-64, 13]], c = toast3('#f08f80', '#a65a30', '#3a1f16', k, burn), d = toast3('#c9655a', '#6f351b', '#241310', k, burn);
  p.shape(top.map(([x, y]) => [x * 1.01, y + 12]), d, 2.8); const q = p.shape(top, c, 3); p.clip(q, () => { for (let i = 0; i < 40; i++) { const a = p.r() * TAU, r = Math.sqrt(p.r()); p.shape(ell(Math.cos(a) * 66 * r, -4 + Math.sin(a) * 31 * r, 1.6 + p.r() * 2.4, 1.2 + p.r(), p.r() * 3), i % 3 ? toast3('#fbd3c4', '#c98050', '#5a3222', k, burn) : d, 0, { raw: 1, off: 0 }); } p.g.globalAlpha = Math.max(0, Math.min(1, (k - .35) * 1.8)); [[-44, 10, 2, -32], [-18, 20, 32, -30], [12, 22, 56, -20]].forEach(a => p.stroke([[a[0], a[1]], [(a[0] + a[2]) / 2 + 2, (a[1] + a[3]) / 2 + 2], [a[2], a[3]]], 7, toast3('#8a3f2c', '#53250f', '#120a08', k, burn))); p.g.globalAlpha = 1; }); p.line(q, 3, true); gleam(p, [[-56, -8], [-48, -20], [-30, -28]], 4.4, .7 - burn * .5, '#ffe6cf');
}
function cakeDisc(p, k = 1, burn = 0, h = 13) {
  const e = ell(0, 0, 72, 36), side = toast3('#fbeec3', '#f3c674', '#5b3320', k, burn), t = h * (.35 + .65 * k); p.shape([...ell(0, t, 72, 36, 0, 0, Math.PI), ...ell(0, 0, 72, 36, 0, Math.PI, TAU)], side, 2.8, { raw: 1 }); p.shape(e, toast3('#fff3cf', '#fbe3a4', '#7a4a2a', k, burn), 2.8, { raw: 1 }); p.shape(ell(0, -.6, 65, 31), toast3('#fdefc4', '#dd9238', '#3a2016', k, burn), k > .3 ? 1.3 : 0, { raw: 1, off: 0, ink: '#a5642a' });
  const o = Math.max(0, Math.min(1, k * 5)) * (1 - k); for (let i = 0; i < 22; i++) { const a = p.r() * TAU, r = Math.sqrt(p.r()) * .86; if (o > .04) p.shape(ell(Math.cos(a) * 62 * r, Math.sin(a) * 29 * r, 1 + 3.2 * o, .8 + 2.2 * o), '#e2c27c', 1.2, { raw: 1, off: 0 }); } gleam(p, [[-48, -6], [-38, -17], [-20, -23]], 4.4, .7 - burn * .5, '#fff3d0');
}
function omelet(p, k = 1, burn = 0) {
  const Q = [[-92, 8], [-70, -14], [-34, -32], [4, -37], [44, -30], [76, -12], [93, 9], [68, 24], [30, 32], [-8, 33], [-44, 30], [-72, 22]], q = smooth(Q, true), c = toast3('#ffd75a', '#f8c235', '#7a4420', k, burn); p.shape(Q.map(([x, y]) => [x, y + 5]), toast3('#d9a52c', '#d08f22', '#4a2814', k, burn), 2.6); p.fill(q, c);
  p.clip(q, () => { p.g.globalAlpha = .5; p.fill(smooth([[-94, 12], [-40, 20], [10, 22], [60, 17], [96, 8], [90, 44], [-90, 44]], true), toast3('#efb22c', '#e59f24', '#54301a', k, burn), 0); p.g.globalAlpha = 1; [[-60, 10, -40, 18], [30, 20, 58, 14], [-14, 24, 10, 25]].forEach(a => p.stroke([[a[0], a[1]], [a[2], a[3]]], 3.4, toast3('#e2a22b', '#c9801c', '#2e1a10', k, burn))); }); p.line(q, 3, true); gleam(p, [[-66, -6], [-44, -19], [-18, -26]], 6, .85 - burn * .6, '#fff6cf'); p.dot(-74, 0, 2.6, '#fff6cf');
}
/* いためごはん（チキンライスふう） */
function friedRice(p, k, names, burn = 0) {
  const c = toast3('#fbf3de', names.includes('ケチャップ') ? '#f09355' : '#efb765', '#6b3d1f', k, burn); p.shape([[-78, 6], [-62, -18], [-30, -31], [6, -34], [42, -28], [70, -12], [79, 8], [54, 25], [12, 33], [-32, 30], [-64, 22]], c, 2.8);
  for (let i = 0; i < 74; i++) { const a = p.r() * TAU, r = Math.sqrt(p.r()) * .92; p.shape(ell(Math.cos(a) * 70 * r, -1 + Math.sin(a) * 28 * r, 4, 2.2, p.r() * 3), i % 4 ? mix(c, '#ffffff', .45) : mix(c, '#a5602a', .3), 1, { raw: 1, off: 0, ink: '#a5814c' }); }
  const V = names.filter(x => x !== 'ごはん' && BIT[x] && BIT[x][0] !== 'dust'); if (V.length) for (let i = 0; i < 15; i++) { const a = i * 2.4 + .6, r = Math.sqrt((i + .7) / 15) * .86; put(p.g, bitSprite(V[i % V.length], 60), Math.cos(a) * 66 * r, -2 + Math.sin(a) * 26 * r, 15, i * 1.7); }
}
/* 食パン（まうえから）。みみの 内がわ -80〜80 × -63〜63 に ぬる */
const CRUMB = { x: -80, y: -63, w: 160, h: 126, r: 21 }, LOAF = [[-88, -42], [-104, -68], [-86, -91], [-42, -96], [0, -88], [42, -96], [86, -91], [104, -68], [88, -42], [91, 60], [78, 77], [-78, 77], [-91, 60]];
function loaf(p, k = 1, burn = 0) {
  p.shape(LOAF.map(([x, y]) => [x + 3, y + 8]), toast3('#a96a30', '#7c4318', '#2a1712', k, burn), 3.4); p.shape(LOAF, toast3('#d99a50', '#b8702c', '#3a2016', k, burn), 3.6); const I = LOAF.map(([x, y]) => [x * .9, y * .88 - 1]), q = smooth(I, true); p.fill(q, toast3('#fff0cf', '#f2cd8a', '#6b4022', k, burn), 0);
  p.clip(q, () => { p.g.globalAlpha = .5 * k; p.line(q, 16, true, toast3('#f0d29a', '#d99a4c', '#3a2016', k, burn)); p.g.globalAlpha = 1; for (let i = 0; i < 34; i++) { const x = -78 + p.r() * 156, y = -72 + p.r() * 138; p.shape(ell(x, y, 1.4 + p.r() * 2.2, 1 + p.r() * 1.4, p.r() * 3), toast3('#e6cb98', '#cf9a54', '#2e1a10', k, burn), 0, { raw: 1, off: 0 }); } }); p.line(q, 2.2, true, '#9a6230');
}
/* ぬった ところ。L は ゆびの あと（なければ きれいに ぬった 形） */
function spreadOn(p, c, L) {
  const g = p.g, q = box(CRUMB.x, CRUMB.y, CRUMB.w, CRUMB.h, CRUMB.r); g.save(); p.path(q); g.clip(); const lay = (w, col, dx = 0, dy = 0) => { g.strokeStyle = col; g.lineWidth = w; g.lineCap = g.lineJoin = 'round'; L.forEach(S => { g.beginPath(); S.forEach(([x, y], i) => i ? g.lineTo(x + dx, y + dy) : g.moveTo(x + dx, y + dy)); if (S.length < 2) g.lineTo(S[0][0] + dx + .1, S[0][1] + dy); g.stroke(); }); };
  if (L) { lay(31, mix(c, '#2a1510', .35)); lay(28, c); lay(5, mix(c, '#ffffff', .5), -6, -7); } else { p.shape([[-74, -44], [-56, -58], [-10, -54], [40, -59], [73, -42], [70, 4], [75, 42], [52, 57], [4, 54], [-48, 58], [-73, 40], [-69, 0]], c, 2.4, { ink: mix(c, '#2a1510', .5) }); [[-52, -30, 0, -40, 48, -30], [-50, 2, 4, -8, 52, 4], [-46, 32, 2, 24, 44, 34]].forEach(a => p.stroke([[a[0], a[1]], [a[2], a[3]], [a[4], a[5]]], 5, mix(c, '#ffffff', .42))); } g.restore();
}
/* おにぎり。k：0 ごはんの 山 → 1 さんかく */
const MOUND = [[-80, 22], [-71, -8], [-46, -29], [-16, -38], [16, -38], [46, -29], [71, -8], [80, 22], [42, 31], [0, 33], [-42, 31]], TRI = [[-68, 17], [-58, -12], [-39, -46], [-18, -72], [18, -72], [39, -46], [58, -12], [68, 17], [40, 31], [0, 32], [-40, 31]];
function riceBall(p, k = 1, press = 0) {
  const sx = 1 - press * .07, sy = 1 + press * .04, Q = MOUND.map(([x, y], i) => [(x + (TRI[i][0] - x) * k) * sx, (y + (TRI[i][1] - y) * k) * sy]), q = smooth(Q, true); p.g.globalAlpha = .2; p.shape(ell(0, 28, 74 - 10 * k, 12), C.sumi, 0, { raw: 1 }); p.g.globalAlpha = 1; p.fill(q, C.shiro);
  p.clip(q, () => { p.g.globalAlpha = .55; p.fill(smooth([[-90, 14], [-30, 20], [40, 16], [90, 2], [90, 50], [-90, 50]], true), '#eadfc6', 0); p.g.globalAlpha = 1; for (let i = 0; i < 46; i++) { const t = p.r(), s = p.r() * 2 - 1, hw = (72 * Math.sqrt(1 - t * .92)) * (1 - k) + (66 - 48 * t) * k, top = -36 - 38 * k; p.line(ell(s * hw * .9, 26 + (top - 26) * t * .96, 4.4, 2.3, p.r() * 3), 1.3, true, i % 3 ? '#c9bb98' : '#a99a78'); } }); p.line(q, 3.2, true); gleam(p, [[-26 - 16 * (1 - k), -20 - 10 * k], [-16 - 8 * (1 - k), -36 - 24 * k]], 5, .9);
}
/* のり。f：0 手まえに ねた → 1 まいた */
function noriWrap(p, f = 1) {
  const a = f * Math.PI, y = 30 + (f < .5 ? 34 : 46) * Math.cos(a) - Math.sin(a) * 14, w = 27 + 5 * (1 - f) + Math.sin(a) * 6, up = y < 30, q = [[-25, 30], ...smooth([[-25, 30], [0, 33], [25, 30]], false), [w, y], ...smooth([[w, y], [0, y + (up ? 2 : 4) + Math.sin(a) * 8], [-w, y]], false)]; p.fill(q, up ? '#2b5038' : '#3a6a48', .6); p.clip(q, () => { for (let i = -6; i < 8; i++) p.line(straight([[-50 + i * 12, 80], [i * 12 + 6, -40]]), 1.8, false, up ? '#5f8f5c' : '#7fae74'); }); p.line(q, 3, true);
}
const noodles = (p, x, y, rx, ry, c = '#f6d98a') => { p.shape(ell(x, y, rx, ry), c, 2.6, { raw: 1 }); p.clip(ell(x, y, rx, ry), () => { for (let i = 0; i < 14; i++) { const a = p.r() * TAU, d = p.r() * .5; p.line(ell(x + Math.cos(a) * rx * d, y + Math.sin(a) * ry * d, rx * (.35 + p.r() * .5), ry * (.35 + p.r() * .5), 0, a, a + 3.6), 2.2, false, i % 3 ? '#c9952e' : '#fff0c0'); } }); };
/* しろい ごはん（カレー・ライス） */
const riceSide = (p, Q, n = 24, c = C.shiro) => { const q = p.shape(Q, c, 2.8); p.clip(q, () => { for (let i = 0; i < n; i++) { const xs = Q.map(a => a[0]), ys = Q.map(a => a[1]), x = Math.min(...xs) + p.r() * (Math.max(...xs) - Math.min(...xs)), y = Math.min(...ys) + p.r() * (Math.max(...ys) - Math.min(...ys)); p.line(ell(x, y, 3.8, 2.1, p.r() * 3), 1.1, true, '#b9ad90'); } }); p.line(q, 2.8, true); };
/* 具を ちらす */
const scatter = (p, L, cx, cy, rx, ry, w, seed = 1) => { const r = rng(seed); L.forEach((k, i) => { const a = i * 2.4 + seed, u = Math.sqrt((i + .6) / L.length) * .82; put(p.g, bitSprite(k, 70), cx + Math.cos(a) * rx * u, cy + Math.sin(a) * ry * u, w * (.9 + r() * .2), r() * TAU); }); };

/* ---- しあげ：たれ・つぶ ---- */
/* ソースや ケチャップの 線。S は 点の列 */
function sauceLine(p, L, c, w = 8) { const g = p.g; L.forEach(S => { if (!S.length) return; if (S.length < 3 && Math.hypot(S[S.length - 1][0] - S[0][0], S[S.length - 1][1] - S[0][1]) < 3) { p.shape(ell(S[0][0], S[0][1], w * .62, w * .5), c, 1.6, { raw: 1 }); return; } const Q = S.length > 3 ? smooth(S.filter((_, i) => i % 2 === 0 || i === S.length - 1), false) : straight(S, false); g.globalAlpha = .28; p.line(Q.map(([a, b]) => [a + 1.6, b + 2.6]), w + 2, false, C.sumi); g.globalAlpha = 1; p.line(Q, w + 1.6, false, mix(c, '#1a0c08', .5)); p.line(Q, w, false, c); p.line(Q.map(([a, b]) => [a - .4, b - w * .2]), w * .22, false, mix(c, '#ffffff', .55)); }); }
const WAVE = [[-54, 2], [-42, -16], [-28, 6], [-14, -18], [0, 6], [14, -18], [28, 6], [42, -16], [54, 0]];
/* しお・こしょうの つぶ [x, y, こしょうか, むき] */
const grains = (p, L) => L.forEach(([x, y, k, a]) => p.at(x, y, 1, a, () => { if (k) p.shape(ell(0, 0, 2.2, 1.7), '#33261f', 0, { raw: 1, off: 0 }); else p.shape(box(-2, -1.7, 4, 3.4, .8), '#ffffff', 1.1, { raw: 1, off: 0, ink: '#7e98a8' }); }));
const strew = (cx, cy, rx, ry, n, pepper, seed = 3) => { const r = rng(seed); return Array.from({ length: n }, (_, i) => { const a = i * 2.4 + seed, u = Math.sqrt((i + .5) / n); return [cx + Math.cos(a) * rx * u, cy + Math.sin(a) * ry * u, pepper && i % 3 !== 1 ? 1 : 0, r() * 3]; }); };
/* たまった たれ */
function puddle(p, x, y, rx, ry, c, a = .94) { if (rx < 2) return; const Q = []; for (let i = 0; i < 12; i++) { const t = i / 12 * TAU, k = .9 + .14 * Math.sin(i * 2.6 + 1); Q.push([x + Math.cos(t) * rx * k, y + Math.sin(t) * ry * k]); } p.g.globalAlpha = a; const q = p.shape(Q, c, 0); p.g.globalAlpha = 1; p.line(q, 2, true, mix(c, '#1a0c08', .55)); gleam(p, [[x - rx * .5, y - ry * .1], [x - rx * .2, y - ry * .5]], 3, .75, mix(c, '#ffffff', .75)); }
const butterPat = (p, x, y, s = 1) => p.at(x, y, s, 0, () => { p.shape([[-17, -5], [1, -13], [19, -6], [18, 5], [0, 14], [-17, 5]], '#f0bf3c', 2.4, { raw: 1 }); p.shape([[-17, -5], [1, -13], [19, -6], [1, 3]], '#fde68c', 2.2, { raw: 1 }); p.stroke([[-7, -5], [1, -9]], 2.2, '#fffbe0'); });

/* ---- お皿の うえ。st は つくっている とちゅうの ようす（ない ときは おてほん） ---- */
const DEMI = '#4a210e', SPREADS = { 'バター': '#f6cf57', 'いちごジャム': '#d63350', 'ブルーベリージャム': '#6f4a97' };
const layFlat = (p, f) => { p.g.save(); p.g.transform(.9, -.05, .13, .5, 0, 0); f(); p.g.restore(); };
function jamBits(p, x) { const r = rng(4); for (let i = 0; i < 7; i++) { const a = i * 2.4; x === 'いちごジャム' ? p.shape(ell(Math.cos(a) * 44 * r(), 1 + Math.sin(a) * 20 * r(), 9, 6, a), '#f07a8a', 1.8, { raw: 1, ink: '#8e1f33' }) : p.shape(ell(Math.cos(a) * 46 * (.3 + r() * .7), Math.sin(a) * 22 * (.3 + r() * .7), 9, 7), '#8f6bb8', 1.8, { raw: 1, ink: '#3c2458' }); } }
function toastArt(p, st) { p.g.globalAlpha = .18; p.shape(ell(4, 18, 96, 42), C.sumi, 0, { raw: 1 }); p.g.globalAlpha = 1; layFlat(p, () => { loaf(p, st.k ?? 1, st.burn || 0); (st.spread || []).forEach(([c, L]) => spreadOn(p, c, L)); }); }
const toastDish = x => (p, st) => { plate(p); toastArt(p, st || { spread: [[SPREADS[x], null]] }); if (!st) x === 'バター' ? butterPat(p, 2, -8, 1.15) : jamBits(p, x); };
function ramenTops(p, has) {
  if (has('チャーシュー')) [[-46, -24, -.2], [-30, -8, .2]].forEach(([x, y, a]) => put(p.g, bitSprite('チャーシュー', 110), x, y, 52, a)); if (has('たまご')) put(p.g, bitSprite('たまご', 110), 44, -18, 47, -.15);
  if (has('ねぎ')) [[2, -36], [16, -30], [-6, -26], [8, -20], [22, -38], [-2, -14], [16, -8]].forEach(([x, y], i) => put(p.g, bitSprite('ねぎ', 60), x, y, 17, i));
}
const curryPool = (p, c = '#a65a20') => { p.shape([[-22, -34], [28, -37], [80, -22], [87, 6], [66, 27], [14, 34], [-28, 29], [-14, 4]], c, 2.8); gleam(p, [[24, -30], [52, -25], [70, -14]], 4, .5, mix(c, '#ffffff', .5)); };
const riceHalf = (p, c) => riceSide(p, [[-88, 6], [-82, -20], [-52, -38], [-18, -33], [-5, -8], [-16, 16], [-46, 27], [-78, 21]], 26, c);
const DISHES = {
  toast: toastDish('バター'), toast_strawberry: toastDish('いちごジャム'), toast_blueberry: toastDish('ブルーベリージャム'),
  onigiri(p, st) { const s = st || { k: 1, nori: 1, salt: strew(0, -26, 34, 34, 15, false) }; plate(p); p.at(0, 4, 1, 0, () => { riceBall(p, s.k ?? 0, s.press || 0); grains(p, s.salt || []); if (s.nori) noriWrap(p, s.nori); }); },
  medamayaki(p, st) { const s = st || { soy: 1 }; plate(p); friedEgg(p, s.k ?? 1, s.burn || 0); if (s.soy) puddle(p, 40, 9, 23 * s.soy, 10 * s.soy, '#5a2f1c', .9); if (s.soy > .6) p.shape(ell(-44, 14, 5, 3), '#5a2f1c', 0, { raw: 1 }); },
  medamayaki_shio(p, st) { const s = st || { grains: strew(0, 0, 50, 24, 30, true) }; plate(p); friedEgg(p, s.k ?? 1, s.burn || 0); grains(p, s.grains || []); },
  misoshiru(p) {
    wanBody(p, 'cup'); pool(p, '#c98f4c', 1, 'cup'); const [x, y] = RIM; p.clip(ell(x, y, 91, 44), () => { p.g.globalAlpha = .5; [[-40, -30, 34, 12], [36, 6, 40, 13], [-20, 14, 30, 9]].forEach(([a, b, c, d]) => p.shape(ell(a, b, c, d), '#e0b176', 0, { raw: 1, off: 0 })); p.g.globalAlpha = 1; });
    [[-46, -20, .1], [-12, -34, -.1], [30, -28, .2], [54, -8, -.1], [8, -4, .15], [-28, 6, 0]].forEach(([a, b, r]) => put(p.g, bitSprite('とうふ', 90), a, b, 36, r)); [[-24, -20], [10, -20], [46, -28], [28, 4], [-52, 0], [-4, 14], [62, -22], [-66, -12]].forEach(([a, b], i) => put(p.g, bitSprite('ねぎ', 60), a, b, 17, i));
  },
  pancake(p, st) {
    const o = st || { syrup: 1, butter: 1 }, k = o.k ?? 1, b = o.burn || 0, s = o.syrup || 0; plate(p); [[0, 14, 1], [-2, -4, .98], [2, -22, .96]].forEach(([x, y, z]) => p.at(x, y, z, 0, () => cakeDisc(p, k, b)));
    if (s > .05) { puddle(p, 2, -22, 52 * Math.min(1.15, s), 24 * Math.min(1.1, s), '#c06a22', .9); if (s > .72) [[-44, -14, 26], [40, -10, 32]].forEach(([x, y, h]) => { const u = Math.min(1, (s - .72) * 4); p.shape([[x - 7, y - 4], [x + 7, y - 2], [x + 6, y + h * u], [x, y + h * u + 6], [x - 6, y + h * u]], '#c06a22', 2); }); } if (o.butter) butterPat(p, 2, -30, 1.1);
  },
  omurice(p, st) {
    const s = st || { paths: [WAVE.map(([x, y]) => [x * 1.1, y - 6])] }; plate(p); p.shape([[-70, 20], [-40, 30], [0, 34], [40, 31], [70, 21], [62, 36], [20, 44], [-22, 44], [-60, 36]], '#e07f3a', 2.4); for (let i = 0; i < 18; i++) { const x = -58 + i * 6.9; p.shape(ell(x, 36 - Math.abs(x) * .1 + (i % 3) * 2, 3.8, 2.2, i), i % 2 ? '#f0a866' : '#c9622a', .9, { raw: 1, off: 0 }); }
    p.at(0, -4, 1, 0, () => omelet(p, s.k ?? 1, s.burn || 0)); sauceLine(p, s.paths || [], '#d8332e', 8);
  },
  hamburg(p, st) { const s = st || {}; plate(p); p.at(0, 2, 1, 0, () => patty(p, s.k ?? 1, s.burn || 0)); if (st) sauceLine(p, s.paths || [], DEMI, 10); else { p.shape([[-52, -4], [-40, -24], [-8, -30], [24, -27], [52, -14], [50, 4], [34, 6], [30, 20], [20, 8], [-8, 12], [-14, 26], [-24, 12], [-42, 12]], '#5f2f18', 2.4); gleam(p, [[-36, -10], [-22, -20], [-2, -22]], 4.4, .7, '#d99a6a'); } },
  curry(p, st) { plate(p); curryPool(p); [['じゃがいも', 18, -18, 34], ['にんじん', 52, -14, 31], ['おにく', 34, 6, 35], ['じゃがいも', 64, 6, 32], ['おにく', 6, 14, 31], ['にんじん', 40, 20, 28], ['たまねぎ', 26, -2, 26], ['たまねぎ', 56, 18, 24]].forEach(([k, x, y, w], i) => put(p.g, bitSprite(k, 90), x, y, w, i * .8)); if (!st || st.rice) riceHalf(p); },
  ramen(p, st) {
    const s = st || { soup: 1, tops: ['チャーシュー', 'たまご', 'ねぎ'] }, [x, y, rx, ry] = RIM, f = s.soup || 0; wanBody(p, 'men'); pool(p, f ? '#dca04a' : null, f); p.g.globalAlpha = .96; noodles(p, x, y + 9 - 7 * Math.min(1, f), rx * (.66 + .1 * Math.min(1, f)), ry * (.6 + .1 * Math.min(1, f))); p.g.globalAlpha = 1; if (f > .8) p.clip(ell(x, y, rx, ry), () => { for (let i = 0; i < 9; i++) p.line(ell(x + Math.cos(i * 2.4) * rx * .84, y + Math.sin(i * 2.4) * ry * .82, 5 + i % 3, 3), 1.4, true, '#f4d38c'); }); ramenTops(p, k => (s.tops || []).includes(k));
  },
};

/* ---- 自作メニュー：うつわ・材料・つくりかたから 絵を 組み立てる ---- */
const SPOTS = [[0, 0], [-30, 6], [30, 6], [-15, -14], [15, -14], [-48, -4], [48, -4], [0, 19], [-26, 21], [26, 21], [-62, 10], [62, 10]], RINGS = [[-56, 8], [56, 8], [-36, 23], [36, 23], [-66, -8], [66, -8], [0, 28], [-74, 12], [74, 12]], FORM_AT = [[[0, 0]], [[-34, 0], [34, 0]], [[-46, 6], [0, -9], [46, 6]]];
const AREA = { flat: [0, 0, 1, 1, 1], mound: [0, -14, .95, .8, .95], curry: [34, -4, .52, .8, .8], bowl: [0, -14, .95, .8, .9], glass: [0, -72, .52, .42, .6] };
/* やきおにぎりの こげめ */
const yakime = (p, k, burn = 0) => { const c = toast3('#f3e2bb', '#c9853c', '#2e1a12', k, burn), g = p.g; g.globalAlpha = .55 * step01(k * 1.2) + .4 * burn; p.shape([[-34, 12], [-22, -26], [0, -46], [22, -26], [34, 12], [0, 20]], c, 0, { raw: 0, off: 0 }); g.globalAlpha = step01((k - .3) / .5); [[-26, 6, -8, -30], [-6, 14, 12, -30], [14, 12, 26, -8]].forEach(a => p.stroke([[a[0], a[1]], [a[2], a[3]]], 6, mix('#7a3f17', '#1c0e08', burn))); g.globalAlpha = 1; };
function lump(p, c, k = 1) { const Q = Array.from({ length: 12 }, (_, i) => { const a = i / 12 * TAU, r = 22 * (1 + (1 - k) * .3 * Math.sin(i * 2.7)); return [Math.cos(a) * r, Math.sin(a) * r * .9]; }); p.shape(Q, c, 2.6); gleam(p, [[-11, -3], [-7, -12]], 4, .7); }
const FORM = {
  egg: p => p.at(0, 0, .72, 0, () => friedEgg(p)), patty: p => p.at(0, 0, .78, 0, () => patty(p)), pancake: p => [[0, 6], [0, -8]].forEach(([x, y]) => p.at(x, y, .74, 0, () => cakeDisc(p))), onigiri: (nori, yaki) => p => p.at(0, 0, .62, 0, () => { riceBall(p); if (yaki) yakime(p, 1); if (nori) noriWrap(p); }),
  balls: (c, yaki) => p => [[0, -17], [-22, 8], [22, 8]].forEach(([x, y]) => p.at(x, y, .92, 0, () => lump(p, yaki ? mix(c, '#7a4020', .45) : c))), bread: (L, k) => p => p.at(0, 0, .72, 0, () => toastArt(p, { k: k ? 1 : .1, spread: L.map(x => [SPREADS[x], null]) })),
};
/* o.pour = { x, f }：いま かけている もの、o.grains：ふった つぶ */
function composeArt(p, c, o = {}) {
  if (!c.ings.length) { c.vessel === 'plate' ? plate(p) : c.vessel === 'bowl' ? (wanBody(p, 'ao'), pool(p, null, 1, 'ao')) : (glassBack(p), glassFront(p)); return { spot: [0, 0, 56, 22], pour: [0, -4, 46, 20] }; }
  const V = c.vessel, ings = c.ings, of = v => c.plan.filter(q => q.v === v).map(q => q.x), has = v => c.plan.some(q => q.v === v), solids = ings.filter(isSolid), nig = of('nigiru'), yak = of('yaku'), kir = of('kiru'), kak = of('kakeru').filter(x => !o.pour || x !== o.pour.x), used = new Set(), grilled = new Set(), forms = [];
  if (ings.includes('しょくパン')) { const L = of('nuru'); used.add('しょくパン'); L.forEach(x => used.add(x)); forms.push(FORM.bread(L, yak.includes('しょくパン'))); }
  nig.forEach(x => { if (used.has(x)) return; used.add(x); if (x === 'ごはん') { const n = ings.includes('のり'); if (n) used.add('のり'); forms.push(FORM.onigiri(n, yak.includes(x))); } else forms.push(FORM.balls(x === 'こむぎこ' ? '#efe2c6' : ING_COLOR[x], yak.includes(x))); });
  yak.forEach(x => { if (used.has(x)) return; const f = { 'たまご': FORM.egg, 'ひきにく': FORM.patty, 'こむぎこ': FORM.pancake }[x]; if (f) { used.add(x); forms.push(f); } else grilled.add(x); });
  const rice = solids.includes('ごはん') && !used.has('ごはん'), noodle = solids.includes('めん') && V !== 'glass'; if (rice) used.add('ごはん'); if (noodle) used.add('めん'); if (forms.length && has('mazeru')) ['たまご', 'たまねぎ', 'ひきにく', 'じゃがいも'].forEach(x => used.add(x));
  const riceC = grilled.has('ごはん') ? '#f0cb7c' : C.shiro, nooC = grilled.has('めん') ? '#c98d48' : '#f6d98a', shk = kak.filter(x => SHAKERS.includes(x)), pourIn = V === 'plate' ? [] : kak.filter(x => BROTHS.includes(x)), drz = kak.filter(x => !pourIn.includes(x) && !shk.includes(x)), now = o.pour, inNow = now && V !== 'plate' && BROTHS.includes(now.x);
  const wet = ings.filter(x => (!now || x !== now.x) && ((LIQUIDS.includes(x) && !drz.includes(x)) || x === 'みそ' || x === 'カレールウ')), wetC = wet.length ? mixAll(wet.map(x => ING_COLOR[x])) : null;
  const lists = solids.filter(x => !used.has(x) && BIT[x]).map(x => Array(kir.includes(x) ? 3 : V === 'glass' ? 1 : 2).fill(x)), bits = []; for (let i = 0; i < 3; i++) lists.forEach(l => { if (l[i]) bits.push(l[i]); });
  let area = AREA.flat, dz = [0, -4, 96], pl = [0, -4, 46, 20];
  if (V === 'plate') {
    plate(p); if (rice && has('niru')) { curryPool(p, wetC || '#d9a75e'); riceHalf(p, riceC); area = AREA.curry; dz = [36, -6, 62]; pl = [36, -4, 30, 15]; } else if (rice) { riceSide(p, [[-76, 12], [-64, -16], [-32, -36], [4, -41], [40, -34], [68, -14], [77, 12], [46, 27], [0, 32], [-46, 27]], 34, riceC); area = AREA.mound; dz = [0, -18, 92]; pl = [0, -14, 44, 17]; }
    else if (noodle) { noodles(p, 0, -4, 78, 37, nooC); area = AREA.mound; dz = [0, -12, 92]; pl = [0, -10, 44, 17]; } else if (has('niru')) { p.shape([[-78, 4], [-60, -24], [-20, -32], [26, -31], [64, -20], [79, 4], [58, 24], [6, 31], [-50, 26]], wetC || '#ddbb82', 2.8); gleam(p, [[-54, -6], [-42, -18], [-20, -24]], 4.4, .6); area = [0, -4, .9, .85, .95]; }
    else if (has('mazeru') && !forms.length) { p.shape([[-70, 12], [-60, -12], [-34, -28], [-2, -38], [30, -30], [56, -18], [71, 8], [48, 26], [0, 31], [-46, 27]], mixAll(ings.map(x => ING_COLOR[x]), .3), 2.8); area = AREA.mound; }
  } else if (V === 'bowl') {
    area = AREA.bowl; dz = [0, -14, 92]; pl = [0, -12, 46, 19]; const soup = wetC || (has('niru') ? '#e8cd93' : null); wanBody(p, 'ao'); if (inNow) pool(p, ING_COLOR[now.x], now.f, 'ao'); else if (soup) pool(p, soup, 1, 'ao'); else if (rice) pool(p, '#e9dfc6', 1, 'ao'); else pool(p, mixAll((solids.length ? solids : ings.length ? ings : ['ごはん']).map(x => ING_COLOR[x]), .45), 1, 'ao');
    if (rice && !soup && !inNow) riceSide(p, ell(0, -15, 84, 39), 40, riceC); else if (rice) riceSide(p, ell(0, -14, 52, 24), 20, riceC); if (noodle) noodles(p, 0, -12, 68, 31, nooC);
  } else {
    area = AREA.glass; dz = [0, -70, 74]; pl = [0, -70, 44, 9]; glassBack(p); const L = has('mazeru') ? [mixAll(ings.map(x => ING_COLOR[x]), .12)] : wet.map(x => ING_COLOR[x]).concat(solids.filter(x => !used.has(x)).map(x => mix(ING_COLOR[x], '#ffffff', .3))).slice(0, 4); if (L.length) glassFill(p, L);
  }
  const [ax, ay, sx, sy, ps] = area, at = ([x, y]) => [ax + x * sx, ay + y * sy]; if (V === 'glass') drz.forEach((x, i) => sauceLine(p, [zig(dz[0], dz[1] + i * 7, dz[2])], ING_COLOR[x], 7));
  forms.slice(0, 3).forEach((f, i) => { const [x, y] = at(FORM_AT[Math.min(forms.length, 3) - 1][i]), z = V === 'glass' ? .52 : V === 'bowl' ? .8 : forms.length > 1 ? .8 : 1.1; p.at(x, y, z, 0, () => f(p)); });
  const where = (forms.length ? RINGS : SPOTS).slice(0, V === 'glass' ? 5 : 12), P = bits.slice(0, where.length).map((x, i) => ({ x, p: at(where[i]), r: V === 'glass' ? 0 : ((i * 53) % 50 - 25) / 57 })).sort((a, b) => a.p[1] - b.p[1]), z = 38 * ps * (V === 'glass' ? 1.5 : P.length <= 4 ? 1.2 : P.length <= 7 ? 1.05 : .92);
  P.forEach(b => put(p.g, grilled.has(b.x) ? grillSprite(b.x) : bitSprite(b.x, 90), b.p[0], b.p[1], z, b.r)); if (V !== 'glass') drz.forEach((x, i) => sauceLine(p, [zig(dz[0], dz[1] + i * 11, dz[2])], ING_COLOR[x], 7));
  if (now && !inNow) puddle(p, pl[0], pl[1], pl[2] * now.f, pl[3] * now.f, ING_COLOR[now.x], .9); else if (inNow && V === 'glass') puddle(p, 0, -70, 52 * Math.min(1, now.f), 10.5 * Math.min(1, now.f), ING_COLOR[now.x], .95);
  if (o.grains) grains(p, o.grains); else if (shk.length) grains(p, strew(ax, ay - 2, (V === 'glass' ? 40 : 54 * sx), (V === 'glass' ? 7 : 22 * sy), V === 'glass' ? 12 : 22, shk.includes('しおコショウ'))); if (V === 'glass') glassFront(p);
  return { spot: [ax, ay, V === 'glass' ? 42 : 56 * sx, V === 'glass' ? 7 : 22 * sy], pour: pl };
}
const zig = (x, y, w) => Array.from({ length: 9 }, (_, i) => [x - w / 2 + w * i / 8, y + (i % 2 ? -8 : 7)]);
/* やいた 具：こんがりした 色を かさねる */
const grillSprite = k => { const id = 'gr:' + k; let c = recall(id); if (c) return c; const s = bitSprite(k, 90); c = mk(s.width, s.height); const g = c.getContext('2d'); g.drawImage(s, 0, 0); g.globalCompositeOperation = 'source-atop'; g.globalAlpha = .38; g.fillStyle = '#8a4a1c'; g.fillRect(0, 0, c.width, c.height); c.pad = s.pad; return keep(id, c); };
