// 自分のレシピ、検索、しぼりこみ
const { APP, ok, run } = require('./lib');

run(async open => {
  const p = await open();
  const text = s => p.textContent(s), wait = ms => p.waitForTimeout(ms);
  await p.goto(`${APP}#r-o-carrotpotage`);
  await p.click('[data-act=adj]'); await p.click('#ing [data-i="0"][data-d="1"]'); await p.click('[data-act=adjSave]'); await wait(60);
  ok('量を変えて保存すると、もとがオリジナルだと分かる', (await text('.strip')).startsWith('オリジナルの「にんじん'), await text('.strip'));
  await p.click('[data-act=edit]'); await wait(60);
  await p.fill('#d-how', '切る。\n入れる。'); await p.click('[data-act=dSave]'); await wait(60);
  ok('作り方を自分で書ける', (await p.$$('#v-recipe .howto li')).length === 2);
  await p.goto(`${APP}#r-o-carrotpotage`); await wait(60);
  ok('もとの料理のページに自分のレシピが並ぶ', (await text('.rel')).includes('この料理のマイレシピ'));

  await p.goto(`${APP}#list`);
  await p.click('#from [data-v=m]'); await p.click('[data-act=newRecipe]'); await wait(60);
  await p.click('[data-act=dCancel]'); await wait(60);
  ok('何も書かずにやめたときは黙って戻る', !(await text('#toast')).includes('入力をやめました'));
  await p.click('[data-act=newRecipe]'); await wait(60);
  await p.fill('#d-name', '試作スープ'); await p.click('[data-act=dCancel]'); await wait(60); await p.click('[data-act=undo]'); await wait(60);
  ok('うっかりやめても元に戻せる', await p.inputValue('#d-name') === '試作スープ');
  await p.fill('#d-rows li:nth-child(3) [data-d=n]', '冷凍えび'); await p.fill('#d-rows li:nth-child(3) [data-d=q]', '80');
  await p.click('[data-act=dSave]'); await wait(60);
  ok('食材表にない生の魚介にも、加熱の注意が付く', (await text('#v-recipe .howto')).includes('中まで火が通ったか'));

  await p.goto(`${APP}#list`); await p.click('#from [data-v=all]');
  const cards = () => p.$$eval('#grid .card:not([data-act])', l => l.map(e => e.querySelector('b').textContent + e.querySelector('.tag').textContent));
  ok('「すべて」は、同じ料理を1枚にまとめる', !(await cards()).includes('かぼちゃのポタージュオリジナル'));
  await p.click('#tune'); await p.click('#filter [data-v=book]'); await p.click('#see');
  ok('予約向きにしぼる', (await cards()).length > 10 && (await cards()).every(c => !c.endsWith('公式')));
  await p.click('#from [data-v=o]');
  ok('0件のときは、次にできることを示す', (await text('#grid .none')).includes('すべてから探す'));
  await p.click('#grid .none [data-v=all]'); await p.click('#on [data-v=book]');
  await p.click('#tune'); await p.click('#filter [data-act=have][data-v=kabocha]'); await p.click('#see');
  ok('家にある材料から探す', (await text('#grid')).includes('家の材料で作れる順'));
  await p.click('#on [data-act=haveClear]');
  await p.fill('#q', 'しょうが'); await wait(150);
  ok('材料の名前で探す', (await cards()).some(c => c.startsWith('にんじんとしょうがのポタージュ')));

  // レシピを消した直後、画面が切り替わりきる前に触ってもエラーにならない
  const q = await open({ reducedMotion: 'no-preference' });
  await q.goto(APP);
  await q.evaluate(async () => {
    const wait = ms => new Promise(r => setTimeout(r, ms)), type = (s, v) => { const e = document.querySelector(s); e.value = v; e.dispatchEvent(new Event('input', { bubbles: true })); };
    window.__soup.store.recipes = { 'my-x': { name: '試作', m: 'P', items: [{ n: '水', q: 300, u: 'ml' }] } };
    location.hash = 'r-my-x';
    await wait(500);
    document.querySelector('[data-act=delRecipe]').click();
    document.querySelector('.fav').click();
    type('#eat-at', '08:00'); type('#memo', 'あ');
    document.querySelector('.dock [data-act=cook]').click();
    await wait(900);
  });
  ok('消した直後に触っても一覧へ戻る', await q.evaluate(() => document.body.dataset.view) === 'list');

  // やめた入力を、別の入力を開いたあとで元に戻しても、画面と中身がずれない
  await q.evaluate(async () => {
    const wait = ms => new Promise(r => setTimeout(r, ms)), press = s => document.querySelector(s).click();
    press('#from [data-v=m]'); press('[data-act=newRecipe]'); await wait(80);
    press('[data-act=dDel]'); press('[data-act=dDel]'); press('[data-act=dCancel]');
    press('[data-act=newRecipe]'); await wait(80); press('[data-act=undo]'); await wait(80);
  });
  ok('元に戻した入力がそのまま出る', await q.evaluate(() => document.querySelectorAll('#d-rows li').length === window.__soup.ui.draft.items.length));

  // 日本語入力の変換中に、打ちかけのローマ字で0件にならない
  await p.fill('#q', ''); await p.focus('#q');
  const ime = await p.context().newCDPSession(p);
  await ime.send('Input.imeSetComposition', { text: 'かぼｔ', selectionStart: 3, selectionEnd: 3 }); await wait(150);
  ok('変換中でも探せる', (await cards()).length > 0);
});
