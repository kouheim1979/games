// 量の調整、人数、調理ガイド、タイマー、音
const { APP, ok, run } = require('./lib');

// 音の出る部品の代わり。鳴らした回数を数える
const BELL = `window.__a={made:0,rang:0};window.AudioContext=class{constructor(){__a.made++;this.currentTime=0;this.destination={}}resume(){}
  createOscillator(){__a.rang++;return{frequency:{},connect:x=>x,start(){},stop(){}}}
  createGain(){return{gain:{setValueAtTime(){},linearRampToValueAtTime(){},exponentialRampToValueAtTime(){}},connect:x=>x}}}`;
const hurry = (p, ms) => p.evaluate(ms => { const c = JSON.parse(localStorage['nsr.cook']); c.end = Date.now() + ms; localStorage['nsr.cook'] = JSON.stringify(c); }, ms);

run(async open => {
  const p = await open({}, BELL);
  const text = s => p.textContent(s), wait = ms => p.waitForTimeout(ms);
  await p.goto(`${APP}#r-jaganegi`);
  await p.click('[data-act=adj]');
  for (let i = 0; i < 20; i++) await p.click('#ing [data-i="5"][data-d="1"]');
  ok('上限600mlを超えると知らせる', (await text('#lvl')).includes('超えます'), await text('#lvl'));
  await p.click('[data-act=adjReset]'); await p.click('#v-recipe [data-act=adj]');
  await p.click('[data-act=ppl][data-d="1"]');
  ok('4人分は2回に分け、間に休ませる', (await text('#batch')).includes('2回に分けます') && (await text('#batch')).includes('休ませる40分'));
  await p.click('.fav'); await p.fill('#memo', '次は塩を減らす'); await p.click('[data-act=made]'); await wait(700);

  await p.click('.dock [data-act=cook]');
  await p.click('.acts [data-act=cstep]');
  while (await p.$('[data-act=putin]')) await p.click('[data-act=putin]');
  await p.click('.acts [data-act=cstep]');
  await p.click('[data-act=start]');
  await p.reload(); await p.mouse.click(200, 300);
  await hurry(p, 700); await p.reload(); await p.mouse.click(200, 300); await wait(1600);
  ok('時間になると、できあがり', await text('#v-cook h2') === 'できあがり');
  ok('読み直したあとも、画面に触れていれば音が鳴る', await p.evaluate(() => __a.rang) === 3);
  await p.click('[data-act=cmade]');
  await p.click('.acts [data-act=cstep]'); await p.click('[data-act=cend]');
  const m = await p.evaluate(() => JSON.parse(localStorage['nsr.marks']).jaganegi);
  ok('回数とメモが残る', m.count === 2 && m.fav && m.memo === '次は塩を減らす', JSON.stringify(m));

  // ブラウザーが端末への保存を止めていても使える
  const q = await open({}, `Object.defineProperty(window,'localStorage',{get(){throw new DOMException('blocked','SecurityError')}})`);
  await q.goto(`${APP}#r-tonjiru`); await q.click('.fav'); await q.click('[data-act=shop]'); await q.click('.dock [data-act=cook]'); await q.waitForTimeout(60);
  ok('端末に保存できなくても動く', await q.evaluate(() => document.body.dataset.view) === 'cook');
});
