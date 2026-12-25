// 保存：別の端末との合流、失敗したときのやり直し、読むだけの人、以前の版の記録
const { APP, ok, run, cloud } = require('./lib');
const { corn } = require('./samples');

run(async open => {
  const p = await open({}, cloud({
    'marks/o-pumpkinpotage': { fav: true, memo: '別の端末のメモ', count: 3, last: '2026-12-01' },
    'marks/corn': { fav: true, memo: '前の版のメモ', count: 3, last: '2026-12-01' },
    'shopping/gyunyu': { n: '牛乳', u: 'ml', s: 'dairy', q: 200, done: false, from: ['x'], at: 1 },
  }));
  const wait = ms => p.waitForTimeout(ms), doc = k => p.evaluate(k => window.__D.docs[k], k);
  const change = (k, v) => p.evaluate(([k, v]) => { window.__D.docs[k] = { ...window.__D.docs[k], ...v }; window.__D.push(); }, [k, v]);
  const count = c => p.evaluate(c => Object.keys(window.__D.docs).filter(k => k.startsWith(c + '/')).length, c);
  const MARK = 'marks/o-pumpkinpotage';

  await p.goto(`${APP}#r-kabocha`);
  await p.click('[data-act=made]'); // 保存先の返事が来る前に押す
  await wait(700);
  let d = await doc(MARK);
  ok('返事の前に押しても、別の端末の記録を消さない', d.memo === '別の端末のメモ' && d.fav && d.count === 4, JSON.stringify(d));
  await change(MARK, { memo: '更新' });
  ok('別の端末の変更がすぐ出る', await p.inputValue('#memo') === '更新');
  await p.fill('#memo', '入力中'); await change('shopping/x', { n: 'x', s: 'other', at: 2 });
  ok('書いている途中のメモは上書きしない', await p.inputValue('#memo') === '入力中');
  await wait(700);
  ok('メモが保存される', (await doc(MARK)).memo === '入力中');
  await p.evaluate(() => { window.__D.fail = 'unavailable'; });
  await p.click('.fav'); await wait(4200);
  ok('保存に失敗したら、やり直す', (await doc(MARK)).fav === false);

  await p.click('[data-act=shop]'); await wait(400);
  ok('買い物リストは同じ品を足し合わせる', (await doc('shopping/gyunyu')).q === 400);
  await p.click('[data-act=undo]'); await wait(400);
  ok('入れたあとに戻せる', (await doc('shopping/gyunyu')).q === 200 && !await doc('shopping/kabocha'));
  await p.goto(`${APP}#shopping`); await wait(400);
  await p.click('[data-act=shopAll]'); await wait(300);
  ok('買い物リストを全部消す', await count('shopping') === 0);
  await p.click('[data-act=undo]'); await wait(400);
  ok('全部消したあとに戻せる', await count('shopping') === 2);

  await p.goto(`${APP}#edit`); await wait(200);
  await p.fill('#d-name', '<img src=x onerror=alert(1)>'); await p.click('[data-act=dSave]'); await wait(400);
  ok('名前に書いた記号は、文字のまま出る', (await p.$$('#v-recipe img')).length === 0);
  await p.click('[data-act=delRecipe]'); await wait(300);
  ok('レシピを消す', await count('recipes') === 0);
  await p.click('[data-act=undo]'); await wait(300);
  ok('消したレシピを戻せる', await count('recipes') === 1);

  await p.goto(`${APP}#r-o-cornsoup-1`); await wait(400);
  ok('以前の版のメモが見える', await p.inputValue('#memo') === '前の版のメモ');
  await p.click('[data-act=made]'); await wait(200);
  d = await doc('marks/o-cornsoup-1');
  ok('以前の版の記録を引き継ぐ', d.count === 4 && d.fav && d.memo === '前の版のメモ', JSON.stringify(d));
  await p.click('.ver [data-v=o]'); await p.fill('#paste', corn.text); await p.click('[data-act=takeCheck]'); await wait(60); await p.click('[data-act=dSave]'); await wait(300);
  ok('取り込んだ分量が保存される', (await doc('recipes/i-cornsoup-1'))?.items.length === 4);
  await p.evaluate(() => { const x = JSON.parse(JSON.stringify(window.__D.docs['recipes/i-cornsoup-1'])); x.items[0].a = '275ml'; window.__D.docs['recipes/i-cornsoup-1'] = x; window.__D.push(); });
  ok('別の端末で直した分量がすぐ出る', (await p.textContent('#ing')).includes('275ml'));

  await p.evaluate(() => { window.__D.fail = 'invalid_argument'; });
  await p.click('.fav'); await wait(300); await p.goto(`${APP}#list`); await wait(60);
  ok('書き込めない人には、端末に保存すると知らせる', (await p.textContent('#save-note')).includes('この端末'));
});
