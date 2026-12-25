// 予約と「いつ始めるか」の計算を、1日のいろいろな時刻で確かめる
const { APP, ok, run } = require('./lib');

run(async open => {
  const p = await open(), wrong = [];
  let n = 0;
  for (const [id, min] of [['ninjin', 40], ['kabocha', 40], ['konsai', 50], ['mozuku', 35]]) {
    for (let m = 0; m < 1440; m += 37) {
      const now = new Date('2026-12-25T00:00:17+09:00').getTime() + m * 6e4;
      await p.clock.setFixedTime(now);
      await p.goto(`${APP}#r-${id}`);
      const seen = await p.evaluate(() => ['07:00', '12:30', '18:45', '00:00'].map(v => {
        const i = document.querySelector('#eat-at');
        i.value = v; i.dispatchEvent(new Event('input', { bubbles: true }));
        return [v, document.querySelector('#plan').innerText.replace(/\n+/g, ' / ')];
      }));
      for (const [at, plan] of seen) {
        n++;
        let eat = new Date(`2026-12-25T${at}:00+09:00`).getTime();
        while (eat <= now) eat += 864e5;
        const left = (eat - now) / 6e4, book = /^(\d+)時間に設定/.exec(plan), start = /^(\d+):(\d\d)にスタート/.exec(plan);
        if (book && (+book[1] < 1 || +book[1] > 12 || book[1] * 60 > left || book[1] * 60 < min)) wrong.push(`${id} ${at} ${plan}`);
        if (start && (eat - min * 6e4 + 324e5) % 864e5 / 6e4 !== +start[1] * 60 + +start[2]) wrong.push(`${id} ${at} ${plan}`);
      }
    }
  }
  ok(`${n}通りの時刻`, !wrong.length, wrong.slice(0, 5).join('\n     '));
});
