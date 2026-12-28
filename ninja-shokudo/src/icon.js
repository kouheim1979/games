/* ===== ちいさな しるし（これも ぜんぶ 筆で描く） ===== */
const ICON = {
  koe(p) { p.shape([[-40, -14], [-20, -14], [2, -34], [2, 34], [-20, 14], [-40, 14]], C.ai2, 6, { raw: 1 }); p.stroke([[14, -14], [21, 0], [14, 14]], 6.5); p.stroke([[27, -26], [39, 0], [27, 26]], 6.5); },
  oto(p) { p.shape(ell(-17, 26, 15, 11, -.3), C.tan, 5.5, { raw: 1 }); p.line(straight([[-3, 24], [-3, -34]]), 7); p.stroke([[-3, -34], [14, -22], [27, -8], [23, 8]], 8); },
  otonashi(p) { ICON.oto(p); p.line(straight([[-38, -36], [38, 38]]), 9, false, C.shu); },
  maki(p) { p.shape(box(-34, -22, 68, 44, 4), C.kami, 5, { raw: 1 }); [-12, 0, 12].forEach(x => p.line(straight([[x, -12], [x, 12]]), 4, false, C.ai2)); [-36, 36].forEach(x => p.shape(box(x - 7, -32, 14, 64, 6), C.kusa, 5, { raw: 1 })); },
  memo(p) { p.at(0, 0, 1, -.1, () => { p.shape(box(-28, -36, 56, 72, 4), C.kami, 5.5, { raw: 1 }); [-16, 0, 16].forEach(y => p.line(straight([[-16, y], [16, y]]), 5, false, C.ai2)); }); },
  yubi(p) { p.shape([[-8, -44], [5, -46], [9, -12], [30, -6], [38, 8], [32, 34], [22, 46], [-10, 46], [-32, 14], [-24, 6], [-8, 16]], C.hada, 5.5); [12, 22].forEach(x => p.stroke([[x, -4], [x + 1, 8]], 3.6)); },
  ie(p) { p.shape([[-28, -4], [28, -4], [26, 38], [-26, 38]], C.kami, 5.5, { raw: 1 }); p.shape([[-44, 0], [0, -40], [44, 0], [34, 4], [0, -24], [-34, 4]], C.tan, 5.5, { raw: 1 }); p.shape(box(-9, 12, 18, 26, 2), C.ai2, 5, { raw: 1 }); },
  zukan(p) { p.shape([[-42, -26], [-20, -32], [0, -24], [20, -32], [42, -26], [42, 30], [20, 24], [0, 32], [-20, 24], [-42, 30]], C.kami, 5.5, { raw: 1 }); p.line(straight([[0, -24], [0, 32]]), 5); p.shape(ell(-21, -3, 12, 9), '#efab3c', 4, { raw: 1 }); [-10, 2].forEach(y => p.line(straight([[11, y], [32, y - 3]]), 4.4, false, C.ai2)); },
  mise(p) { p.shape(box(-34, -8, 68, 46, 2), '#ffe0a0', 5.5, { raw: 1 }); p.shape([[-44, -14], [-30, -38], [30, -38], [44, -14]], C.ai2, 5.5, { raw: 1 }); [-22, 0, 22].forEach((x, i) => p.shape([[x - 11, -14], [x + 11, -14], [x + 10, 6], [x - 10, 6]], i % 2 ? C.kami : C.tan, 4, { raw: 1 })); },
  jouren(p) { put(p.g, sprite('g:pyonhappyi', 120, q => q.at(0, 6, .98, 0, () => GUEST.pyon(q, 'happy')), 4, 1.3), 0, 0, 92); },
  hirameki(p) { p.shape([[-30, 0], [30, 0], [27, 32], [0, 39], [-27, 32]], C.ai, 5.5); p.shape(ell(0, 0, 32, 9), '#efab3c', 5, { raw: 1 }); [[-32, 8], [32, 8]].forEach(([x, y]) => p.stroke([[x, y], [x * 1.3, y + 4], [x * 1.15, y + 15]], 5)); p.at(0, -26, .6, .1, () => { const q = []; for (let i = 0; i < 10; i++) { const a = i * Math.PI / 5 - Math.PI / 2, r = i % 2 ? 15 : 34; q.push([Math.cos(a) * r, Math.sin(a) * r]); } p.shape(q, C.ki, 8, { raw: 1 }); }); },
  kiroku(p) { p.shape(ell(0, 0, 39, 39), '#fff', 0, { raw: 1 }); p.line(ell(0, 0, 38, 38), 7, true, C.shu); p.line(ell(0, 0, 29, 29), 3.4, true, C.shu); fude(p, '食', -21, -23, .43, C.shu); },
  oya(p) { const q = []; for (let i = 0; i < 32; i++) { const a = i / 32 * TAU, r = i % 4 < 2 ? 41 : 31; q.push([Math.cos(a) * r, Math.sin(a) * r]); } p.shape(q, C.kin, 5.5, { raw: 1 }); p.shape(ell(0, 0, 13, 13), C.kami, 5.5, { raw: 1 }); },
  hatena(p) { p.shape(ell(0, 0, 40, 40), C.sora, 5.5, { raw: 1 }); p.stroke([[-14, -12], [-8, -24], [8, -24], [14, -12], [2, 0], [0, 9]], 9); p.dot(0, 22, 6); },
  hoshi(p) { const q = []; for (let i = 0; i < 10; i++) { const a = i * Math.PI / 5 - Math.PI / 2, r = i % 2 ? 20 : 44; q.push([Math.cos(a) * r, 3 + Math.sin(a) * r]); } p.shape(q, C.ki, 5.5, { raw: 1 }); p.stroke([[-10, -10], [-2, -22]], 4.5, '#fff1c0'); },
  hoshi0(p) { const q = []; for (let i = 0; i < 10; i++) { const a = i * Math.PI / 5 - Math.PI / 2, r = i % 2 ? 20 : 44; q.push([Math.cos(a) * r, 3 + Math.sin(a) * r]); } p.shape(q, '#e5dabd', 4.5, { raw: 1, ink: '#a9977a' }); },
  haato(p) { p.shape([[0, 38], [-38, 4], [-40, -18], [-24, -34], [-8, -30], [0, -16], [8, -30], [24, -34], [40, -18], [38, 4]], C.tan, 5.5); p.stroke([[-27, -10], [-22, -20]], 5, '#ffd2c4'); },
  haato0(p) { p.shape([[0, 38], [-38, 4], [-40, -18], [-24, -34], [-8, -30], [0, -16], [8, -30], [24, -34], [40, -18], [38, 4]], '#e5dabd', 4.5, { ink: '#a9977a' }); },
  mon(p) { p.shape(ell(0, 0, 41, 41), C.ki, 5.5, { raw: 1 }); p.line(ell(0, 0, 31, 31), 3.4, true, C.ki3); p.shape(box(-11, -11, 22, 22, 1), C.kami, 5, { raw: 1 }); },
  tojiru(p) { p.line(straight([[-27, -27], [27, 27]]), 12); p.line(straight([[27, -27], [-27, 27]]), 12); },
};
const uiIcon = (k, px) => sprite('u:' + k, px, p => ICON[k](p), 8, 1.12);
