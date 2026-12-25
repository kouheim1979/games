/* ───────── 分量の計算 ───────── */
/* 食材表にない名前は、文字から「生の肉・魚」と「冷蔵するもの」を見分けて、加熱と予約の注意につなげる */
const RAW=/肉|鶏|豚|牛(?!乳|蒡)|挽|ミンチ|ささみ|えび|エビ|海老|イカ|タコ|魚|鮭|サーモン|たら(?!こ)|あさり|アサリ|しじみ|貝|ほたて|ホタテ|帆立|シーフード|つみれ/,READY=/ベーコン|ハム|ソーセージ|ウ[イィ]ンナー|スモーク|缶|水煮|ガラ|がら|だし|素|スープ|ソース|エキス|節|粉|果肉|サラダチキン/,COLD=/乳|ミルク|クリーム|チーズ|ヨーグルト|豆腐|卵|たまご|玉子|ハム|ベーコン|ソーセージ|ウ[イィ]ンナー|スモーク|もずく|納豆|ごはん|ご飯/;
const isRaw=n=>RAW.test(n)&&!READY.test(n),DRY=/乾燥|乾物/;
/* 食材表にない材料の、断面図での色 */
const HUE=[[/デミ|甜麺醤|黒/,'#4b2a1c'],[/豆板醤|ラー油|唐辛子|トマト/,'#c8432a'],[/つゆ|しょうゆ|ソース/,'#5f3a22'],[/肉|ハム|ベーコン/,'#dc9486'],[/魚|鮭|サーモン|えび|貝|あさり|シーフード/,'#efb09a'],[/菜|ねぎ|ニラ|にら|葉|草|ピーマン|アスパラ|いんげん|オクラ/,'#8dbb5a'],[/きのこ|茸|たけ|エリンギ|えのき/,'#c9b08c'],[/乳|クリーム|チーズ|豆腐/,'#fff8ea'],[/卵|たまご|コーン/,'#f2c14e']],SMOOTH=/ソース|ピューレ|ペースト|スープ|つゆ|ジュース/;
const info=x=>{
  const f=x.k?FOOD[x.k]:BYNAME[x.n];
  if(f&&(!x.u||x.u===f.u))return x.n&&(x.n!==f.n||x.cut)?{...f,n:x.n,r:f.r||isRaw(x.n),p:f.p&&!DRY.test(x.n+(x.cut||''))}:f;
  const n=x.n||(f?f.n:''),u=x.u||'g',t=u==='ml'?'L':u==='tsp'||f&&'SF'.includes(f.t)?'S':'V',r=f?f.r:isRaw(n);
  return{n,t,u,v:u==='tsp'?4:1,c:f?f.c:(HUE.find(h=>h[0].test(n))||[])[1]||(t==='L'?'#cfe6f0':t==='S'?'#e2c58a':'#e6cfa0'),flat:SMOOTH.test(n),s:f?f.s||'other':r?'meat':t==='S'?'spice':COLD.test(n)?'dairy':'other',w:0,p:(f?f.p:r||COLD.test(n))&&!DRY.test(n+(x.cut||'')),r,staple:t==='S',al:''};
};
const sum=items=>{let L=0,T=0;for(const x of items){const f=info(x);T+=x.q*f.v;if(f.t==='L')L+=x.q}return{L:Math.round(L),T:Math.round(T)}};
const verdict=(s,low=LOW)=>s.T>MAX?['ng',`公式の上限${MAX}mlを${s.T-MAX}ml超えます。具か液体を減らしてください。`]:s.L<low?['ng',low<LOW?`液体が公式の分量より${low-s.L}ml少なくなっています。`:`液体があと${LOW-s.L}ml必要です。公式の下限は${LOW}mlです。`]:['',`公式の上限${MAX}mlまであと${MAX-s.T}ml。${low<LOW?'':`液体は${s.L}mlで、下限の${LOW}mlを満たしています。`}`];
const unread=x=>!!x.a&&!(+x.q>0)&&!/適|好み|少/.test(x.a);
/* 取り込んだ公式レシピは、公式の分量どおりなら合否をつけない（公式には液体300ml未満の品もある） */
const judge=(r,s)=>!r||!r.of?verdict(s):ui.adj[r.id]?verdict(s,Math.min(LOW,sum(r.items).L)):['',s.T>MAX?`計算では上限の${MAX}mlを超えます。入れるときに、本体のMaxラインを目で確かめてください。`:`公式の分量どおりです。計算では、上限${MAX}mlまであと${MAX-s.T}ml。${r.items&&r.items.some(unread)?'数字にできなかった材料は、計算に入っていません。':''}`];
const mixed=x=>{const w=Math.floor(x+1e-6),f=Math.round((x-w)*4)/4,s={.25:'1/4',.5:'1/2',.75:'3/4'}[f]||'';return f===1?`${w+1}`:w?(s?`${w}と${s}`:`${w}`):(s||'0')};
const spoon=q=>q<.2?'ひとつまみ':q>=3&&Math.abs(q/1.5-Math.round(q/1.5))<1e-6?`大さじ${mixed(q/3)}`:`小さじ${mixed(q)}`;
const FR=[[.125,'1/8'],[1/6,'1/6'],[.2,'1/5'],[.25,'1/4'],[1/3,'1/3'],[.4,'2/5'],[.5,'1/2'],[2/3,'2/3'],[.75,'3/4'],[1,'1']];
const pieces=(q,f)=>{if(!f.w)return'';const n=q/f.w;if(n<.1)return'';const s=n<1.15?FR.reduce((a,b)=>Math.abs(b[0]-n)<Math.abs(a[0]-n)?b:a)[1]:mixed(Math.round(n*2)/2);return f.wu==='大さじ'?`約大さじ${s}`:`約${s}${f.wu}`};
/* x.a は公式ページにあった分量の書き方。量を変えるまでは、そのまま見せる */
const amount=x=>{if(x.a)return x.a;const f=info(x);return f.u==='tsp'?spoon(x.q):`${P(x.q)}${f.u}`},pcs=x=>x.a?'':pieces(x.q,info(x));
const stepOf=x=>{const u=info(x).u;return u==='tsp'?(x.q>3?.5:.25):x.q<=20?1:10};
const mins=r=>r.of?Math.min(MODE[r.m].min,Math.max(...(String(r.tm).match(/\d+/g)||[99]).map(Number))):MODE[r.m].min;

