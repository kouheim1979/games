/* ---- かんばんの 字。[x, y, 太さ] の 列で 1かくずつ ---- */
const FUDE = {
  お: [[[8, 34, 10], [34, 31, 8], [62, 25, 11]], [[37, 6, 9], [38, 40, 9], [36, 80, 9], [23, 88, 7], [12, 76, 6], [23, 61, 7], [50, 50, 8], [78, 53, 9], [87, 70, 10], [73, 89, 8], [55, 94, 4]], [[72, 13, 7], [92, 30, 12]]],
  り: [[[27, 12, 10], [22, 40, 10], [27, 64, 9], [39, 53, 4]], [[69, 8, 9], [76, 38, 11], [70, 72, 9], [44, 99, 4]]],
  ょ: [[[54, 33, 8], [84, 28, 11]], [[51, 6, 9], [54, 42, 10], [52, 76, 9], [35, 90, 8], [18, 80, 7], [30, 67, 7], [58, 76, 9], [90, 94, 11]]],
  う: [[[38, 6, 8], [64, 17, 11]], [[20, 42, 9], [50, 32, 8], [76, 42, 11], [72, 70, 10], [38, 99, 4]]],
  食: [[[52, 2, 10], [34, 24, 8], [4, 46, 4]], [[50, 6, 6], [70, 24, 9], [98, 42, 11]], [[38, 32, 8], [62, 30, 9]], [[28, 44, 9], [27, 70, 9], [26, 94, 10], [52, 84, 4]], [[28, 45, 8], [70, 42, 9], [71, 66, 9]], [[30, 55, 7], [68, 54, 7]], [[30, 67, 7], [68, 66, 7]], [[44, 68, 7], [66, 84, 10], [96, 97, 12]], [[86, 68, 9], [64, 82, 4]]],
  堂: [[[50, 0, 9], [50, 19, 9]], [[26, 5, 7], [36, 18, 11]], [[76, 3, 9], [63, 18, 4]], [[12, 24, 10], [8, 42, 9]], [[12, 25, 8], [50, 22, 8], [92, 23, 10], [82, 40, 4]], [[30, 38, 8], [33, 58, 8]], [[30, 39, 7], [70, 37, 8], [67, 57, 8]], [[33, 56, 7], [67, 55, 7]], [[22, 72, 9], [78, 70, 10]], [[50, 58, 9], [50, 92, 10]], [[4, 94, 12], [48, 91, 9], [97, 93, 13]]],
};
/* 1かくずつ、まるい 筆で ペンキを ぬる。w：線の 太さ、k：0〜1 で 書きすすめる */
function moji(p, ch, x, y, s, c, w, k = 1) {
  const S = FUDE[ch], n = S.length * k, g = p.g; g.save(); g.lineCap = g.lineJoin = 'round'; g.strokeStyle = c; g.lineWidth = w;
  S.forEach((P, i) => { if (i >= n) return; const Q = smooth(P.map(a => [a[0], a[1]]), false), m = Math.max(2, Math.ceil(Q.length * Math.min(1, n - i))); g.beginPath(); for (let j = 0; j < m; j++) g.lineTo(x + Q[j][0] * s, y + Q[j][1] * s); g.stroke(); }); g.restore();
}

/* ---- こもの ---- */
const wood = (p, x, y, w, h, c = '#d39a5c', l = '#a9713c') => { p.shape(box(x, y, w, h, 2), c, 3, { raw: 1 }); p.clip(box(x, y, w, h, 2), () => { const n = Math.max(2, Math.round(h / 15)); for (let i = 1; i < n; i++) { const b = y + h * i / n; p.line(smooth([[x, b], [x + w * .3, b + 3], [x + w * .6, b - 2], [x + w, b + 2]], false), 1.4, false, l); } }); };
/* ギンガムチェック */
function gingham(p, x, y, w, h, z, c, base = C.kami) { p.fill(box(x, y, w, h, .1), base, 0); p.g.globalAlpha = .42; for (let a = x; a < x + w; a += z * 2) p.fill(box(a, y, Math.min(z, x + w - a), h, .1), c, 0); for (let b = y; b < y + h; b += z * 2) p.fill(box(x, b, w, Math.min(z, y + h - b), .1), c, 0); p.g.globalAlpha = 1; }
/* しましまの 日よけ。上は すこし せまく、下は まるい ふち */
function awning(p, x, y, w, h, n, a = C.tan, b = C.kami) {
  const z = w / n, r = z / 2, m = w * .03; for (let i = 0; i < n; i++) { const t = x + m + (w - m * 2) / n * i, u = x + z * i, q = [[t, y], [t + (w - m * 2) / n, y], [u + z, y + h], ...ell(u + r, y + h, r, r * .82, 0, 0, Math.PI), [u, y + h]]; p.fill(q, i % 2 ? b : a, 0); if (!(i % 2)) { p.g.globalAlpha = .22; p.fill([[t + 2, y], [t + z * .3, y], [u + z * .32, y + h], [u + 2, y + h]], '#ffffff', 0); p.g.globalAlpha = 1; } p.line(q, 2.5, true); } p.shape(box(x + m - 3, y - 6, w - m * 2 + 6, 9, 3), C.ki3, 2.6, { raw: 1 });
}
/* 三角の はたの かざり */
function flags(p, W, y, sag) { const n = Math.max(6, Math.round(W / 38)), P = Array.from({ length: n + 1 }, (_, i) => { const u = i / n; return [W * u, y + Math.sin(u * Math.PI * 2) ** 2 * sag]; }); p.line(smooth(P, false), 2, false, C.ki3); for (let i = 0; i < n; i++) { const [a, b] = P[i], [c, d] = P[i + 1], x = (a + c) / 2, z = (c - a) * .36; p.shape([[x - z, (b + d) / 2 - 1], [x + z, (b + d) / 2 - 1], [x, (b + d) / 2 + z * 1.7]], [C.tan, C.kami, C.ai, C.ki][i % 4], 2.2, { raw: 1 }); } }
/* フォークと ナイフの しるし */
const cutlery = (p, s = 1, c = C.kami) => p.at(0, 0, s, 0, () => { p.at(0, 0, 1, .62, () => { p.fill([[-1.7, -3], [1.7, -3], [1.9, 13], [-1.9, 13]], c, 0); p.fill([[-4.4, -13], [-2.9, -13], [-2.9, -7], [-.8, -7], [-.8, -13], [.8, -13], [.8, -7], [2.9, -7], [2.9, -13], [4.4, -13], [4.2, -4], [0, -1], [-4.2, -4]], c, 0); }); p.at(0, 0, 1, -.62, () => { p.fill([[-1.7, 0], [1.7, 0], [1.9, 13], [-1.9, 13]], c, 0); p.fill([[-1.9, 1], [-1.9, -13], [2.4, -8], [2.8, 1]], c, 0); }); });
/* ランプ（てんじょうから さげる） */
function lampArt(p) { p.stroke([[0, -58], [0, -20]], 2.4); p.g.globalAlpha = .35; p.fill(ell(0, 18, 34, 26), '#ffe28a', 0); p.g.globalAlpha = 1; p.shape(ell(0, 13, 8, 8.5), '#fff2b8', 2.2, { raw: 1 }); p.shape([[-7, -22], [7, -22], [14, -10], [30, 8], [31, 13], [-31, 13], [-30, 8], [-14, -10]], C.ai, 2.8); gleam(p, [[-19, 4], [-10, -9]], 3.4, .5); }
const lampSprite = px => sprite('lamp', px, lampArt, 6, 1.3);
/* 街灯。足もとが (0,0)、高さ 150 */
function streetLamp(p) {
  p.shape([[-10, 0], [-7, -10], [-3, -16], [-3, -112], [3, -112], [3, -16], [7, -10], [10, 0]], C.ai, 2.6, { raw: 1 }); [-52, -100].forEach(y => p.shape(box(-5, y, 10, 5, 2), C.kin, 2, { raw: 1 })); p.stroke([[-3, -96], [-12, -104], [-15, -98]], 2.6, C.ai); p.stroke([[3, -96], [12, -104], [15, -98]], 2.6, C.ai);
  p.g.globalAlpha = .34; p.fill(ell(0, -128, 27, 27), '#ffe28a', 0); p.g.globalAlpha = 1; p.shape([[-9, -112], [9, -112], [13, -138], [-13, -138]], '#fff0b4', 2.6, { raw: 1 }); p.line(straight([[0, -113], [0, -138]]), 1.8); p.shape([[-16, -138], [16, -138], [8, -148], [3, -152], [-3, -152], [-8, -148]], C.ai, 2.6, { raw: 1 }); p.dot(0, -155, 3, C.kin);
}
/* どうぐ */
const ITEM = {
  knife(p) { p.at(0, 0, 1, -.6, () => { p.shape([[-7, 10], [-8, -20], [-5, -38], [1, -50], [9, -36], [14, -16], [15, 10]], '#e3ebee', 2.8); p.stroke([[9, -26], [11, 5]], 1.6, '#9db0b8'); p.shape(box(-8, 9, 24, 6, 2), '#9aa5ab', 2.4, { raw: 1 }); p.shape(box(-5, 14, 16, 34, 6), C.ki3, 2.8, { raw: 1 }); [22, 31, 40].forEach(y => p.dot(3, y, 2, C.kin)); }); },
  pan(p) { p.at(-6, 6, 1, 0, () => { p.shape([[20, -20], [44, -44], [52, -36], [30, -10]], C.ki2, 2.8, { raw: 1 }); p.dot(44, -37, 2.4, C.kami); p.shape(ell(0, 4, 36, 31), '#434a52', 3, { raw: 1 }); p.shape(ell(0, 2, 28, 23), '#5f6871', 2, { raw: 1 }); gleam(p, [[-19, 4], [-16, -8], [-6, -15]], 3.6, .6); }); },
  sign(p) { p.stroke([[-40, 44], [-40, -40]], 5, C.ai); p.stroke([[-40, -34], [36, -34]], 5, C.ai); p.stroke([[-38, -12], [-24, -16], [-20, -32]], 3, C.ai); [-10, 26].forEach(x => p.stroke([[x, -32], [x, -20]], 2.6)); p.shape(ell(8, 8, 31, 28), C.tan, 3, { raw: 1 }); p.line(ell(8, 8, 25, 22), 1.8, true, C.kami); p.at(8, 8, 1.15, 0, () => cutlery(p)); },
  waku(p) { [[-14, 2, -.1], [13, -2, .1]].forEach(([x, y, a], i) => p.at(x, y, 1, a, () => { p.shape(box(-20, -36, 40, 68, 4), i ? C.kami : '#ffe3a0', 2.8, { raw: 1 }); p.at(0, -21, .62, 0, () => cutlery(p, 1, C.ai)); [-4, 7, 18].forEach(t => p.stroke([[-12, t], [12, t + 1]], 2.6, i ? C.tan : C.ki3)); })); p.shape(ell(27, 28, 13, 13), C.tan, 2.6, { raw: 1 }); p.line(straight([[20, 28], [34, 28]]), 4, false, C.kami); p.line(straight([[27, 21], [27, 35]]), 4, false, C.kami); },
};
const itemSprite = (k, px) => sprite('i:' + k, px, p => ITEM[k](p), seedOf(k));
/* やさいの はこ */
function veggies(p) {
  [['ねぎ', -22, -34, 46, -.5], ['にんじん', -28, -14, 42, -1], ['たまねぎ', 3, -16, 36, .1], ['じゃがいも', 28, -13, 38, 0]].forEach(([k, x, y, w, a]) => put(p.g, foodSprite(k, 120), x, y, w, a)); wood(p, -46, -8, 92, 32, '#e0ad6e'); [-32, 32].forEach(x => p.shape(box(x - 4, -10, 8, 36, 1), C.ki2, 2.2, { raw: 1 }));
}
/* 雪だるま（冬） */
function snowman(p) {
  p.g.globalAlpha = .16; p.fill(ell(2, 0, 32, 7), C.sumi, 0); p.g.globalAlpha = 1; p.shape(ell(0, -20, 27, 23), C.shiro, 2.8, { raw: 1 }); p.shape(ell(0, -53, 19, 18), C.shiro, 2.8, { raw: 1 }); p.stroke([[-24, -28], [-42, -42], [-47, -40]], 3, C.ki3); p.stroke([[24, -28], [41, -46], [47, -45]], 3, C.ki3); p.shape([[-20, -39], [0, -33], [20, -39], [19, -31], [0, -25], [-19, -31]], C.tan, 2.4); p.shape([[8, -33], [16, -34], [18, -14], [9, -13]], C.tan, 2.2);
  [-7, 7].forEach(x => p.dot(x, -57, 2.4)); p.shape([[0, -53], [12, -50], [0, -48]], '#f08a35', 1.8, { raw: 1 }); p.stroke([[-6, -45], [0, -42], [6, -45]], 1.8); [-16, -6].forEach(y => p.dot(0, y, 2.4)); p.shape(box(-18, -70, 36, 5, 2), C.ai, 2.4, { raw: 1 }); p.shape(box(-12, -88, 24, 20, 2), C.ai, 2.6, { raw: 1 }); p.fill(box(-11, -75, 22, 5, .5), C.tan, 0);
}
/* うえきばちの 花 */
function pot(p, a = C.tan, b = C.ki) { p.shape([[-13, -2], [-16, -20], [0, -30], [16, -20], [13, -2]], C.kusa, 2.4); [[-10, -20, a], [2, -27, b], [12, -18, a], [-2, -13, b]].forEach(([x, y, c]) => flower(p, x, y, .72, c, c === C.ki ? C.ki3 : C.ki)); p.shape([[-14, -4], [14, -4], [10, 16], [-10, 16]], '#d0764a', 2.6, { raw: 1 }); p.shape(box(-16, -7, 32, 7, 2), '#e08a5c', 2.4, { raw: 1 }); }
/* はちうえの もみの木（冬） */
function fir(p) { [[-8, 17], [-20, 14.5], [-31, 11.5]].forEach(([y, w]) => p.shape([[-w, y + 4], [-w * .4, y - 6], [0, y - 15], [w * .4, y - 6], [w, y + 4], [0, y + 7]], C.matsu, 2.3)); [[-9, -8, C.tan], [7, -11, C.ki], [-3, -20, C.ki], [6, -24, C.tan], [1, -5, C.kami], [-1, -33, C.tan]].forEach(([x, y, k]) => p.shape(ell(x, y, 2.5, 2.5), k, 1.3, { raw: 1 })); const q = []; for (let i = 0; i < 10; i++) { const a = i * Math.PI / 5 - Math.PI / 2, r = i % 2 ? 3 : 7; q.push([Math.cos(a) * r, -47 + Math.sin(a) * r]); } p.shape(q, C.ki, 1.8, { raw: 1 }); p.shape([[-14, -4], [14, -4], [10, 16], [-10, 16]], '#d0764a', 2.6, { raw: 1 }); p.shape(box(-16, -7, 32, 7, 2), '#e08a5c', 2.4, { raw: 1 }); }
/* お店の まえの こくばん */
function standBoard(p) {
  p.shape([[-22, 0], [-17, -58], [17, -58], [22, 0], [16, 0], [14, -8], [-14, -8], [-16, 0]], C.ki2, 2.8, { raw: 1 }); p.shape([[-16, -12], [-12.5, -53], [12.5, -53], [16, -12]], '#35574b', 2.2, { raw: 1 }); p.at(0, -41, .62, 0, () => cutlery(p, 1, C.kami)); [[-9, 9, C.ki], [-10, 7, C.kami], [-10, 10, C.kami]].forEach(([a, b, c], i) => p.stroke([[a, -28 + i * 6], [b, -28.6 + i * 6]], 2, c));
}

