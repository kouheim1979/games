/* 絵。おもちゃ絵（江戸の子ども向けの木版刷り）ふうに、筆の線と、少しずれた色の面で描く。
   どの絵も -50〜50 の四角の中に描き、sprite() が大きさに合わせてためておく。 */
const C = { sumi:'#2a211c', ai:'#1d3a66', ai2:'#34639c', sora:'#8fb8cf', tan:'#dd4a2a', shu:'#c5361f', ki:'#f3b72f', kin:'#e3b54a', kusa:'#6e9a3c', matsu:'#3d6b45', momo:'#f2a48c', sakura:'#f7c9bf', kami:'#fbf5e6', kinari:'#efe3c8', ki2:'#b9793f', ki3:'#8a5530', murasaki:'#7d5a94', nezu:'#a9a398', shiro:'#fffdf6', hada:'#f6d3b0' };
const TAU = Math.PI * 2;
const rng = s => { let h = s >>> 0; return () => { h = h + 0x6D2B79F5 | 0; let t = Math.imul(h ^ h >>> 15, 1 | h); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; };

/* 点を通るなめらかな線を、細かい点の列にする */
function smooth(P, closed) {
  const n = P.length, o = [], at = i => closed ? P[(i + n) % n] : P[Math.max(0, Math.min(n - 1, i))];
  for (let i = 0; i < (closed ? n : n - 1); i++) {
    const a = at(i - 1), b = at(i), c = at(i + 1), d = at(i + 2), k = Math.max(2, Math.ceil(Math.hypot(c[0] - b[0], c[1] - b[1]) / 3));
    for (let j = 0; j < k; j++) {
      const t = j / k, u = t * t, v = u * t;
      o.push([0, 1].map(m => .5 * (2 * b[m] + (c[m] - a[m]) * t + (2 * a[m] - 5 * b[m] + 4 * c[m] - d[m]) * u + (3 * b[m] - a[m] - 3 * c[m] + d[m]) * v)));
    }
  }
  if (!closed) o.push(P[n - 1]);
  return o;
}
function straight(P, closed) {
  const o = [], n = P.length;
  for (let i = 0; i < (closed ? n : n - 1); i++) { const a = P[i], b = P[(i + 1) % n], k = Math.max(1, Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) / 4)); for (let j = 0; j < k; j++) o.push([a[0] + (b[0] - a[0]) * j / k, a[1] + (b[1] - a[1]) * j / k]); }
  if (!closed) o.push(P[n - 1]);
  return o;
}
const ell = (x, y, rx, ry = rx, rot = 0, a0 = 0, a1 = TAU) => { const k = Math.max(Math.abs(a1 - a0) > 3 ? 16 : 8, Math.ceil((rx + ry) * Math.abs(a1 - a0) / 5)), o = [], c = Math.cos(rot), s = Math.sin(rot), full = Math.abs(a1 - a0) > 6.28; for (let i = 0; i < k + (full ? 0 : 1); i++) { const t = a0 + (a1 - a0) * i / k, u = Math.cos(t) * rx, v = Math.sin(t) * ry; o.push([x + u * c - v * s, y + u * s + v * c]); } return o; };
const box = (x, y, w, h, r = 4) => { const q = (cx, cy, a) => ell(cx, cy, r, r, 0, a, a + Math.PI / 2); return [].concat(q(x + w - r, y + h - r, 0), q(x + r, y + h - r, Math.PI / 2), q(x + r, y + r, Math.PI), q(x + w - r, y + r, Math.PI * 1.5)); };
const move = (Q, x, y, s = 1, rot = 0) => { const c = Math.cos(rot) * s, k = Math.sin(rot) * s; return Q.map(([a, b]) => [x + a * c - b * k, y + a * k + b * c]); };

class Pen {
  constructor(g, seed = 7) { this.g = g; this.r = rng(seed); this.off = 1.3; }
  path(Q) { const g = this.g; g.beginPath(); Q.forEach(([x, y], i) => i ? g.lineTo(x, y) : g.moveTo(x, y)); g.closePath(); }
  /* 色の面。版が少しずれたように、線からわずかに外す */
  fill(Q, c, off = this.off) { const g = this.g; this.path(Q.map(([x, y]) => [x + off, y + off * .8])); g.fillStyle = Array.isArray(c) ? this.fade(...c) : c; g.fill(); }
  /* ぼかし：上から下へ色をうつす */
  fade(y0, c0, y1, c1) { const q = this.g.createLinearGradient(0, y0, 0, y1); q.addColorStop(0, c0); q.addColorStop(1, c1); return q; }
  /* 筆の線。太さがゆれて、終わりで細くぬける */
  line(Q, w = 2.6, closed = false, c = C.sumi) {
    const n = Q.length; if (n < 2) return; const g = this.g, p = this.r() * 9, q = this.r() * 9, L = [], R = [], N = closed ? n + 2 : n;
    let len = 0;
    for (let i = 0; i < N; i++) {
      const a = Q[closed ? (i - 1 + n) % n : Math.max(0, i - 1)], b = Q[closed ? (i + 1) % n : Math.min(n - 1, i + 1)], m = Q[i % n], dx = b[0] - a[0], dy = b[1] - a[1], d = Math.hypot(dx, dy) || 1, t = i / (N - 1);
      len += d / 2;
      let k = .8 + .2 * Math.sin(len * .05 + p) + .12 * Math.sin(len * .17 + q);
      if (!closed) k *= Math.min(1, .5 + t * 5) * Math.min(1, .2 + (1 - t) * 3.4); else k *= t > .94 ? .55 : 1;
      const h = w * k / 2; L.push([m[0] - dy / d * h, m[1] + dx / d * h]); R.unshift([m[0] + dy / d * h, m[1] - dx / d * h]);
    }
    this.path(L.concat(R)); g.fillStyle = c; g.fill();
  }
  shape(P, c, w = 2.6, o = {}) { const Q = o.raw ? P : smooth(P, true); if (c) this.fill(Q, c, o.off); if (w) this.line(Q, w, true, o.ink); return Q; }
  stroke(P, w = 2.2, c = C.sumi) { this.line(smooth(P, false), w, false, c); }
  dot(x, y, r, c = C.sumi) { this.g.beginPath(); this.g.ellipse(x, y, r, r, 0, 0, TAU); this.g.fillStyle = c; this.g.fill(); }
  clip(Q, f) { const g = this.g; g.save(); this.path(Q); g.clip(); f(); g.restore(); }
  at(x, y, s, rot, f) { const g = this.g; g.save(); g.translate(x, y); if (rot) g.rotate(rot); if (s !== 1) g.scale(s, s); f(this); g.restore(); }
}

