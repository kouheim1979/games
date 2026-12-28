/* 音を実際に鳴らして録音し、大きさ・割れ・曲の音程を数字で調べる（耳では確かめられないため） */
const { pw, open, sleep } = require('./lib.js'); const fs = require('fs');
(async () => {
  const b = await pw.chromium.launch({ args: ['--autoplay-policy=no-user-gesture-required'] }), p = await open(b, {});
  const r = await p.evaluate(async () => {
    const Off = window.OfflineAudioContext, sr = 44100, out = {}, N = __n.Snd, mk = sec => { const o = new Off(1, sr * sec, sr); let fake = 0; Object.defineProperty(o, 'state', { get: () => 'running' }); Object.defineProperty(o, 'currentTime', { get: () => fake, configurable: true }); return [o, v => { fake = v; }]; };
    const names = ['tap', 'ng', 'cut', 'slash', 'plop', 'shake', 'pi', 'start', 'done', 'shoo', 'steal', 'coin', 'ok', 'good', 'wow', 'clap', 'taiko', 'wipe', 'rank'];
    __n.S.set.se = 1; __n.S.set.bgm = 0; for (const n of names) { const [o] = mk(2.2); N.__use(o); N.play(n, .05); delete o.currentTime; const d = (await o.startRendering()).getChannelData(0); let pk = 0, e = 0, last = 0; for (let i = 0; i < d.length; i++) { const v = Math.abs(d[i]); if (v > pk) pk = v; e += v * v; if (v > .01) last = i; } out[n] = [pk, last / sr]; }
    __n.S.set.bgm = 1; const [o, set] = mk(42); N.__use(o); N.bgm(); for (let t = 0; t < 41; t += .2) { set(t); N.__tick(); } N.__stop(); delete o.currentTime; const d = (await o.startRendering()).getChannelData(0); let pk = 0; const rms = []; for (let s = 0; s < 40; s++) { let e = 0; for (let i = s * sr; i < (s + 1) * sr; i++) { e += d[i] * d[i]; pk = Math.max(pk, Math.abs(d[i])); } rms.push(Math.sqrt(e / sr)); }
    return { out, pk, rms: [Math.min(...rms), Math.max(...rms)], pcm: Array.from(d.filter((_, i) => i % 4 === 0), v => Math.round(v * 32767)) };
  });
  let ng = 0; for (const [n, [pk, len]] of Object.entries(r.out)) { const bad = pk > .99 || pk < .03; ng += bad; console.log(n.padEnd(7), `最大 ${pk.toFixed(2)} 長さ ${len.toFixed(2)}秒`, bad ? 'NG' : ''); } console.log(`曲：最大 ${r.pk.toFixed(2)} 平均の大きさ ${r.rms.map(v => v.toFixed(3)).join('〜')}`); if (r.pk > .99 || r.rms[0] < .004) ng++;
  fs.writeFileSync('/tmp/bgm.raw', Buffer.from(new Int16Array(r.pcm).buffer)); console.log(p.errs.join('\n') || 'エラーなし'); await b.close(); process.exit(ng || p.errs.length ? 1 : 0);
})();
