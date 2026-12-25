// 公式の分量の取り込み：スマホで公式ページと行き来しながら使う流れ
const { APP, ok, run } = require('./lib');
const { stew, soymilk, corn, juice } = require('./samples');

run(async open => {
  const p = await open();
  const text = s => p.textContent(s), wait = ms => p.waitForTimeout(ms);
  const paste = async (id, t) => { await p.goto(`${APP}#r-${id}`); await p.click('.ver [data-v=o]'); await p.fill('#paste', t); await p.click('[data-act=takeCheck]'); };
  const save = async () => { await p.click('[data-act=dSave]'); await wait(60); };
  const restart = async () => { await wait(300); await p.goto('about:blank'); await p.goto(APP); await wait(80); };

  await p.goto(`${APP}#r-o-soupibeefstew`);
  ok('公式の料理を開くと、オリジナルの配合がすぐ使える', (await text('#v-recipe .hero .cap')).includes('オリジナル') && (await p.$$('#ing li')).length > 4 && !!await p.$('.dock [data-act=cook]'));
  await p.click('.ver [data-v=o]');
  await p.click('[data-act=leave]');
  ok('公式ページへのリンク', (await p.evaluate(() => window.__out)).endsWith('recipe=soupibeefstew'));
  await restart();
  ok('公式ページを見ている間に読み直されても、一覧から続けられる', (await text('#resume')).includes('ビーフシチュー'));
  await p.click('#resume a');
  await p.fill('#paste', corn.text);
  ok('別の料理のページを貼ると知らせる', (await text('#took')).includes('「コーンポタージュ」のページのようです'));
  await p.fill('#paste', stew.text);
  ok('読み取った数', (await text('#took')).includes('材料10品、仕上げ1品、作り方3手順'), await text('#took'));
  await p.click('[data-act=takeCheck]');
  await p.fill('#d-how', '材料を入れる。\n書き足した手順。');
  await restart();
  await p.click('#resume a');
  ok('確認の途中で読み直されても、書きかけが残る', (await p.inputValue('#d-how')).includes('書き足した手順') && (await p.$$('#d-rows li')).length === 10);
  await save();
  ok('公式の書き方のまま出る', (await text('#ing')).includes('1缶(200g)') && (await text('#v-recipe .howto')).includes('書き足した手順'));
  await p.goBack(); await wait(60);
  ok('戻っても空の入力画面にならない', await p.evaluate(() => document.body.dataset.view) !== 'edit');

  await p.goto(`${APP}#r-o-soupibeefstew`);
  await p.click('.fav');
  await p.click('[data-act=shop]');
  await p.click('.ver [data-v=a]');
  ok('お気に入りは公式とオリジナルで共通', await p.getAttribute('.fav', 'aria-pressed') === 'true');
  await paste('o-soybeanmilk', soymilk.text); await save();
  ok('道具は材料に出ない', !(await text('#ing')).includes('さらし') && (await text('#v-recipe')).includes('準備するもの：さらし布'));
  await p.click('[data-act=shop]');
  await p.goto(`${APP}#shopping`); await wait(60);
  const shop = (await p.$$eval('#shop-list li', l => l.map(e => `${e.querySelector('b').textContent} ${e.querySelector('.q').textContent}`))).join('／');
  ok('買い物リストは公式の品名のまま', ['大豆（乾燥） 90g', 'デミグラスソース 1缶(200g)', '牛肉 100g', '生クリーム 適量'].every(x => shop.includes(x)), shop);

  await paste('o-soupigreensmoothie', juice.text); await save();
  ok('液体300ml未満でも、公式の分量どおりなら注意しない', (await text('#gauge')).includes('公式の分量どおり'));
  await p.click('[data-act=adj]'); await p.click('#ing [data-i="0"][data-d="-1"]');
  ok('公式より液体を減らすと知らせる', (await text('#lvl')).includes('公式の分量より10ml少なく'));

  await paste('o-kimchichige', '材料\n水\n350ml\n厚揚げ\n1枚\n作り方\n1\n入れる。');
  ok('読めない量には印が付く', (await p.$$('.as.warn')).length === 1);
  await save();
  ok('読めない量は、計算に入っていないと知らせる', (await text('#gauge')).includes('数字にできなかった材料'));
  await p.click('[data-act=takeDel]');
  ok('取り込みを消せる', !!await p.$('#paste'));
  await p.click('[data-act=undo]');
  ok('消したあとに戻せる', (await text('.strip')).includes('公式サイトの分量'));
});
