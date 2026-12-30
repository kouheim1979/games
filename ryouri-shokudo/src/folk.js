/* ---- 顔。mood：normal / happy / yum / meh / wait / mad / wow ---- */
function face(p, mood, o = {}) {
  const e = o.e || 13, y = o.y || 0, ink = o.ink || C.sumi, s = o.s || 1, brow = o.brow || ink;
  if (o.cheek) { p.g.globalAlpha = .75; [-1, 1].forEach(k => p.shape(ell((e + 9 * s) * k, y + 10 * s, 7 * s, 4.5 * s), o.cheek, 0, { raw: 1 })); p.g.globalAlpha = 1; }
  [-1, 1].forEach(k => {
    const x = e * k;
    if (mood === 'happy' || (mood === 'yum' && k > 0)) p.stroke([[x - 6 * s, y + 2 * s], [x, y - 5 * s], [x + 6 * s, y + 2 * s]], 3 * s, ink);
    else if (mood === 'wait') { p.stroke([[x - 5 * s, y], [x + 5 * s, y]], 3 * s, ink); p.stroke([[x + 6 * s * k, y - 8 * s], [x - 5 * s * k, y - 12 * s]], 2.4 * s, brow); }
    else if (mood === 'mad') { p.shape(ell(x, y + 1 * s, 3.8 * s, 4.2 * s), ink, 0, { raw: 1, off: 0 }); p.stroke([[x + 8 * s * k, y - 12 * s], [x - 5 * s * k, y - 6 * s]], 3.6 * s, brow); }
    else if (mood === 'meh') { p.shape(ell(x, y, 3.8 * s, 4.2 * s), ink, 0, { raw: 1, off: 0 }); p.stroke([[x - 6 * s, y - 4.4 * s], [x + 6 * s, y - 4.4 * s]], 2.4 * s, ink); }
    else { const r = (mood === 'wow' ? 5.4 : 4.2) * s; p.shape(ell(x, y, r, r * 1.2), ink, 0, { raw: 1, off: 0 }); p.dot(x + 1.4 * s, y - 1.8 * s, 1.5 * s, '#fff'); }
  });
  if (o.mouth === false) return; const m = y + (o.my || 13) * s;
  if (mood === 'happy') p.shape([[-7 * s, m - 3 * s], [7 * s, m - 3 * s], [4 * s, m + 6 * s], [-4 * s, m + 6 * s]], '#c13f35', 2.2 * s);
  else if (mood === 'yum') { p.stroke([[-8 * s, m - 2 * s], [0, m + 3 * s], [8 * s, m - 2 * s]], 2.4 * s, ink); p.shape([[1 * s, m + 1 * s], [8 * s, m - 1 * s], [8 * s, m + 6 * s], [3 * s, m + 7 * s]], '#ee7f77', 1.8 * s); }
  else if (mood === 'wait') p.stroke([[-6 * s, m + 2 * s], [-2 * s, m - 1 * s], [2 * s, m + 2 * s], [6 * s, m - 1 * s]], 2.2 * s, ink);
  else if (mood === 'mad') p.stroke([[-6 * s, m + 3 * s], [0, m - 1.5 * s], [6 * s, m + 3 * s]], 2.8 * s, ink);
  else if (mood === 'meh') p.stroke([[-5 * s, m + 1 * s], [6 * s, m]], 2.4 * s, ink);
  else if (mood === 'wow') p.shape(ell(0, m + 2 * s, 4.4 * s, 5.4 * s), '#c13f35', 2 * s, { raw: 1 });
  else p.stroke(o.cat ? [[-7 * s, m - 2 * s], [-3.4 * s, m + 2 * s], [0, m - 2 * s], [3.4 * s, m + 2 * s], [7 * s, m - 2 * s]] : [[-5 * s, m - 1 * s], [0, m + 2 * s], [5 * s, m - 1 * s]], 2.2 * s, ink);
}
/* ---- 洋服 ---- */
const two = f => [-1, 1].forEach(f), BODY = smooth([[-46, 54], [-41, 31], [-22, 20], [0, 18], [22, 20], [41, 31], [46, 54], [0, 57]], true);
/* シャツや ワンピースの どうたい。pat：もよう */
function wear(p, c, pat) { p.fill(BODY, c); if (pat) p.clip(BODY, pat); p.line(BODY, 2.8, true); two(k => p.stroke([[30 * k, 37], [32 * k, 57]], 1.8)); }
const inBody = (p, f) => { p.clip(BODY, f); p.line(BODY, 2.8, true); };
const crew = (p, c) => p.shape([[-19, 16], [0, 27], [19, 16], [17, 25], [0, 35], [-17, 25]], c, 2.2);                         // まるくびの えり
const collar = (p, c) => two(k => p.shape([[0, 25], [12 * k, 14], [21 * k, 17], [22 * k, 32], [10 * k, 38]], c, 2.2, { raw: 1 })); // とがった えり
const peter = (p, c, ink) => two(k => p.shape([[0, 26], [13 * k, 15], [25 * k, 20], [25 * k, 33], [12 * k, 39], [2 * k, 34]], c, 2.2, { ink })); // まるい えり
const tie = (p, c, d) => { p.shape([[-4.4, 27], [4.4, 27], [3.2, 34], [-3.2, 34]], c, 2, { raw: 1 }); const q = p.shape([[-3, 34], [3, 34], [6.4, 50], [0, 57], [-6.4, 50]], c, 2, { raw: 1 }); if (d) p.clip(q, () => [38, 45, 52].forEach(y => p.line(straight([[-8, y + 3], [8, y - 3]]), 2.2, false, d))); };
const strap = (p, c, w = 6) => inBody(p, () => two(k => p.shape([[(17 - w / 2) * k, 18], [(17 + w / 2) * k, 19], [(20 + w / 2) * k, 58], [(20 - w / 2) * k, 58]], c, 2, { raw: 1 })));
/* オーバーオール */
const bib = (p, c) => { strap(p, c, 7); inBody(p, () => { p.shape(box(-20, 37, 40, 30, 3), c, 2.4, { raw: 1 }); p.line(box(-9, 46, 18, 18, 2), 1.6, true); }); two(k => p.shape(ell(15.5 * k, 41.5, 2.8, 2.8), C.ki, 1.6, { raw: 1 })); };
/* チョッキ と ボタン */
const vest = (p, c, b = C.kin) => { inBody(p, () => { p.shape([[-31, 18], [-19, 14], [0, 46], [19, 14], [31, 18], [33, 66], [-33, 66]], c, 2.5, { raw: 1 }); p.stroke([[0, 46], [0, 58]], 1.7); }); [51].forEach(y => p.dot(4.6, y, 1.7, b)); };
/* うわぎ：しろい シャツの うえに えりの ある 上着 */
const jacket = (p, c, l) => { wear(p, c); inBody(p, () => { p.shape([[-15, 12], [15, 12], [2, 60], [-2, 60]], C.shiro, 2, { raw: 1 }); two(k => p.shape([[14 * k, 14], [24 * k, 20], [22 * k, 31], [15 * k, 32], [18 * k, 37], [2 * k, 59]], l, 2.3, { raw: 1 })); }); };
const scarf = (p, c, d) => { const q = p.shape([[-28, 19], [0, 27], [28, 19], [30, 27], [0, 39], [-30, 27]], c, 2.5); p.clip(q, () => { for (let x = -26; x < 30; x += 9) p.stroke([[x, 14], [x - 2, 42]], 2.6, d); }); p.line(q, 2.5, true); const e = p.shape([[9, 31], [20, 30], [21, 52], [11, 53]], c, 2.4, { raw: 1 }); p.clip(e, () => [36, 43, 50].forEach(y => p.stroke([[7, y], [24, y - 1]], 2.6, d))); p.line(e, 2.4, true); };
const dots = (p, c, r = 2.6) => () => { for (let y = 24, i = 0; y < 60; y += 8, i++) for (let x = -44 + (i % 2) * 5.5; x < 48; x += 11) p.dot(x, y, r, c); };
const stripes = (p, c, w = 2) => () => { for (let x = -44; x < 48; x += 9) p.line(straight([[x, 16], [x, 59]]), w, false, c); };
const border = (p, c, w = 4, z = 9) => () => { for (let y = 24; y < 64; y += z) p.line(smooth([[-50, y + 6], [0, y + 1], [50, y + 6]], false), w, false, c); };
const plaid = (p, c, d) => () => { p.g.globalAlpha = .62; for (let x = -46; x < 50; x += 17) p.fill(box(x, 12, 8, 50, .2), c, 0); for (let y = 21; y < 60; y += 17) p.fill(box(-50, y, 100, 8, .2), c, 0); p.g.globalAlpha = 1; for (let x = -34; x < 50; x += 17) p.line(straight([[x, 12], [x, 60]]), 1.4, false, d); };
const petals = (p, c, m = C.ki) => () => { for (let i = 0; i < 12; i++) p.at(-44 + i * 8.2, 28 + (i % 3) * 11, .52, i, () => { for (let k = 0; k < 5; k++) p.dot(Math.cos(k / 5 * TAU) * 5, Math.sin(k / 5 * TAU) * 5, 3.6, c); p.dot(0, 0, 2.8, m); }); };
const flower = (p, x, y, s, c, m = C.ki) => p.at(x, y, s, 0, () => { for (let i = 0; i < 5; i++) p.shape(ell(Math.cos(i / 5 * TAU - 1.57) * 6, Math.sin(i / 5 * TAU - 1.57) * 6, 4.8, 4.8), c, 1.5, { raw: 1 }); p.dot(0, 0, 3, m); });
const ribbon = (p, x, y, s, a, c = C.tan) => p.at(x, y, s, a, () => { p.shape([[0, 0], [-13, -8], [-14, 7]], c, 2.2); p.shape([[0, 0], [13, -8], [14, 7]], c, 2.2); p.shape(ell(0, 0, 4, 4.4), c, 2, { raw: 1 }); });
const glasses = (p, y, e, r = 9.6, c = C.ki3) => { two(k => { p.line(ell(e * k, y, r, r), 2.4, true, c); p.stroke([[(e + r) * k, y - 1], [(e + r + 8) * k, y - 4]], 2, c); }); p.stroke([[-(e - r), y - 1], [e - r, y - 1]], 2.2, c); };
/* もこもこの かみ：まるを ならべて、外がわだけ 線を のこす */
const curls = (p, L, c) => { L.forEach(([x, y, r]) => p.line(ell(x, y, r, r), 5, true)); L.forEach(([x, y, r]) => p.fill(ell(x, y, r, r), c, .6)); L.forEach(([x, y, r], i) => { if (i % 2) p.line(ell(x, y, r * .5, r * .5, 0, i, i + 3.4), 1.5, false, '#7a5a44'); }); };
/* 前がみ：下の ふちだけ 線を ひく */
const bangs = (p, E, c, w = 2.2) => { p.fill([...smooth(E, false), ...smooth([[30, -20], [18, -34], [0, -38], [-18, -34], [-30, -20]], false)], c, 0); p.stroke(E, w); };
const HEAD = [[-28, -6], [-24, -26], [0, -32], [24, -26], [28, -6], [20, 16], [0, 24], [-20, 16]];
const head = (p, c) => { two(k => p.shape(ell(28 * k, 0, 5, 6.4), c, 2.2, { raw: 1 })); return p.shape(HEAD, c, 2.7); };