/* ---- 丘の町の けしき ---- */
const LAND = {
  yuki: { sky: ['#9fcde4', '#f3f1e2'], far: '#cbdde6', mid: '#e2eeed', field: '#cfe0df', near: '#f6faf6', path: '#e6dcc4', tree: '#4d8464', tip: '#ffffff' }, hana: { sky: ['#97d4ec', '#fff3d4'], far: '#b1d4c6', mid: '#b9db8c', field: '#f7df82', near: '#a3cf70', path: '#f3deb0', tree: '#f6b7c4', tip: '#ffe1e4' },
  natsu: { sky: ['#7acbeb', '#fff2cf'], far: '#97c6c2', mid: '#a3cf6c', field: '#f5d25c', near: '#87bd54', path: '#f3deb0', tree: '#5b9c4e', tip: '#8cc463' }, momiji: { sky: ['#a4cfdb', '#ffe7b8'], far: '#bcb7a8', mid: '#e6bd66', field: '#dc8747', near: '#cfa24c', path: '#f1d8a6', tree: '#e07a37', tip: '#f3b045' },
};
/* まるい 木 */
const tree = (p, x, y, s, L) => p.at(x, y, s, 0, () => { p.shape([[-5, 0], [-4, -34], [4, -34], [5, 0]], C.ki3, 2.6, { raw: 1 }); const q = p.shape([[-30, -48], [-26, -72], [-6, -88], [16, -84], [31, -62], [27, -40], [6, -30], [-18, -32]], L.tree, 2.8); p.clip(q, () => { if (L.tip === '#ffffff') { p.shape([[-40, -58], [-34, -96], [30, -102], [42, -56], [28, -62], [18, -54], [6, -66], [-6, -57], [-18, -67], [-28, -56]], '#ffffff', 2); return; } p.g.globalAlpha = .8; [[-14, -66, 10], [6, -76, 8], [14, -56, 9], [-4, -50, 7]].forEach(([a, b, r]) => p.fill(ell(a, b, r, r * .8), L.tip, 0)); p.g.globalAlpha = 1; }); p.line(q, 2.8, true); });
/* 糸すぎ */
const cypress = (p, x, y, s, c) => p.at(x, y, s, 0, () => { p.shape([[-2, 0], [-2, -8], [2, -8], [2, 0]], C.ki3, 2, { raw: 1 }); p.shape([[-8, -7], [-9, -26], [0, -52], [9, -26], [8, -7]], c, 2.4); });
const house = (p, x, y, s, c, r = '#dd7046') => p.at(x, y, s, 0, () => { p.shape(box(-13, -18, 26, 18, .5), c, 2.4, { raw: 1 }); p.shape([[-17, -17], [0, -32], [17, -17]], r, 2.4, { raw: 1 }); p.shape(box(-4, -9, 8, 9, .5), C.ki3, 1.8, { raw: 1 }); [-9, 6].forEach(a => p.fill(box(a, -15, 4, 5, .3), '#fff3bd', 0)); });
/* もくもくの 白い 雲。-60〜60 */
function skyCloud(p) { const L = [[-36, 6, 15], [-18, -6, 19], [6, -12, 22], [28, -1, 17], [42, 8, 12]]; L.forEach(([x, y, r]) => p.line(ell(x, y, r, r * .86), 5, true, '#8fb4c6')); p.fill(box(-42, 4, 88, 16, 7), C.shiro, 0); L.forEach(([x, y, r]) => p.fill(ell(x, y, r, r * .86), C.shiro, 0)); p.line(straight([[-44, 20], [48, 20]]), 2.4, false, '#8fb4c6'); }
/* かぜぐるま：とう（足もとが 0,0）と はね（まん中が 0,0） */
function mill(p) { p.shape([[-15, 0], [-10, -50], [10, -50], [15, 0]], '#fff3dc', 2.6, { raw: 1 }); p.shape([[-12, -49], [-8, -61], [0, -66], [8, -61], [12, -49]], '#dd7046', 2.6); p.shape(box(-4, -13, 8, 13, 3), C.ki3, 2, { raw: 1 }); p.shape(box(-3, -36, 6, 8, 1), '#a9d8e6', 1.8, { raw: 1 }); }
function millWings(p) { for (let i = 0; i < 4; i++) p.at(0, 0, 1, i * Math.PI / 2, () => { p.stroke([[0, 0], [0, -42]], 2.6, C.ki3); p.shape([[2, -12], [11, -12], [11, -41], [2, -41]], C.kami, 2, { raw: 1 }); [-19, -26, -33].forEach(y => p.line(straight([[2, y], [11, y]]), 1.3)); p.line(straight([[6.5, -12], [6.5, -41]]), 1.3); }); p.dot(0, 0, 4, C.kin); }
/* o：{ low 地めん, bx 店の まん中, k, sx/sy/sr おひさま, mx/my/ms かぜぐるま, s きせつ } */
function landscape(p, W, H, o) {
  const L = LAND[o.s], b = o.low, k = o.k, h = o.hill; p.fill(box(0, 0, W, H, .1), [0, L.sky[0], b * .9, L.sky[1]], 0);
  p.g.globalAlpha = .4; p.fill(ell(o.sx, o.sy, o.sr * 1.75), '#fff3b0', 0); p.g.globalAlpha = 1; for (let i = 0; i < 12; i++) { const a = i / 12 * TAU; p.stroke([[o.sx + Math.cos(a) * o.sr * 1.3, o.sy + Math.sin(a) * o.sr * 1.3], [o.sx + Math.cos(a) * o.sr * 1.62, o.sy + Math.sin(a) * o.sr * 1.62]], 3, '#f3a93a'); } p.shape(ell(o.sx, o.sy, o.sr), '#ffd45a', 2.6, { raw: 1 });
  p.shape([[-20, h - 6 * k], [W * .14, h - 42 * k], [W * .34, h - 12 * k], [W * .58, h - 48 * k], [W * .8, h - 16 * k], [W + 20, h - 40 * k], [W + 20, H + 20], [-20, H + 20]], L.far, 2.4);
  const q = p.shape([[-20, h + 34 * k], [W * .2, h + 6 * k], [W * .46, h + 36 * k], [W * .74, h + 8 * k], [W + 20, h + 32 * k], [W + 20, H + 20], [-20, H + 20]], L.mid, 2.6); p.clip(q, () => { for (let i = 0; o.s !== 'yuki' && i < 9; i++) { const x = W * .52 + i * 24 * k; p.g.globalAlpha = .75; p.fill([[x, h], [x + 11 * k, h], [x - 34 * k, b], [x - 52 * k, b]], L.field, 0); p.g.globalAlpha = 1; } }); p.line(q, 2.6, true);
  [[-1, .96, '#fff3dc'], [1, .82, '#ffe3b8'], [2, .9, '#fde8d8']].forEach(([i, s, c]) => house(p, o.vx + i * 25 * k, h + 26 * k - (i === 1 ? 5 * k : 0), s * k * 1.05, c, i === 2 ? '#c96a4a' : undefined)); p.at(o.vx + 2 * k, h + 20 * k, k * 1.05, 0, () => { p.shape(box(-8, -44, 16, 44, .5), '#fff6e4', 2.4, { raw: 1 }); p.shape([[-11, -43], [0, -70], [11, -43]], '#5f86a3', 2.4, { raw: 1 }); p.shape(ell(0, -33, 4.4, 4.4), '#fff3bd', 1.8, { raw: 1 }); p.stroke([[0, -69], [0, -84]], 2, C.ki3); p.shape([[1, -84], [13, -80.5], [1, -76.5]], C.tan, 1.8, { raw: 1 }); });
  const cy = o.s === 'momiji' ? '#7d8f4a' : '#5d9468'; [[.02, 40, 1.1], [.09, 42, .86], [.93, 34, 1.1], [.99, 38, .9]].forEach(([u, y, s]) => cypress(p, W * u, h + y * k, s * k, cy)); p.at(o.mx, o.my, o.ms, 0, () => mill(p));
  p.shape([[-20, b - 22 * k], [W * .3, b - 40 * k], [W * .7, b - 24 * k], [W + 20, b - 44 * k], [W + 20, H + 20], [-20, H + 20]], L.near, 2.6);
  tree(p, 7 * k, b - 6 * k, 1.28 * k, L); tree(p, o.bx * 2 - 3 * k, b - 9 * k, 1.2 * k, L);
  const P = [[o.bx + 24 * k, b - 4], [o.bx + 96 * k, b - 4], [o.bx + 118 * k, b + 60 * k], [o.bx + 60 * k, H + 20], [o.bx - 90 * k, H + 20], [o.bx - 8 * k, b + 60 * k]], r = smooth(P, true); p.fill(r, L.path, 0); p.clip(r, () => { for (let y = b; y < H + 20; y += 17) for (let x = o.bx - 130 * k + (y % 34 < 17 ? 12 : 0); x < o.bx + 150 * k; x += 27) p.line(ell(x + p.r() * 4, y + p.r() * 3, 10, 6), 1.5, true, '#cbb283'); }); p.line(r, 2.4, true);
  for (let i = 0; i < 26; i++) { const x = p.r() * W, y = b + 14 + p.r() * (H - b); if (Math.abs(x - o.bx - 20 * k) > 110 * k) o.s === 'yuki' ? p.dot(x, y, 2, '#dfeaea') : o.s === 'momiji' ? p.shape(ell(x, y, 4, 2.6, p.r() * 3), '#d9793f', 1.2, { raw: 1 }) : flower(p, x, y, .5, i % 2 ? C.shiro : C.sakura); }
}

