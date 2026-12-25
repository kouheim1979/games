// 続けて素早く画面を移っても、アドレスと同じ画面になる
const { APP, ok, run } = require('./lib');

run(async open => {
  const p = await open({ reducedMotion: 'no-preference' });
  await p.goto(APP);
  const wrong = await p.evaluate(async () => {
    const S = window.__soup, ids = [...S.OFFICIAL, ...S.BUILT].map(r => r.id), pages = ['list', 'device', 'shopping', 'edit', ...ids.map(i => 'r-' + i)];
    const wrong = [], wait = ms => new Promise(r => setTimeout(r, ms));
    let seed = 7;
    const rnd = () => (seed = (seed * 1103515245 + 12345) & 0x7fffffff) / 0x7fffffff;
    for (let i = 0; i < 260; i++) {
      let last;
      for (let j = 0; j < 1 + Math.floor(rnd() * 4); j++) {
        last = rnd() < 0.3 ? 'list' : pages[Math.floor(rnd() * pages.length)];
        location.hash = last;
        await wait(rnd() * 24);
        if (rnd() < 0.25) document.querySelector('#v-recipe:not([hidden]) .ver button[aria-pressed=false]')?.click();
      }
      await wait(60);
      const now = document.body.dataset.view, want = last.startsWith('r-') ? 'recipe' : last;
      if (now !== want || (want === 'recipe' && S.ui.id !== last.slice(2))) wrong.push(`${last}→${now}`);
    }
    return wrong;
  });
  ok('260回の素早い移動', !wrong.length, wrong.slice(0, 5).join('、'));
});
