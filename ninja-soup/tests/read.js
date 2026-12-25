// 公式ページの文字の読み取り
const { APP, ok, run } = require('./lib');
const samples = require('./samples');

run(async open => {
  const p = await open();
  await p.goto(APP);
  for (const [name, { text, want }] of Object.entries(samples)) {
    const g = await p.evaluate(t => window.__soup.readPage(t), text);
    const got = [g.items.length, g.fin.length, g.m, g.how.length];
    ok(`読み取り ${name}`, got.join() === want.join(), `結果 ${got} / 期待 ${want} / ${g.items.map(x => x.n + x.a).join('、')}`);
  }
  const g = await p.evaluate(s => Object.fromEntries(Object.entries(s).map(([k, v]) => [k, window.__soup.readPage(v.text)])), samples);
  const q = (k, n) => { const x = g[k].items.find(i => i.n === n); return x && x.q + x.u; };
  ok('ミニトマト5個は、普通のトマト5個ではない', q('tomyum', 'ミニトマト') === '60g', q('tomyum', 'ミニトマト'));
  ok('幅のある分量は真ん中', q('chowder', 'じゃがいも') === '65g');
  ok('大さじ1と1/2', q('stew', '薄力粉') === '4.5tsp');
  ok('1丁、1個、1尾、1切れ、カップ', ['豆腐', 'マッシュルーム', 'キャベツ', 'えび', '鮭', '水'].map(n => q('oneLine', n)).join() === '150g,48g,250g,90g,80g,300ml');
  ok('道具は材料に入れない', g.soymilk.h.includes('準備するもの：さらし布'));
  ok('保護者向けの注意は、材料に混ぜず注意として残す', g.baby.h.includes('冷ましてから') && g.baby.h.includes('裏ごし'));
  ok('つながった番号を外す', g.juice.how[0].startsWith('材料を'));
  ok('どの料理のページか分かる', g.stew.ids.includes('o-soupibeefstew'));
  const ms = await p.evaluate(() => {
    const t = performance.now(), read = window.__soup.readPage;
    read('材料' + 'あ1'.repeat(20000) + '\n作り方\n' + 'x'.repeat(50000));
    read(('かぼちゃ（切る）100g '.repeat(3000) + '\n').repeat(20));
    return performance.now() - t;
  });
  ok('とても長い文字でも固まらない', ms < 1000, `${Math.round(ms)}ms`);
});