/* ---- 店の 表。-150〜150、地めんが y=0、やねの てっぺんが y=-302 ---- */
const ROOF = [[-170, -148], [0, -304], [0, -274], [-148, -138], [-162, -136]], flip = Q => Q.map(([x, y]) => [-x, y]);
function bistro(p, D, s) {
  const wall = '#ffe9b8', beam = '#9c6b43', snow = s === 'yuki', bar = (x, y, w, h) => p.shape(box(x, y, w, h, 1), beam, 2.4, { raw: 1 }); p.g.globalAlpha = .16; p.fill(ell(4, 4, 172, 11), C.sumi, 0); p.g.globalAlpha = 1;
  /* えんとつ と 三角の かべ */
  p.shape(box(70, -286, 30, 80, 1), '#cf7350', 3, { raw: 1 }); for (let y = -276; y < -210; y += 11) { p.line(straight([[70, y], [100, y]]), 1.5, false, '#94472f'); p.line(straight([[70 + (y % 22 ? 10 : 20), y], [70 + (y % 22 ? 10 : 20), y + 11]]), 1.5, false, '#94472f'); } p.shape(box(66, -294, 38, 10, 2), '#b85e3f', 3, { raw: 1 });
  p.shape([[-140, -150], [0, -282], [140, -150]], wall, 3, { raw: 1 }); p.shape(box(-140, -172, 280, 172, 1), wall, 3, { raw: 1 }); p.fill(box(-137, -176, 274, 10, 1), wall, 0);
  bar(-62, -226, 9, 56); bar(53, -226, 9, 56); bar(-68, -238, 136, 9); [[-1, 1], [1, 1]].forEach(([m]) => p.shape([[m * 62, -172], [m * 72, -172], [m * 108, -196], [m * 102, -201]], beam, 2.2, { raw: 1 })); bar(-140, -178, 280, 9);
  /* 屋根うらの まど */
  [-1, 1].forEach(m => { p.shape(box(m > 0 ? 24 : -42, -226, 18, 44, 1), C.ai, 2.4, { raw: 1 }); [-216, -206, -196].forEach(y => p.line(straight([[m > 0 ? 27 : -39, y], [m > 0 ? 39 : -27, y]]), 1.6, false, '#8fc0ac')); }); const at = [[-23, -182], [-23, -212], ...ell(0, -212, 23, 20, 0, Math.PI, TAU), [23, -182]]; p.shape(at, '#ffe08a', 5.4, { raw: 1 }); p.line(at, 3.4, true, C.kami); p.line(straight([[0, -231], [0, -182]]), 3, false, C.kami); p.line(straight([[-22, -206], [22, -206]]), 3, false, C.kami); p.line(at, 2.4, true);
  p.shape(box(-34, -186, 68, 13, 2), C.ki2, 2.6, { raw: 1 }); for (let i = 0; i < 6; i++) { p.shape(ell(-27 + i * 11, -188, 7.4, 6), snow ? C.matsu : C.kusa, 1.6, { raw: 1 }); if (snow) p.shape(ell(-24 + i * 9.6, -189 - i % 2 * 3, 2.9, 2.9), C.tan, 1.4, { raw: 1 }); else flower(p, -27 + i * 11, -191 - i % 2 * 3, .68, i % 2 ? C.sakura : C.tan); }
  /* とんがりやね */
  [ROOF, flip(ROOF)].forEach((Q, j) => { const q = straight(Q, true); p.fill(q, '#e0744a', 0); p.clip(q, () => { for (let i = 0; i < 13; i++) for (let r = 0; r < 2; r++) { const u = (i + r * .5) / 12.4, x = -170 + 170 * u, y = -148 - 156 * u + r * 15 + 9; p.line(ell(j ? -x : x, y, 9, 9, 0, 0, Math.PI), 1.9, false, '#a34a2c'); } }); p.line(q, 3.4, true); }); p.shape(ell(0, -300, 9, 9), '#c95f3b', 2.8, { raw: 1 });
  if (snow) [1, -1].forEach(m => { const T = Array.from({ length: 13 }, (_, i) => { const u = i / 12; return [m * (-172 + 172 * u), -151 - 157 * u]; }), B = T.slice().reverse().map(([x, y], i) => [x, y + 9 + (i % 2) * 7]); p.shape([...T, ...B], C.shiro, 2.4); });
  /* 腰いた */
  p.shape(box(-142, -48, 284, 48, 1), C.ai, 3, { raw: 1 }); for (let i = 0; i < 6; i++) p.line(box(-134 + i * 45.4, -41, 38, 33, 2), 2, true, '#79b29b'); [-146, 132].forEach(x => { p.shape(box(x, -170, 14, 170, 1), C.ai, 3, { raw: 1 }); p.line(straight([[x + 7, -120], [x + 7, -8]]), 2, false, '#79b29b'); });
  /* 食品サンプルの まど */
  p.shape(box(-129, -132, 128, 90, 3), C.kami, 3, { raw: 1 }); [0, 1].forEach(j => { const y = -126 + j * 41; p.shape(box(-122, y, 114, 37, 1), [y, '#bfe4ec', y + 37, '#fff8e2'], 2.2, { raw: 1 }); p.shape(box(-122, y + 30, 114, 7, 1), C.ki2, 1.8, { raw: 1 }); });
  D.forEach((d, i) => { const x = -93 + i % 2 * 56, y = -107 + (i >> 1) * 41; if (d) d(p, x, y); else { p.g.setLineDash([4, 4]); p.g.strokeStyle = '#a99a80'; p.g.lineWidth = 2; p.g.beginPath(); p.g.ellipse(x, y + 5, 17, 8, 0, 0, TAU); p.g.stroke(); p.g.setLineDash([]); } }); p.clip(box(-122, -126, 114, 78, 1), () => { p.g.globalAlpha = .28; p.fill([[-104, -130], [-88, -130], [-122, -46], [-138, -46]], '#ffffff', 0); p.fill([[-40, -130], [-33, -130], [-67, -46], [-74, -46]], '#ffffff', 0); p.g.globalAlpha = 1; });
  /* 入り口：あいた ドアと あかりの ついた 店の 中 */
  const door = [[14, 0], [14, -104], ...ell(60, -104, 46, 34, 0, Math.PI, TAU), [106, 0]]; p.shape(door, '#ffd985', 5.6, { raw: 1 }); p.clip(door, () => { p.fill(box(10, -140, 100, 142, .1), [-140, '#ffc65e', 0, '#fff1c6'], 0); for (let i = 0; i < 3; i++) for (let j = 0; j < 8; j++) if ((i + j) % 2) p.fill([[60 + (j - 4) * (15 + i * 3), -20 + i * 8], [60 + (j - 3) * (15 + i * 3), -20 + i * 8], [60 + (j - 3) * (18 + i * 3), -12 + i * 8], [60 + (j - 4) * (18 + i * 3), -12 + i * 8]], '#e08a5c', 0); p.shape(box(16, -96, 34, 5, 1), C.ki3, 1.8, { raw: 1 }); [21, 31, 41].forEach((x, i) => p.shape(i % 2 ? [[x - 4, -106], [x + 4, -106], [x + 3, -97], [x - 3, -97]] : ell(x, -100, 4.6, 4), [C.tan, C.ai2, C.kami][i], 1.8, { raw: 1 })); p.at(82, -106, .5, 0, () => lampArt(p)); }); p.line(door, 4.6, true, C.ai); p.line(door, 2.2, true);
  p.shape([[107, -118], [130, -110], [130, 8], [107, 0]], C.ai, 3, { raw: 1 }); p.shape([[111, -110], [126, -104], [126, -52], [111, -56]], '#bfe4ec', 2.2, { raw: 1 }); p.shape([[111, -46], [126, -43], [126, -4], [111, -8]], '#3f8069', 1.8, { raw: 1 }); p.dot(112, -50, 3, C.kin); p.shape(box(6, -3, 106, 9, 2), '#d9cdb6', 2.6, { raw: 1 });
  awning(p, -152, -172, 304, 32, 11); if (snow) { p.shape([[-146, -181], [146, -181], [147, -172], [120, -167], [92, -172], [60, -167], [28, -172], [-4, -167], [-40, -172], [-76, -167], [-112, -172], [-147, -168]], C.shiro, 2.2); }
  /* つりかんばん */
  p.stroke([[-146, -196], [-180, -196]], 4.4, C.ai); p.stroke([[-146, -178], [-158, -182], [-164, -194]], 2.6, C.ai); [-172].forEach(x => p.stroke([[x, -194], [x, -186]], 2.2)); p.shape(ell(-172, -169, 18, 17), C.tan, 2.8, { raw: 1 }); p.line(ell(-172, -169, 14, 13), 1.6, true, C.kami); p.at(-172, -169, .68, 0, () => cutlery(p));
}
/* 店の てまえに おく もの */
function bistroFront(p, s) { p.at(-112, 8, .84, 0, () => veggies(p)); if (s === 'yuki') p.at(-164, 9, .74, 0, () => snowman(p)); else p.at(-164, 6, 1.05, 0, () => pot(p, C.tan, C.ki)); p.at(146, 10, 1, .02, () => standBoard(p)); p.at(116, 6, .92, 0, () => s === 'yuki' ? fir(p) : pot(p, C.sakura, C.shiro)); }
/* かんばん。かどの へこんだ 緑の いた。字は あとから のせる */
const plaque = (w, h, r) => [...ell(-w, -h, r, r, 0, Math.PI / 2, 0), ...ell(w, -h, r, r, 0, Math.PI, Math.PI / 2), ...ell(w, h, r, r, 0, Math.PI * 1.5, Math.PI), ...ell(-w, h, r, r, 0, 0, -Math.PI / 2)];
function signBoard(p) {
  p.g.globalAlpha = .2; p.fill(straight(plaque(178, 47, 17), true).map(([x, y]) => [x + 4, y + 6]), C.sumi, 0); p.g.globalAlpha = 1; const q = straight(plaque(178, 47, 17), true); p.fill(q, [-47, '#418770', 47, '#28604f'], 0); p.line(q, 3.8, true); p.line(straight(plaque(170, 39.5, 14), true), 2.6, true, C.kin); [[-157, 0], [157, 0]].forEach(([x, y]) => p.dot(x, y, 3.4, C.kin));
  p.shape(ell(0, -48, 19, 18), C.tan, 3, { raw: 1 }); p.line(ell(0, -48, 14.6, 13.8), 1.7, true, C.kami); p.at(0, -48, .74, 0, () => cutlery(p));
}

