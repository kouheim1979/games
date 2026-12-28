/* ===== どうぐ ===== */
const $ = (s, r = document) => r.querySelector(s);
const el = (tag, o = {}, ...kids) => {
  const e = document.createElement(tag);
  for (const k in o) { const v = o[k]; if (v === null || v === undefined || v === false) continue; if (k === 'on') for (const n in v) e.addEventListener(n, v[n]); else if (k === 'cls') e.className = v; else if (k === 'css') e.style.cssText = v; else e.setAttribute(k, v === true ? '' : v); }
  for (const c of kids.flat(9)) if (c !== null && c !== undefined && c !== false) e.append(c);
  return e;
};
/* なかみを いれかえる（null は とばす） */
const fill = (e, ...k) => { e.replaceChildren(...k.flat(9).filter(x => x !== null && x !== undefined && x !== false && x !== '')); return e; };
const btn = (txt, f, cls = '', o = {}) => el('button', { type: 'button', cls: 'b ' + cls, on: { click: f }, ...o }, txt);
/* ためてある えを、ページに おける かたちに うつす */
const pic = (c, w, cls = '') => { const e = mk(c.width, c.height); e.getContext('2d').drawImage(c, 0, 0); e.className = 'pic ' + cls; e.style.width = w + 'px'; e.setAttribute('aria-hidden', 'true'); return e; };
const dpr = () => Math.min(2, Math.max(1, window.devicePixelRatio || 1));
const dishPic = (d, w, top) => { const q = dpr(), h = w * .9, c = mk(w * q, h * q), k = c.getContext('2d'); k.scale(q, q); drawDish(k, d, w / 2, h * (d.b === 'glass' ? .58 : .57), w * .94, top, q); c.className = 'pic'; c.style.width = w + 'px'; c.setAttribute('aria-hidden', 'true'); return c; };
const clamp = (v, a, b) => Math.max(a, Math.min(b, v)), lerp = (a, b, t) => a + (b - a) * t, pick = a => a[Math.floor(Math.random() * a.length)];
const ease = t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2, out = t => 1 - Math.pow(1 - t, 3), back2 = t => 1 + 2.7 * Math.pow(t - 1, 3) + 1.7 * Math.pow(t - 1, 2);
const shuffle = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const hex = c => [1, 3, 5].map(i => parseInt(c.slice(i, i + 2), 16)), mix = (a, b, t) => { const p = hex(a), q = hex(b); return '#' + p.map((v, i) => Math.round(lerp(v, q[i], t)).toString(16).padStart(2, '0')).join(''); };
const mon = n => Math.round(n).toLocaleString('ja-JP');
const calm = () => { try { return matchMedia('(prefers-reduced-motion: reduce)').matches; } catch { return false; } };
const nameOf = k => FOOD[k] ? FOOD[k][0] : k, plain = t => String(t).replace(/\u200b/g, '');
const today = () => { const d = new Date(); return (d.getMonth() + 1) * 100 + d.getDate(); };
const inSeason = d => { if (!d.season) return true; const [a, b] = d.season, n = today(); return a <= b ? n >= a && n <= b : n >= a || n <= b; };

