// テスト共通の道具。build/test.html は tools/build.py が作る（アプリ本体に、中の関数を呼ぶ口 window.__soup を足した写し）
const path = require('path');
const { pathToFileURL } = require('url');
const { chromium } = require('playwright');

const APP = pathToFileURL(path.join(__dirname, '..', 'build', 'test.html')).href;
const PHONE = { viewport: { width: 390, height: 844 }, locale: 'ja-JP', timezoneId: 'Asia/Tokyo', reducedMotion: 'reduce' };

function ok(name, pass, detail = '') {
  console.log(pass ? 'ok  ' : 'FAIL', name, pass ? '' : detail);
  if (!pass) process.exitCode = 1;
}

/* claude.ai の保存機能の代わり。window.__D で中身を見たり、別の端末の変更や失敗をまねたりできる */
const cloud = docs => `(()=>{
  if(!sessionStorage.seed){sessionStorage.seed=1;sessionStorage.setItem('D',${JSON.stringify(JSON.stringify(docs))})}
  const D=window.__D={docs:JSON.parse(sessionStorage.getItem('D')||'{}'),fail:null,subs:[]};
  const snap=(c,cache)=>({metadata:{fromCache:!!cache,hasPendingWrites:false},docs:Object.entries(D.docs).filter(([k])=>k.split('/')[0]===c).map(([k,v])=>({id:k.split('/')[1],exists:true,data:()=>Object.freeze({...v}),metadata:{}}))});
  D.push=()=>{sessionStorage.setItem('D',JSON.stringify(D.docs));D.subs.forEach(s=>s[1](snap(s[0])))};
  const doc=p=>({
    set:async v=>{await new Promise(r=>setTimeout(r,30));if(D.fail){const c=D.fail;if(c==='unavailable')D.fail=null;throw{code:c}}D.docs[p]=v;D.push()},
    delete:async()=>{delete D.docs[p];D.push()}});
  const db={doc,collection:c=>({onSnapshot:n=>{D.subs.push([c,n]);setTimeout(()=>n(snap(c,true)),20);setTimeout(()=>n(snap(c)),200);return()=>{}}})};
  window.claude={use:async n=>n==='db'?new Promise(r=>setTimeout(()=>r(db),120)):null,hot:{snapshot:f=>{window.__snap=f},ready:f=>f({})}};
})()`;

/* 外のページは開かずに、開こうとした先だけを window.__out に残す */
const STAY = `addEventListener('click',e=>{const a=e.target.closest?.('a[target=_blank]');if(a){window.__out=a.href;e.preventDefault()}},true)`;

/* 画面で起きたエラーと、途中で止まったことも失敗として数える */
async function run(body) {
  const browser = await chromium.launch();
  const errors = [];
  const open = async (options = {}, ...init) => {
    const context = await browser.newContext({ ...PHONE, ...options });
    const page = await context.newPage();
    page.setDefaultTimeout(8000);
    for (const script of [STAY, ...init]) await page.addInitScript(script);
    page.on('pageerror', e => errors.push(e.message));
    page.on('console', m => m.type() === 'error' && errors.push(m.text()));
    return page;
  };
  try {
    await body(open);
  } catch (e) {
    ok('最後まで動く', false, e.message);
  }
  await browser.close();
  ok('画面のエラーがない', !errors.length, errors.slice(0, 5).join('\n     '));
}

module.exports = { APP, ok, run, cloud };