/* かんばんを つるす くさり。上へ h だけ のびる */
const chain = (p, h) => { for (let y = -44; y > -44 - h; y -= 8.6) p.line(ell(0, y, 3.4, 5.6), 2.3, true, C.ki3); };
/* だいめいの 字を 1つ：かげ つきの まるい 筆字 */
const NAME = [...'おりょうり食堂'], ji = (p, c, i, u) => { const o = c === 'ょ', x = -162 + i * 46.6 + (o ? 3 : 0), y = -21 + (o ? 12 : 0), s = o ? .36 : .44, w = i > 4 ? 5.3 : 6.9; moji(p, c, x + 1.5, y + 2.8, s, '#1c4336', w + 2.2, u); moji(p, c, x, y, s, C.kami, w, u); };

/* ---- 店の 中（お客さんの せき） ---- */
function windowView(p, w, h, s) {
  const L = LAND[s]; p.fill(box(-4, -4, w + 8, h + 8, 1), [0, L.sky[0], h, L.sky[1]], 0); p.at(w * .3, h * .24, h / 330, 0, () => skyCloud(p)); p.shape([[-10, h * .62], [w * .3, h * .46], [w * .62, h * .62], [w + 10, h * .44], [w + 10, h + 10], [-10, h + 10]], L.far, 2); p.shape([[-10, h * .8], [w * .3, h * .7], [w * .66, h * .8], [w + 10, h * .68], [w + 10, h + 10], [-10, h + 10]], L.mid, 2.2);
  p.at(w * .72, h * .76, h / 190, 0, () => { mill(p); p.at(0, -54, .92, .35, () => millWings(p)); }); house(p, w * .2, h * .8, h / 190, '#fff3dc'); house(p, w * .36, h * .84, h / 200, '#ffe3b8', '#c96a4a'); p.shape([[-10, h * .94], [w * .4, h * .87], [w + 10, h * .95], [w + 10, h + 10], [-10, h + 10]], L.near, 2.2); tree(p, w * .04, h * .98, h / 230, L); tree(p, w * .95, h * 1.0, h / 210, L); if (s === 'yuki') for (let i = 0; i < 26; i++) p.dot(p.r() * w, p.r() * h, 1.3 + p.r() * 1.8, '#fff');
}
/* こくばんの お品書き：いま つくれる 料理の 名まえ */
function chalkMenu(p, x, y, w, h, L) {
  p.shape(box(x - 7, y - 7, w + 14, h + 14, 3), C.ki2, 3, { raw: 1 }); p.shape(box(x, y, w, h, 1), '#35574b', 2.2, { raw: 1 }); const g = p.g, n = Math.min(L.length, h > 104 ? 4 : 3), F = typeof FONT === 'string' ? FONT : 'sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = C.ki; g.font = `800 14px ${F}`; g.fillText('MENU', x + w / 2, y + 15); p.stroke([[x + w * .2, y + 26], [x + w * .5, y + 27.5], [x + w * .8, y + 26]], 1.8, C.kami);
  const z = (h - 32) / n; for (let i = 0; i < n; i++) { const t = typeof tr === 'function' ? tr(L[i]) : L[i]; g.font = `700 13px ${F}`; const k = Math.min(1, (w - 12) / g.measureText(t).width); g.font = `700 ${13 * k}px ${F}`; g.fillStyle = i ? C.kami : '#ffd9a0'; g.fillText(t, x + w / 2, y + 31 + z * (i + .5)); }
}
/* がくに 入れた 絵 */
function picture(p, x, y, w, h, k) { p.shape(box(x - w / 2 - 5, y - h / 2 - 5, w + 10, h + 10, 2), C.kin, 2.8, { raw: 1 }); p.shape(box(x - w / 2, y - h / 2, w, h, 1), '#fdf2da', 2, { raw: 1 }); put(p.g, foodSprite(k, 110), x, y + 1, Math.min(w, h) * .82); }
function counterScene(p, W, H, o) {
  p.fill(box(0, 0, W, H, .1), '#ffe3a4', 0); for (let x = 0; x < W; x += 26) { p.g.globalAlpha = .55; p.fill(box(x, 0, 13, H, .1), '#ffd789', 0); p.g.globalAlpha = 1; } const low = H < 230, wy = low ? H - 78 : Math.max(H * .56, H - 190); p.shape(box(-6, wy, W + 12, H - wy, 1), '#86b9a4', 2.8, { raw: 1 }); p.shape(box(-6, wy - 7, W + 12, 11, 2), '#a5cfbd', 2.6, { raw: 1 }); const n = Math.max(3, Math.round(W / 92)); for (let i = 0; i < n; i++) p.line(box(W / n * i + 9, wy + 15, W / n - 18, H - wy, 3), 2, true, '#5d947f');
  /* せの ひくい ばめん（1日の まとめ）：はたと ランプと がく だけ */
  if (low) { [[.12, 'りんご'], [.88, 'バナナ']].forEach(([u, k]) => picture(p, W * u, wy * .62 + 6, 46, 40, k)); [.29, .71].forEach(u => put(p.g, lampSprite(120), W * u, 34, 62)); flags(p, W, 6, 12); return; }
  const nar = W < 340, ww = Math.min(W * (nar ? .5 : .52), 330), wh = Math.min(H * .46, 210), wx = W - ww - Math.max(16, W * .055), wt = 46 + Math.max(0, H - 460) * .28, A = [[wx, wt + wh], [wx, wt + wh * .26], ...ell(wx + ww / 2, wt + wh * .26, ww / 2, wh * .26, 0, Math.PI, TAU), [wx + ww, wt + wh]]; p.line(straight(A, true), 19, true); p.line(straight(A, true), 14, true, C.kami); p.clip(straight(A, true), () => { p.at(wx, wt, 1, 0, () => windowView(p, ww, wh, o.s)); });
  p.line(straight([[wx + ww / 2, wt], [wx + ww / 2, wt + wh]]), 7); p.line(straight([[wx, wt + wh * .5], [wx + ww, wt + wh * .5]]), 7); p.line(straight([[wx + ww / 2, wt], [wx + ww / 2, wt + wh]]), 4, false, C.kami); p.line(straight([[wx, wt + wh * .5], [wx + ww, wt + wh * .5]]), 4, false, C.kami); p.line(straight(A, true), 2.6, true); p.shape(box(wx - 16, wt + wh + 4, ww + 32, 10, 2), C.kami, 2.6, { raw: 1 });
  /* カーテン */
  [0, 1].forEach(m => { const f = u => m ? wx + ww - u : wx + u, c = [[f(-12), wt + wh * .04], [f(ww * .3), wt + wh * .02], [f(ww * .22), wt + wh * .34], [f(ww * .05), wt + wh * .56], [f(ww * .1), wt + wh * .92], [f(-12), wt + wh * .94]], q = smooth(c, true); p.clip(q, () => gingham(p, wx - 20, wt - 10, ww + 40, wh + 20, 8, C.tan)); p.line(q, 2.6, true); p.shape([[f(-13), wt + wh * .53], [f(ww * .09), wt + wh * .54], [f(ww * .09), wt + wh * .59], [f(-13), wt + wh * .59]], C.ki, 2, { raw: 1 }); }); p.shape(box(wx - 20, wt - 6, ww + 40, 8, 4), C.kin, 2.6, { raw: 1 });
  const bw = wx - 48, bh = Math.min(H * .34, 156); if (bw > 58) chalkMenu(p, 22, wt + 24, bw, bh, o.menu); else if (bw > 34) picture(p, 14 + bw / 2, wt + 44, bw, bw * 1.1, 'りんご');
  if (W > 560) picture(p, 22 + bw / 2, wt + bh + 86, 84, 74, 'バナナ'); if (H > 400) { flags(p, W, 18, 15); put(p.g, lampSprite(130), Math.max(28, W * .08), 56, 66); }
}
function counterFront(p, W, H) {
  p.shape(box(-6, H - 44, W + 12, 60, 1), C.ai, 3, { raw: 1 }); const n = Math.max(3, Math.round(W / 104)); for (let i = 0; i < n; i++) p.line(box(W / n * i + 9, H - 34, W / n - 18, 50, 3), 2.2, true, '#79b29b'); wood(p, -6, H - 60, W + 12, 18, '#e3ae6d');
  if (W > 300) { p.at(27, H - 58, .84, 0, () => { p.shape([[-9, 0], [-11, -14], [-6, -24], [6, -24], [11, -14], [9, 0]], '#cfe9f0', 2.6); [[-9, -38, C.tan], [1, -46, C.ki], [10, -36, C.sakura]].forEach(([x, y, c]) => { p.stroke([[x * .2, -22], [x, y]], 2.2, C.matsu); flower(p, x, y, .86, c, c === C.ki ? C.ki3 : C.ki); }); }); p.at(W - 28, H - 58, .92, 0, () => { p.shape(box(-16, -5, 32, 6, 2), C.ki3, 2.4, { raw: 1 }); p.shape([[-13, -5], [-11, -16], [0, -23], [11, -16], [13, -5]], C.kin, 2.6); p.stroke([[0, -23], [0, -28]], 3, C.ki3); gleam(p, [[-7, -9], [-4, -16]], 2.6, .7); }); }
}