/* ===== きろく（この たんまつの なかだけに ほぞん） ===== */
const KEY = 'ninja-shokudo:v1';
const fresh = () => ({ v: 1, rev: 0, day: 1, yen: 0, star: 0, served: 0, three: 0, allday: 0, shoo: 0, liked: 0, book: {}, folk: {}, read: {}, tool: {}, own: [], deco: { noren: 'ai', niwa: 'yoru', chochin: 'aka', oki: [] }, stamp: [], idea: [], hint: {}, set: { mode: '', se: 1, bgm: 1, voice: 1 }, cur: null });
const num = (v, a, b, d = a) => Number.isFinite(v) ? clamp(Math.round(v), a, b) : d, obj = v => v && typeof v === 'object' && !Array.isArray(v) ? v : {}, arr = v => Array.isArray(v) ? v : [];
/* 好きに作った料理を、こわれない形にそろえる */
function ideaFix(o, i) {
  o = obj(o); const V = k => FOOD[k] && FOOD[k][1] === 'V' && ART[k], kind = (k, t) => FOOD[k] && FOOD[k][1] === t && ART[k];
  const v = arr(o.v).filter(V).slice(0, 3); if (!v.length || !MODE[o.m] || !kind(o.l, 'L') || !kind(o.s, 'S')) return null;
  return makeIdea({ n: String(o.n || '').slice(0, 24), m: o.m, l: o.l, s: o.s, v, mt: kind(o.mt, 'M') ? o.mt : null, t: TOPS[o.t] ? o.t : '' }, 'x' + i);
}
function clean(s) {
  s = obj(s); const f = fresh(), o = { ...f };
  o.rev = num(s.rev, 0, 1e9); o.day = num(s.day, 1, 99999); o.yen = num(s.yen, 0, 9999999); for (const k of ['star', 'served', 'three', 'allday', 'shoo', 'liked']) o[k] = num(s[k], 0, 9999999);
  for (const k in obj(s.book)) if (DID[k]) { const b = obj(s.book[k]); o.book[k] = { n: num(b.n, 1, 999999), best: num(b.best, 1, 3), max: num(b.max, 0, 100), top: topFix(b.top) }; }
  for (const k in obj(s.folk)) if (FID[k]) o.folk[k] = num(s.folk[k], 0, 99999); for (const k in obj(s.read)) if (FID[k]) o.read[k] = num(s.read[k], 0, 5);
  for (const k in obj(s.tool)) if (TOOL[k]) o.tool[k] = num(s.tool[k], 0, 3);
  o.own = [...new Set(arr(s.own))].filter(x => { const [a, b] = String(x).split('.'); return DECO[a] && DECO[a].a.some(z => z[0] === b); }); FOLK.forEach(f => { const k = 'oki.' + f.gift; if ((o.folk[f.id] || 0) >= HEART[4]) { if (!o.own.includes(k)) o.own.push(k); } else o.own = o.own.filter(x => x !== k); });
  const d = obj(s.deco), has = (a, b) => DECO[a].a.some(z => z[0] === b && (!z[2] || o.own.includes(a + '.' + b))); for (const k of ['noren', 'niwa', 'chochin']) if (has(k, d[k])) o.deco[k] = d[k]; o.deco.oki = [...new Set(arr(d.oki))].filter(x => has('oki', x)).slice(0, 6);
  o.stamp = [...new Set(arr(s.stamp))].filter(x => STAMP.some(y => y[0] === x)); o.idea = arr(s.idea).slice(0, 12).map(ideaFix).filter(Boolean); o.hint = Object.fromEntries(Object.keys(obj(s.hint)).slice(0, 40).map(k => [k, 1]));
  const t = obj(s.set); o.set = { mode: ['easy', 'norm'].includes(t.mode) ? t.mode : '', se: t.se === 0 ? 0 : 1, bgm: t.bgm === 0 ? 0 : 1, voice: num(t.voice, 0, 2, 1) };
  const c = obj(s.cur), q = arr(c.q).filter(x => x && FID[x.w] && (DID[x.d] || o.idea.some(y => y.id === x.d))).map(x => ({ w: x.w, d: x.d })).slice(0, 9);
  if (q.length && num(c.i, 0, 9) < q.length) o.cur = { q, i: num(c.i, 0, 9), got: arr(c.got).map(x => ({ w: FID[obj(x).w] ? x.w : q[0].w, d: String(obj(x).d || ''), s: num(obj(x).s, 1, 3), y: num(obj(x).y, 0, 99999) })).slice(0, 9), sp: DID[c.sp] ? c.sp : '', j: num(c.j, 0, 3), fest: c.fest ? 1 : 0, r: num(c.r, 0, 5) };
  return o;
}
const topFix = t => { if (!t || typeof t !== 'object') return null; const pt = (a, n) => arr(a).filter(q => Array.isArray(q) && q.length >= 2 && q.slice(0, n).every(Number.isFinite)); return { sw: arr(t.sw).slice(0, 8).map(q => pt(q, 2).slice(0, 90)), sp: pt(t.sp, 3).slice(0, 60), pl: pt(t.pl, 3).slice(0, 6) }; };
let S = fresh(), canSave = true;
function load() { try { const t = localStorage.getItem(KEY); if (t) S = clean(JSON.parse(t)); } catch { } }
function keepLocal() { try { localStorage.setItem(KEY, JSON.stringify(S)); canSave = true; } catch { canSave = false; } }
function save() { S.rev++; keepLocal(); Cloud.push(); }
/* あいことば：きろくを もじに して もちはこぶ */
const sumOf = t => { let h = 7; for (let i = 0; i < t.length; i++) h = (h * 31 + t.charCodeAt(i)) >>> 0; return (h % 46656).toString(36).padStart(3, '0'); };
/* ならびは かえない。ふやす ときは さいごに たす（ふるい あいことばが よめなく なるため） */
const LIST = {
  book: 'ichigo kabocha corn minestrone creamstew tonjiru cocoabanana meatsauce beet porkcurry tomatotamago broccoli tomatocheese potaufeu zosui satsumaringo mabo misoramen mixjuice currymilk onioncheese chickenmush zoni'.split(' '), folk: 'pyon ponkichi mike kero konko chuta kuma samurai hou hime'.split(' '), tool: 'hocho otama zabuton seki'.split(' '),
  own: 'noren.shu noren.ichimatsu noren.asanoha noren.sakura niwa.take niwa.hotaru niwa.momiji niwa.yuki niwa.hanabi chochin.ki chochin.neko chochin.kingyo oki.daruma oki.neko oki.kazaguruma oki.kokeshi oki.bonsai oki.kinshachi'.split(' '),
  stamp: 'first serve30 serve100 perfect1 perfect10 perfect50 allday dish10 dish20 modes shoo20 shoo100 like10 friend1 friend5 gift1 gift10 gold1 gold10 tool deco3 deco12 idea day7 day30 zoni'.split(' ')
};
const NUMS = ['day', 'yen', 'star', 'served', 'three', 'allday', 'shoo', 'liked'], b36 = v => (v || 0).toString(36), u36 = v => parseInt(v || '0', 36) || 0;
const pack = () => [NUMS.map(k => b36(S[k])).join(), LIST.book.map(k => S.book[k] ? [S.book[k].n, S.book[k].best, S.book[k].max].map(b36).join('.') : '').join(), LIST.folk.map(k => b36(S.folk[k])).join(), LIST.tool.map(k => S.tool[k] || 0).join(''), LIST.own.map(k => +S.own.includes(k)).join(''), [S.deco.noren, S.deco.niwa, S.deco.chochin, S.deco.oki.join('+')].join(), LIST.stamp.map(k => +S.stamp.includes(k)).join(''), S.set.mode, S.idea.map(d => [d.m, d.l, d.s, d.v.join('+'), d.mt || '', d.t || '', d.n])];
const unpack = a => { const s = {}, z = i => String(a[i]).split(','), on = (l, t) => l.filter((_, i) => String(t)[i] === '1'); NUMS.forEach((k, i) => s[k] = u36(z(0)[i])); s.book = {}; LIST.book.forEach((k, i) => { const q = (z(1)[i] || '').split('.').map(u36); if (q.length === 3) s.book[k] = { n: q[0], best: q[1], max: q[2] }; }); s.folk = Object.fromEntries(LIST.folk.map((k, i) => [k, u36(z(2)[i])]).filter(q => q[1])); s.tool = Object.fromEntries(LIST.tool.map((k, i) => [k, +String(a[3])[i] || 0]).filter(q => q[1])); s.own = on(LIST.own, a[4]); const [noren, niwa, chochin, oki] = z(5); s.deco = { noren, niwa, chochin, oki: (oki || '').split('+') }; s.stamp = on(LIST.stamp, a[6]); s.set = { mode: a[7] }; s.idea = arr(a[8]).map(q => ({ m: q[0], l: q[1], s: q[2], v: String(q[3]).split('+'), mt: q[4], t: q[5], n: q[6] })); s.hint = { pick: 1, cut: 1, pot: 1, mode: 1, wait: 1, pour: 1, top: 1 }; return s; };
function toWords() { const b = new TextEncoder().encode(JSON.stringify(pack())); let t = ''; for (const x of b) t += String.fromCharCode(x); t = btoa(t).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''); return 'NJ1.' + t + '.' + sumOf(t); }
function fromWords(w) { const m = String(w).replace(/\s+/g, '').match(/^NJ1\.([\w-]+)\.([0-9a-z]{3})$/); if (!m || sumOf(m[1]) !== m[2]) return null; try { const b = atob(m[1].replace(/-/g, '+').replace(/_/g, '/')); const a = JSON.parse(new TextDecoder().decode(Uint8Array.from(b, c => c.charCodeAt(0)))); return Array.isArray(a) ? clean(unpack(a)) : null; } catch { return null; } }

