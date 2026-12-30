// テストの どうぐ。python3 tools/build.py で build/test.html を つくり、リポジトリ直下で
// python3 -m http.server 8000 --bind 127.0.0.1 を 起動しておく
const pw = require('playwright'), BASE = process.env.BASE_URL || 'http://127.0.0.1:8000/ryouri-shokudo/';
const SAVE = 'ryouri-shokudo:v1', bad = [];
async function open(o = {}) {
  const b = await pw[o.engine || 'chromium'].launch(), c = await b.newContext({ viewport: { width: o.w || 390, height: o.h || 780 }, hasTouch: true, locale: 'ja-JP', serviceWorkers: 'block' }), p = await c.newPage(); p.setDefaultTimeout(12000);
  p.on('pageerror', e => bad.push((o.tag || '') + ' ' + e.stack.split('\n').slice(0, 3).join(' '))); p.on('console', m => { if (m.type() === 'error') bad.push((o.tag || '') + ' ' + m.text().slice(0, 200)); });
  await p.route('https://fonts.googleapis.com/**', r => r.fulfill({ body: '', contentType: 'text/css' })); await p.addInitScript(([s, k, v]) => { window.__speed = v; if (s && !localStorage.getItem(k)) localStorage.setItem(k, JSON.stringify(s)); }, [o.save || null, SAVE, o.speed || 1]); await p.goto(BASE + (o.page || 'build/test.html') + (o.query || '')); await p.waitForTimeout(300); return { b, c, p };
}
const ok = (v, t) => { console.log((v ? 'OK  ' : 'NG  ') + t); if (!v) bad.push(t); }, saved = p => p.evaluate(k => JSON.parse(localStorage.getItem(k) || 'null'), SAVE);
const still = p => p.waitForFunction(() => !window.__r.wiping), end = () => { if (bad.length) { console.error('\nなおす ところ:\n' + bad.join('\n')); process.exitCode = 1; } else console.log('\nぜんぶ よし'); };
module.exports = { open, ok, saved, still, end, bad, SAVE };