/* ---- 台所：白い タイルの かべ ---- */
function kitchenWall(p, W, ty, by = 78) {
  p.fill(box(0, 0, W, ty + 4, .1), '#fdf5e0', 0); for (let y = 0, r = 0; y < ty; y += 23, r++) { p.line(straight([[0, y], [W, y]]), 1.5, false, '#e8d9b4'); for (let x = r % 2 ? 23 : 0; x < W; x += 46) p.line(straight([[x, y], [x, Math.min(ty, y + 23)]]), 1.5, false, '#e8d9b4'); }
  if (by && by < ty - 20) for (let i = -1; i < W / 16 + 1; i++) p.shape(box(i * 16, by, 16, 16, .5), i % 2 ? C.ki : C.mint, 1.4, { raw: 1, ink: '#b59a63' });
}
function kitchenScene(p, W, H) { const ty = Math.round(H * .74), sh = H > 330; kitchenWall(p, W, ty, sh ? 62 : 0); wood(p, -4, ty, W + 8, H - ty + 8, '#e3ae6d'); p.line(straight([[-4, ty + 12], [W + 4, ty + 12]]), 2, false, '#a9713c'); if (sh) shelf(p, W, 48); }
/* かべの たな：お皿・マグカップ・びん・胡椒ひき・なべ・ハーブ */
function shelf(p, W, y) {
  const n = Math.floor((W - 24) / 47), g = i => 30 + i * ((W - 60) / Math.max(1, n - 1)); [W * .16, W * .84].forEach(x => p.stroke([[x, y + 6], [x, y + 18], [x + 9, y + 7]], 3.2, C.ki3)); p.shape(box(8, y, W - 16, 8, 2), C.ki2, 2.6, { raw: 1 });
  for (let i = 0; i < n; i++) { const x = g(i), k = i % 7; if (k === 0) [0, 7, 14].forEach(d => p.shape(ell(x, y - 5 - d, 17, 5), d === 7 ? C.mint : C.shiro, 2, { raw: 1 })); else if (k === 1) { p.line(ell(x + 12, y - 11, 6, 7), 3.2, true); p.shape([[x - 12, y - 22], [x + 11, y - 22], [x + 10, y - 1], [x - 11, y - 1]], C.tan, 2.4, { raw: 1 }); p.shape(ell(x - 1, y - 11, 4, 4), C.kami, 0, { raw: 1 }); } else if (k === 2) { p.shape([[x - 11, y - 24], [x + 11, y - 24], [x + 12, y - 1], [x - 12, y - 1]], '#f3c463', 2.4, { raw: 1 }); p.shape(box(x - 12, y - 30, 24, 7, 2), C.ai2, 2.2, { raw: 1 }); p.shape(box(x - 8, y - 17, 16, 10, 1), C.kami, 1.6, { raw: 1 }); } else if (k === 3) { p.shape([[x - 7, y - 1], [x - 9, y - 9], [x - 4, y - 18], [x - 6, y - 26], [x + 6, y - 26], [x + 4, y - 18], [x + 9, y - 9], [x + 7, y - 1]], '#a9693a', 2.4); p.shape(ell(x, y - 30, 6, 5), '#c98a52', 2.2, { raw: 1 }); p.dot(x, y - 36, 2.4, C.kin); } else if (k === 4) { p.stroke([[x + 12, y - 12], [x + 25, y - 16]], 4); p.shape([[x - 14, y - 18], [x + 14, y - 18], [x + 12, y - 1], [x - 12, y - 1]], '#d98a55', 2.4, { raw: 1 }); p.shape(ell(x, y - 18, 14, 3.6), '#f0b488', 2, { raw: 1 }); } else if (k === 5) { [[-8, -20], [0, -27], [8, -20], [-3, -17], [5, -15]].forEach(([a, b]) => p.shape(ell(x + a, y + b, 6.4, 5), C.kusa, 1.8, { raw: 1 })); p.shape([[x - 10, y - 13], [x + 10, y - 13], [x + 7, y - 1], [x - 7, y - 1]], '#e08a5c', 2.2, { raw: 1 }); } else { p.shape(ell(x - 5, y - 9, 8, 8), C.ki, 2, { raw: 1 }); p.shape(ell(x + 6, y - 8, 7.4, 7.4), C.tan, 2, { raw: 1 }); p.stroke([[x + 6, y - 15], [x + 8, y - 19]], 2, C.ki3); } }
}