const lv = k => S.tool[k] || 0, easy = () => S.set.mode !== 'norm';
const rankNo = (n = S.star) => { let r = 0; RANK.forEach((x, i) => { if (n >= x.star) r = i; }); return r; };
const heart = k => HEART.filter(v => (S.folk[k] || 0) >= v).length;
const dishOf = id => DID[id] || S.idea.find(d => d.id === id);
const openDish = () => DISH.filter(d => d.day <= S.day && inSeason(d));

/* ===== ひらめき なべ：えらんだ ものから りょうりを つくる ===== */
const TOPS = { cream: ['swirl', '#fffaf0', 'クリーム'], tamago: ['swirl', '#ffe07a', 'たまご'], parsley: ['shake', '#5c8c3a', 'パセリ'], konachi: ['shake', '#fff0b8', 'こなチーズ'], konegi: ['shake', '#7db343', 'ねぎ'], cheese: ['place', '', 'チーズ', 2], butter: ['place', '', 'バター', 1], broccoli: ['place', '', 'ブロッコリー', 3] };
function makeIdea(o, id) {
  const all = [o.l, ...o.v, ...(o.mt ? [o.mt] : [])], col = k => k === 'mizu' ? '#f0e2b8' : k === 'negi' ? '#cfe0a0' : k === 'kabocha' ? '#f0a032' : FOOD[k][3];
  let c = hex(col(o.l)).map(v => v * 1.1), w = 1.1; const add = (k, m) => { hex(FOOD[k][1] === 'S' ? FOOD[k][3] : col(k)).forEach((v, i) => c[i] += v * m); w += m; };
  o.v.forEach(k => add(k, { P: 1.1, J: .9, S: .6, N: .22 }[o.m])); if (o.mt) add(o.mt, .15); add(o.s, { curry: 1.6, cocoa: 1.8, miso: 1.2, shoyu: .5 }[o.s] || .2);
  const cc = '#' + c.map(v => Math.round(clamp(v / w, 0, 255)).toString(16).padStart(2, '0')).join(''), juice = o.m === 'J', t = juice ? null : TOPS[o.t];
  const v = o.v, a = { curry: 'カレー ', miso: 'みそ ', cocoa: 'ココア ', shoyu: 'しょうゆ ', sato: 'あまい ', butter: 'バター ', consomme: '' }[o.s], tail = { P: 'ポタージュ', S: o.l === 'tomatoj' ? 'トマトスープ' : 'スープ', N: o.l === 'gyunyu' ? 'シチュー' : 'ごろごろスープ', J: 'ジュース' }[o.m];
  return { id, n: o.n || a + [...v, o.mt].filter(Boolean).slice(0, 2).map(k => plain(nameOf(k))).join('と ') + 'の ' + tail, m: o.m, l: o.l, ml: 320, s: o.s, v, mt: o.mt || undefined, t: o.t, cut: v.filter(k => !['corn', 'kome'].includes(k)).slice(0, 2), c: cc, b: juice ? 'glass' : 'wan', w: (v.length + all.join('').length) % 5, deco: juice ? v[0] : undefined, bits: o.m === 'P' || juice ? [] : Array.from({ length: 7 }, (_, i) => [...v, ...(o.mt ? [o.mt] : [])][i % (v.length + (o.mt ? 1 : 0))]), top: t ? { t: t[0], k: o.t, c: t[1], n: t[3] } : undefined, yen: 260 + v.length * 30 + (o.mt ? 40 : 0) + (t ? 20 : 0), idea: 1, say: 'この まえの ひらめきの やつ！' };
}

