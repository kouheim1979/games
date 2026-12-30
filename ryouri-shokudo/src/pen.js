/* 絵の道具。姉妹版の「ニンジャ食堂」と同じ、筆の線と、少しずれた色の面で描く（木版刷りの絵本ふう）。
   色は、バター色・びんの緑・トマト色の、丘の町の洋食屋さんの色。どの絵も -50〜50 の四角の中に描き、sprite() が大きさに合わせてためておく。 */
const C = { sumi:'#3a2924', ai:'#2f6b58', ai2:'#3d88a8', sora:'#a9d8e6', tan:'#e4593f', shu:'#cf4431', ki:'#ffc643', kin:'#dcab46', kusa:'#78aa46', matsu:'#3f7c52', momo:'#f7a690', sakura:'#fbd2c8', kami:'#fffaf0', kinari:'#fdeecb', ki2:'#c88d52', ki3:'#8b5b3b', murasaki:'#8b6db0', nezu:'#b1a99d', shiro:'#fffefa', hada:'#fad9bb', mint:'#bfe1d0' };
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
/* 中心を (x,y) に合わせて置く */
function put(g, c, x, y, w, rot = 0, sx = 1, sy = 1) { const s = w * c.pad; g.save(); g.translate(x, y); if (rot) g.rotate(rot); if (sx !== 1 || sy !== 1) g.scale(sx, sy); g.drawImage(c, -s / 2, -s / 2, s, s); g.restore(); }