/* ---- 材料 ---- */
const leaf = (p, x, y, s, rot, c = C.kusa) => p.at(x, y, s, rot, () => { p.shape([[0, 0], [7, -9], [6, -20], [0, -29], [-6, -20], [-7, -9]], c, 2.2); p.stroke([[0, -2], [0, -22]], 1.4); });
const jug = (p, c, mark) => {
  p.shape([[27, -14], [42, -12], [43, 10], [26, 18]], null, 5); p.shape([[-26, -30], [28, -30], [24, 6], [30, 38], [0, 43], [-30, 38], [-24, 6]], '#eef6f6', 2.8);
  p.clip(smooth([[-26, -30], [28, -30], [24, 6], [30, 38], [0, 43], [-30, 38], [-24, 6]], true), () => { p.fill(box(-40, -14, 80, 70, 2), c, 0); p.line(straight([[-30, -14], [30, -14]]), 1.8); });
  p.shape(ell(0, -31, 28, 7), '#ffffff', 2.4, { raw: 1 }); p.stroke([[-28, -31], [-36, -37]], 3.4); p.g.globalAlpha = .55; p.stroke([[-19, -6], [-17, 12], [-20, 28]], 3.4, '#fff'); p.g.globalAlpha = 1; mark && mark();
};
const pot = (p, c, top, mark) => { p.shape([[-28, -8], [28, -8], [33, 14], [22, 40], [-22, 40], [-33, 14]], c, 2.8); top(); mark && mark(); };
const heap = (p, c, dots) => { p.shape([[-25, -9], [-14, -24], [0, -31], [15, -23], [25, -9], [0, -3]], c, 2.2); if (dots) for (let i = 0; i < 9; i++) p.dot(-15 + p.r() * 30, -20 + p.r() * 12, 1.2, dots); p.shape(ell(0, -8, 29, 6.5), null, 2.4, { raw: 1 }); };