/* ===== おと ===== */
const Snd = (() => {
  let ac, mas, mus, timer, next = 0, pos = 0, hum; const buf = new Map();
  const now = () => ac.currentTime;
  function init() { if (ac) { if (ac.state === 'suspended') ac.resume().catch(() => { }); return true; } try { ac = new (window.AudioContext || window.webkitAudioContext)(); } catch { return false; } wire(); return true; }
  function wire() { mas = ac.createGain(); mas.gain.value = .8; const c = ac.createDynamicsCompressor(); mas.connect(c); c.connect(ac.destination); mus = ac.createGain(); mus.gain.value = .32; mus.connect(mas); }
  /* ことの ように はじいた おと */
  function pluck(f, t, v = .4, to = mas) { let b = buf.get(f); if (!b) { const n = Math.round(ac.sampleRate * 1.3), p = Math.round(ac.sampleRate / f), d = (b = ac.createBuffer(1, n, ac.sampleRate)).getChannelData(0); for (let i = 0; i < p; i++) d[i] = Math.random() * 2 - 1; for (let i = p; i < n; i++) d[i] = (d[i - p] + d[i - p + 1 < i ? i - p + 1 : i - p]) * .4965; for (let i = 0; i < n; i++) d[i] *= Math.min(1, (n - i) / 9000); buf.set(f, b); } const s = ac.createBufferSource(), k = ac.createGain(), l = ac.createBiquadFilter(); s.buffer = b; s.playbackRate.value = f * (Math.round(ac.sampleRate / f) - .5) / ac.sampleRate; l.type = 'lowpass'; l.frequency.value = 3800; k.gain.value = v; s.connect(l); l.connect(k); k.connect(to); s.start(t); }
  function tone(f, t, d, v, type = 'sine', f2) { const o = ac.createOscillator(), k = ac.createGain(); o.type = type; o.frequency.setValueAtTime(f, t); if (f2) o.frequency.exponentialRampToValueAtTime(f2, t + d); k.gain.setValueAtTime(.0001, t); k.gain.exponentialRampToValueAtTime(v, t + .006); k.gain.exponentialRampToValueAtTime(.0001, t + d); o.connect(k); k.connect(mas); o.start(t); o.stop(t + d + .03); }
  let nb; const noise = (t, d, f, q, v, f2) => { if (!nb) { nb = ac.createBuffer(1, ac.sampleRate, ac.sampleRate); const x = nb.getChannelData(0); for (let i = 0; i < x.length; i++) x[i] = Math.random() * 2 - 1; } const s = ac.createBufferSource(), b = ac.createBiquadFilter(), k = ac.createGain(); s.buffer = nb; s.loop = true; b.type = 'bandpass'; b.frequency.setValueAtTime(f, t); if (f2) b.frequency.exponentialRampToValueAtTime(f2, t + d); b.Q.value = q; k.gain.setValueAtTime(v, t); k.gain.exponentialRampToValueAtTime(.0001, t + d); s.connect(b); b.connect(k); k.connect(mas); s.start(t, Math.random() * .5); s.stop(t + d + .02); };
  const N = n => 440 * Math.pow(2, (n - 69) / 12);
  const SE = {
    tap: t => { tone(660, t, .07, .16, 'triangle'); }, ng: t => { tone(220, t, .14, .2, 'triangle', 165); tone(165, t + .12, .2, .18, 'triangle', 130); },
    cut: t => { noise(t, .06, 2600, 1.2, .5); tone(190, t, .09, .4, 'sine', 90); }, slash: t => noise(t, .16, 900, 2, .75, 4200), plop: t => tone(300, t, .13, .32, 'sine', 780), shake: t => { noise(t, .06, 6200, 1.4, .26); noise(t + .09, .06, 5600, 1.4, .2); },
    pi: t => { tone(1318, t, .09, .14, 'square'); }, start: t => { tone(1046, t, .1, .13, 'square'); tone(1568, t + .12, .2, .13, 'square'); }, done: t => { [0, .22, .44].forEach(a => tone(1568, t + a, .15, .12, 'square')); },
    shoo: t => { noise(t, .3, 500, 1, .5, 1800); tone(520, t, .2, .2, 'triangle', 1200); }, steal: t => { tone(700, t, .12, .2, 'triangle', 420); tone(420, t + .13, .22, .2, 'triangle', 240); }, coin: t => { tone(1244, t, .08, .14, 'square'); tone(1661, t + .08, .3, .12, 'square'); },
    ok: t => [74, 79].forEach((n, i) => pluck(N(n), t + i * .09, .5)), good: t => [74, 78, 81].forEach((n, i) => pluck(N(n), t + i * .08, .5)), wow: t => [69, 74, 76, 81, 86].forEach((n, i) => pluck(N(n), t + i * .075, .52)),
    clap: t => { [0, .34, .56, .7, .79, .86, .92].forEach((a, i) => { tone(1900 - i * 10, t + a, .05, .34 - i * .03, 'triangle', 1500); noise(t + a, .03, 3000, 3, .3); }); }, taiko: t => { tone(120, t, .34, .8, 'sine', 52); noise(t, .05, 400, 1, .4); }, wipe: t => noise(t, .42, 400, .8, .62, 2400),
    rank: t => { [62, 66, 69, 74, 78, 81, 86].forEach((n, i) => pluck(N(n), t + i * .1, .5)); [0, .35, .7].forEach(a => SE.taiko(t + a)); },
  };
  /* じぶんで かいた きょく：よなぬき おんかい。[はくの ばしょ, おとの たかさ] */
  const A = [[0, 74], [1, 76], [2, 79], [3.5, 76], [4, 74], [5, 71], [6, 69], [8, 71], [9, 74], [10, 76], [11.5, 79], [12, 81], [14, 79], [16, 83], [17, 81], [18, 79], [19.5, 76], [20, 79], [21, 76], [22, 74], [24, 71], [25, 74], [26, 69], [27, 71], [28, 74], [30, 67]], PART = [
    [A, [50, 47, 43, 45, 43, 40, 45, 43]],
    [[[0, 69], [2, 71], [3, 74], [4, 76], [6, 74], [8, 71], [10, 69], [11, 67], [12, 69], [16, 71], [18, 74], [19, 76], [20, 79], [22, 81], [24, 79], [25, 76], [26, 74], [28, 76], [29, 74], [30, 71]], [45, 43, 40, 45, 43, 47, 45, 50]],
    [A.map(([b, n]) => [b, b > 23 ? n : n]).concat([[7, 64], [15, 67], [23, 69], [31, 62]]), [50, 47, 43, 45, 43, 40, 45, 43]],
    [[[0, 83], [.5, 81], [1, 79], [2, 76], [4, 79], [5, 81], [6, 83], [8, 86], [10, 83], [11, 81], [12, 79], [14, 76], [16, 74], [17, 76], [18, 79], [20, 76], [21, 74], [22, 71], [24, 69], [26, 71], [28, 74]], [43, 40, 50, 47, 43, 45, 50, 45]],
  ], LEN = 32 * PART.length, B = .31;
  function tick() { if (!ac || ac.state !== 'running') return; while (next < now() + .4) { const a = pos % 32, [m, bs] = PART[Math.floor(pos % LEN / 32)]; for (const [b, n] of m) if (b >= a && b < a + 1) pluck(N(n), next + (b - a) * B, .5, mus); if (a % 4 === 0) { pluck(N(bs[a / 4]), next, .62, mus); pluck(N(bs[a / 4] + 12), next + B * 2, .26, mus); } next += B; pos++; } }
  return {
    init, unlock() { if (init()) this.bgm(); },
    play(n, d = 0) { if (S.set.se && ac && ac.state !== 'closed' && SE[n]) try { SE[n](now() + d); } catch { } },
    bgm() { clearInterval(timer); if (!ac) return; if (S.set.bgm && !document.hidden) { next = now() + .1; pos = pos % LEN; timer = setInterval(tick, 120); tick(); } },
    /* なべの うなり・そそぐ おと */
    hum(k) { if (hum) { const h = hum; hum = null; h.k.gain.setTargetAtTime(0, now(), .06); setTimeout(() => { try { h.s.stop(); } catch { } }, 400); } if (!k || !ac || !S.set.se) return; const g0 = ac.createGain(), f = ac.createBiquadFilter(), s = k === 'pour' ? ac.createBufferSource() : ac.createOscillator(); if (k === 'pour') { noise(now(), .01, 900, 1, .0002); s.buffer = nb; s.loop = true; f.type = 'bandpass'; f.frequency.value = 950; f.Q.value = 1.4; g0.gain.value = .16; } else { s.type = 'sawtooth'; s.frequency.value = k === 'run' ? 92 : 44; f.type = 'lowpass'; f.frequency.value = k === 'run' ? 420 : 160; g0.gain.value = k === 'run' ? .11 : .1; } s.connect(f); f.connect(g0); g0.connect(mas); s.start(); hum = { s, k: g0 }; },
    sleep(v) { if (!ac) return; clearInterval(timer); if (v) ac.suspend().catch(() => { }); else ac.resume().then(() => this.bgm()).catch(() => { }); },
  };
})();
/* よみあげ：たんまつに はいっている にほんごの こえだけを つかう（そとに おくらない） */
const voice = () => { try { return speechSynthesis.getVoices().find(v => /^ja/i.test(v.lang) && v.localService) || null; } catch { return null; } };
function read(t, force) { const v = voice(); if (!v || (!force && S.set.voice < 2)) return; try { speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(plain(t)); u.voice = v; u.lang = v.lang; u.rate = .95; speechSynthesis.speak(u); } catch { } }
const hush = () => { try { speechSynthesis.cancel(); } catch { } };
