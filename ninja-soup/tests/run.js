// すべてのテストを順に動かす。  node tests/run.js [名前…]
const { spawnSync } = require('child_process');
const path = require('path');
const all = ['recipes', 'read', 'import', 'own', 'cook', 'sync', 'plan', 'navigation', 'layout', 'fuzz'];
const list = process.argv.length > 2 ? process.argv.slice(2) : all;
const lost = [];
for (const name of list) {
  console.log(`\n── ${name}`);
  const t = Date.now(), r = spawnSync(process.execPath, [path.join(__dirname, `${name}.js`)], { stdio: 'inherit' });
  console.log(`   ${((Date.now() - t) / 1000).toFixed(1)}秒`);
  if (r.status) lost.push(name);
}
console.log(lost.length ? `\n失敗: ${lost.join('、')}` : `\nすべて成功（${list.length}種類）`);
process.exitCode = lost.length ? 1 : 0;
