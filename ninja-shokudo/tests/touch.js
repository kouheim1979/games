/* ゆび（ポインター）だけで、ぜんぶの料理を つくる。ふつうモード */
const { pw, open, cook, sleep } = require('./lib.js');
(async () => {
  const b = await pw.chromium.launch(), p = await open(b, { w: 360, h: 640 }); await p.evaluate(() => { window.__speed = 1.6; __n.S.day = 30; __n.S.set.mode = 'norm'; }); const ids = process.argv.slice(2).length ? process.argv.slice(2) : await p.evaluate(() => __n.DISH.map(d => d.id)); let ng = 0;
  for (const id of ids) try {
    await p.evaluate(id => { __n.S.cur = { q: [{ w: 'kuma', d: id }, { w: 'mike', d: 'kabocha' }], i: 0, got: [], sp: id, j: 0, fest: 1, r: 0 }; __n.order(); }, id); await p.waitForFunction(() => !__n.wiping); await p.locator('#deck .main').click(); await p.waitForFunction(() => __n.G && !__n.wiping); const s = await cook(p); await p.waitForFunction(() => document.querySelector('#app').dataset.view === 'serve');
    const r = await p.evaluate(id => ({ b: __n.S.book[id], g: __n.S.cur.got[0], top: !!__n.DID[id].top }), id); if (!r.b || r.g.s < 3 || (r.top && !r.b.top)) throw Error(JSON.stringify(r)); console.log(id, '★' + r.g.s, r.b.max + 'てん', s.length + 'こうてい', r.g.y + 'もん');
  } catch (e) { ng++; console.log('NG', id, e.message.split('\n')[0]); await p.screenshot({ path: `/tmp/ng-${id}.png` }); }
  if (p.errs.length) { ng++; console.log(p.errs.slice(0, 5).join('\n')); } console.log(ng ? `しっぱい ${ng}` : 'ゆびだけで ぜんぶ できた'); await b.close(); process.exit(ng ? 1 : 0);
})();