const ART = {
  kabocha(p) {
    p.shape([[-45, 6], [-40, -20], [-20, -34], [4, -37], [27, -32], [43, -14], [46, 8], [34, 28], [6, 37], [-24, 34], [-40, 22]], C.matsu, 3);
    p.shape([[-37, 5], [-32, -16], [-15, -27], [4, -30], [22, -25], [35, -10], [37, 8], [27, 23], [5, 30], [-20, 27], [-33, 17]], '#f29a2e', 2);
    p.shape([[-20, 2], [-10, -12], [8, -13], [20, -3], [18, 11], [2, 17], [-15, 12]], '#d9761c', 1.8);
    [[-9, 3, .5], [1, -5, -.4], [9, 4, .8], [0, 8, 0], [11, -5, .2]].forEach(([x, y, r]) => p.shape(ell(x, y, 5.4, 3, r), C.kami, 1.5, { raw: 1 }));
    p.stroke([[4, -37], [6, -45], [13, -47]], 5);
  },
  tamanegi(p) {
    const o = [[0, -44], [6, -30], [26, -18], [39, 4], [33, 27], [10, 38], [-10, 38], [-33, 27], [-39, 4], [-26, -18], [-6, -30]];
    p.shape(o, '#d9913f', 3); p.shape(o.map(([x, y]) => [x * .82, y * .8 + 3]), '#fbf3d9', 1.8);
    [.6, .4, .2].forEach(k => p.line(smooth(o.map(([x, y]) => [x * k, y * k * .9 + 8]), true), 1.7, true, '#a9b56a')); p.stroke([[-7, 39], [-10, 46]], 1.6); p.stroke([[2, 40], [2, 47]], 1.6); p.stroke([[9, 39], [13, 45]], 1.6);
  },
  corn(p) {
    p.at(0, 0, 1, .5, () => {
      const q = p.shape([[0, -46], [13, -36], [17, -8], [14, 22], [0, 34], [-14, 22], [-17, -8], [-13, -36]], C.ki, 2.6);
      p.clip(q, () => { for (let y = -44; y < 34; y += 8.5) p.line(smooth([[-20, y], [0, y + 3], [20, y]], false), 1.5, false, '#b97a14'); [-8.5, 0, 8.5].forEach(x => p.line(straight([[x, -46], [x * 1.05, 34]]), 1.4, false, '#b97a14')); });
      p.shape([[-3, 45], [-20, 34], [-27, 8], [-21, -12], [-12, 10], [-4, 26]], C.kusa, 2.4); p.shape([[3, 45], [20, 34], [28, 6], [22, -16], [12, 10], [4, 26]], '#8db04c', 2.4); p.stroke([[-6, 40], [-18, 22], [-20, 2]], 1.4); p.stroke([[6, 40], [19, 20], [21, -4]], 1.4);
    });
  },
  jagaimo(p) {
    p.shape([[-42, 4], [-34, -20], [-10, -30], [16, -28], [38, -14], [43, 8], [30, 26], [4, 32], [-26, 26]], '#d9ab66', 3);
    [[-18, -10], [8, -14], [24, 4], [-6, 12], [-26, 8], [12, 18]].forEach(([x, y]) => { p.stroke([[x - 4, y], [x, y + 2.4], [x + 4, y]], 1.9); }); p.stroke([[-30, -8], [-22, -18]], 2.4, '#f2d59f');
  },
  broccoli(p) {
    p.shape([[-10, 6], [10, 6], [13, 40], [0, 45], [-13, 40]], '#bcd07e', 2.6); p.stroke([[-9, 20], [-20, 8]], 5, '#bcd07e'); p.stroke([[9, 20], [20, 8]], 5, '#bcd07e');
    [[-24, -2, 17], [24, -2, 17], [-15, -20, 18], [15, -20, 18], [0, -8, 19]].forEach(([x, y, r], i) => { const q = []; for (let k = 0; k < 9; k++) { const a = k / 9 * TAU, u = r * (k % 2 ? 1.08 : .92); q.push([x + Math.cos(a) * u, y + Math.sin(a) * u]); } p.shape(q, i % 2 ? '#5b9440' : C.matsu, 2.3); for (let k = 0; k < 5; k++) p.dot(x - 8 + p.r() * 16, y - 8 + p.r() * 14, 1.5, '#a5c86a'); });
  },
  beet(p) {
    p.stroke([[-3, -14], [-9, -28]], 4, '#b32a5c'); p.stroke([[3, -14], [10, -28]], 4, '#b32a5c'); leaf(p, -8, -20, .95, -.5); leaf(p, 10, -20, .95, .5, '#8db04c'); leaf(p, 1, -20, 1, 0);
    p.shape([[0, -18], [22, -12], [31, 6], [22, 24], [6, 33], [2, 47], [-3, 33], [-22, 24], [-31, 6], [-22, -12]], '#a8265a', 3); p.stroke([[-19, 0], [-16, 12], [-8, 20]], 2.8, '#e079a0'); p.stroke([[12, 26], [22, 16]], 1.5);
  },
  ninjin(p) {
    p.at(0, 0, 1, .72, () => {
      leaf(p, -5, -26, .8, -.45); leaf(p, 6, -26, .8, .45, '#8db04c'); leaf(p, 0, -26, .95, 0);
      p.shape([[-13, -26], [0, -30], [13, -26], [15, -10], [9, 18], [1, 47], [-1, 47], [-9, 18], [-15, -10]], '#ee7a2b', 2.8); [[-12, -12, 4], [12, -2, -7], [-9, 8, 5], [7, 20, -5]].forEach(([x, y, w]) => p.stroke([[x, y], [x + w * 1.7, y + 1]], 1.8));
    });
  },
  cabbage(p) {
    p.shape([[-42, 6], [-36, -20], [-12, -36], [14, -36], [37, -20], [43, 6], [30, 30], [0, 38], [-30, 30]], '#a9c866', 3); p.shape([[-24, 30], [-34, 4], [-22, -20], [-2, -28], [12, -10], [12, 14], [0, 36]], '#c9dd8c', 2.2); p.shape([[2, 36], [12, 10], [10, -14], [24, -26], [38, -6], [34, 20], [20, 33]], '#bcd57a', 2.2);
    p.stroke([[-6, 34], [-12, 8], [-6, -18]], 2, '#f1f5d8'); p.stroke([[-11, 12], [-24, 2]], 1.5, '#f1f5d8'); p.stroke([[-10, 0], [-20, -10]], 1.5, '#f1f5d8'); p.stroke([[-10, 6], [4, -4]], 1.5, '#f1f5d8'); p.stroke([[19, 30], [26, 8], [24, -12]], 1.8, '#f1f5d8');
  },
  bacon(p) {
    [-17, 13].forEach((y, k) => { const w = d => [[-44, y + d], [-22, y - 6 + d], [0, y + 3 + d], [22, y - 6 + d], [44, y + 1 + d]], q = smooth([...w(-9), ...w(12).reverse()], true); p.fill(q, '#cf4a3a'); p.clip(q, () => { p.line(smooth(w(-1), false), 5, false, '#f7dfcf'); p.line(smooth(w(7), false), 3, false, '#f3c6b4'); }); p.line(q, 2.6, true); });
  },
  tomato(p) {
    p.shape([[-40, 4], [-34, -18], [-12, -28], [12, -28], [34, -18], [41, 5], [30, 28], [0, 37], [-30, 28]], '#e03c28', 3); p.stroke([[-27, 2], [-24, -11], [-14, -18]], 3.6, '#f9b3a0');
    p.shape([[0, -20], [16, -30], [12, -23], [28, -20], [10, -17], [12, -7], [0, -15], [-12, -7], [-10, -17], [-28, -20], [-12, -23], [-16, -30]], C.kusa, 2, { raw: 0 }); p.stroke([[0, -22], [3, -36]], 4.4, C.matsu);
  },
  hikiniku(p) {
    p.shape([[-44, 12], [44, 12], [36, 34], [-36, 34]], C.shiro, 2.8); const q = p.shape([[-38, 12], [-30, -8], [-12, -22], [10, -24], [30, -10], [39, 12]], '#d9645a', 2.6);
    p.clip(q, () => { for (let i = 0; i < 17; i++) { const x = -36 + p.r() * 70, y = -20 + p.r() * 30; p.stroke([[x, y], [x + 5, y - 4], [x + 10, y + 1]], 3, i % 3 ? '#b23c3a' : '#f4b8a8'); } }); p.line(straight([[-44, 12], [44, 12]]), 2.6);
  },
  sausage(p) {
    [[-6, -13, -.16, '#c4532f'], [6, 15, -.16, '#d2643a']].forEach(([x, y, r, c]) => p.at(x, y, 1, r, () => { p.shape([[-34, 2], [-26, -11], [0, -8], [26, -13], [36, -2], [28, 11], [0, 14], [-27, 12]], c, 2.8); [-14, 0, 14].forEach(k => p.stroke([[k - 4, 7], [k + 3, -4]], 2)); p.stroke([[-36, 3], [-41, 6]], 3.4); p.stroke([[36, -3], [41, -7]], 3.4); p.stroke([[-22, -5], [0, -3], [20, -7]], 1.8, '#f4a987'); }));
  },
  tori(p) {
    p.shape([[-43, 8], [-34, -14], [-10, -20], [16, -28], [38, -16], [43, 6], [28, 24], [0, 22], [-24, 31]], '#f3b3a0', 2.8); p.shape([[-43, 8], [-34, -14], [-10, -20], [16, -28], [38, -16], [30, -7], [8, -11], [-14, -3], [-28, 6]], '#f2d9a0', 2.2);
    for (let i = 0; i < 12; i++) p.dot(-28 + i * 5.3, -7 - i * .7 + (i % 2) * 4 - 4, 1.2, '#b98a45'); p.stroke([[-18, 14], [0, 8], [18, 12]], 2, '#fbe2d8'); p.stroke([[4, 0], [20, 2], [32, 0]], 2, '#fbe2d8');
  },
  buta(p) {
    [[-6, -14, '#f2a7a0'], [2, 2, '#ee9a94'], [-4, 18, '#f2a7a0']].forEach(([x, y, c]) => { const q = smooth([[-38 + x, y - 4], [-18 + x, y - 14], [6 + x, y - 9], [30 + x, y - 13], [41 + x, y], [22 + x, y + 12], [-6 + x, y + 8], [-30 + x, y + 11]], true); p.fill(q, c); p.clip(q, () => p.line(smooth([[-40 + x, y - 6], [-18 + x, y - 14], [6 + x, y - 9], [30 + x, y - 13], [44 + x, y - 2]], false), 8, false, '#fdf0e6')); p.line(q, 2.5, true); });
  },
  daikon(p) {
    p.at(2, 3, 1, .72, () => { leaf(p, -6, -27, .85, -.55); leaf(p, 7, -27, .85, .55, '#8db04c'); leaf(p, 0, -27, .95, 0); const q = p.shape([[-16, -26], [0, -30], [16, -26], [18, -4], [15, 24], [3, 45], [-3, 45], [-15, 24], [-18, -4]], C.shiro, 2.8); p.clip(q, () => p.fill(box(-24, -34, 48, 16, 3), '#cfe09a', 0)); p.line(q, 2.8, true); [[-14, 4, 8], [13, 14, -8], [-10, 24, 7]].forEach(([x, y, w]) => p.stroke([[x, y], [x + w, y + 1]], 1.5)); });
  },
  tofu(p) {
    p.shape([[-36, -12], [2, -28], [40, -14], [40, 16], [2, 34], [-36, 18]], '#f4efe0', 2.8, { raw: 1 }); p.fill([[-36, -12], [2, 4], [2, 34], [-36, 18]], '#fffdf6', .4); p.fill([[2, 4], [40, -14], [40, 16], [2, 34]], '#e6ddc6', .4); p.line(straight([[-36, -12], [2, 4], [40, -14]]), 2.4); p.line(straight([[2, 4], [2, 34]]), 2.4); p.line(straight([[-36, -12], [2, -28], [40, -14], [40, 16], [2, 34], [-36, 18]], true), 2.8, true);
  },
  ichigo(p) {
    const q = p.shape([[0, 42], [-22, 24], [-34, 0], [-28, -18], [0, -22], [28, -18], [34, 0], [22, 24]], '#e2374a', 3); [[-16, -4], [0, -8], [16, -4], [-20, 10], [-7, 6], [7, 6], [20, 10], [-9, 20], [9, 20], [0, 30]].forEach(([x, y]) => p.shape(ell(x, y, 1.6, 2.8), '#fbe29a', 0, { raw: 1, off: 0 }));
    p.shape([[0, -16], [-9, -8], [-12, -17], [-26, -14], [-18, -24], [-27, -34], [-10, -29], [0, -40], [10, -29], [27, -34], [18, -24], [26, -14], [12, -17], [9, -8]], C.kusa, 2.2);
  },
  banana(p) {
    p.shape([[-8, -42], [0, -44], [4, -34], [-2, -8], [-14, 14], [-34, 28], [-42, 22], [-28, 4], [-16, -16]], '#e9ab22', 2.7); p.shape([[-2, -42], [7, -43], [9, -34], [18, -8], [24, 10], [22, 32], [12, 38], [4, 28], [2, 4], [-3, -18]], C.ki, 2.7);
    p.stroke([[5, -30], [10, -4], [13, 24]], 1.7, '#b97a14'); p.stroke([[-8, -30], [-14, -6], [-30, 16]], 1.7, '#b97a14'); p.shape([[-8, -46], [8, -46], [8, -37], [-7, -37]], '#7a5a22', 2.2); p.dot(15, 36, 3); p.dot(-39, 25, 3);
  },
  kome(p) {
    p.shape([[-38, -4], [38, -4], [34, 34], [-34, 34]], '#d9a45c', 2.8, { raw: 1 }); p.shape([[-32, -5], [-18, -22], [2, -30], [20, -22], [33, -5]], C.shiro, 2.4); for (let i = 0; i < 16; i++) { const x = -22 + p.r() * 44, y = -20 + p.r() * 13 + Math.abs(x) * .12; p.line(ell(x, y, 3.2, 1.6, p.r() * 3), 1, true, '#b8aa8c'); }
    p.line(straight([[-38, -4], [38, -4]]), 3); p.line(straight([[-36, 10], [36, 10]]), 1.4, false, C.ki3); p.line(straight([[-35, 22], [35, 22]]), 1.4, false, C.ki3); p.line(straight([[-38, -4], [-34, 34], [34, 34], [38, -4]]), 2.8);
  },
  negi(p) {
    [-9, 8].forEach((x, k) => p.at(x, 0, 1, .55, () => { p.shape([[-6, 44], [-6, -4], [6, -4], [6, 44]], C.shiro, 2.4); p.shape([[-6, 2], [-15, -26], [-20, -46], [-8, -34], [-2, -12], [2, -14], [9, -36], [20, -47], [15, -22], [6, 2]], k ? C.kusa : '#8db04c', 2.4); p.stroke([[-3, 45], [-6, 51]], 1.4); p.stroke([[3, 45], [5, 51]], 1.4); }));
  },
  satsuma(p) {
    p.at(0, 0, 1, -.42, () => { p.shape([[-46, 4], [-32, -14], [-4, -20], [22, -17], [28, 0], [22, 17], [-4, 20], [-32, 15]], '#a83a56', 2.8); p.shape(ell(25, 0, 10, 17), '#f7d676', 2.4, { raw: 1 }); p.line(ell(25, 0, 6, 12), 1.3, true, '#c99a2e'); p.stroke([[-28, -4], [-18, -5]], 1.8); p.stroke([[-10, 8], [0, 8]], 1.8); p.stroke([[-6, -11], [4, -12]], 1.8); });
  },
  ringo(p) {
    p.shape([[0, -20], [16, -28], [36, -18], [40, 6], [26, 32], [8, 37], [0, 34], [-8, 37], [-26, 32], [-40, 6], [-36, -18], [-16, -28]], '#d8332e', 3); p.stroke([[-27, 4], [-25, -10], [-16, -17]], 3.4, '#f7a896'); p.stroke([[0, -20], [2, -32], [7, -40]], 3.6, C.ki3); leaf(p, 6, -30, .8, 1.15);
  },
  kinoko(p) {
    p.shape([[-13, 4], [13, 4], [16, 36], [0, 42], [-16, 36]], '#f6e7c6', 2.6); p.shape([[-44, 6], [-38, -18], [-14, -34], [14, -34], [38, -18], [44, 6], [22, 13], [-22, 13]], '#a9693a', 3); p.stroke([[-12, -20], [12, -8]], 4.4, '#f6e7c6'); p.stroke([[12, -22], [-10, -6]], 4.4, '#f6e7c6'); p.stroke([[-32, 8], [0, 11], [32, 8]], 1.6);
  },
  mikan(p) { p.shape([[-36, 4], [-28, -18], [0, -26], [28, -18], [36, 4], [26, 26], [0, 33], [-26, 26]], '#f08a24', 3); p.stroke([[-24, 2], [-21, -8], [-13, -15]], 3.4, '#fcd09a'); for (let i = 0; i < 9; i++) p.dot(-16 + p.r() * 34, -4 + p.r() * 26, 1.2, '#c9661a'); p.shape(ell(0, -22, 5, 3), C.kusa, 1.8, { raw: 1 }); leaf(p, 3, -24, .8, .95); },
  cocoa: p => pot(p, '#a5673f', () => heap(p, '#6b3f26', '#a5745a'), () => p.shape(ell(0, 17, 11, 6.5, -.5), '#5a3420', 1.8, { raw: 1 }) && p.stroke([[-8, 21], [0, 17], [8, 13]], 1.6, '#c99a78')),
  shinamon(p) { p.shape([[-20, -10], [20, -10], [22, 36], [-22, 36]], '#f1e2cd', 2.8); p.fill(box(-19, 2, 39, 32, 3), '#a5673f', 0); p.shape([[-23, -34], [23, -34], [21, -10], [-21, -10]], '#8a5530', 2.8); [[-9, -25], [0, -25], [9, -25], [-5, -18], [5, -18]].forEach(([x, y]) => p.dot(x, y, 2, C.kami)); p.shape(box(-14, 10, 28, 14, 2), C.kami, 1.8, { raw: 1 }); p.stroke([[-8, 17], [8, 17]], 2, '#a5673f'); },
  mizu: p => jug(p, '#9fcbe0', () => p.shape([[0, 0], [7, 12], [0, 20], [-7, 12]], '#4f93bb', 1.8)),
  gyunyu: p => jug(p, '#fffaf0', () => { p.shape([[-14, 4], [-5, 0], [-3, 9], [-12, 12]], C.sumi, 0); p.shape([[6, 12], [15, 9], [16, 20], [7, 22]], C.sumi, 0); p.shape([[-8, 22], [0, 20], [1, 28], [-7, 28]], C.sumi, 0); }),
  tomatoj: p => jug(p, '#df452f', () => { p.shape(ell(0, 13, 10, 8.5), '#f7a896', 1.8, { raw: 1 }); p.stroke([[-5, 5], [0, 8], [5, 5]], 2.4, C.matsu); }),
  butter(p) { p.shape([[-44, 16], [44, 16], [34, 30], [-34, 30]], C.shiro, 2.6); p.shape([[-32, -4], [-20, -20], [30, -20], [30, 4], [20, 17], [-32, 17]], '#f7cf4a', 2.8, { raw: 1 }); p.fill([[-32, -4], [20, -4], [30, -20], [-20, -20]], '#fde68c', .4); p.line(straight([[-32, -4], [20, -4], [30, -20]]), 2.2); p.line(straight([[20, -4], [20, 17]]), 2.2); [-14, 3].forEach(x => p.line(straight([[x, -4], [x, 17]]), 1.2)); },
  consomme(p) { p.shape([[-26, -14], [2, -26], [28, -14], [28, 14], [2, 28], [-26, 16]], '#d59a4a', 2.8, { raw: 1 }); p.fill([[-26, -14], [2, -2], [28, -14], [2, -26]], '#f0c47c', .4); p.line(straight([[-26, -14], [2, -2], [28, -14]]), 2.2); p.line(straight([[2, -2], [2, 28]]), 2.2); for (let i = 0; i < 9; i++) p.dot(-20 + p.r() * 42, -4 + p.r() * 18, 1.3, '#8d5a22'); },
  miso(p) { p.shape([[-34, -12], [34, -12], [28, 34], [-28, 34]], '#e0b06a', 2.8); p.shape([[-31, -12], [-16, -26], [2, -30], [22, -24], [31, -12], [0, -5]], '#a5652f', 2.4); p.stroke([[-14, -18], [2, -22], [14, -16]], 2, '#d39a5c'); p.shape(ell(0, -11, 34, 6.5), null, 2.4, { raw: 1 }); [4, 20].forEach(y => p.line(smooth([[-33 + y * .13, y], [0, y + 5], [33 - y * .13, y]], false), 3, false, C.ki3)); },
  curry: p => pot(p, '#c98b32', () => heap(p, '#d99a1f', '#8a5a14'), () => p.shape(box(-15, 6, 30, 20, 3), C.kami, 1.8, { raw: 1 }) && p.stroke([[-8, 18], [0, 11], [8, 18]], 2.6, C.tan)),
  sato: p => pot(p, C.ai2, () => heap(p, C.shiro, '#cfc7b4'), () => [-14, 0, 14].forEach(x => p.shape(ell(x, 17, 5, 5), '#dfeaf2', 0, { raw: 1 }))),
  shoyu(p) { p.shape([[-9, -26], [9, -26], [12, -12], [25, 4], [25, 38], [-25, 38], [-25, 4], [-12, -12]], '#5a2f1c', 2.8); p.shape([[-11, -38], [11, -38], [10, -25], [-10, -25]], C.tan, 2.4); p.shape(box(-16, 8, 32, 20, 3), C.kami, 1.8, { raw: 1 }); p.shape([[0, 11], [6, 20], [0, 25], [-6, 20]], '#5a2f1c', 0); },
  cream(p) { p.shape([[-26, -14], [-34, -20], [-16, -24], [22, -22], [26, 6], [18, 32], [-14, 32], [-24, 6]], C.shiro, 2.8); p.stroke([[24, -14], [40, -10], [38, 10], [22, 12]], 4); p.shape(ell(0, -21, 24, 6), '#fff', 2, { raw: 1 }); p.stroke([[-12, 6], [-4, 0], [4, 8], [12, 2]], 2.4, C.ai2); p.stroke([[-10, 17], [-2, 11], [6, 19], [13, 13]], 2.4, C.ai2); },
  parsley(p) { p.stroke([[0, 42], [0, 6]], 3.6, C.matsu); p.stroke([[0, 24], [-15, 8]], 2.8, C.matsu); p.stroke([[0, 24], [15, 8]], 2.8, C.matsu); [[-19, -2], [19, -2], [0, -16], [-9, 6], [9, 6]].forEach(([x, y], i) => { const q = []; for (let k = 0; k < 10; k++) { const a = k / 10 * TAU, u = k % 2 ? 15 : 10; q.push([x + Math.cos(a) * u, y + Math.sin(a) * u]); } p.shape(q, i % 2 ? '#7fae45' : C.kusa, 2.1); }); },
  konachi(p) { p.shape([[-21, -10], [21, -10], [24, 36], [-24, 36]], '#e3f0f0', 2.8); p.fill(box(-20, 6, 41, 27, 3), '#fbe7a6', 0); p.shape([[-24, -34], [24, -34], [22, -10], [-22, -10]], C.kusa, 2.8); [[-10, -25], [0, -25], [10, -25], [-5, -18], [5, -18]].forEach(([x, y]) => p.dot(x, y, 2)); for (let i = 0; i < 12; i++) p.dot(-17 + p.r() * 34, 10 + p.r() * 20, 1.6, '#d9a93a'); },
  cheese(p) { p.shape([[-34, -26], [30, -32], [36, 28], [-29, 33]], '#ffcf45', 2.8, { raw: 1 }); [[-12, -10, 6], [14, 4, 7.5], [-8, 16, 4.5], [18, -18, 3.6]].forEach(([x, y, r]) => p.shape(ell(x, y, r, r * .85), '#eba92a', 1.6, { raw: 1 })); },
  tamago(p) { p.shape([[0, -40], [20, -22], [30, 6], [20, 30], [0, 37], [-20, 30], [-30, 6], [-20, -22]], '#fbeedd', 3); p.stroke([[-17, 4], [-15, -10], [-7, -22]], 3.4, '#fff'); },
  ume(p) { p.shape([[-34, 2], [-26, -22], [0, -31], [26, -22], [34, 2], [22, 26], [0, 32], [-22, 26]], '#cf3434', 3); p.stroke([[-2, -29], [-6, -8], [-2, 14]], 2.2); p.stroke([[-22, -8], [-14, 6], [-18, 18]], 1.8, '#8d1d22'); p.stroke([[14, -14], [20, 2], [14, 16]], 1.8, '#8d1d22'); p.stroke([[-24, 0], [-20, -12]], 2.8, '#f3a595'); },
  konegi(p) { p.shape([[-36, 2], [36, 2], [24, 32], [-24, 32]], C.ai2, 2.8); [[-18, -5], [0, -10], [17, -5], [-9, -17], [9, -18], [-26, 0], [26, 0], [0, 0]].forEach(([x, y], i) => { p.shape(ell(x, y, 8, 6.4), i % 2 ? '#8cc04f' : '#6ba63a', 2, { raw: 1 }); p.shape(ell(x, y, 3.4, 2.6), '#e9f5cf', 1, { raw: 1, off: 0 }); }); p.shape([[-36, 3], [36, 3], [24, 32], [-24, 32]], C.ai2, 2.8); },
  mochi(p) { p.shape(box(-31, -24, 62, 50, 11), C.shiro, 3, { raw: 1 }); p.stroke([[-20, -12], [18, -14]], 4, '#c98a48'); p.stroke([[-20, 1], [19, 0]], 4, '#a8692f'); p.stroke([[-18, 14], [17, 14]], 4, '#c98a48'); },
  tane(p) { [[-14, -14, .4], [12, -10, -.5], [-4, 8, 1.2], [18, 16, .2], [-22, 16, -.3]].forEach(([x, y, r]) => p.shape(ell(x, y, 12, 6.6, r), '#8fae57', 2.2, { raw: 1 })); },
};

