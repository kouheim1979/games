/* ===== どうぐ ===== */
const $ = (s, r = document) => r.querySelector(s);
const el = (tag, o = {}, ...kids) => {
  const e = document.createElement(tag);
  for (const k in o) { const v = o[k]; if (v === null || v === undefined || v === false) continue; if (k === 'on') for (const n in v) e.addEventListener(n, v[n]); else if (k === 'cls') e.className = v; else if (k === 'css') e.style.cssText = v; else e.setAttribute(k, v === true ? '' : v); }
  for (const c of kids.flat(9)) if (c !== null && c !== undefined && c !== false) e.append(c);
  return e;
};
const fill = (e, ...k) => { e.replaceChildren(...k.flat(9).filter(x => x !== null && x !== undefined && x !== false && x !== '')); return e; };
const btn = (txt, f, cls = '', o = {}) => el('button', { type: 'button', cls: 'b ' + cls, on: { click: f }, ...o }, el('span', {}, txt));
/* ためてある えを、ページに おける かたちに うつす */
const pic = (c, w, cls = '') => { const e = mk(c.width, c.height); e.getContext('2d').drawImage(c, 0, 0); e.className = 'pic ' + cls; e.style.width = w + 'px'; e.setAttribute('aria-hidden', 'true'); return e; };
const dpr = () => Math.min(2, Math.max(1, window.devicePixelRatio || 1));
const dishPic = (r, w, st) => { const q = dpr(), h = w * .9, c = mk(w * q, h * q), k = c.getContext('2d'); k.scale(q, q); if (st) { k.translate(w / 2, h * .57); k.scale(w * .94 / 250, w * .94 / 250); dishDraw(r, st)(new Pen(k, seedOf(artOf(r)))); } else drawDish(k, r, w / 2, h * .57, w * .94, q); c.className = 'pic'; c.style.width = w + 'px'; c.setAttribute('aria-hidden', 'true'); return c; };
const clamp = (v, a, b) => Math.max(a, Math.min(b, v)), lerp = (a, b, t) => a + (b - a) * t, rnd = n => Math.floor(Math.random() * n), pick = a => a[rnd(a.length)];
const ease = t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2, out = t => 1 - Math.pow(1 - t, 3), back2 = t => 1 + 2.7 * Math.pow(t - 1, 3) + 1.7 * Math.pow(t - 1, 2), step01 = t => { t = clamp(t, 0, 1); return t * t * (3 - 2 * t); };
const shuffle = a => { for (let i = a.length - 1; i > 0; i--) { const j = rnd(i + 1); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const yen = n => n.toLocaleString('ja-JP') + '円';
const calm = () => { try { return matchMedia('(prefers-reduced-motion: reduce)').matches; } catch { return false; } };
/* ことば：日本語いがいの ときは i18n.js が ある */
const tr = s => window.I18N_T ? window.I18N_T(s) : s, JA = () => !window.I18N_T, nm = k => JA() ? BREAK[k] || k : k, long = k => JA() ? k.length > 7 : Math.max(...tr(k).split(/[ -]/).map(w => w.length)) > 9;
const today = () => { const d = new Date(); return (d.getMonth() + 1) * 100 + d.getDate(); };
const season = () => { const m = Math.floor(today() / 100); return m === 12 || m <= 2 ? 'yuki' : m <= 4 ? 'hana' : m <= 9 ? 'natsu' : 'momiji'; };
/* 名まえの 見ためのながさ（漢字・かなは 1、英数字は 約半分） */
const vlen = s => Array.from(String(s)).reduce((a, ch) => a + (/[\u3000-\u9fff\uff00-\uffef]/.test(ch) ? 1 : .55), 0);

/* ===== きろく（この たんまつの なかだけに ほぞん。前の版と おなじ 形） ===== */
const KEY = 'ryouri-shokudo:v1';
const fresh = () => ({ day: 1, money: 0, up: { knife: 0, pan: 0, sign: 0 }, book: {}, sound: true, illustration: 'set1', painted: true, look: '', served: 0, seenHow: false, custom: [], customSlots: CUSTOM_BASE, draft: null });
let save = fresh();
const normalizeCustomSlots = (value, count = 0) => { const n = Number(value); return Math.max(CUSTOM_BASE, count, Number.isSafeInteger(n) && n >= CUSTOM_BASE ? n : CUSTOM_BASE); }, customLimit = () => normalizeCustomSlots(save.customSlots, save.custom.length);
function purchaseCustomSlot(s) { if (!Number.isFinite(s.money) || s.money < CUSTOM_SLOT_COST) return false; const n = normalizeCustomSlots(s.customSlots, s.custom.length); if (n >= Number.MAX_SAFE_INTEGER) return false; s.money -= CUSTOM_SLOT_COST; s.customSlots = n + 1; return true; }
const count0 = (v, d = 0) => Number.isFinite(+v) && +v >= d ? Math.floor(+v) : d;
/* こわれた 記録が あっても、ほかの 記録は のこす */
function load() {
  try { const s = JSON.parse(localStorage.getItem(KEY)); if (s && typeof s === 'object') save = Object.assign(fresh(), s, { up: Object.assign(fresh().up, s.up || {}) }); } catch { }
  save.day = Math.max(1, count0(save.day, 1)); save.money = count0(save.money); save.served = count0(save.served); for (const t of TOOLS) save.up[t.id] = clamp(count0(save.up[t.id]), 0, t.costs.length); if (!save.book || typeof save.book !== 'object' || Array.isArray(save.book)) save.book = {}; for (const k in save.book) { const b = save.book[k]; if (!b || typeof b !== 'object') delete save.book[k]; else save.book[k] = { ...b, best: clamp(count0(b.best), 0, 3), count: count0(b.count) }; }
  try { save.custom = (Array.isArray(save.custom) ? save.custom : []).map(cleanCustom).filter((c, i, a) => c && a.findIndex(o => o && o.id === c.id) === i); save.customSlots = normalizeCustomSlots(save.customSlots, save.custom.length); save.draft = cleanDraft(save.draft); } catch { save.custom = []; save.draft = null; } syncCustom();
}
let canSave = true; function store() { try { localStorage.setItem(KEY, JSON.stringify(save)); canSave = true; } catch { canSave = false; } }

/* ===== おと（前の版と おなじ） ===== */
let ac = null, sizzle = null;
function audio() { if (!save.sound) return null; try { if (!ac) ac = new (window.AudioContext || window.webkitAudioContext)(); if (ac.state === 'suspended') ac.resume().catch(() => { }); } catch { return null; } return ac; }
function tone(f, d, type, vol, when) { const a = audio(); if (!a) return; const t = a.currentTime + (when || 0), o = a.createOscillator(), g = a.createGain(); o.type = type || 'sine'; o.frequency.setValueAtTime(f, t); g.gain.setValueAtTime(vol || .12, t); g.gain.exponentialRampToValueAtTime(.0001, t + d); o.connect(g).connect(a.destination); o.start(t); o.stop(t + d + .02); }
function noiseBuf(a, sec) { const b = a.createBuffer(1, a.sampleRate * sec, a.sampleRate), d = b.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; return b; }
function hiss(type, freq, vol, d, when = 0) { const a = audio(); if (!a) return; const s = a.createBufferSource(), f = a.createBiquadFilter(), g = a.createGain(), t = a.currentTime + when; s.buffer = noiseBuf(a, d + .02); f.type = type; f.frequency.value = freq; g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(.001, t + d); s.connect(f).connect(g).connect(a.destination); s.start(t); }
function sizzleOn() { const a = audio(); if (!a || sizzle) return; const s = a.createBufferSource(), f = a.createBiquadFilter(), g = a.createGain(); s.buffer = noiseBuf(a, 1.5); s.loop = true; f.type = 'highpass'; f.frequency.value = 3500; g.gain.value = .06; s.connect(f).connect(g).connect(a.destination); s.start(); sizzle = s; }
function sizzleOff() { if (sizzle) { try { sizzle.stop(); } catch { } sizzle = null; } }
const SND = {
  pop: () => tone(720, .09, 'sine', .14), ok: () => { tone(660, .08, 'sine', .12); tone(990, .1, 'sine', .1, .07); }, ng: () => tone(150, .2, 'square', .07), stir: () => tone(300 + rnd(120), .05, 'sine', .05), coin: () => { tone(988, .1, 'square', .06); tone(1319, .25, 'square', .06, .09); }, star: i => tone([784, 988, 1175][i] || 1175, .18, 'triangle', .12), bell: () => { tone(1568, .4, 'sine', .08); tone(2093, .5, 'sine', .05, .05); }, fan: () => [523, 659, 784, 1047].forEach((f, i) => tone(f, .22, 'triangle', .1, i * .12)),
  chop: () => { hiss('bandpass', 2400, .35, .07); tone(180, .06, 'triangle', .15); }, shake: () => { hiss('highpass', 5200, .2, .055); hiss('highpass', 5200, .2, .055, .085); },
};
/* 1つの せってい だけを ほぞんする（1日の とちゅうの 売上などは まだ 入れない） */
function storeKey(k) { try { const o = JSON.parse(localStorage.getItem(KEY)); localStorage.setItem(KEY, JSON.stringify({ ...(o && typeof o === 'object' ? o : fresh()), [k]: save[k] })); canSave = true; } catch { canSave = false; } }
const canKeep = () => { try { return !!localStorage.getItem(KEY); } catch { return false; } };