/* ---- 洋風の レンジ：上が ガスコンロ、下が オーブン。(cx, py) が なべの ふちの まん中、R が はんけい、base が なべの そこ ---- */
const IRON = '#3d4349', CHROME = '#e6edef';
/* つまみ。上むきが 「とまっている」 */
const knobArt = p => { p.shape(ell(0, 0, 40, 40), '#c9d2d6', 6.5, { raw: 1 }); p.shape(ell(0, 0, 30, 30), C.kami, 4, { raw: 1 }); p.fill(box(-5.5, -29, 11, 30, 5), C.tan, 0); };
function stove(p, W, H, o) {
  const { cx, py, R } = o, base = py + R * o.base, F = base + R * .46, B = base - R * .58, M = W / 2, bw = Math.min(R * 1.64, W / 2 - 6), L = M - bw, Z = M + bw, sk = R * .14, body = '#8fcdd2', deep = '#68adb5', ph = clamp(R * .3, 27, 56), at = (x, v) => [M + (x - M) * (1 - v * sk / bw), F - v * (F - B)];
  kitchenWall(p, W, H, o.shelf ? o.shelf + 14 : 0); if (o.shelf) shelf(p, W, o.shelf);
  /* りょうわきの たな（よこに ひろい 画面だけ） */
  if (L > 12) [[-6, L + 4], [Z - 4, W + 6]].forEach(([a, b]) => { p.shape(box(a, F - 8, b - a, H, 1), '#fdf0d2', 2.8, { raw: 1 }); if (b - a > 58) { p.line(box(a + 14, F + 22, b - a - 26, H, 4), 2.2, true, '#d9bf8e'); p.shape(ell(a < 0 ? b - 26 : a + 26, F + 58, 5, 5), C.kin, 2.2, { raw: 1 }); } wood(p, a, F - 16, b - a, 14, '#e3ae6d'); });
  /* うしろの たて板と、コンロの 上 */
  const bg = R * .2; p.shape([[L + sk, B + 2], [L + sk, B - bg], [Z - sk, B - bg], [Z - sk, B + 2]], body, 3, { raw: 1 }); p.line(straight([[L + sk + 3, B - bg + 6], [Z - sk - 3, B - bg + 6]]), 2.6, false, CHROME);
  const top = [at(L, 0), at(Z, 0), at(Z, 1), at(L, 1)]; p.fill(top, [B, '#c2ccd0', F, '#e3eaec'], 0); p.line(top, 3, true); p.line(straight([at(L + 9, .06), at(L + 9, .94)]), 2, false, '#ffffff');
  /* 五徳（ごとく）：まん中と りょうがわ */
  const bar = (Q, w = 6.4, c = false) => { p.line(straight(Q, c), w, c, IRON); p.line(straight(Q.map(([x, y]) => [x, y - 1.6]), c), 1.5, c, '#8b949b'); }, burner = (x, v, r) => { const [a, b] = at(x, v); p.shape(ell(a, b + r * .1, r, r * .42), '#aeb8bd', 2.4, { raw: 1 }); p.shape(ell(a, b, r * .66, r * .27), IRON, 2, { raw: 1 }); };
  const g1 = cx - R * 1.05, g2 = cx + R * 1.05, frame = (a, b) => bar([at(a, .1), at(b, .1), at(b, .92), at(a, .92)], 6.4, true);
  p.clip(top, () => { [[g1 - R * 1.7, g1 - R * .09], [g2 + R * .09, g2 + R * 1.7]].forEach(([a, b], i) => { const x = i ? Math.min((a + b) / 2, (a + Z) / 2 + R * .1) : Math.max((a + b) / 2, (L + b) / 2 - R * .1); burner(x, .5, R * .2); frame(a, b); bar([at(i ? a : b, .5), at(i ? x - R * .14 : x + R * .14, .5)], 5.4); }); });
  p.g.globalAlpha = .26; p.fill(ell(cx, base + R * .07, R * .86, R * .27), C.sumi, 0); p.g.globalAlpha = 1;
  const by = base + R * .02, rx = R * .56, ry = R * .235; p.shape(ell(cx, by + R * .035, rx * 1.12, ry * 1.12), '#aeb8bd', 2.6, { raw: 1 }); p.shape(ell(cx, by, rx, ry), '#d9b36a', 2.4, { raw: 1 }); p.shape(ell(cx, by - R * .02, rx * .82, ry * .8), IRON, 2, { raw: 1 });
  frame(g1, g2); [[-.5, .1, -.4], [.5, .1, .4]].forEach(([a, v, b]) => bar([at(cx + R * a, v), [cx + R * b * .92, by + ry * .7]], 5.6)); [[g1, -1], [g2, 1]].forEach(([x, m]) => bar([at(x, .48), [cx + m * rx * .96, by]], 5.6));
  p.shape(box(L - 3, F - 4, bw * 2 + 6, 9, 4), CHROME, 2.8, { raw: 1 });
  /* つまみの ならぶ ところ */
  const y1 = F + 4, ky = y1 + ph * .52, kr = ph * .31, room = H - y1 - ph, tall = room > R * 1.2 + 46, end = tall ? H - 30 : H + 30; p.shape(box(L, y1, bw * 2, end - y1, 6), body, 3.2, { raw: 1 }); p.clip(box(L, y1, bw * 2, end - y1, 6), () => { p.fill(box(Z - R * .11, y1, R * .2, H, 1), deep, 0); p.g.globalAlpha = .5; p.fill(box(L + 5, y1, R * .06, H, 1), '#ffffff', 0); p.g.globalAlpha = 1; });
  const knobs = [-.82, -.55, -.28, .28, .55, .82]; o.knob = { x: M + bw * knobs[2], y: ky, r: kr }; knobs.forEach((u, i) => i !== 2 && p.at(M + u * bw, ky, kr / 40, 0, () => knobArt(p)));
  p.shape(ell(M, ky, kr * 1.18, kr * 1.18), CHROME, 2.6, { raw: 1 }); p.shape(ell(M, ky, kr * .9, kr * .9), C.shiro, 1.8, { raw: 1 }); p.stroke([[M, ky + 1], [M, ky - kr * .62]], 2.2); p.stroke([[M, ky], [M + kr * .5, ky + kr * .16]], 2.2, C.tan);
  /* オーブンの とびら：まどの 中で パンが やけている */
  const dx = L + R * .1, dw = bw * 2 - R * .2, y2 = y1 + ph + 3, dh = tall ? end - y2 - R * .1 : Math.max(R * 1.15, room + 20), hy = y2 + R * .15, wx = dx + dw * .13, ww = dw * .74, wy = y2 + R * .31, wh = dh - R * .48; p.shape(box(dx, y2, dw, dh, 10), '#a5dadd', 3, { raw: 1 });
  p.shape(box(wx - 5, wy - 5, ww + 10, wh + 10, 15), CHROME, 2.8, { raw: 1 }); const win = straight(box(wx, wy, ww, wh, 11), true); p.fill(win, [wy, '#6b3b22', wy + wh, '#b8692f'], 0); p.clip(win, () => {
    p.g.globalAlpha = .55; p.fill(ell(M, wy + wh * .36, ww * .42, wh * .55), '#ffb54a', 0); p.g.globalAlpha = 1; const ty = wy + clamp(H - wy - 9, R * .26, wh * .74), s = Math.min(R * .0052, ww / 330, (ty - wy - 4) / 44); for (let i = -9; i < 10; i++) p.line(straight([[M + i * ww * .056, ty], [M + i * ww * .062, ty + 9]]), 1.6, false, '#d9c3a0'); p.line(straight([[wx, ty + 2], [wx + ww, ty + 2]]), 3, false, '#e9dcc4');
    [-1, 0, 1].forEach(i => p.at(M + i * 78 * s, ty - 2, s, 0, () => { const q = p.shape([[-36, 0], [-37, -20], [-20, -40], [12, -43], [35, -24], [37, 0]], '#e9a94f', 4); p.clip(q, () => [-16, 2, 20].forEach(x => p.stroke([[x - 5, -50], [x + 4, -26], [x + 1, 2]], 3.4, '#b06a26'))); gleam(p, [[-26, -16], [-15, -31]], 5, .7, '#ffe2a8'); }));
    p.g.globalAlpha = .16; p.fill([[wx + ww * .1, wy - 4], [wx + ww * .24, wy - 4], [wx + ww * .08, wy + wh + 4], [wx - ww * .06, wy + wh + 4]], '#ffffff', 0); p.fill([[wx + ww * .3, wy - 4], [wx + ww * .35, wy - 4], [wx + ww * .19, wy + wh + 4], [wx + ww * .14, wy + wh + 4]], '#ffffff', 0); p.g.globalAlpha = 1;
  }); p.line(win, 2.6, true);
  [dx + dw * .1, dx + dw * .9].forEach(x => p.shape(box(x - 4, hy - 6, 8, 12, 2), '#b9c4c9', 2.2, { raw: 1 })); p.shape(box(dx + dw * .07, hy - 4.5, dw * .86, 9, 4), CHROME, 2.6, { raw: 1 }); p.line(straight([[dx + dw * .09, hy - 1.6], [dx + dw * .91, hy - 1.6]]), 1.6, false, '#ffffff');
  const tx = dx + dw * .7, tw = dw * .17, th = Math.min(R * .58, dh * .6), c = straight([[tx, hy - 5], [tx + tw, hy - 5], [tx + tw + 2, hy + th], [tx - 2, hy + th]], true); p.clip(c, () => gingham(p, tx - 4, hy - 6, tw + 8, th + 10, Math.max(5, tw / 7), C.tan)); p.line(c, 2.6, true);
  if (tall) { p.shape(box(-6, H - 16, W + 12, 40, 1), '#f3dfb6', 2.6, { raw: 1 }); for (let x = -6, i = 0; x < W + 20; x += 26, i++) if (i % 2) p.fill([[x, H - 15], [x + 26, H - 15], [x + 24, H + 2], [x - 4, H + 2]], C.tan, 0); [L + R * .2, Z - R * .2].forEach(x => p.shape([[x - 9, end - 1], [x + 9, end - 1], [x + 6, H - 10], [x - 6, H - 10]], '#b9c4c9', 2.6, { raw: 1 })); }
  o.fire = { x: cx, y: by, rx, ry, h: R * .34 };
}
/* ガスの 青い 火。1つ 描いた 火を、なべの そこの まわりに ならべて ゆらす。u：つよさ */
const flameArt = p => { p.shape([[-12, 0], [-11, -22], [0, -56], [11, -22], [12, 0]], '#58b4ee', 2.3, { ink: '#24629c' }); p.g.globalAlpha = .9; p.shape([[-5, -31], [0, -54], [5, -31]], '#ffb24a', 0); p.g.globalAlpha = 1; p.shape([[-7, 0], [-6.4, -13], [0, -33], [6.4, -13], [7, 0]], '#d6f4ff', 0); };
const RING = Array.from({ length: 18 }, (_, i) => i / 18 * TAU).filter(a => Math.sin(a) > -.35).sort((a, b) => Math.sin(a) - Math.sin(b));
function flames(p, f, t, u = 1) {
  const g = p.g, w = f.rx * .15, q = Math.max(1, Math.min(4, Math.ceil((scaleOf(g) || 2) * f.h / 56 * 2) / 2)), c = wide('honoo', 32, 66, 16, 61, q, flameArt); RING.forEach((a, i) => {
    const h = f.h * u * (.86 + .1 * Math.sin(t * 15 + i * 2.3) + .06 * Math.sin(t * 23 + i * 4.1)), s = Math.cos(a) * f.rx * .1 + Math.sin(t * 9 + i * 1.7) * w * .22; g.save(); g.transform(w / 12, 0, -s / 56, h / 56, f.x + Math.cos(a) * f.rx, f.y + Math.sin(a) * f.ry); stamp(g, c); g.restore();
  });
}
/* フライパン。ふちは 半径 100（たて 52） */
const PAN = { rx: 86, ry: 43 };
function panArt(p) {
  p.shape([[88, -26], [112, -44], [122, -32], [98, -10]], '#aab4ba', 3, { raw: 1 }); p.shape([[108, -40], [156, -76], [168, -78], [172, -66], [164, -56], [118, -24]], C.ki2, 3.2); p.stroke([[118, -36], [154, -64]], 3, '#ecbd84'); p.dot(161, -67, 3.4, C.kami);
  p.shape([...ell(0, 17, 95, 48, 0, 0, Math.PI), [-100, 2], [100, 2]], '#343a41', 3.4, { raw: 1 }); p.shape(ell(0, 0, 100, 52), '#525a63', 3.6, { raw: 1 }); p.shape(ell(0, 3, 89, 44), '#41484f', 2.4, { raw: 1 }); gleam(p, [[-80, -6], [-68, -24], [-40, -36]], 5, .5); gleam(p, [[70, 22], [80, 10]], 4, .35);
}
const oilOn = (p, u = 1) => { p.g.globalAlpha = .5 * u; p.shape([[-74 * u, 2], [-60 * u, -22 * u], [-18 * u, -30 * u], [30 * u, -28 * u], [68 * u, -12 * u], [74 * u, 10 * u], [46 * u, 28 * u], [0, 33 * u], [-48 * u, 26 * u]], '#f0b52e', 0); p.g.globalAlpha = 1; gleam(p, [[-52 * u, 0], [-40 * u, -16 * u], [-16 * u, -22 * u]], 3.4, .8 * u, '#fff3c0'); };
/* ホーローの 赤い なべ。ふちは 半径 100（たて 46）、水面は 87×38 */
const POT = { rx: 87, ry: 38, y: 3 };
function potArt(p) {
  [-1, 1].forEach(k => { p.line(smooth([[92 * k, 16], [116 * k, 8], [124 * k, 20], [114 * k, 33], [92 * k, 32]], false), 10); p.line(smooth([[92 * k, 16], [116 * k, 8], [124 * k, 20], [114 * k, 33], [92 * k, 32]], false), 5, false, C.kin); }); const q = smooth([[-100, 2], [-99, 46], [-90, 80], [-62, 93], [62, 93], [90, 80], [99, 46], [100, 2]], false); p.fill(q, '#de5540'); p.clip([...q, [0, 2]], () => { p.fill([[62, -10], [110, -10], [110, 100], [40, 100], [74, 70]], '#bb3e2f', 0); p.line(smooth([[-108, 16], [0, 60], [108, 16]], false), 9, false, C.kami); p.g.globalAlpha = .5; p.stroke([[-84, 40], [-80, 64], [-70, 78]], 7, '#ffb7a4'); p.g.globalAlpha = 1; }); p.line(q, 3.6, false); p.shape(ell(0, 0, 100, 46), '#fff3dc', 3.6, { raw: 1 }); p.shape(ell(0, 3, 88, 39), '#e3d3b1', 2.4, { raw: 1 });
}

