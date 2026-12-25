// でたらめに押したり書いたりしても、画面がこわれない。  node tests/fuzz.js [手数] [種,種,…]
const { APP, ok, run, cloud } = require('./lib');
const STEPS = +process.argv[2] || 300, SEEDS = (process.argv[3] || '1,2,3,4').split(',').map(Number);
const WORDS = ['かぼちゃ', '<b>x</b>', '🥣🥕', '玉ねぎ 100', '', '豚こま切れ肉', '999999', '1/2', '材料\n牛乳\n300ml\nマッシュルーム\n4個\n作り方\n1\n入れる。', 'ｶﾚｰ', 'とてもとても長い名前の自家製スペシャルポタージュスープ', '0.5', '-5', '2.2.2'];

run(async open => {
  await Promise.all(SEEDS.map(async seed => {
    let h = seed * 7919;
    const rnd = () => { h = (h + 0x6d2b79f5) | 0; let t = Math.imul(h ^ (h >>> 15), 1 | h); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
    const pick = l => l[Math.floor(rnd() * l.length)], width = pick([320, 390, 430, 768, 1200]), log = [], bad = new Set();
    const p = await open({ viewport: { width, height: 844 }, colorScheme: pick(['light', 'dark']), reducedMotion: pick(['reduce', 'no-preference']) }, ...(seed % 2 ? [] : [cloud({})]));
    await p.goto(APP);
    for (let i = 0; i < STEPS; i++) {
      if (rnd() < 0.02) { log.push('読み直し'); await p.reload(); } else {
        log.push(await p.evaluate(({ x, y, t }) => {
          const area = document.querySelector('dialog[open]') || document;
          const l = [...area.querySelectorAll('[data-act],a[href^="#"],input,select,textarea,summary')].filter(e => !e.disabled && e.getClientRects().length && !e.closest('[hidden]'));
          if (!l.length) return 'なし';
          const e = l[Math.floor(x * l.length)], fire = () => ['input', 'change'].forEach(n => e.dispatchEvent(new Event(n, { bubbles: true })));
          if (e.matches('input:not([type=checkbox]):not([type=radio]),textarea')) { e.focus(); e.value = e.type === 'time' ? `${String(Math.floor(y * 24)).padStart(2, '0')}:15` : t; fire(); }
          else if (e.tagName === 'SELECT') { e.selectedIndex = Math.floor(y * e.options.length); fire(); } else e.click();
          return `${e.dataset.act || e.id || e.tagName}${e.dataset.v ? ':' + e.dataset.v : ''}`;
        }, { x: rnd(), y: rnd(), t: pick(WORDS) }).catch(() => '移動'));
      }
      if (rnd() < 0.5) await p.waitForTimeout(rnd() < 0.1 ? 300 : 12);
      const odd = await p.evaluate(() => {
        const v = document.body.dataset.view, m = document.querySelector(`#v-${v}`), t = document.body.innerText;
        return [!m?.innerText.trim() && `空の画面 ${v}`, /undefined|NaN|\[object|Infinity/.test(t) && `おかしな文字 ${v}`, document.documentElement.scrollWidth > innerWidth && `横にはみ出す ${v}`].filter(Boolean);
      }).catch(() => []);
      odd.forEach(k => bad.add(`${k}（幅${width}、${log.slice(-5).join(' > ')}）`));
    }
    ok(`種${seed}：${STEPS}手`, !bad.size, [...bad].slice(0, 3).join('\n     '));
  }));
});