/* ---- お客さん 12人（ならびは ゲームの FACES と おなじ） ---- */
const GUEST = {
  /* ハンチングぼうしの おとこの子。しましまシャツに オーバーオール */
  taro(p, m) {
    const c = '#b5652f'; wear(p, C.kami, border(p, C.tan, 4.4)); crew(p, C.tan); bib(p, '#4f8fb4'); p.shape([[-31, 3], [-34, -16], [-20, -32], [20, -32], [34, -16], [31, 3], [24, -8], [-24, -8]], c, 2.4); head(p, C.hada);
    bangs(p, [[-29, -2], [-24, -13], [-14, -13], [-6, -8], [2, -14], [12, -9], [22, -14], [29, -2]], c); face(p, m, { y: 1, e: 11, my: 13, cheek: C.momo }); two(k => [[17, 6], [21, 9], [16, 11]].forEach(([x, y]) => p.dot(x * k, y, 1.1, '#c9783f')));
    const q = p.shape([[-35, -17], [-38, -32], [-22, -47], [4, -50], [29, -44], [39, -29], [34, -16], [2, -25]], '#6f8fa8', 2.7); p.clip(q, () => { [[-22, -50, -13, -20], [22, -50, 14, -20], [1, -52, 0, -22]].forEach(a => p.stroke([[a[0], a[1]], [a[2] + (a[0] > 5 ? 5 : a[0] < -5 ? -5 : 0), (a[1] + a[3]) / 2], [a[2], a[3]]], 1.8, '#4b6a83')); }); p.line(q, 2.7, true); p.shape(ell(2, -50, 4.6, 3), '#5b7c96', 2.2, { raw: 1 }); p.shape([[-34, -17], [-14, -25], [14, -25], [32, -17], [24, -11], [0, -18], [-24, -11]], '#5b7c96', 2.5);
  },
  /* ふたつむすびの おんなの子。赤い ワンピース */
  hana(p, m) {
    const c = '#8d5630'; two(k => p.shape([[27 * k, -14], [44 * k, -16], [48 * k, 4], [42 * k, 20], [32 * k, 14], [36 * k, 0]], c, 2.6)); wear(p, C.tan, dots(p, '#ffe3d4', 2)); peter(p, C.shiro); ribbon(p, 0, 35, .58, 0, C.ki); p.shape([[-32, 4], [-34, -18], [-20, -38], [0, -42], [20, -38], [34, -18], [32, 4], [22, -8], [-22, -8]], c, 2.6); head(p, C.hada);
    bangs(p, [[-30, 0], [-25, -13], [-15, -16], [-8, -11], [0, -16], [8, -11], [15, -16], [25, -13], [30, 0]], c); gleam(p, [[-16, -31], [-3, -35], [9, -33]], 2.6, .4, '#d9a06c'); face(p, m, { y: 0, e: 11, my: 12, cheek: C.momo }); two(k => ribbon(p, 30 * k, -17, .72, .5 * k, C.ki));
  },
  /* くるくる髪の こども。星の シャツ */
  maru(p, m) {
    const c = '#b87a4a', h = '#3f2b20'; wear(p, C.ki); crew(p, C.ai2); p.at(0, 47, .3, 0, () => p.shape(Array.from({ length: 10 }, (_, i) => [Math.cos(i * Math.PI / 5 - 1.57) * (i % 2 ? 15 : 33), Math.sin(i * Math.PI / 5 - 1.57) * (i % 2 ? 15 : 33)]), C.ai2, 6, { raw: 1 })); two(k => p.stroke([[33 * k, 46], [45 * k, 44]], 3.4, C.ai2)); curls(p, [[-29, -8, 10], [-31, -22, 11], [-21, -34, 12], [-5, -40, 12], [11, -39, 12], [25, -31, 12], [32, -18, 11], [29, -5, 9]], h); head(p, c); curls(p, [[-21, -25, 8], [-9, -28, 8], [4, -28, 8], [17, -26, 8]], h); face(p, m, { y: 0, e: 11, my: 13, cheek: '#d9764e' });
  },
  /* ベレーぼうの おねえさん。しましまの シャツ */
  haru(p, m) {
    const h = '#3d2b27'; p.shape([[-31, 24], [-37, 2], [-33, -24], [0, -40], [33, -24], [37, 2], [31, 24], [20, 20], [-20, 20]], h, 2.6); wear(p, C.shiro, border(p, '#35536b', 3.6, 8)); crew(p, C.shiro); head(p, C.hada); bangs(p, [[-30, 7], [-28, -6], [-19, -11], [-6, -14], [8, -13], [20, -10], [28, -5], [30, 7]], h); face(p, m, { y: 1, e: 11, my: 12, cheek: C.momo, s: .95 }); two(k => p.shape(ell(30 * k, 12, 2.8, 2.8), C.ki, 1.6, { raw: 1 }));
    const q = p.shape([[-32, -17], [-40, -31], [-26, -47], [4, -52], [33, -43], [42, -28], [30, -17], [0, -26]], C.shu, 2.8); p.clip(q, () => p.stroke([[-34, -30], [-20, -41], [2, -46]], 4, '#ef8d78')); p.line(q, 2.8, true); p.stroke([[3, -51], [6, -59]], 3.4); p.stroke([[-31, -17], [0, -25], [30, -17]], 3.4, '#9f2f24');
  },
  /* めがねの せんせい。シャツと チョッキと ネクタイ */
  sensei(p, m) {
    const h = '#6b442b'; wear(p, C.shiro, stripes(p, '#cfe0ea', 1.8)); vest(p, C.matsu); tie(p, C.tan, C.ki); collar(p, C.shiro); p.shape([[-31, 2], [-34, -16], [-26, -34], [-6, -42], [12, -40], [29, -31], [34, -14], [31, 2], [24, -8], [-24, -8]], h, 2.6); head(p, C.hada); bangs(p, [[-30, -1], [-25, -14], [-15, -22], [-4, -18], [8, -22], [23, -17], [30, -1]], h); gleam(p, [[-14, -31], [0, -35], [12, -33]], 2.4, .4, '#c79a72');
    face(p, m, { y: 0, e: 11.5, my: 15, cheek: C.momo, s: .9 }); glasses(p, 0, 11.5);
  },
  /* おだんご髪の おばあさん。レースの えりと カーディガン */
  obaa(p, m) {
    p.shape(ell(0, -42, 13, 10.5), '#c3beb6', 2.6, { raw: 1 }); p.stroke([[-7, -43], [0, -39], [8, -44]], 1.6, '#8d8780'); ribbon(p, 0, -34, .5, 0, C.murasaki); wear(p, C.murasaki); inBody(p, () => p.shape([[-13, 14], [13, 14], [5, 62], [-5, 62]], '#fdf1de', 2.1, { raw: 1 })); [44, 52].forEach(y => two(k => p.dot(9.6 * k, y, 1.8, C.kami))); peter(p, C.shiro); two(k => [[24, 32], [18, 36], [11, 38]].forEach(([x, y]) => p.shape(ell(x * k, y, 3.2, 3), C.shiro, 1.4, { raw: 1 }))); p.shape(ell(0, 33, 4.2, 5), C.mint, 2, { raw: 1 });
    p.shape([[-32, 2], [-34, -18], [-20, -35], [0, -39], [20, -35], [34, -18], [32, 2], [24, -8], [-24, -8]], '#c3beb6', 2.6); head(p, '#f4d3b2'); bangs(p, [[-30, 0], [-22, -17], [0, -26], [22, -17], [30, 0]], '#cfcac2'); [[-12, -33, -20, -22], [0, -36, 0, -28], [12, -33, 20, -22]].forEach(a => p.stroke([[a[0], a[1]], [a[2], a[3]]], 1.6, '#928c85')); face(p, m, { y: 0, e: 11, my: 14, cheek: C.momo, s: .86, brow: '#8d8780' }); glasses(p, 0, 11, 8.8, C.murasaki); two(k => p.stroke([[15 * k, 12], [18 * k, 16]], 1.5, '#b98a68'));
  },
  /* 山高ぼうの おじいさん。白い ひげと ちょうネクタイ */
  ojii(p, m) {
    jacket(p, '#a9764a', '#c08e5f'); [44, 51].forEach(y => p.dot(0, y, 1.7, C.ki3)); ribbon(p, 0, 31, .72, 0, C.tan); two(k => p.shape([[22 * k, -16], [36 * k, -18], [41 * k, -4], [35 * k, 9], [24 * k, 4]], C.shiro, 2.4)); head(p, '#f5cfa9'); face(p, m, { y: -1, e: 11, mouth: false, cheek: C.momo, s: .92, brow: '#ffffff' });
    if (m !== 'wait' && m !== 'mad') two(k => p.shape([[5 * k, -11], [13 * k, -15], [20 * k, -10], [13 * k, -9]], C.shiro, 1.7)); if (m === 'happy' || m === 'wow' || m === 'yum') p.shape([[-5, 14], [5, 14], [3, 21], [-3, 21]], '#c13f35', 1.8); p.shape([[0, 7], [10, 8], [23, 14], [13, 16], [0, 13], [-13, 16], [-23, 14], [-10, 8]], C.shiro, 2.2); p.shape(ell(0, 6, 4, 3), '#eba98a', 1.6, { raw: 1 });
    const q = p.shape([[-25, -19], [-25, -40], [-12, -52], [12, -52], [25, -40], [25, -19]], '#7b5342', 2.7); p.clip(q, () => { p.fill(box(-30, -31, 60, 9, 1), C.tan, 0); p.stroke([[-17, -36], [-14, -45], [-6, -49]], 3.4, '#a67a63'); }); p.line(q, 2.7, true); p.shape([[-41, -20], [-24, -24], [0, -26], [24, -24], [41, -20], [27, -14], [0, -17], [-27, -14]], '#7b5342', 2.7);
  },
  /* スカーフの おかみさん。花もようの ワンピース */
  oren(p, m) {
    const c = '#96602f'; curls(p, [[-33, -4, 10], [-39, -18, 12], [-33, -33, 13], [-19, -44, 13], [0, -48, 13], [19, -44, 13], [33, -33, 13], [39, -18, 12], [33, -4, 10]], '#33251e'); wear(p, C.kusa, petals(p, '#fff3d0', C.tan)); collar(p, C.kami); p.shape(ell(0, 33, 3.4, 3.4), C.tan, 1.8, { raw: 1 }); head(p, c); const q = smooth([[-33, -12], [-29, -27], [0, -36], [29, -27], [33, -12], [0, -22]], true); p.fill(q, C.tan); p.clip(q, () => { for (let x = -32, i = 0; x < 34; x += 7, i++) p.dot(x, -25 + Math.abs(x) * .22 + (i % 2) * 6 - 3, 1.9, C.kami); }); p.line(q, 2.6, true); p.shape([[-1, -33], [-17, -47], [-20, -34]], C.tan, 2.4); p.shape([[1, -33], [17, -47], [20, -34]], C.tan, 2.4); p.shape(ell(0, -33, 5.4, 5), C.tan, 2.3, { raw: 1 });
    face(p, m, { y: 1, e: 11, my: 13, cheek: '#c8582f' }); two(k => p.line(ell(30 * k, 11, 4.6, 5.4), 2.6, true, C.kin));
  },
  /* 山を こえて きた たびびと。はねの ついた 緑の ぼうし */
  kin(p, m) {
    p.shape([[-34, 7], [-39, -8], [-34, -26], [-18, -38], [18, -38], [35, -26], [39, -6], [32, 9], [22, -6], [-22, -6]], '#e8ba52', 2.7); wear(p, C.shiro, plaid(p, '#a7cfe0', C.ai2)); strap(p, C.ki3, 6); collar(p, C.shiro); head(p, '#f9dcc1'); bangs(p, [[-31, 5], [-27, -7], [-20, -15], [-13, -9], [-3, -16], [6, -9], [16, -15], [26, -8], [31, 5]], '#edc25f'); face(p, m, { y: 1, e: 11, my: 13, cheek: C.momo }); if (m === 'normal' || m === 'wow') two(k => p.dot(11 * k, 1, 2.4, '#3f7fb5'));
    p.stroke([[24, -31], [38, -46], [38, -60]], 2.2, C.ki3); p.shape([[25, -30], [30, -46], [38, -61], [43, -48], [36, -35]], C.kami, 2.3); p.stroke([[27, -31], [38, -56]], 1.6, C.nezu); const q = p.shape([[-26, -18], [-22, -39], [-8, -50], [3, -43], [16, -48], [25, -36], [28, -18]], C.ai, 2.7); p.clip(q, () => { p.fill(box(-32, -31, 66, 8, 1), C.kin, 0); p.stroke([[-15, -36], [-9, -44]], 3, '#6fa892'); }); p.line(q, 2.7, true); p.shape([[-41, -17], [-22, -23], [0, -25], [24, -23], [40, -19], [27, -12], [0, -16], [-28, -11]], C.ai, 2.7);
  },
  /* さばトラの ねこ。青い うわぎに ちょうネクタイ */
  tora(p, m) {
    jacket(p, '#4a6f94', '#5f87ad'); p.dot(0, 46, 1.8, C.ki3); two(k => { p.shape([[10 * k, -26], [27 * k, -45], [32 * k, -14]], '#a7a49d', 2.7); p.shape([[16 * k, -25], [25 * k, -36], [27 * k, -18]], C.momo, 0); }); const q = smooth([[-35, -2], [-28, -24], [0, -31], [28, -24], [35, -2], [25, 17], [0, 23], [-25, 17]], true); p.fill(q, '#b5b2ab');
    p.clip(q, () => { p.shape([[-16, 24], [-15, 8], [0, 1], [15, 8], [16, 24]], C.shiro, 0); [[[0, -33], [0, -18]], [[-9, -32], [-8, -20]], [[9, -32], [8, -20]], [[-38, -4], [-26, -2]], [[-36, 5], [-26, 5]], [[38, -4], [26, -2]], [[36, 5], [26, 5]]].forEach(P => p.stroke(P, 3.8, '#6f6b66')); }); p.line(q, 2.9, true); face(p, m, { y: -1, cheek: C.sakura, cat: 1, my: 13 }); p.shape([[-3.4, 5], [3.4, 5], [0, 9]], C.momo, 1.4); two(k => { p.stroke([[21 * k, 8], [39 * k, 5]], 1.5); p.stroke([[21 * k, 12], [38 * k, 14]], 1.5); }); ribbon(p, 0, 32, .92, 0, C.tan);
  },
  /* くま。チェックの シャツと 黄色い マフラー */
  kuma(p, m) {
    wear(p, C.tan, plaid(p, '#7d2f28', '#4a201d')); two(k => { p.shape(ell(27 * k, -27, 12, 12), '#8a5733', 2.7, { raw: 1 }); p.shape(ell(27 * k, -27, 6, 6), '#d9a06a', 0, { raw: 1 }); }); scarf(p, C.ki, '#e0912c'); p.shape([[-39, -2], [-31, -27], [0, -35], [31, -27], [39, -2], [28, 19], [0, 26], [-28, 19]], '#9a643c', 2.9); p.shape(ell(0, 10, 16, 12), '#ecd0a0', 1.8, { raw: 1 }); face(p, m, { e: 17, y: -5, my: 20, cheek: '#d98a5e' }); p.shape(ell(0, 5, 5.4, 4), C.sumi, 0, { raw: 1, off: 0 });
  },
  /* うさぎ。レースの えりの もも色ワンピース */
  usa(p, m) {
    wear(p, '#f0909c', petals(p, '#fde3e4')); peter(p, C.shiro); ribbon(p, 0, 35, .62, 0, C.ai2); [[-14, -.2], [14, .14]].forEach(([x, r]) => p.at(x, -24, 1, r, () => { p.shape([[-8, 4], [-9, -22], [0, -36], [9, -22], [8, 4]], C.shiro, 2.6); p.shape([[-3.5, 0], [-4, -20], [0, -28], [4, -20], [3.5, 0]], C.momo, 0); })); p.shape([[-33, -4], [-26, -24], [0, -32], [26, -24], [33, -4], [24, 16], [0, 24], [-24, 16]], C.shiro, 2.9); face(p, m, { y: -2, cheek: C.sakura, my: 13, cat: 1 }); p.shape([[-3, 5], [3, 5], [0, 8]], C.momo, 1.4); ribbon(p, 19, -25, .78, .3, C.ai2);
  },
};
const FOLK = ['taro', 'hana', 'maru', 'haru', 'sensei', 'obaa', 'ojii', 'oren', 'kin', 'tora', 'kuma', 'usa'];