/* ---- まな板と ほうちょう ---- */
const planks = (p, W, H, c = '#dba566', l = '#b57a42') => { p.fill(box(0, 0, W, H, .1), c, 0); const n = Math.max(4, Math.round(H / 66)); for (let i = 0; i <= n; i++) { const y = H * i / n; p.line(straight([[-4, y], [W + 4, y + 1]]), 2.4, false, '#9a6535'); [.32, .7].forEach((k, j) => p.line(smooth([[-4, y + H / n * k], [W * .35, y + H / n * k + 5 - j * 8], [W * .7, y + H / n * k - 3], [W + 4, y + H / n * k + 3]], false), 1.4, false, l)); } };
/* たたんだ ふきん */
const towel = (p, x, y, w, h, a, c, z = 9) => p.at(x, y, 1, a, () => { p.g.globalAlpha = .2; p.fill(box(-w / 2 + 4, -h / 2 + 6, w, h, 3), C.sumi, 0); p.g.globalAlpha = 1; const q = straight(box(-w / 2, -h / 2, w, h, 3), true); p.clip(q, () => gingham(p, -w / 2, -h / 2, w, h, z, c)); p.line(q, 2.8, true); });
function boardScene(p, W, H, o) {
  planks(p, W, H); const { x, y, w, h } = o; if (y > 34) { towel(p, x + 30, y - 6, 150, 88, -.16, C.tan); p.at(x + w - 44, y + h + 8, 1, 0, () => [[-14, 4, -.5], [0, -2, 0], [13, 5, .5]].forEach(([a, b, r]) => leaf(p, a, b + 20, 1.25, r, C.kusa))); } p.g.globalAlpha = .22; p.fill(box(x + 5, y + 8, w, h, 20), C.sumi, 0); p.g.globalAlpha = 1; p.shape(box(x, y, w, h, 20), '#f6dcae', 3.2, { raw: 1 });
  for (let i = 1; i < 6; i++) p.line(smooth([[x + 8, y + h * i / 6], [x + w / 2, y + h * i / 6 + 4], [x + w - 8, y + h * i / 6 - 2]], false), 1.3, false, '#e0b87a'); p.line(box(x + 8, y + 8, w - 16, h - 16, 15), 1.8, true, '#e0b87a'); p.shape(ell(x + w - 24, y + 24, 9, 9), '#b57a42', 2.4, { raw: 1 });
}
/* はさきが たて（x=0）に なる 洋ぼうちょう。長さ 150 */
function blade(p) { p.g.globalAlpha = .2; p.fill([[8, -58], [36, -50], [32, 40], [14, 88]], C.sumi, 0); p.g.globalAlpha = 1; p.shape([[0, -62], [27, -62], [28, -26], [25, 14], [17, 52], [6, 84], [1, 88], [0, 80]], '#e6edf0', 3.2, { raw: 1 }); p.fill([[0, -60], [7, -60], [7, 60], [1, 84]], '#ffffff', 0); p.line(straight([[8, -58], [8, 50]]), 1.5, false, '#a9b9c0'); p.shape(box(2, -76, 22, 16, 3), '#9aa5ab', 2.6, { raw: 1 }); p.shape([[4, -75], [3, -118], [9, -127], [20, -127], [25, -119], [22, -75]], '#4a3a38', 3.2); [-84, -99, -114].forEach(y => p.dot(13, y, 2.8, C.kin)); }

