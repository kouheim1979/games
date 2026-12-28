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
  await p.click('#grid .none [data-v=all]'); await p.click('#quick [data-v=book]');
  await p.click('#quick .pan'); await p.click('#filter [data-act=have][data-v=kabocha]'); await p.click('#see');
  ok('家にある材料から探す', (await text('#grid')).includes('で作れる'));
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

  // 画面が切り替わる途中でレシピを消しても、止まらずに一覧へ戻る
  const d = await open();
  await d.goto(APP + '#r-corn'); await wait(300);
  await d.click('[data-act=adj]'); await d.click('#ing [data-i="0"][data-d="1"]'); await d.click('[data-act=adjSave]'); await wait(400);
  await d.evaluate(() => { document.startViewTransition = f => { setTimeout(f, 250); return { ready: Promise.resolve(), finished: Promise.resolve() }; }; });
  await d.click('[data-act=delRecipe]'); await wait(600);
  ok('切り替えの途中でレシピを消しても、一覧に戻る', await d.evaluate(() => !document.querySelector('#v-list').hidden && document.querySelectorAll('#grid .card').length > 50));

  // 家にある材料：足りない数の順、代わりになる材料、仕上げに使う材料
  await d.click('#quick .pan');
  for (const k of ['tomatopuree', 'bacon', 'sausage', 'slicecheese', 'cheese', 'tamanegi', 'spaghetti']) await d.click(`#filter [data-act=have][data-v=${k}]`);
  await d.fill('#have-q', 'とまと');
  ok('材料名で選択肢をしぼれる', await d.evaluate(() => [...document.querySelectorAll('#filter .chip')].filter(b => b.offsetParent).every(b => /トマト/.test(b.textContent))));
  await d.click('#see'); await wait(200);
  const found = await d.evaluate(() => [...document.querySelectorAll('#grid .card')].map(a => a.innerText.replace(/\s+/g, '')));
  ok('そろっている料理が先頭に出る', /トマトチーズソース.*家にあります/.test(found.slice(0, 3).join('｜')), found.slice(0, 3).join('｜'));
  ok('代わりになる材料を数える', found.some(t => /ナポリタン.*代わり：トマトジュース→トマトピューレ/.test(t)));
  await d.click('#on [data-v=bacon]'); await wait(150);
  ok('一覧から材料を外せる', !(await d.$('#on [data-v=bacon]')));
  await d.goto(APP + '#r-tomatocheese'); await wait(400);
  await d.click('[data-act=shop]'); await d.goto(APP + '#shopping'); await wait(300);
  ok('仕上げの材料も買い物リストに入る', /スライスチーズ[\s\S]*3枚/.test(await d.innerText('#shop-list')));
  // 家にないものだけを買い物リストへ
  await d.click('#shop-acts [data-act=shopAll], #shop-acts button:last-child').catch(() => {});
  await d.goto(APP + '#r-naporitan'); await wait(400);
  const lack = await d.innerText('.lack');
  ok('レシピのページに、家にないものと代わりが出る', /家にないもの\s*ピーマン/.test(lack) && /トマトジュース → トマトピューレ/.test(lack), lack.replace(/\s+/g, ' '));
  const before = await d.evaluate(() => Object.keys(window.__soup.store.shopping).length);
  await d.click('[data-act=shopLack]'); await wait(150);
  ok('ないものだけが買い物リストに入る', await d.evaluate(n => { const s = window.__soup.store.shopping; return !!s.piman && Object.keys(s).length === n + 1; }, before));
  // 材料の選択が空になったあとで押しても、エラーにならない
  await d.goto(APP + '#r-keema'); await wait(300);
  await d.evaluate(() => { const b = document.querySelector('[data-act=shopLack]'); document.querySelector('#quick .pan') || 0; const c = document.createElement('button'); c.dataset.act = 'haveClear'; document.body.append(c); c.click(); c.remove(); b.click(); });
  ok('材料を外した直後に押しても、こわれない', !(await d.$('.lack')));
});
