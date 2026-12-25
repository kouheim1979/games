// 全料理×画面の幅：料理名と器やラベルの重なり、横へのはみ出し、文字の濃さ、ボタンの名前
const { APP, ok, run } = require('./lib');

const LONG = ['あ'.repeat(30), 'とてもとても長い名前の自家製スペシャルポタージュスープ改良版', 'Mom’s Special Creamy Pumpkin Soup', '🥣🥕', '1/2かぼちゃ＆豆乳（低糖質）ver.2'];

const measure = () => {
  const over = document.documentElement.scrollWidth - innerWidth, hero = [...document.querySelectorAll('.hero')].find(e => e.offsetParent);
  if (!hero) return over > 0 ? `横に${over}` : '';
  const box = e => { const g = document.createRange(); g.selectNodeContents(e); return g.getBoundingClientRect(); };
  const b = hero.querySelector('svg.bowl').getBoundingClientRect(), cx = b.x + b.width / 2, cy = b.y + b.height / 2, R = b.width * 0.465;
  const below = [...hero.querySelectorAll('.cap p')].map(box).concat([...hero.querySelectorAll('.cap a,.ver')].map(e => e.getBoundingClientRect()));
  let bowl = 0, cap = 0;
  for (const q of hero.querySelectorAll('.name span')) {
    const t = box(q), x = Math.max(t.left + 3, Math.min(cx, t.right)), y = Math.max(t.top, Math.min(cy, t.bottom));
    bowl = Math.max(bowl, R - Math.hypot(x - cx, y - cy));
    for (const c of below) if (t.left < c.right && t.right > c.left && t.bottom > c.top + 2) cap = Math.max(cap, t.bottom - c.top);
  }
  return over > 0 || bowl > 2 || cap > 0 ? `横${over} 器${Math.round(bowl)} 下${Math.round(cap)}` : '';
};

run(async open => {
  for (const [width, height] of [[320, 640], [360, 740], [390, 844], [430, 932], [640, 900], [720, 900], [900, 900], [1280, 860]]) {
    const p = await open({ viewport: { width, height } }), bad = [];
    await p.goto(APP);
    await p.evaluate(() => document.fonts.ready);
    const ids = await p.evaluate(() => [...window.__soup.OFFICIAL, ...window.__soup.BUILT].map(r => r.id));
    for (const h of ['list', ...ids.map(i => `r-${i}`), 'shopping', 'device', 'edit']) {
      await p.evaluate(h => { location.hash = h; }, h);
      await p.waitForTimeout(12);
      const m = await p.evaluate(measure);
      if (m) bad.push(`${h}: ${m}`);
    }
    for (const name of LONG) {
      await p.evaluate(n => { window.__soup.store.recipes = { 'my-x': { name: n, m: 'P', items: [{ n: '水', q: 300, u: 'ml' }] } }; location.hash = 'list'; }, name);
      await p.waitForTimeout(12);
      await p.evaluate(() => { location.hash = 'r-my-x'; });
      await p.waitForTimeout(20);
      const m = await p.evaluate(measure);
      if (m) bad.push(`${name.slice(0, 10)}: ${m}`);
    }
    ok(`幅${width}px：${ids.length}品と長い名前`, !bad.length, bad.slice(0, 5).join('\n     '));
    await p.context().close();
  }

  for (const colorScheme of ['light', 'dark']) {
    const p = await open({ colorScheme });
    await p.goto(APP);
    const bad = await p.evaluate(async () => {
      const out = new Set(), rgb = s => { const m = s.match(/[\d.]+/g).map(Number), k = /^color\(srgb/.test(s) ? 255 : 1; return [m[0] * k, m[1] * k, m[2] * k, m[3] ?? 1]; };
      const lum = c => { const f = v => (v /= 255) <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; return 0.2126 * f(c[0]) + 0.7152 * f(c[1]) + 0.0722 * f(c[2]); };
      const back = e => { for (; e; e = e.parentElement) { if (e.classList.contains('hero')) return [37, 56, 106]; const c = rgb(getComputedStyle(e).backgroundColor); if (c[3] > 0.9) return c; } return [255, 255, 255]; };
      for (const h of ['list', 'r-o-tomyum', 'r-ninjinpaste', 'r-banana', 'shopping', 'device', 'edit']) {
        location.hash = h; await new Promise(r => setTimeout(r, 40));
        for (const m of document.querySelectorAll('main>section:not([hidden]),#tabs:not([hidden])')) {
          m.querySelectorAll('button,a,input,select,textarea').forEach(e => {
            const n = e.getAttribute('aria-label') || e.innerText || e.placeholder || (e.id && document.querySelector(`label[for="${e.id}"]`)?.innerText) || e.closest('label')?.innerText || '';
            if (!n.trim()) out.add(`${h}: 名前のない部品 ${e.outerHTML.slice(0, 60)}`);
          });
          const w = document.createTreeWalker(m, NodeFilter.SHOW_TEXT);
          while (w.nextNode()) {
            const e = w.currentNode.parentElement;
            if (!w.currentNode.data.trim() || !e.getClientRects().length || e.closest('svg,[disabled]')) continue;
            const s = getComputedStyle(e), a = lum(rgb(s.color)), b = lum(back(e)), r = (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);
            // 大きな文字と、材料の色を付けた番号の丸は、図と同じ 3:1 でよい
            if (r < (parseFloat(s.fontSize) >= 24 || e.className === 'no' ? 3 : 4.3)) out.add(`${h}: 薄い文字 ${r.toFixed(1)} ${w.currentNode.data.trim().slice(0, 12)}`);
          }
        }
      }
      return [...out];
    });
    ok(`文字の濃さとボタンの名前（${colorScheme === 'dark' ? '暗い' : '明るい'}画面）`, !bad.length, bad.slice(0, 6).join('\n     '));
  }
});