/* ---- 顔。mood：normal / happy / wait / wow ---- */
function face(p, mood, o = {}) {
  const e = o.e || 13, y = o.y || 0, ink = o.ink || C.sumi, s = o.s || 1;
  if (o.cheek) { p.g.globalAlpha = .75; p.shape(ell(-e - 9 * s, y + 10 * s, 7 * s, 4.5 * s), o.cheek, 0, { raw: 1 }); p.shape(ell(e + 9 * s, y + 10 * s, 7 * s, 4.5 * s), o.cheek, 0, { raw: 1 }); p.g.globalAlpha = 1; }
  [-1, 1].forEach(k => {
    const x = e * k;
    if (mood === 'happy') p.stroke([[x - 6 * s, y + 2 * s], [x, y - 5 * s], [x + 6 * s, y + 2 * s]], 3 * s, ink);
    else if (mood === 'wait') { p.stroke([[x - 5 * s, y], [x + 5 * s, y]], 3 * s, ink); p.stroke([[x - 6 * s * k * -1, y - 11 * s], [x + 6 * s * k * -1 * .2, y - 8 * s]], 2.4 * s, ink); }
    else { const r = (mood === 'wow' ? 5.4 : 4.2) * s; p.shape(ell(x, y, r, r * 1.2), ink, 0, { raw: 1, off: 0 }); p.dot(x + 1.4 * s, y - 1.8 * s, 1.5 * s, '#fff'); }
  });
  const m = y + (o.my || 13) * s;
  if (o.mouth === false) return;
  if (mood === 'happy') { p.shape([[-7 * s, m - 3 * s], [7 * s, m - 3 * s], [4 * s, m + 6 * s], [-4 * s, m + 6 * s]], '#c13f35', 2.2 * s); }
  else if (mood === 'wait') p.stroke([[-6 * s, m + 2 * s], [-2 * s, m - 1 * s], [2 * s, m + 2 * s], [6 * s, m - 1 * s]], 2.2 * s, ink);
  else if (mood === 'wow') p.shape(ell(0, m + 2 * s, 4 * s, 5 * s), '#c13f35', 2 * s, { raw: 1 });
  else p.stroke(o.cat ? [[-7 * s, m - 2 * s], [-3.4 * s, m + 2 * s], [0, m - 2 * s], [3.4 * s, m + 2 * s], [7 * s, m - 2 * s]] : [[-5 * s, m - 1 * s], [0, m + 2 * s], [5 * s, m - 1 * s]], 2.2 * s, ink);
}
/* 着物の肩とえり */
function kimono(p, c, eri = C.kami, pat) {
  const q = smooth([[-46, 52], [-40, 30], [-20, 19], [0, 17], [20, 19], [40, 30], [46, 52], [0, 56]], true); p.fill(q, c); if (pat) p.clip(q, pat); p.line(q, 2.8, true);
  p.shape([[-13, 17], [0, 34], [13, 17], [19, 20], [2, 46], [-6, 40], [-19, 20]], eri, 2.2);
}
const dots = (p, c, r = 2.6) => () => { for (let y = 24; y < 56; y += 9) for (let x = -44 + (y % 2) * 5; x < 46; x += 11) p.dot(x, y, r, c); };
const stripes = (p, c) => () => { for (let x = -44; x < 48; x += 9) p.line(straight([[x, 16], [x, 56]]), 2, false, c); };
const waves = (p, c) => () => { for (let y = 24; y < 58; y += 9) for (let x = -46 + (y % 2) * 7; x < 50; x += 14) p.line(ell(x, y, 6, 5, 0, Math.PI, TAU), 1.8, false, c); };

