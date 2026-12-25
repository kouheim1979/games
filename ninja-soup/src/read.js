/* ───────── 公式ページの文字を読み取る ─────────
   公式サイトの書き方（材料名の行と分量の行が交互に並ぶ）と、「材料 分量」を1行に書く形の両方に対応する */
const ALIAS=[];
{const add=(k,a)=>{a=norm(a).replace(/\(.*\)/,'');if(a)ALIAS.push([a,k])};
Object.values(FOOD).forEach(f=>add(f.k,f.n));
`gyunyu ミルク 低脂肪乳 成分無調整乳|tonyu 豆乳|coco ココナツミルク ココナッツクリーム|shio 食塩 粗塩 岩塩|satou グラニュー糖 てんさい糖 きび糖|consomme コンソメ ブイヨン 洋風スープの素|torigara 鶏ガラスープ ガラスープの素 中華スープの素 中華だし|dashi 和風だし だしの素 ほんだし 顆粒だし|shoyu 醤油 しょう油|miso 味噌 合わせみそ 赤みそ 米みそ 麦みそ|shiromiso 白味噌 西京みそ|sauce ウスターソース とんかつソース|curry カレーパウダー|nampla ナムプラー|kochujang コチジャン|nerigoma 練りごま ねりごま 芝麻醤|komugi 小麦粉 強力粉|katakuri コーンスターチ|hachimitsu 蜂蜜|lemon レモン果汁|oliveoil オリーブ油|gomaabura 胡麻油|butter マーガリン|kabocha 南瓜|corn コーン とうもろこし|creamcorn クリームコーン コーンクリーム|jagaimo じゃが芋 メークイン 男爵|satsumaimo さつま芋|tamanegi 玉葱 たまねぎ|naganegi ねぎ 長葱 白ねぎ 青ねぎ 小ねぎ 万能ねぎ 葉ねぎ|ninjin 人参|shiitake 椎茸|gobo 牛蒡|paprika パプリカ|beet ビーツ|kabu 蕪|edamame えだまめ|hakusai はくさい|daikon だいこん|satoimo さといも 里いも|nasu 茄子|shoga 生姜|ninniku 大蒜 ガーリック|kimchi キムチ|ringo 林檎|ichigo 苺|berry ブルーベリー ラズベリー|mikan みかん|peach 黄桃 白桃|tofu 豆腐|togarashi 唐辛子 鷹の爪 とうがらし|cheese パルメザンチーズ パルミジャーノ|kosho 胡椒 ブラックペッパー|horenso ほうれんそう|renkon 蓮根|yamaimo 山芋 長いも 大和芋 山いも|daizu 大豆|tomatocan トマト缶 カットトマト ホールトマト トマト水煮 ダイストマト|katsuobushi かつおぶし 鰹節 削り節|sakekasu 酒かす|ebi えび 海老|kome お米 白米 生米 無洗米|lentil レンズ豆|asari あさり|aibiki 合挽き肉 合挽肉 合い挽き肉 合びき肉 ひき肉 挽肉 挽き肉|torihiki 鶏挽肉 鶏挽き肉 とりひき肉 鶏ひき|butahiki 豚挽肉 豚挽き肉 豚ひき|butakoma 豚肉 豚バラ 豚ロース 豚もも 豚薄切り 豚こま|torimomo 鶏肉 とり肉 鶏もも とりもも 鶏むね 鶏胸 とりむね ささみ チキン|gyukoma 牛肉 牛こま 牛バラ 牛もも 牛すね 牛薄切り 牛切り落とし|sausage ソーセージ ウィンナー`.split('|').forEach(l=>{const[k,...a]=l.split(' ');a.forEach(x=>add(k,x))});
ALIAS.sort((a,b)=>b[0].length-a[0].length)}
const guess=n=>{const s=norm(n).replace(/\(.*?\)/g,'').replace(/\s/g,'');if(!s)return null;const e=ALIAS.find(a=>a[0]===s)||ALIAS.find(([a])=>(a.length>2||a.length===2&&/[^\u3041-\u309f]/.test(a))&&s.includes(a));return e?FOOD[e[1]]:null};

