// でたらめに さわっても とまらないか。node tests/monkey.cjs [びょう] [たね]
const { open, ok, end } = require('./lib.cjs'), sec = +process.argv[2] || 60, seed = +process.argv[3] || 7;
(async () => {
  await Promise.all([[390, 780], [844, 390], [360, 640]].map(async ([w, h], n) => {
    let s = seed + n * 101; const R = () => (s = (s * 1103515245 + 12345) & 0x7fffffff) / 0x7fffffff, { b, p } = await open({ tag: `でたらめ-${w}`, w, h, speed: 3, save: { day: 7, money: 30000, seenHow: true, up: { knife: 1, pan: 0, sign: 0 }, book: {}, sound: true, custom: [{ id: 'my1abcd', name: 'てすと', vessel: 'bowl', ings: ['めん', 'スープ', 'たまご'], plan: [{ v: 'niru', x: 'めん' }, { v: 'kakeru', x: 'スープ' }], unlock: 7 }] } }), end1 = Date.now() + sec * 1000; await p.route('**/classic.html*', r => r.abort('aborted')); let n1 = 0, days = 0;
    while (Date.now() < end1) {
      n1++; const k = R(); try {
        if (k < .5) { const L = await p.$$('button:not([disabled])'); if (L.length) await L[Math.floor(R() * L.length)].click({ timeout: 300, force: true }); }
        else if (k < .7) await p.touchscreen.tap(R() * w, R() * h); else if (k < .86) { await p.mouse.move(R() * w, R() * h); await p.mouse.down(); for (let i = 0; i < 6; i++) await p.mouse.move(R() * w, R() * h, { steps: 3 }); if (R() < .85) await p.mouse.up(); } else if (k < .97) await p.keyboard.press(['Enter', ' ', 'Tab', 'Escape', 'Tab'][Math.floor(R() * 5)]); else await p.setViewportSize(R() < .5 ? { width: w, height: h } : { width: h, height: w });
        if (n1 % 25 === 0) await p.evaluate(() => { const S = window.__r.S; if (S?.phase === 'cook' && !S.finishing && !window.__r.wiping && !window.__r.modal) window.__r.finishStep(60 + Math.random() * 40); });
      } catch (e) { if (!/Timeout|not attached|outside|detached|not visible/.test(e.message)) throw e; } await p.waitForTimeout(20);
    }
    days = await p.evaluate(() => window.__r.save.day); const s1 = await p.evaluate(() => { const a = window.__r.scene; return !!a && document.querySelector('#cv').width > 10 && document.querySelectorAll('button').length > 0; }); ok(s1, `${w}x${h}：${n1}かい さわって ${days}日目`); await b.close();
  })); end();
})();