const GUEST = {
  pyon(p, m) { kimono(p, C.kusa, C.kami, stripes(p, '#4f7a2c')); [[-15, -.16], [15, .22]].forEach(([x, r]) => p.at(x, -24, 1, r, () => { p.shape([[-8, 4], [-9, -22], [0, -36], [9, -22], [8, 4]], C.shiro, 2.6); p.shape([[-3.5, 0], [-4, -20], [0, -28], [4, -20], [3.5, 0]], C.momo, 0); })); p.shape([[-33, -4], [-26, -24], [0, -32], [26, -24], [33, -4], [24, 16], [0, 24], [-24, 16]], C.shiro, 2.9); p.shape([[-30, -17], [0, -24], [30, -17], [31, -10], [0, -17], [-31, -10]], C.tan, 2.2); p.stroke([[31, -13], [42, -20]], 4, C.tan); p.stroke([[31, -12], [43, -9]], 4, C.tan); p.at(0, 0, 1, 0, () => face(p, m, { y: -1, cheek: C.sakura, my: 12, cat: 1 })); p.shape([[-3, 6], [3, 6], [0, 9]], C.momo, 1.4); },
  ponkichi(p, m) { kimono(p, C.ki, C.ai, dots(p, '#d98f1c')); [[-26, -26], [26, -26]].forEach(([x, y]) => { p.shape(ell(x, y, 11, 11), '#8f6a48', 2.6, { raw: 1 }); p.shape(ell(x, y, 5, 5), '#4d3626', 0, { raw: 1 }); }); p.shape([[-37, -2], [-29, -26], [0, -34], [29, -26], [37, -2], [26, 18], [0, 25], [-26, 18]], '#a97f56', 2.9); p.shape([[-14, 6], [0, -2], [14, 6], [12, 20], [0, 24], [-12, 20]], '#f3e2c4', 0); p.shape([[-29, -2], [-16, -10], [-5, -2], [-10, 8], [-25, 9]], '#4d3626', 1.6); p.shape([[29, -2], [16, -10], [5, -2], [10, 8], [25, 9]], '#4d3626', 1.6); [-1, 1].forEach(k => p.shape(ell(15 * k, 0, 7, 7), C.shiro, 0, { raw: 1, off: 0 })); face(p, m, { e: 15, y: 0, my: 15 }); p.shape(ell(0, 8, 4.4, 3.4), C.sumi, 0, { raw: 1, off: 0 }); leaf(p, 4, -31, .8, .35); },
  konko(p, m) { kimono(p, C.murasaki, C.sakura, dots(p, '#b796c6')); [[-1], [1]].forEach(([k]) => { p.shape([[12 * k, -24], [30 * k, -44], [33 * k, -12]], '#e8893a', 2.7); p.shape([[17 * k, -24], [28 * k, -36], [29 * k, -18]], C.sumi, 0); }); p.shape([[-35, -8], [-24, -28], [0, -33], [24, -28], [35, -8], [16, 14], [0, 25], [-16, 14]], '#ee9440', 2.9); p.shape([[-34, -4], [-16, 0], [-4, 10], [0, 24], [-14, 14]], C.shiro, 0); p.shape([[34, -4], [16, 0], [4, 10], [0, 24], [14, 14]], C.shiro, 0); p.line(smooth([[-35, -8], [-24, -28], [0, -33], [24, -28], [35, -8], [16, 14], [0, 25], [-16, 14]], true), 2.9, true); face(p, m, { y: -4, e: 14, my: 21, cheek: C.momo }); p.shape(ell(0, 9, 4, 3.2), C.sumi, 0, { raw: 1, off: 0 }); p.at(-25, -24, 1, 0, () => { for (let i = 0; i < 5; i++) p.shape(ell(Math.cos(i / 5 * TAU) * 6, Math.sin(i / 5 * TAU) * 6, 4.6, 4.6), C.sakura, 1.5, { raw: 1 }); p.dot(0, 0, 3, C.ki); }); },
  kero(p, m) { kimono(p, C.ai2, C.kami, waves(p, '#a9cbe0')); [-1, 1].forEach(k => p.shape(ell(18 * k, -21, 12.5, 12), '#7fb34a', 2.7, { raw: 1 })); p.shape([[-39, 0], [-30, -16], [0, -20], [30, -16], [39, 0], [28, 17], [0, 23], [-28, 17]], '#8cbf52', 2.9); p.shape([[-26, 8], [0, 14], [26, 8], [16, 18], [0, 21], [-16, 18]], '#dbeab0', 0); [-1, 1].forEach(k => p.shape(ell(18 * k, -21, 8.5, 8.5), C.shiro, 1.8, { raw: 1 })); face(p, m, { e: 18, y: -21, mouth: false }); if (m === 'happy') p.shape([[-20, 3], [0, 8], [20, 3], [10, 17], [-10, 17]], '#c13f35', 2.4); else p.stroke(m === 'wait' ? [[-22, 9], [-8, 5], [8, 9], [22, 5]] : [[-24, 3], [0, 10], [24, 3]], 2.8); p.dot(-4, -5, 1.5); p.dot(4, -5, 1.5); p.g.globalAlpha = .7; p.shape(ell(-30, 3, 6, 4), C.momo, 0, { raw: 1 }); p.shape(ell(30, 3, 6, 4), C.momo, 0, { raw: 1 }); p.g.globalAlpha = 1; },
  mike(p, m) { kimono(p, C.tan, C.kami, () => { for (let x = -48; x < 50; x += 12) p.line(straight([[x, 14], [x, 58]]), 2, false, '#f0a088'); for (let y = 22; y < 58; y += 12) p.line(straight([[-48, y], [48, y]]), 2, false, '#f0a088'); }); [-1, 1].forEach(k => { p.shape([[10 * k, -26], [27 * k, -44], [32 * k, -14]], k < 0 ? '#ec9440' : '#4a3a32', 2.7); p.shape([[16 * k, -25], [25 * k, -35], [27 * k, -18]], C.momo, 0); }); const h = [[-35, -2], [-28, -24], [0, -31], [28, -24], [35, -2], [25, 17], [0, 23], [-25, 17]], q = smooth(h, true); p.fill(q, C.shiro); p.clip(q, () => { p.shape([[-40, -36], [-6, -36], [-10, -18], [-26, -8], [-40, -8]], '#ec9440', 0); p.shape([[10, -36], [40, -36], [40, -10], [24, -12], [12, -20]], '#4a3a32', 0); }); p.line(q, 2.9, true); face(p, m, { y: -1, cheek: C.sakura, cat: 1, my: 13 }); p.shape([[-3.4, 5], [3.4, 5], [0, 9]], C.momo, 1.4); [-1, 1].forEach(k => { p.stroke([[22 * k, 7], [38 * k, 4]], 1.5); p.stroke([[22 * k, 11], [38 * k, 13]], 1.5); }); p.shape(ell(0, 34, 6, 6), C.ki, 2, { raw: 1 }); p.stroke([[-4, 34], [4, 34]], 1.5); },
  kuma(p, m) { kimono(p, C.ai, C.kami, () => { for (let y = 26; y < 58; y += 12) p.line(straight([[-48, y], [48, y]]), 2.4, false, '#4d74a8'); }); [-1, 1].forEach(k => { p.shape(ell(27 * k, -27, 12, 12), '#7a4a2c', 2.7, { raw: 1 }); p.shape(ell(27 * k, -27, 6, 6), '#c9925c', 0, { raw: 1 }); }); p.shape([[-39, -2], [-31, -27], [0, -35], [31, -27], [39, -2], [28, 19], [0, 26], [-28, 19]], '#8a5733', 2.9); p.shape(ell(0, 10, 16, 12), '#ecd0a0', 1.8, { raw: 1 }); face(p, m, { e: 17, y: -4, my: 19, cheek: '#d98a5e' }); p.shape(ell(0, 5, 5.4, 4), C.sumi, 0, { raw: 1, off: 0 }); p.shape([[-34, -20], [0, -28], [34, -20], [34, -12], [0, -20], [-34, -12]], C.shiro, 2.2); [-18, -6, 6, 18].forEach(x => p.dot(x, -20 + Math.abs(x) * .16, 2, C.ai2)); },
  hime(p, m) { p.shape([[-34, -8], [-30, -32], [0, -44], [30, -32], [34, -8], [40, 30], [34, 54], [-34, 54], [-40, 30]], C.sumi, 2); kimono(p, '#e87b8a', C.shiro, () => { for (let i = 0; i < 9; i++) p.at(-38 + i * 10, 32 + (i % 3) * 8, .55, i, () => { for (let k = 0; k < 5; k++) p.dot(Math.cos(k / 5 * TAU) * 5, Math.sin(k / 5 * TAU) * 5, 3.6, '#fbd9d0'); p.dot(0, 0, 2.6, C.ki); }); }); p.shape([[-27, -8], [-22, -26], [0, -31], [22, -26], [27, -8], [18, 14], [0, 22], [-18, 14]], C.hada, 2.6); p.shape([[-29, -4], [-27, -28], [0, -38], [27, -28], [29, -4], [22, -14], [10, -22], [0, -16], [-10, -22], [-22, -14]], C.sumi, 1.4); face(p, m, { y: -1, e: 11, cheek: C.momo, my: 11, s: .92 }); p.stroke([[16, -34], [34, -44]], 3, C.kin); p.shape(ell(16, -34, 6, 6), C.tan, 2, { raw: 1 }); p.dot(34, -36, 2.4, C.kin); p.dot(34, -30, 2.4, C.kin); p.shape([[-30, -26], [-18, -36], [-14, -26], [-24, -20]], C.tan, 2); },
  samurai(p, m) { p.at(37, 6, 1, .42, () => { leaf(p, -4, -42, .7, -.5); leaf(p, 5, -42, .7, .5, '#8db04c'); leaf(p, 0, -43, .75, 0); p.shape([[-9, -42], [0, -46], [9, -42], [10, -10], [7, 34], [-7, 34], [-10, -10]], C.shiro, 2.5); p.stroke([[-7, -22], [0, -21]], 1.5); p.stroke([[7, -8], [0, -7]], 1.5); }); kimono(p, '#7c8a94', C.ai, stripes(p, '#5d6b76')); p.shape([[-28, -6], [-24, -26], [0, -32], [24, -26], [28, -6], [20, 16], [0, 24], [-20, 16]], C.hada, 2.7); p.shape([[-29, -2], [-29, -24], [-16, -33], [-14, -22], [-22, -8]], C.sumi, 1.4); p.shape([[29, -2], [29, -24], [16, -33], [14, -22], [22, -8]], C.sumi, 1.4); p.shape([[-5, -30], [-7, -44], [0, -50], [8, -46], [5, -30]], C.sumi, 2); p.line(straight([[-6, -36], [6, -36]]), 3.4, false, C.shiro); face(p, m, { y: -2, e: 11, my: 15, cheek: C.momo, s: .95 }); [-1, 1].forEach(k => p.stroke([[5 * k, -12], [17 * k, -14 - (m === 'wait' ? -3 : 2)]], 4.4)); [-1, 1].forEach(k => p.stroke([[1 * k, 8], [8 * k, 7], [13 * k, 11]], 2.8)); },
  hou(p, m) { p.shape([[-42, 54], [-40, 14], [-24, 0], [24, 0], [40, 14], [42, 54]], '#8d7a68', 2.8); for (let y = 24; y < 54; y += 9) for (let x = -28 + (y % 2) * 6; x < 32; x += 12) p.stroke([[x - 4, y], [x, y + 4], [x + 4, y]], 1.8, '#5b4a3c'); p.shape([[-36, -8], [-34, -40], [-20, -30], [0, -33], [20, -30], [34, -40], [36, -8], [24, 14], [0, 20], [-24, 14]], '#a18c76', 2.9); [-1, 1].forEach(k => p.shape(ell(15 * k, -8, 14, 14), '#f3e8d2', 2, { raw: 1 })); face(p, m, { e: 15, y: -8, mouth: false }); [-1, 1].forEach(k => p.line(ell(15 * k, -8, 11, 11), 2.2, true, C.kin)); p.stroke([[-4, -9], [4, -9]], 2.4, C.kin); p.shape([[-5, 0], [5, 0], [0, 11]], C.ki, 2.2); [-1, 1].forEach(k => p.stroke([[4 * k, -23], [16 * k, -27], [31 * k, -20]], 5, C.shiro)); p.shape([[-32, 16], [0, 24], [32, 16], [30, 26], [0, 34], [-30, 26]], C.tan, 2.4); if (m === 'happy') { p.stroke([[-34, 34], [-46, 24]], 4); p.stroke([[34, 34], [46, 24]], 4); } },
  chuta(p, m) { kimono(p, '#c98b3a', C.kami, () => { for (let i = 0; i < 12; i++) p.at(-40 + i * 7.4, 28 + (i % 3) * 9, .7, 0, () => p.shape([[-4, 4], [0, -4], [4, 4]], '#f6dba0', 0)); }); [-1, 1].forEach(k => { p.shape(ell(28 * k, -22, 17, 17), '#a9a398', 2.7, { raw: 1 }); p.shape(ell(28 * k, -22, 10, 10), C.sakura, 0, { raw: 1 }); }); p.shape([[-28, -4], [-20, -22], [0, -27], [20, -22], [28, -4], [14, 14], [0, 22], [-14, 14]], '#c2bcb0', 2.8); face(p, m, { y: -2, e: 11, my: 15, cheek: C.momo }); p.shape(ell(0, 7, 3.6, 3), C.tan, 1.4, { raw: 1 }); if (m !== 'wait') p.shape(box(-3, 15, 6, 5, 1), '#fff', 1.4, { raw: 1 }); [-1, 1].forEach(k => { p.stroke([[12 * k, 8], [27 * k, 5]], 1.4); p.stroke([[12 * k, 11], [27 * k, 13]], 1.4); }); },
};
/* 店主の子ども忍者。頭巾、赤いえりまき、前かけ */
function ninja(p, m = 'normal', o = {}) {
  p.shape([[-34, 56], [-30, 30], [-16, 20], [16, 20], [30, 30], [34, 56]], C.ai, 2.8); p.shape([[-17, 34], [17, 34], [20, 57], [-20, 57]], C.shiro, 2.2); p.shape([[-27, 22], [0, 30], [27, 22], [25, 13], [0, 20], [-25, 13]], C.tan, 2.4);
  p.shape([[22, 18], [40, 12], [52, 22], [40, 26], [46, 36], [30, 30]], C.tan, 2.4);
  p.shape([[-38, -4], [-32, -30], [0, -42], [32, -30], [38, -4], [26, 17], [0, 24], [-26, 17]], C.ai, 3); p.shape([[-31, -8], [-24, -17], [0, -19], [24, -17], [31, -8], [27, 6], [0, 10], [-27, 6]], C.hada, 2.2);
  p.shape([[-32, -21], [0, -29], [32, -21], [31, -15], [0, -22], [-31, -15]], C.shiro, 2); p.shape(ell(0, -25, 6.4, 6), C.kin, 2, { raw: 1 }); p.stroke([[-3, -25], [3, -25]], 1.5);
  face(p, m, { y: -4, e: 12, mouth: false }); p.g.globalAlpha = .8; [-1, 1].forEach(k => p.shape(ell(20 * k, 3, 5, 3.4), C.momo, 0, { raw: 1, off: 0 })); p.g.globalAlpha = 1; [-1, 1].forEach(k => p.stroke([[7 * k, -13], [18 * k, m === 'wait' ? -11 : -14.5]], 3));
  if (m === 'happy') p.stroke([[-8, 14], [0, 18], [8, 14]], 2, '#6d8fc0');
}
/* いたずらっ子（まっている間に、つまみぐいに来る） */
const THIEF = {
  karasu(p) { p.shape([[-26, 48], [-30, 6], [-24, -18], [0, -30], [24, -18], [30, 6], [26, 48]], '#34343f', 2.8); p.shape([[-7, -2], [0, -7], [7, -2], [14, 9], [0, 13], [-14, 9]], C.ki, 2.4); p.stroke([[-13, 6], [0, 8], [13, 6]], 1.8); [-1, 1].forEach(k => { p.shape(ell(12 * k, -11, 6, 6), '#fff', 1.6, { raw: 1 }); p.dot(12 * k - 1.5 * k, -10, 2.8); }); p.stroke([[-6, -29], [-9, -39]], 3); p.stroke([[1, -30], [2, -42]], 3); },
  nezumi(p) { [-1, 1].forEach(k => { p.shape(ell(21 * k, -20, 14, 14), '#8f877c', 2.6, { raw: 1 }); p.shape(ell(21 * k, -20, 8, 8), C.momo, 0, { raw: 1 }); }); p.shape([[-25, 48], [-28, 8], [-20, -14], [0, -21], [20, -14], [28, 8], [25, 48]], '#a29a8d', 2.8); p.shape([[-25, -3], [0, -8], [25, -3], [25, 7], [0, 4], [-25, 7]], C.kusa, 2); [-1, 1].forEach(k => { p.shape(ell(10 * k, 0, 5.5, 5), '#fff', 0, { raw: 1, off: 0 }); p.dot(10 * k + 1, 0, 2.8); }); p.shape(ell(0, 14, 4, 3.4), C.tan, 1.6, { raw: 1 }); p.shape(box(-4, 20, 8, 6, 1), '#fff', 1.6, { raw: 1 }); },
};