/* ---- まぜる うつわ（まうえから）。半径 100 ---- */
function mixBowl(p, soup) {
  p.g.globalAlpha = .22; p.shape(ell(5, 9, 108, 108), C.sumi, 0, { raw: 1 }); p.g.globalAlpha = 1; if (soup) { [-1, 1].forEach(k => p.shape([[100 * k, -22], [126 * k, -18], [130 * k, 0], [126 * k, 18], [100 * k, 22]], C.kin, 3.4)); p.shape(ell(0, 0, 108, 108), '#de5540', 3.8, { raw: 1 }); p.shape(ell(0, 0, 97, 97), '#fff3dc', 2.8, { raw: 1 }); return; }
  p.shape([...ell(0, 0, 108, 108, 0, -.5, TAU - 1.06), [66, -99], [98, -106], [110, -95], [101, -62]], '#f9cf6c', 3.8, { raw: 1 }); [103, 97].forEach((r, i) => p.line(ell(0, 0, r, r), i ? 2.4 : 4.4, true, C.kami)); p.shape(ell(0, 0, 86, 86), '#fff6e2', 2.6, { raw: 1 });
}
const spatula = p => { p.shape(box(-5, -8, 10, 96, 5), C.ki2, 3, { raw: 1 }); p.shape([[-17, -44], [0, -52], [17, -44], [19, -14], [8, 2], [-8, 2], [-19, -14]], '#e6b377', 3.2); p.stroke([[-8, -38], [6, -40]], 3, '#fbe2b8'); };
/* ステンレスの おたま */
const ladle = (p, c) => { p.shape([[34, -14], [40, -14], [97, -72], [91, -79]], '#c3ccd1', 3, { raw: 1 }); p.shape(ell(98, -80, 6, 6), '#c3ccd1', 2.6, { raw: 1 }); p.shape([[-4, 0], [4, 24], [22, 31], [40, 24], [46, 0]], '#b1bcc2', 3.2); p.shape(ell(21, 0, 25, 8), '#e3e9ec', 2.8, { raw: 1 }); if (c) p.shape(ell(21, 1, 20, 5.4), c, 1.6, { raw: 1 }); gleam(p, [[4, 12], [10, 22]], 3, .7); };
/* まぜる ばしょ：つくえと ぬの。なべの ときは コルクの なべしき */
function tableScene(p, W, H, o) {
  planks(p, W, H); const { x, y, r } = o; if (o.soup) { towel(p, x - r * .72, y - r * .86, r * 1.5, r * 1.05, -.2, C.ai2, 11); p.g.globalAlpha = .22; p.fill(ell(x + 6, y + 12, r * 1.2, r * 1.2), C.sumi, 0); p.g.globalAlpha = 1; p.shape(ell(x, y + 2, r * 1.2, r * 1.2), '#e2b178', 3.2, { raw: 1 }); for (let i = 0; i < 90; i++) { const a = p.r() * TAU, d = r * (1.02 + p.r() * .16); p.dot(x + Math.cos(a) * d, y + 2 + Math.sin(a) * d, 1.2 + p.r() * 1.6, i % 3 ? '#b98049' : '#f3cf9c'); } return; }
  towel(p, x, y, r * 2.62, r * 2.62, -.09, C.tan, r * .165);
}
/* 食卓の うえ（しあげ）：ギンガムの テーブルクロスと、レースの ふちの ランチョンマット */
function clothScene(p, W, H, o) {
  gingham(p, 0, 0, W, H, 21, '#f2b93c', '#fff6df'); const { x, y, w, h } = o, nx = Math.round(w / 12), ny = Math.max(2, Math.round(h / 12)), L = []; for (let i = 0; i <= nx; i++) L.push([x + w * i / nx, y, 0, -1], [x + w * i / nx, y + h, 0, 1]); for (let i = 1; i < ny; i++) L.push([x, y + h * i / ny, -1, 0], [x + w, y + h * i / ny, 1, 0]);
  p.g.globalAlpha = .2; p.fill(box(x + 1, y + 6, w + 6, h + 6, 10), C.sumi, 0); p.g.globalAlpha = 1; L.forEach(([a, b]) => p.shape(ell(a, b, 6.8, 6.8), C.shiro, 1.7, { raw: 1 })); L.forEach(([a, b, u, v]) => p.dot(a + u * 3.6, b + v * 3.6, 1.3, '#cbbda2'));
  p.shape(box(x, y, w, h, 5), '#7db8a4', 2.6, { raw: 1 }); p.line(box(x + 8, y + 8, w - 16, h - 16, 3), 2.2, true, '#eef7f0'); p.line(box(x + 12, y + 12, w - 24, h - 24, 2), 1.2, true, '#cfe7da');
}
/* 食卓の そえもの：コーヒーカップ・ロールパン・フォークと ナイフ・スプーン */
const SOE = {
  cup(p) { p.g.globalAlpha = .26; p.shape(ell(4, 24, 38, 14), C.sumi, 0, { raw: 1 }); p.g.globalAlpha = 1; p.shape(ell(0, 18, 38, 15), C.shiro, 2.8, { raw: 1 }); p.line(ell(0, 17, 31, 11), 2, true, C.tan); p.line(ell(26, 0, 9, 10), 7, true); p.line(ell(26, 0, 9, 10), 3, true, C.shiro); p.shape([[-24, -16], [-21, 8], [-12, 21], [12, 21], [21, 8], [24, -16]], C.shiro, 2.8); p.stroke([[-22, 2], [0, 7], [22, 2]], 2.8, C.tan); p.shape(ell(0, -16, 24, 9), C.shiro, 2.8, { raw: 1 }); p.shape(ell(0, -15, 19, 6.4), '#8a5330', 2, { raw: 1 }); p.stroke([[-8, -15], [0, -17], [8, -15]], 2, '#d8a878'); },
  roll(p) { p.g.globalAlpha = .26; p.shape(ell(4, 18, 40, 17), C.sumi, 0, { raw: 1 }); p.g.globalAlpha = 1; p.shape(ell(0, 12, 40, 19), C.shiro, 2.8, { raw: 1 }); p.line(ell(0, 11, 33, 14.4), 2, true, C.ai2); const q = p.shape([[-28, 10], [-26, -6], [-12, -17], [8, -18], [25, -7], [28, 9], [12, 16], [-14, 16]], '#e0a04c', 2.8); p.clip(q, () => [-13, 1, 15].forEach(x => p.stroke([[x - 5, -20], [x + 1, -4], [x - 2, 18]], 2.4, '#a9662a'))); gleam(p, [[-19, -2], [-11, -10]], 3.4, .7, '#ffe2a8'); },
  fork(p) {
    const F = [[-28, -11.6], [-38, -14.6], [-46, -18], [-79, -18], [-84, -15.8], [-79, -13.6], [-58, -13.6], [-56, -12.3], [-58, -11.2], [-79, -11.2], [-84, -9], [-79, -6.8], [-58, -6.8], [-56, -5.6], [-58, -4.4], [-79, -4.4], [-84, -2.2], [-79, 0], [-46, 0], [-38, -3.4], [-28, -6.4], [30, -6.2], [72, -3], [84, -4.6], [88, -9], [84, -13.4], [72, -15], [30, -11.8]], N = [[-86, 20], [-83, 14], [-72, 10.4], [-56, 9], [-6, 9], [30, 11.6], [72, 9], [84, 10.4], [88, 15], [84, 19.4], [72, 21], [30, 18.4], [-6, 20]];
    [F, N].forEach(Q => { p.g.globalAlpha = .2; p.fill(Q.map(([x, y]) => [x + 2.5, y + 4]), C.sumi, 0); p.g.globalAlpha = 1; p.shape(Q, '#e6edf0', 2.3, { raw: 1 }); }); p.line(straight([[-5, 9.6], [-5, 19.6]]), 1.8); gleam(p, [[-64, 12.6], [-34, 11.6], [-14, 12]], 1.8, .95); gleam(p, [[-24, -9.6], [30, -9.6], [66, -10]], 1.6, .95);
  },
  saji(p) {
    const B = ell(-58, 0, 26, 14), S = [[-34, -3], [30, -2.8], [72, -6], [84, -4.4], [88, 0], [84, 4.4], [72, 6], [30, 2.8], [-34, 3]]; p.g.globalAlpha = .2; p.fill(S.map(([x, y]) => [x + 2.5, y + 4]), C.sumi, 0); p.fill(ell(-55.5, 4, 26, 14), C.sumi, 0); p.g.globalAlpha = 1; p.shape(S, '#e6edf0', 2.3, { raw: 1 }); p.shape(B, '#e6edf0', 2.6, { raw: 1 }); p.shape(ell(-59, 0, 20, 9.6), '#c3ccd1', 1.4, { raw: 1 }); gleam(p, [[-71, -2.4], [-60, -5.4]], 2.8, .95); gleam(p, [[-24, -.8], [30, -.8], [66, -1.6]], 1.6, .95);
  },
};
function matProps(p, o, d, u) {
  const top = d.y - d.w * .27 - o.y, low = d.y + d.w * (d.b || .28), bot = o.y + o.h - low, s = Math.min(1.2, (top - 6) / 74), z = Math.min(1.3, o.w / 236, (bot - 10) / 42); if (s > .62) { p.at(o.x + 22 + 32 * s, o.y + top * .5 + 6, s, 0, () => SOE.cup(p)); p.at(o.x + o.w - 20 - 40 * s, o.y + top * .5 + 6, s, 0, () => SOE.roll(p)); } if (z > .55) p.at(o.x + o.w / 2, low + (bot - 6) * .5, z, 0, () => SOE[u](p));
}

/* ---- ばめんを 1まいの えに して ためる ---- */
const backs = new Map(), noBacks = () => { for (const c of backs.values()) c.width = c.height = 0; backs.clear(); };
function back(key, W, H, q, f) { const id = key + W + 'x' + H + '@' + q; let c = backs.get(id); if (!c) { if (backs.size > 7) noBacks(); c = mk(W * q, H * q); const g = c.getContext('2d'); g.scale(q, q); f(new Pen(g, 21)); printed(g, c.width, c.height); backs.set(id, c); } return c; }
