/* 画面を1つずつ撮る：node tests/look.js <料理> <はば> <高さ> <保存先> */
const { pw, open, cook, sleep } = require('./lib.js'); const [, , id = 'kabocha', w = 390, h = 700, dir = '/tmp/look'] = process.argv; const fs = require('fs');
(async () => {
  fs.mkdirSync(dir, { recursive: true }); const b = await pw.chromium.launch(), p = await open(b, { w: +w, h: +h, q: 1 }); let n = 0; const shot = async k => { await p.screenshot({ path: `${dir}/${String(n++).padStart(2, '0')}-${k}.png` }); };
  await sleep(900); await shot('title0'); await sleep(1500); await shot('title'); await p.locator('#deck .main').click(); await sleep(400); await shot('mode'); await p.locator('#sheet .card').first().click(); await sleep(500); await shot('wipe'); await sleep(900); await shot('order');
  await p.evaluate(id => { __n.S.cur.q[0].d = id; }, id); await p.evaluate(() => __n.order()); await sleep(900); await shot('order2'); await p.locator('#deck .main').click(); await p.waitForFunction(() => __n.G); console.log(await cook(p, shot)); await sleep(1500); await shot('serve'); await sleep(900); await shot('serve2');
  console.log(p.errs.join('\n') || 'エラーなし', JSON.stringify(await p.evaluate(() => ({ yen: __n.S.yen, star: __n.S.star, book: __n.S.book })))); await b.close();
})().catch(e => { console.error('NG', e); process.exit(1); });