/* ---- ためておく ---- */
const cache = new Map();
let grain = null, held = 0, dens = 1;                     // held：ためた えの 点の数、dens：がめんの こまかさに あわせる ばいりつ
const HOLD = 2e7;
/* つかった じゅんに ならべておき、ふえすぎたら ふるい ものから すてる（スマホの メモリーを まもる） */
function recall(id) { const c = cache.get(id); if (c && c.width * c.height > 3e4) { cache.delete(id); cache.set(id, c); } return c; }
function keep(id, c) { cache.set(id, c); held += c.width * c.height; if (held > HOLD) for (const [k, o] of cache) { if (held <= HOLD * .8 || o === c) break; held -= o.width * o.height; o.width = o.height = 0; cache.delete(k); } return c; }
function mk(w, h) { const c = document.createElement('canvas'); c.width = Math.max(1, Math.round(w)); c.height = Math.max(1, Math.round(h)); return c; }
/* 刷りの色むら */
function printed(g, w, h) {
  if (!grain) { grain = mk(160, 160); const q = grain.getContext('2d'), r = rng(11); q.fillStyle = '#fff'; for (let i = 0; i < 900; i++) { q.globalAlpha = .1 + r() * .3; q.fillRect(r() * 160, r() * 160, .7 + r() * 1.5, .6 + r()); } }
  g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.globalCompositeOperation = 'source-atop'; g.globalAlpha = .5; g.fillStyle = g.createPattern(grain, 'repeat'); g.fillRect(0, 0, w, h); g.restore();
}
function sprite(key, px, draw, seed = 5, pad = 1.16) {
  px = Math.round(px * dens); const id = key + '@' + px; let c = recall(id); if (c) return c;
  const s = px * pad; c = mk(s, s); const g = c.getContext('2d'); g.translate(s / 2, s / 2); g.scale(px / 100, px / 100); draw(new Pen(g, seed)); printed(g, s, s); c.pad = pad; return keep(id, c);
}
const seedOf = k => [...k].reduce((a, c) => a * 31 + c.charCodeAt(0) | 0, 7);
const foodSprite = (k, px) => sprite('f:' + k, px, p => ART[k](p), seedOf(k));
const guestSprite = (k, m, px) => sprite('g:' + k + m, px, p => GUEST[k](p, m), seedOf(k), 1.3);
const ninjaSprite = (m, px) => sprite('n:' + m, px, p => ninja(p, m), 3, 1.3);
const thiefSprite = (k, px) => sprite('t:' + k, px, p => THIEF[k](p), 9, 1.2);
/* 中心を (x,y) に合わせて置く */
function put(g, c, x, y, w, rot = 0, sx = 1, sy = 1) { const s = w * c.pad; g.save(); g.translate(x, y); if (rot) g.rotate(rot); if (sx !== 1 || sy !== 1) g.scale(sx, sy); g.drawImage(c, -s / 2, -s / 2, s, s); g.restore(); }
