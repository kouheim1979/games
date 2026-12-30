// 前の絵の版（classic.html）の 調理テスト。リポジトリ直下で サーバーを 起動してから
// BASE_URL=http://127.0.0.1:8000/ryouri-shokudo/classic.html node ryouri-shokudo/tests/classic.cjs
const {chromium,webkit}=require('playwright');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const base=process.env.BASE_URL||'http://127.0.0.1:8000/ryouri-shokudo/classic.html';
const samples=['hamburg','curry','onigiri','omurice','pancake','misoshiru','ramen','medamayaki','medamayaki_shio','toast','toast_strawberry','toast_blueberry'];
const failures=[];
async function suite(engine,width,height) {
  const browser=await engine.launch();
  const tag=engine.name()+'-'+width;
  const dir=process.env.SHOTS&&process.env.SHOTS+'/'+tag;
  if(dir)fs.mkdirSync(dir,{recursive:true});
  const page=await browser.newPage({viewport:{width,height},hasTouch:true,isMobile:true,locale:'ja-JP',serviceWorkers:'block'});
  page.setDefaultTimeout(9500);
  page.on('pageerror',e=>failures.push(tag+' '+e.stack));
  await page.route('https://fonts.googleapis.com/**',r=>r.fulfill({body:'',contentType:'text/css'}));
  const tap=sel=>page.locator(sel).tap();
  const pos=async sel=>{const box=await page.locator(sel).boundingBox();assert(box,sel);return box;};
  const snap=async id=>{if(dir)await page.screenshot({path:dir+'/'+id+'.png'})};
  const drag=async (sel,points)=>{
    const b=await pos(sel);
    for(let i=0;i<points.length;i++){
      const [x,y]=points[i];
      await page.mouse.move(b.x+x*b.width,b.y+y*b.height,{steps:i?4:1});
      if(i===0)await page.mouse.down();
    }
    await page.mouse.up();
  };
  let steps=0;
  for(const name of process.env.ONLY?.split(',')||samples){
    let step='order';
    try{
      await page.goto(base+'?practice='+name,{waitUntil:'domcontentloaded'});
      const recipe=await page.evaluate(()=>{const g=window.__ryouri;g.save.sound=false;return g.S.cust.r});
      assert.equal(recipe.art||recipe.id,name);
      const initial=await page.evaluate(()=>JSON.stringify(window.__ryouri.save));
      await tap('#b-cook');
      let riceShape,salt;
      for(const [i,s] of recipe.steps.entries()){
        step=i+'-'+s.t;
        await page.waitForFunction(idx=>window.__ryouri.S.step===idx&&!window.__ryouri.S.finishing,i);
        const offscreen=await page.evaluate(()=>{
          const nodes=[...document.querySelectorAll('#panel button,#board,.cooktop,#sauce-board,#spread-board,#wrap-board')];
          return nodes.filter(el=>{const r=el.getBoundingClientRect();return r.top<0||r.bottom>innerHeight+1||r.left<0||r.right>innerWidth+1}).map(el=>el.id||el.className);
        });
        assert.deepEqual(offscreen,[], 'controls outside the viewport: '+offscreen.join(', '));
        const id=name+'-'+step;
        await snap(id);
        if(s.t==='select'){
          for(const food of recipe.ings)await tap('[data-i="'+food+'"]');
        }else if(s.t==='chop'){
          const b=await pos('#board');
          for(let j=0;j<s.n;j++){
            await page.touchscreen.tap(b.x+b.width/2,b.y+b.height/2);
            if(j===2){await page.waitForTimeout(250);await snap(id+'-cut')}
          }
          await page.waitForFunction(()=>window.__ryouri.S.finishing);
          if(s.tool==='knife') {
            assert.equal(await page.locator('[data-slice][visibility="visible"]').count(),s.n+1);
            assert.equal(await page.locator('#rest').getAttribute('visibility'),'hidden');
          }else riceShape=await page.locator('[data-rice]').innerHTML();
          await snap(id+'-done');
        }else if(s.t==='heat'){
          const startArt=await page.locator('#hf').innerHTML();
          await tap('#hb');
          await page.waitForFunction(()=>parseFloat(document.querySelector('#needle').style.left)>59);
          await tap('#hb');
          const score=await page.evaluate(()=>window.__ryouri.S.scores.at(-1));
          assert(score>=85,'heat '+score);
          assert.notEqual(await page.locator('#hf').innerHTML(),startArt);
          assert.equal(await page.locator('#hf image,#hf svg').count(),0);
          const food=await pos('#hf'),pan=await pos('.cooktop');
          assert(food.x>pan.x && food.x+food.width<pan.x+pan.width*.8 && food.y>pan.y && food.y+food.height<pan.y+.83*pan.height,'food outside pan');
          await snap(id+'-done');
        }else if(s.t==='stir'){
          if(name==='hamburg'){
            await drag('#bowl',Array.from({length:60},(_,i)=>[.5+.27*Math.cos(i*.38),.5+.27*Math.sin(i*.38)]));
          }else{
            const b=await pos('#sb');
            for(let j=0;j<s.turns*4;j++)await page.touchscreen.tap(b.x+b.width/2,b.y+b.height/2);
          }
        }else if(s.t==='add'){
          if(s.chip==='まく'){
            assert.equal(await page.locator('[data-rice]').innerHTML(),riceShape);
            assert.equal(await page.locator('.rice-art circle').count(),salt);
            if(engine===webkit)await drag('#wrap-board',[[.5,.89],[.5,.75],[.5,.51]]);
            else await tap('#add-material');
            await page.waitForFunction(()=>document.querySelector('[data-fold]')?.dataset.fold==='1');
            await snap(id+'-done');
          }else await tap('#add-material');
        }else if(s.t==='pour'){
          const b=await pos('#pb');
          await page.mouse.move(b.x+b.width/2,b.y+b.height/2);await page.mouse.down();
          await page.waitForFunction(()=>parseFloat(document.querySelector('#vfill').style.height)>64);
          await page.mouse.up();
        }else if(s.t==='shake'){
          if(name==='onigiri')assert.equal(await page.locator('[data-rice]').innerHTML(),riceShape);
          for(let j=0;j<3;j++){
            await page.waitForFunction(()=>{
              const a=document.querySelector('#shaker').getBoundingClientRect(),b=document.querySelector('#zone').getBoundingClientRect();
              return Math.abs(a.left+a.width/2-b.left-b.width/2)<12;
            });
            await tap('#fb');await page.waitForTimeout(300);
          }
          await page.waitForFunction(()=>document.querySelectorAll('#spk circle').length===21);
          salt=await page.locator('#spk circle').count();
        }else if(s.t==='spread'){
          const lines=[];
          for(let j=0;j<8;j++)for(const x of j%2?[.85,.15]:[.15,.85])lines.push([x,.21+j*.093]);
          await drag('#spread-board',lines);
        }else if(s.t==='drizzle'){
          await tap('#sauce-board');
          await tap('#sauce-undo');assert(await page.locator('#sauce-done').isDisabled());
          await drag('#sauce-board',[[.26,.52],[.42,.39],[.5,.57],[.62,.41],[.73,.52]]);
          await tap('#sauce-done');
        }else assert.fail('Unhandled '+s.t);
        await page.waitForFunction(idx=>window.__ryouri.S.step>idx,i);
        steps++;
      }
      await page.locator('#b-nextc').waitFor();
      assert.equal(await page.evaluate(()=>window.__ryouri.S.scores.length),recipe.steps.length);
      assert.equal(await page.evaluate(()=>JSON.stringify(window.__ryouri.save)),initial);
      if(name==='onigiri')assert.equal(await page.locator('.serve-dish [data-fold]').getAttribute('data-fold'),'1');
      await page.waitForTimeout(510);await snap(name+'-served');
      await tap('#b-nextc');await page.locator('#b-start').waitFor();
      assert.equal(await page.evaluate(()=>localStorage.getItem('ryouri-shokudo:v1')),null);
      console.log(tag,name,'OK',recipe.steps.length);
    }catch(e){
      failures.push([tag,name,step,e.message].join(' '));console.error('FAIL',failures.at(-1));await snap(name+'-error');
    }
  }
  await browser.close();
  console.log(tag,steps,'steps');
}
(async()=>{
  const only=process.env.ENGINE;
  await Promise.all([only!=='chromium'&&suite(webkit,390,844),only!=='webkit'&&suite(chromium,360,640)].filter(Boolean));
  if(failures.length){console.error(failures);process.exitCode=1;}
})().catch(e=>{console.error(e);process.exit(1)});