const NUM='(?:\\d+\\/\\d+|\\d+(?:\\.\\d+)?(?:\\s*[と・ ]\\s*\\d+\\/\\d+)?)',TIL='\\s*[~〜～–−-]\\s*',DASH='[-－―ー–—]+',PAR='(?:\\s*[(（][^()（）]*[)）])*';
const QTY=`(?:約|各|計)?\\s*(?:[大小](?:さじ|匙|サジ)\\s*${NUM}(?:${TIL}${NUM})?(?:\\s*(?:と|\\+)\\s*小(?:さじ|匙|サジ)\\s*${NUM})?|カップ\\s*${NUM}|${NUM}(?:${TIL}${NUM})?\\s*(?:kg|mg|g|グラム|ml|cc|dl|l|リットル|カップ|合|個|コ|ケ|ヶ|本|枚|片|かけ|カケ|玉|株|束|袋|パック|缶|丁|房|粒|切れ|節|尾|匹|把|人分|人前|食分|cm|つまみ|滴|杯|箱|瓶|つ)|ひとつまみ|ふたつまみ|少々|少量|適量|適宜|お?好みで?(?:適量|の量)?|半分|半[個丁本玉株束])\\s*(?:分|程度|くらい|ほど|弱|強)?`;
const R_AMT=new RegExp(`^(?:${QTY}${PAR}|${DASH})$`,'i'),R_LINE=new RegExp(`^(.+?)[\\s:：…‥・]*(${QTY}${PAR})$`,'i'),R_DASH=new RegExp(`^${DASH}$`);
const R_CNT=new RegExp(`(?:${NUM}|半)\\s*(個|コ|ケ|ヶ|玉|本|枚|片|かけ|カケ|株|束|袋|把|パック|缶|丁|房|粒|節|尾|匹|切れ)`);
/* 1個・1本の重さ。ミニトマトのように、食材表の「1個」とは大きさが違うものを先に見る。数え方が合わないときは0（分からない） */
const EACH=[[/ミニトマト|プチトマト/,{個:12}],[/卵|たまご|玉子/,{個:50}],[/マッシュルーム/,{個:12}],[/えび|エビ|海老/,{尾:15,本:15,匹:15,個:15}],[/キャベツ/,{個:1000}],[/白菜/,{個:1800,株:1800}],[/大根/,{本:1000}],[/にんにく|ニンニク/,{個:50,株:50}],[/ほうれん草|ほうれんそう/,{株:40}],[/小松菜/,{束:250,袋:250}],[/豆腐/,{丁:300}],[/鮭|サーモン/,{切れ:80}],[/しょうが|生姜/,{個:50}],[/油揚げ/,{枚:20}]],SAME={個:['個'],かけ:['かけ','片'],パック:['パック','袋','株','房'],株:['株','個','房','束'],束:['束','袋','把'],枚:['枚','個'],本:['本'],缶:['缶'],節:['節','本'],粒:['粒','個'],袋:['袋','パック']};
const each=(n,f,c)=>{c={コ:'個',ケ:'個',ヶ:'個',玉:'個',カケ:'かけ'}[c]||c;const e=EACH.find(x=>x[0].test(n));return e&&e[1][c]||(f&&f.w&&(!e||c!=='個')&&(SAME[f.wu]||[]).includes(c)?f.w:0)};
const R_MET=new RegExp(`(${NUM})(?:${TIL}(${NUM}))?\\s*(kg|g|グラム|ml|cc|dl|l|リットル)(?![a-z])`,'i'),R_SPN=new RegExp(`([大小])(?:さじ|匙|サジ)\\s*(${NUM})(?:${TIL}(${NUM}))?`,'g'),R_NUM=new RegExp(`(${NUM})(?:${TIL}(${NUM}))?`);
const VF={'½':'1/2','⅓':'1/3','⅔':'2/3','¼':'1/4','¾':'3/4','⅛':'1/8','㎖':'ml','㏄':'cc','㌘':'g','㌕':'kg'};
const tidy=s=>s.replace(/[\u200b-\u200f\u2060\ufeff]/g,'').replace(/[０-９Ａ-Ｚａ-ｚ．／％＋]/g,c=>String.fromCharCode(c.charCodeAt(0)-0xfee0)).replace(/(\d?)\s?([½⅓⅔¼¾⅛])/g,(_,d,f)=>(d?d+'と':'')+VF[f]).replace(/[㎖㏄㌘㌕]/g,c=>VF[c]).replace(/[\u3000\u00a0]/g,' ').trim();
const num=s=>{const m=/^(?:(\d+(?:\.\d+)?)\s*[と・ ]\s*)?(\d+)\/(\d+)$/.exec(s.trim());return m?(+m[1]||0)+m[2]/m[3]:+s||0},mean=(a,b)=>b?(num(a)+num(b))/2:num(a);
/* 分量の文字 → 計算用の量と単位 */
function qty(am,f,name=''){
  let m=R_MET.exec(am);
  if(m){const U=m[3].toLowerCase(),w=/^(?:kg|g|グラム)$/.test(U);return{q:mean(m[1],m[2])*({kg:1e3,dl:100,l:1e3,'リットル':1e3}[U]||1),u:w&&!(f&&f.t==='L')?'g':'ml'}}
  m=[...am.matchAll(R_SPN)];
  if(m.length){const t=m.reduce((a,x)=>a+mean(x[2],x[3])*(x[1]==='大'?3:1),0);return f&&f.t==='L'?{q:t*5,u:'ml'}:f&&f.t==='F'?{q:t*4,u:'g'}:f&&f.t==='G'?{q:t*5,u:'g'}:{q:t,u:'tsp'}}
  const n=R_NUM.exec(am),q=n?mean(n[1],n[2]):am.includes('半')?.5:0;
  if(am.includes('カップ'))return f&&f.u==='g'?{q:q*200/f.v,u:'g'}:{q:q*200,u:'ml'};
  if(/合/.test(am))return{q:q*150,u:'g'};
  if(/少々|少量|つまみ/.test(am))return{q:.1*(q||(am.includes('ふた')?2:1)),u:'tsp'};
  const c=(R_CNT.exec(am)||[])[1];
  if(c&&f&&f.k==='consomme'&&'個コケヶ'.includes(c))return{q:q*2,u:'tsp'};
  const w=c?each(name,f,c):am.includes('半分')&&f?f.w:0;if(q&&w)return{q:Math.round(q*w),u:'g'};
  return{q:0,u:f?f.u:'g'};
}
function item(n,am){
  let s=n.replace(/^[\s・●○◎☆★◇◆■□*＊]+/,''),tagA='';const notes=[];
  const g=/^[【\[(（<＜]?([A-D])[】\])）>＞]?[\s.:：]*(?=[^\x00-\x7f])/.exec(s);if(g){tagA=`【${g[1]}】`;s=s.slice(g[0].length)}
  let name=s;for(let i=0;i<2;i++)name=name.replace(/[(（]([^()（）]*)[)）]/g,(_,x)=>{notes.push(x);return''});name=name.trim()||s;
  (am.match(/[(（][^()（）]*[)）]/g)||[]).forEach(p=>{const x=p.slice(1,-1);if(!R_MET.test(x)&&!R_AMT.test(x))notes.push(x)});
  const{q,u}=qty(am,guess(name),name);
  return{n:name.slice(0,40),q:Math.round(q*100)/100,u,cut:(tagA+notes.join('、')).slice(0,80),a:am};
}
function readPage(txt){
  const L=String(txt).split(/[\r\n\t]+/).map(l=>tidy(l.slice(0,600))).filter(Boolean).slice(0,2000),bare=l=>l.replace(/[\s【】\[\]<>＜＞■□●◆◇▼#:：]/g,'');
  const HOW=/^(?:作り方|つくり方|作りかた|手順|調理手順|調理方法)$/,ING=/^材料(?:[(（]?.*人[分前].*|分量.*)?$/,HEAD=/仕上げ|トッピング|盛り?[付つ]け|飾り/;
  const STOP=/^(?:レシピ一覧|online ?store|outlet|オンラインストア|アウトレット|製品登録|製品について|お買い物|配送|メーカー保証|返金|再入荷|copyright|©|プライバシー|関連|おすすめ|この(?:商品|製品|レシピ)|シェア|カート|マイページ|お問い合わせ)/i,TIPS=/^(?:保護者の方|お子さまに.*注意|ご?注意|調理の?ポイント|ワンポイント|ポイント|コツ|メモ|アレンジ)/,isTip=l=>l.length<40&&!/。$/.test(l)&&TIPS.test(bare(l));
  const b=L.findIndex(l=>HOW.test(bare(l)));let a=-1;L.forEach((l,i)=>{if((b<0||i<b)&&ING.test(bare(l)))a=i});
  const items=[],fin=[],tips=[];let pend='',part='',sv=0;
  const serv=l=>{const m=/(\d+)\s*(?:[~〜～–-]\s*(\d+)\s*)?人[分前]/.exec(l);if(m&&!sv)sv=+(m[2]||m[1])};
  const only=n=>HEAD.test(n)&&!n.replace(/[(（][^()（）]*[)）]/g,'').replace(/仕上げ用?|トッピング用?|盛り?[付つ]け用?|飾り用?|お?好みで|の|材料|[<>＜＞【】\[\]\s・■●]/g,'');
  const add=(n,am)=>{
    const box=/^[<＜【\[]/.test(n);
    if(only(n)||box&&/^お?好みで?$/.test(bare(n))){part='fin';return}
    if(/^(?:準備|道具|用意)/.test(bare(n))&&(!am||R_DASH.test(am))){part='tool';return}
    if(R_DASH.test(am)){if(!box&&n.length>2&&part!=='fin')tips.push('準備するもの：'+n);if(part!=='fin')return;am=''}
    if(part==='tool'){tips.push(`準備するもの：${n} ${am}`.trim());return}
    if(!am&&a<0)return;
    if(part==='fin'||HEAD.test(n)||/お?好み/.test(n+am))fin.push((n.replace(/^[\s・●☆★*＊]+/,'')+' '+am).trim());else items.push(item(n,am))};
  if(a>=0)serv(L[a]);
  for(const l of L.slice(a+1,b<0?undefined:b)){
    if(/^分量/.test(l)||!pend&&/^[(（]?約?\d+(?:\s*[~〜～–-]\s*\d+)?\s*人[分前][)）]?$/.test(l)){serv(l);continue}
    if(isTip(l)||b<0&&items.length&&(/。$/.test(l)||STOP.test(l)))break;   // 保護者向けの注意は、材料と作り方の間に入っている
    if(l.length>120){if(pend)add(pend,'');pend='';continue}
    if(R_AMT.test(l)){if(pend)add(pend,l);pend='';continue}
    const m=R_LINE.exec(l);if(pend)add(pend,'');pend='';
    if(m)add(m[1],m[2]);else pend=l}
  if(pend)add(pend,'');
  const mode=t=>/ポタージュ/.test(t)?'P':/煮込/.test(t)?'N':/ジュース|スムージー|洗浄/.test(t)?'J':/スープ|ソース/.test(t)?'S':'',ml=L.find(l=>/モード\s*[:：]/.test(l));
  const m=mode(ml?ml.split(/[:：]/).pop():'')||mode((/『([^』]+)』\s*を選/.exec(L.join(''))||[])[1]||'');
  const how=[],lead=l=>l.replace(/^[・*＊※●]\s*/,'');let numbered=false,end=b<0?L.length:b+1;
  if(b>=0)for(const l of L.slice(b+1,b+90)){
    if(STOP.test(l)||isTip(l)&&how[how.length-1]!=='')break;end++;
    if(/^(?:step\s*)?\d{1,2}[.)）、]?$|^[①-⑳]$/i.test(l)){numbered=true;how.push('');continue}
    const t=l.replace(/^(?:(?:step\s*)?\d{1,2}\s*[.)）、:：]\s*|[①-⑳]\s*)/i,'');
    if(numbered)how[how.length-1]+=t;else how.push(t)}
  if(!numbered&&how.length>1&&how.every((t,i)=>t.startsWith(String(i+1))))how.forEach((t,i)=>{how[i]=t.slice(String(i+1).length).trim()}); // 番号と文が1行につながったとき
  /* 注意とポイント：見出しから次の見出しまで。材料より前は、保護者向けの注意だけを拾う */
  for(let i=0;i<L.length;i++){
    if(b>=0&&i>b&&i<end)continue;if(b>=0&&i>b&&STOP.test(L[i]))break;
    if(!isTip(L[i])||i<a&&!/保護者/.test(L[i]))continue;if(/保護者|注意/.test(L[i]))tips.push(L[i]);
    let j=i+1;for(;j<Math.min(L.length,i+24);j++){const x=bare(L[j]);if(STOP.test(L[j])||ING.test(x)||HOW.test(x)||isTip(L[j])||/所要時間|モード\s*[:：]/.test(L[j]))break;tips.push(lead(L[j]))}
    i=j-1}
  const key=s=>norm(s).replace(/[\s()・、/]/g,''),names=new Map(OFFICIAL.map(o=>[key(o.name),o.id]));
  return{ids:L.slice(0,Math.max(0,a)).map(l=>names.get(key(l))).filter(Boolean),m,sv,items:items.slice(0,40),fin:fin.slice(0,20),how:how.filter(Boolean).map(s=>s.slice(0,400)).slice(0,30),h:tips.join('\n').slice(0,1500)};
}

