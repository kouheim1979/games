/* みほん：任意のコードで画面をつくって撮る。node tests/shots.js <はば> <高さ> <保存先> <JSのファイル> */
const { pw, open, sleep } = require('./lib.js'); const [, , w, h, out, js] = process.argv; const fs = require('fs');
(async () => { const b = await pw.chromium.launch(), p = await open(b, { w: +w, h: +h, q: 2 }); await p.evaluate(fs.readFileSync(js, 'utf8')); await sleep(900); await p.screenshot({ path: out }); console.log(p.errs.join('\n') || 'ok'); await b.close(); })();