/* ---- 料理長：ちゃとらの ねこ。コックぼうと 白い コックコート、赤い スカーフ ---- */
const FUR = '#f0a24a', FUR2 = '#cf7426';
const paw = (p, c = FUR) => { p.shape([[-11, 24], [-13, 2], [-12, -10], [-6, -17], [0, -15], [6, -17], [12, -10], [13, 2], [11, 24]], c, 2.8); p.shape([[-7, 1], [0, -5], [7, 1], [4, 7], [-4, 7]], C.momo, 1.6); [[-7, -7], [0, -10.5], [7, -7]].forEach(([x, y]) => p.shape(ell(x, y, 2.6, 3), C.momo, 1.3, { raw: 1 })); };
const cuff = p => { p.shape(box(-15, 13, 30, 12, 4), C.shiro, 2.6, { raw: 1 }); p.stroke([[-12, 20], [12, 20]], 1.6, C.ai2); };
/* コックぼう。かぶる ところが (0,0) */
const toque = p => { const q = p.shape([[-19, -8], [-31, -17], [-29, -32], [-15, -37], [0, -42], [15, -37], [29, -32], [31, -17], [19, -8]], C.shiro, 2.9); p.clip(q, () => { [[-12, -10, -15, -26], [0, -10, 0, -28], [12, -10, 15, -26]].forEach(a => p.stroke([[a[0], a[1]], [a[2], a[3]]], 1.9, '#c9c2b4')); p.g.globalAlpha = .5; p.fill(ell(24, -20, 9, 16), '#e6dfd0', 0); p.g.globalAlpha = 1; }); p.line(q, 2.9, true); p.shape([[-20, -11], [0, -14], [20, -11], [21, 4], [0, 1], [-21, 4]], C.shiro, 2.8); };
const catHead = (p, m) => {
  two(k => { p.shape([[9 * k, -26], [29 * k, -47], [35 * k, -13]], FUR, 2.8); p.shape([[17 * k, -27], [27 * k, -37], [30 * k, -19]], C.momo, 0); });
  const q = smooth([[-38, -3], [-31, -26], [0, -34], [31, -26], [38, -3], [27, 17], [0, 24], [-27, 17]], true); p.fill(q, FUR); p.clip(q, () => { p.shape([[-20, 26], [-18, 8], [-7, 1], [7, 1], [18, 8], [20, 26]], C.shiro, 0); [[[-42, -4], [-28, -2]], [[-40, 6], [-28, 6]], [[42, -4], [28, -2]], [[40, 6], [28, 6]], [[-25, -32], [-21, -21]], [[25, -32], [21, -21]]].forEach(P => p.stroke(P, 3.8, FUR2)); }); p.line(q, 3, true);
  face(p, m, { y: -2, e: 14, cheek: '#f48f74', cat: 1, my: 14 }); p.shape([[-3.6, 6], [3.6, 6], [0, 10]], C.tan, 1.5); two(k => { p.stroke([[22 * k, 8], [42 * k, 5]], 1.6); p.stroke([[22 * k, 12], [41 * k, 15]], 1.6); }); p.at(0, -28, 1, 0, () => toque(p));
};
const kerchief = p => { p.shape([[-26, 19], [0, 29], [26, 19], [24, 12], [0, 18], [-24, 12]], C.tan, 2.4); p.shape([[-2, 25], [-13, 39], [-2, 36], [7, 41], [5, 25]], C.tan, 2.2); p.shape(ell(0, 26, 4.6, 4.2), C.tan, 2, { raw: 1 }); };
function chef(p, m = 'normal', o = {}) {
  p.shape([[-38, 57], [-34, 31], [-17, 20], [17, 20], [34, 31], [38, 57]], C.shiro, 2.8); p.stroke([[-26, 38], [-27, 57]], 1.8); p.stroke([[26, 38], [27, 57]], 1.8); p.stroke([[14, 24], [16, 57]], 1.8); [42, 51].forEach(y => [-9, 9].forEach(x => p.shape(ell(x, y, 2.5, 2.5), C.kin, 1.6, { raw: 1 }))); kerchief(p); catHead(p, m);
  if (o.paw) { p.shape([[-51, 36], [-38, 29], [-27, 40], [-25, 57], [-48, 57]], C.shiro, 2.7); p.at(-44, 17, .94, -.2, () => { paw(p); cuff(p); }); }
}
/* ぜんしん（だいめいの 店の まえ）。足の うらが y=106 */
function chefAll(p, m) {
  p.shape([[24, 92], [44, 94], [56, 80], [52, 62], [60, 58], [66, 76], [58, 98], [38, 106], [22, 102]], FUR, 2.8); [[55, 92, 62, 97], [60, 76, 67, 78]].forEach(a => p.stroke([[a[0], a[1]], [a[2], a[3]]], 3.6, FUR2)); two(k => p.shape([[4 * k, 84], [21 * k, 84], [22 * k, 98], [27 * k, 104], [20 * k, 108], [4 * k, 107]], FUR, 2.8)); two(k => p.stroke([[14 * k, 101], [14 * k, 107]], 1.8));
  p.shape([[-29, 92], [-34, 50], [-28, 26], [0, 19], [28, 26], [34, 50], [29, 92], [0, 95]], C.shiro, 2.9); p.stroke([[9, 26], [11, 54]], 1.8); [36, 46].forEach(y => [-7, 7].forEach(x => p.shape(ell(x - 1, y, 2.5, 2.5), C.kin, 1.6, { raw: 1 })));
  p.shape([[-29, 56], [0, 59], [29, 56], [30, 89], [0, 93], [-30, 89]], C.ai, 2.6); p.line(box(-11, 68, 22, 15, 3), 1.9, true, '#8fc0ac'); p.stroke([[-32, 56], [0, 60], [32, 56]], 3.4, '#8fc0ac');
  /* みぎ手に フライパン */
  p.at(47, 50, .86, .3, () => { p.shape([[-5, 2], [5, 2], [6, -26], [-6, -26]], C.ki3, 2.6); p.shape(ell(0, -47, 24, 24), '#4a525a', 3.2, { raw: 1 }); p.shape(ell(0, -47, 17.5, 17.5), '#5f6871', 2, { raw: 1 }); gleam(p, [[-13, -44], [-9, -56], [0, -61]], 3.2, .6); }); p.shape([[24, 30], [36, 34], [51, 46], [47, 58], [33, 54], [25, 46]], C.shiro, 2.7); p.shape(ell(48, 51, 9.4, 8.6), FUR, 2.6, { raw: 1 }); p.stroke([[47, 44], [49, 50]], 1.8); p.stroke([[52, 45], [53, 51]], 1.8);
  kerchief(p); catHead(p, m);
}
/* ふる ほうの 手（かたが 0,0） */
const waveArm = p => { p.shape([[-4, 8], [-20, 2], [-27, -14], [-14, -20], [-6, -10], [8, -8]], C.shiro, 2.7); p.at(-22, -32, .84, -.12, () => paw(p)); p.shape([[-31, -12], [-12, -20], [-10, -13], [-29, -5]], C.shiro, 2.3); };
const guestSprite = (k, m, px) => sprite('g:' + k + m, px, p => GUEST[k](p, m), seedOf(k), 1.3);
const chefSprite = (m, px, paw = 0) => sprite('ch:' + m + paw, px, p => p.at(0, 6, 1, 0, () => chef(p, m, { paw })), 3, 1.42);
/* 手まえから のびる ねこの手（甲の がわ）。ゆび先が (0,-38)、そでは 下へ */
const pawBack = p => { const q = p.shape([[-17, 34], [-18, 4], [-20, -18], [-12, -34], [0, -38], [12, -34], [20, -18], [18, 4], [17, 34]], FUR, 3); p.clip(q, () => { p.fill(smooth([[-30, -14], [-10, -10], [10, -10], [30, -14], [30, -50], [-30, -50]], true), '#fff6e6', 0); [[-22, 6, -6, 9], [22, 8, 6, 11], [-22, 20, -8, 22], [22, 21, 8, 23]].forEach(a => p.stroke([[a[0], a[1]], [a[2], a[3]]], 4, FUR2)); }); p.line(q, 3, true); [-6, 6].forEach(x => p.stroke([[x, -36], [x * .9, -23]], 2.4)); p.shape([[-23, 28], [23, 28], [27, 62], [-27, 62]], C.shiro, 3); p.shape([[-24, 27], [24, 27], [25, 41], [-25, 41]], C.shiro, 2.7, { raw: 1 }); [-9, 9].forEach(x => p.shape(ell(x, 34, 2.8, 2.8), C.kin, 1.8, { raw: 1 })); };
const pawSprite = px => sprite('paw', px, p => p.at(0, -8, .9, 0, () => pawBack(p)), 4, 1.3);
