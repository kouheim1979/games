// オリジナルの配合：投入量、材料の順、注意の付け方
const { APP, ok, run } = require('./lib');

run(async open => {
  const p = await open();
  await p.goto(APP);
  const r = await p.evaluate(() => {
    const S = window.__soup, bad = {}, add = (k, r) => (bad[k] ||= []).push(r.id);
    for (const r of S.BUILT) {
      const s = S.sum(r.items), f = r.items.map(x => S.info(x)), t = f.map(x => x.t).join('');
      if (r.items.some(x => !S.FOOD[x.k] || !(x.q > 0))) add('食材表にない材料', r);
      if (s.L < 300) add('液体が300ml未満', r);
      if (s.T > 590) add('全体が590mlを超える', r);
      if (t.lastIndexOf('L') > t.search(/[^L]/)) add('液体が先頭にない', r);
      if (f.some(x => x.r) && S.canBook(r)) add('生の肉や魚なのに予約向き', r);
      if (r.cat === 'baby' && f.some(x => 'SF'.includes(x.t))) add('離乳食に調味料や油', r);
      if (!r.f) add('仕上げがない', r);
    }
    return { bad, n: S.BUILT.length, names: new Set(S.BUILT.map(r => r.name)).size,
      lost: S.OFFICIAL.filter(o => !S.BUILT.some(b => b.id === o.rel)).map(o => o.name),
      shared: S.OFFICIAL.length - new Set(S.OFFICIAL.map(o => o.rel)).size };
  });
  ok(`オリジナル${r.n}品の投入量と注意`, !Object.keys(r.bad).length, JSON.stringify(r.bad));
  ok('同じ名前のレシピがない', r.names === r.n);
  ok('公式の料理すべてに、専用のオリジナル配合がある', !r.lost.length && !r.shared, r.lost.join('、'));
});
