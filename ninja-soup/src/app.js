(()=>{'use strict';
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const P=n=>Math.round(n*10)/10;

/* ───────── モードと種類 ───────── */
const MODE={
P:{n:'ポタージュ',btn:'ポタージュ',min:40,range:'約40分',cat:'pot'},
S:{n:'スープ・ソース',btn:'スープ・ソース',min:35,range:'約30〜35分',cat:'soup'},
N:{n:'煮込み',btn:'煮込み',min:50,range:'約40〜50分',cat:'stew'},
J:{n:'ジュース',btn:'ジュース・洗浄',min:3,range:'約3分',cat:'drink'}};
const CAT={pot:'ポタージュ',soup:'スープ・汁もの',stew:'煮込み・カレー',men:'麺・パスタ・ごはん',drink:'飲み物',baby:'離乳食・ペースト'};
const SRC={o:'公式',a:'オリジナル',m:'マイ'};
const SHOP={veg:'野菜・果物',meat:'肉',dairy:'卵・乳製品・豆腐・キムチ',dry:'米・麺・缶・乾物・飲み物',spice:'調味料（家にあるか確認）',other:'そのほか'};
const MAX=600,LOW=300,REST=40;

//@@ foods.js
//@@ recipes.js
/* ───────── 公式レシピ（料理名・所要時間・ページだけ。分量と作り方は、利用者が貼り付けたものを recipes の i-… に入れて重ねる） ─────────
   ページ名|料理名|所要時間|種類|スープの色|盛りつけ（イメージ）|料理名に入っている材料|同じ料理のオリジナル配合|p=パスタ */
const PAGE='https://www.sharkninja.jp/pages/recipe-detail?product=Soupi&recipe=';
const OFFICIAL=`pumpkinpotage|かぼちゃの/ポタージュ|45分|pot|#ec9a30|swirl:#fff4de herb:#5c8c48:2|kabocha|kabocha
cornsoup-1|コーン/ポタージュ|35〜40分|pot|#f3cb4e|seed:#fff0a8:7:5 herb:#5c8c48:2|corn|corn
carrotpotage|にんじんの/ポタージュ|約40分|pot|#e87a34|swirl:#fff0dc dill:#5c8c48:1|ninjin|ninjin
turnippotage-1|かぶの/ポタージュ|約40分|pot|#f5f0e2|oil:#c9bd5a:5 herb:#5c8c48:2|kabu|kabu
califlowerpotage|カリフラワーの/ポタージュ|約40分|pot|#f0e6c9|floret:#f7f0d8:2 dot:#4a3b2a:8 herb:#5c8c48:1||cauli
mashroompotage|きのこの/ポタージュ|約40分|pot|#b3967a|mush:#efe2cd:3 dot:#3f2e20:8|shimeji mushroom shiitake|kinoko
burdockpotage-1|ごぼうの/ポタージュ|約40分|pot|#c5ae8a|coin:#a5834f:4:6 herb:#5c8c48:1|gobo|gobo
broccolipotage|ブロッコリーの/ポタージュ|約40分|pot|#88ab55|swirl:#f3f7dc floret:#4a8a38:1|broccoli|broccoli
sweetpotatocream|さつまいも/クリーム|約40分|pot|#e6b75a|seed:#2c2320:12:2.4|satsumaimo|satsuma
satoimoandtofuwithmiso|里芋と/豆腐の/みそ/ポタージュ|約45分|pot|#dfcdaa|cube:#fffaf0:3:12 ring:#6fae4e:5|satoimo tofu|satoimotofu
tomatosoup|トマト/スープ|40〜45分|soup|#d84a2c|oil:#f0b45a:4 basil:#3f8a3e:2|tomato|tomatosoup
tomatocreamsoup|トマト/クリーム/スープ|約45分|soup|#e78a66|swirl:#fff3e6 herb:#5c8c48:1|tomato|tomatocream
currysoup|カレー/スープ|約45分|soup|#d29530|cube:#efcf80:3:12 half:#ee8534:3 herb:#5c8c48:1||currysoup
celerybaconsoup|セロリと/ベーコンの/コンソメ/スープ|約45分|soup|#e3cd8e|half:#b7d488:4 cube:#dc8a78:4:8 herb:#5c8c48:1|bacon|celerybacon
chickenspinachsoup|とり肉と/ほうれん草の/スープ|約45分|soup|#dcd49c|cube:#f6e4cd:4:13 basil:#4c7f3c:4|torimomo torihiki|chickenspinach
wafusoupwithvegetables|根菜/たっぷり/和風/スープ|約45分|soup|#d0a672|cube:#fbf6e8:4:11 half:#ee8534:3 coin:#a5834f:3:6 ring:#6fae4e:4||konsai
gingermozukusoup|生姜と/もずく/スープ|約45分|soup|#cfc08e|thread:#4a4a2c:9 thread:#eacb6a:4 ring:#6fae4e:4||mozuku
soymilksoup|酒粕/豆乳/スープ|約45分|soup|#f3ead6|cube:#ee8a3c:3:9 ring:#6fae4e:6|tonyu|sakekasu
onionsoup|玉ねぎ1個/たっぷり/スープ|60分|soup|#bf8a3e|thread:#f0dcae:9 herb:#5c8c48:2|tamanegi|onion
clamchowder|クラム/チャウダー|40分|soup|#f5ead3|cube:#efd185:3:11 cube:#ec8a35:2:8 clam:#d8a566:3 herb:#5c8c48:1|asari|chowder
tonjiru|豚汁|60分|soup|#c99a63|cube:#fdf9ec:3:11 half:#ee8534:3 cube:#dc9587:3:10 ring:#6fae4e:5|butakoma|tonjiru
yukgaejang|ユッケジャン/スープ|60分|soup|#bf3f22|thread:#e8d8b0:6 cube:#7a3a24:4:10 ring:#6fae4e:5||yukke
tomyum|トムヤムクン|60分|soup|#dc7c40|mush:#ecd9bd:3 oil:#c63a1c:5 basil:#3f8a3e:3||tomyum
japaneseyam|山芋の/すり流し|約45分|soup|#f3eddb|thread:#33502e:5 dot:#7a5a2a:6||yamaimo
stew|クリーム/シチュー|60分|stew|#f4e6c8|cube:#efcf80:3:13 half:#ee8534:3 cube:#e9bf97:2:12 floret:#4a8a38:2||creamstew
soupibeefstew|ビーフ/シチュー|60分|stew|#7a3520|cube:#a65a3c:3:14 half:#e07a34:3 mush:#dcb98f:1 herb:#5c9d50:1|gyukoma|beefstew
potofu|ポトフ|60分|stew|#ead08f|coin:#cf5f48:3:9 cube:#f2d583:3:14 half:#ee8534:3 cube:#cfe09a:2:13||potaufeu
kimchichige|キムチ/チゲ|60分|stew|#cc4329|cube:#fffaf0:4:14 cube:#e6957a:3:11 ring:#6fae4e:6|kimchi|jjigae
mashroomragout|きのこの/ラグー|約45分|stew|#8a6040|mush:#e3cba8:5 cheese:#fff4cc:7 herb:#5c8c48:1|shimeji mushroom shiitake|ragu
meatsauce|ミート/ソース|40〜45分|men|#a63a20|cube:#7a2a17:9:7 cheese:#fff4cc:9 basil:#4e8f47:1|aibiki|meatsauce|p
tomatosauce-1|トマト/ソース・/ポモドーロ|40分|men|#d0432a|basil:#3f8a3e:3 cheese:#fff4cc:5|tomato|pomodoro|p
creamypasta|クリーム/ソース/（パスタ用）|40分|men|#f3e9d0|dot:#3f2e20:10 herb:#5c8c48:2||creamsauce|p
carbonara|カルボナーラ|約40分|men|#f2d998|cube:#d9806a:5:8 dot:#2c2320:16 cheese:#fffbe6:6||carbonara|p
tomatocreampasta|トマト/クリーム/パスタ|約40分|men|#e8916a|cheese:#fff4cc:6 basil:#3f8a3e:2|tomato|tomatocreampasta|p
smokedsalmoncreampasta|スモーク/サーモンの/クリーム/パスタ|約40分|men|#f3e6d2|half:#ef8a5c:4 dill:#5c8c48:2 dot:#3f2e20:6||salmoncream|p
pennearrabbiata|ペンネ/アラビアータ|約40分|men|#c93b22|ring:#8f1d10:5 herb:#5c8c48:2 cheese:#fff4cc:5||arrabbiata|p
mushroompenne|きのこ/クリーム/ペンネ|40分|men|#eadec5|mush:#cfae84:4 herb:#5c8c48:1|shimeji mushroom shiitake|kinokocream|p
tantannoodle|坦々/つけ麺|60分|men|#d98c50|oil:#c9361b:7 cube:#8f5433:6:6 ring:#6fae4e:6||tantan
fishandchickenstocknoodlesoup|魚介/豚骨風/つけ麺|約45分|men|#b98a5a|cube:#e3c39c:3:13 ring:#8fbf62:7 thread:#2f4a34:2||gyokai
yuzuchickensoupwithnoodle|鶏/ゆず塩/つけ麺|約45分|men|#ecdca4|thread:#eab52a:5 cube:#f8ead2:3:13 ring:#6fae4e:5|torimomo|yuzushio
riceporridge|おかゆ|40分|men|#f8f5ec|ring:#6fae4e:6 yolk:#c23b46|kome|okayu
onionbaconrissot|玉ねぎと/ベーコンの/チーズ/リゾット|40分|men|#f3e3b4|cube:#dd8672:5:8 cheese:#fffbe6:8 dot:#3f2e20:8 herb:#5c8c48:1|tamanegi bacon kome|risotto
soybeansoup|豆乳/（あっさり）|約40分|drink|#f7f0dc|||soymilk
soybeanmilk|豆乳/（濃厚）|約50分|drink|#f3e8cb|||soymilkrich
amazake|甘酒|約40分|drink|#f6f1e4|||amazake
bananajuice|バナナ/ジュース|5分|drink|#eedcae|coin:#ecc96a:3:11|banana|banana
soupigreensmoothie|グリーン/スムージー|5分|drink|#8fbb55|mint:#3f8a3e||green
pumpkinpaste|かぼちゃかゆ/ペースト/（離乳食初期）|30〜40分|baby|#f0b45c||kabocha kome|kabochakayu
carrotpaste|にんじん/ペースト/（離乳食初期）|20分|baby|#ee9450||ninjin|ninjinpaste
potatopaste|じゃがいも/ペースト|20〜25分|baby|#f3e4b4||jagaimo|jagapaste
applepaste|りんご/ペースト|20〜25分|baby|#f1e0b2||ringo|ringopaste
tofunimono|豆腐の/煮物|20〜25分|baby|#f0e6cf|cube:#fffdf6:5:12|tofu|tofuni`.split('\n').map(l=>{
  const[p,n,tm,cat,c,g,k,rel,fl]=l.split('|');
  return{id:'o-'+p,of:true,url:PAGE+p,n:n.replaceAll('/','|'),name:n.replaceAll('/',''),tm,cat,c,g,keys:k?k.split(' '):[],rel:rel||'',pasta:fl==='p',t:'',items:[]};
});
/* 公式の料理 ⇔ 同じ料理のオリジナル配合 */
const MATE={};OFFICIAL.forEach(o=>{MATE[o.id]=o.rel;MATE[o.rel]=o.id});

//@@ calc.js
/* ───────── 器と盛りつけ ───────── */
const TAU=Math.PI*2;
const hex=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16));
const mix=(a,b,t)=>{a=hex(a);b=hex(b);return'#'+a.map((v,i)=>Math.round(v+(b[i]-v)*t).toString(16).padStart(2,'0')).join('')};
const dark=c=>{const[r,g,b]=hex(c);return r*.3+g*.59+b*.11<130};
const rng=s=>{let h=2166136261;for(const c of s)h=Math.imul(h^c.charCodeAt(0),16777619);return()=>{h=h+0x6d2b79f5|0;let t=Math.imul(h^h>>>15,1|h);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}};
const kind=r=>r.of?'o':r.mine?'m':'a';
/* 器そのもの：染付（青海波）＝公式、白磁（しのぎ）＝オリジナル、朱塗り＝マイ。飲み物は同じ考え方の切子グラス */
{
  const at=(r,a)=>P(100+r*Math.cos(a))+' '+P(100+r*Math.sin(a)),sh='<circle cx="109" cy="117" r="106" fill="url(#g-sh)"/>';
  let sei='',shi='',kir='';
  for(let i=0;i<36;i++){const a=i/36*TAU,cx=100+79.6*Math.cos(a),cy=100+79.6*Math.sin(a);for(const r of[6.9,4.7,2.5]){const q=t=>P(cx+r*Math.cos(a+t))+' '+P(cy+r*Math.sin(a+t));sei+=`M${q(-TAU/4)}A${r} ${r} 0 0 1 ${q(TAU/4)}`}}
  for(let i=0;i<84;i++){const a=i/84*TAU;shi+=`M${at(75.5,a)}L${at(88.5,a)}`}
  for(let i=0;i<44;i++){const a=i/44*TAU,h=TAU/44;kir+=`M${at(62.4,a)}L${at(73.6,a+h*1.5)}M${at(62.4,a)}L${at(73.6,a-h*1.5)}`} /* 切子の格子 */
  const plate=(id,deco,wall)=>`<symbol id="v-${id}" viewBox="0 0 200 200" overflow="visible">${sh}<circle cx="100" cy="100" r="93" fill="#aebad0"/><circle cx="99.200" cy="99" r="92" fill="url(#g-por)"/>${deco}<circle cx="100" cy="100" r="${wall}" fill="url(#g-wal)"/></symbol>`;
  const glass=(id,c,o)=>`<symbol id="v-g${id}" viewBox="0 0 200 200" overflow="visible"><circle cx="108" cy="114" r="88" fill="url(#g-sh)"/><circle cx="100" cy="100" r="76" fill="#a9b6cb"/><circle cx="99.300" cy="99.200" r="75" fill="url(#g-gls)"/><circle cx="100" cy="100" r="68" fill="none" stroke="${c}" stroke-width="11.400" opacity="${o}"/><path d="${kir}" fill="none" stroke="#fff" stroke-width=".9" opacity=".85"/><circle cx="100" cy="100" r="73.600" fill="none" stroke="${c}" stroke-width=".9" opacity="${o}"/><circle cx="100" cy="100" r="75" fill="none" stroke="#fff" stroke-width="1.200" opacity=".9"/><circle cx="100" cy="100" r="61.500" fill="#f4f7fb"/></symbol>`;
  $('#lib').insertAdjacentHTML('beforeend',
    plate('o',`<path d="${sei}" fill="none" stroke="#2b4787" stroke-width=".95"/><circle cx="100" cy="100" r="90" fill="none" stroke="#2b4787" stroke-width="1.700"/><circle cx="100" cy="100" r="76.600" fill="none" stroke="#2b4787" stroke-width=".9"/>`,72.5)
    +plate('a',`<path d="${shi}" fill="none" stroke="#93a1b9" stroke-width=".8" opacity=".55"/><circle cx="100" cy="100" r="90.300" fill="none" stroke="#fff" stroke-width="2.200"/>`,75)
    +`<symbol id="v-m" viewBox="0 0 200 200" overflow="visible">${sh}<circle cx="100" cy="100" r="92" fill="#4a0e07"/><circle cx="99.400" cy="99.200" r="91" fill="url(#g-lac)"/><circle cx="100" cy="100" r="87.500" fill="none" stroke="#e3bd74" stroke-width="1.100"/><circle cx="100" cy="100" r="84.500" fill="url(#g-law)"/><path d="M27 74A78 78 0 0 1 66 30" fill="none" stroke="#fff" stroke-width="3.200" stroke-linecap="round" opacity=".28"/></symbol>`
    +glass('o','#2b4787',.82)+glass('a','#a9b5c9',.42)+glass('m','#b5301c',.82));
}
const ribbon=(p,w)=>{const n=p.length-1,a=[],b=[];p.forEach((q,i)=>{const u=p[Math.min(i+1,n)],v=p[Math.max(i-1,0)],dx=u[0]-v[0],dy=u[1]-v[1],l=Math.hypot(dx,dy)||1,h=w(i/n);a.push(P(q[0]-dy/l*h)+' '+P(q[1]+dx/l*h));b.unshift(P(q[0]+dy/l*h)+' '+P(q[1]-dx/l*h))});return'M'+a.concat(b).join('L')+'Z'};
const LEAF='M0 10C-6.500 6-7.500-4 0-11C7.500-4 6.500 6 0 10Z',LOBE='M0 2.400C-4.200 0-4.800-3.800-2.900-5.200-3.300-8-1-9.200 0-7.600 1-9.200 3.300-8 2.900-5.200 4.800-3.800 4.200 0 0 2.400Z',CAP='M-10.500 1.500C-11-7-5-10.500 0-10.500S11-7 10.500 1.500C10 3.600 7.600 3.600 6.500 2.200 5 3.200 3.600 3 3 2.600L3.700 8.700C3.200 11-3.200 11-3.700 8.700L-3 2.600C-3.600 3-5 3.200-6.500 2.200-7.600 3.600-10 3.600-10.500 1.500Z',SHELL='M0 8.500C-10.500 6-10-6.500 0-8C10-6.500 10.500 6 0 8.500Z',DOLL='M-19-2C-21-15-7-23 4-18C15-23 26-9 20 3C23 15 8 23-3 17C-15 21-25 9-19-2Z',EGG='M-20-3C-20-17-5-21 6-17C18-19 25-6 20 6C19 18 3 21-7 17C-19 17-24 6-20-3Z';
const three=(d,q)=>q.map(a=>`<path d="${d}" transform="rotate(${a})"/>`).join('');
/* 影の形（具と同じ輪郭） */
const SHADE={cube:z=>`<rect x="${-z/2}" y="${-z/2}" width="${z}" height="${z}" rx="${P(z*.24)}"/>`,half:z=>`<path d="M${-z} ${P(z*.42)}A${z} ${z} 0 0 1 ${z} ${P(z*.42)}Z"/>`,coin:z=>`<circle r="${z}"/>`,berry:z=>`<circle r="${z}"/>`,mush:()=>`<path d="${CAP}"/>`,floret:()=>'<path d="M-13 1C-13-9-5-13 0-12.500S13-9 13 1C13 7 4 8 3 7L2.400 13H-2.400L-3 7C-4 8-13 7-13 1Z"/>',clam:()=>`<path d="${SHELL}"/>`,herb:()=>three(LOBE,[-64,64,0]),basil:()=>`<path d="${LEAF}"/>`,dill:()=>'',mint:()=>[45,135,225,315].map(q=>`<path d="${LEAF}" transform="rotate(${q})translate(0 -7)scale(.86)"/>`).join(''),blob:()=>`<path d="${DOLL}"/>`,slice:()=>'<circle r="23"/>',toast:()=>'<ellipse cx="2" cy="4" rx="43" ry="28"/>',yolk:()=>`<path d="${EGG}"/>`,cherry:()=>'<circle r="13"/>',ichi:()=>''};
/* 具ひとつぶん（中心が原点） c:色 z:大きさ */
const ITEM={
cube:(c,z)=>`<rect x="${-z/2}" y="${-z/2}" width="${z}" height="${z}" rx="${P(z*.24)}" fill="${mix(c,'#6b3514',.26)}"/><rect x="${-z/2}" y="${-z/2}" width="${P(z*.88)}" height="${P(z*.88)}" rx="${P(z*.22)}" fill="${c}"/><path d="M${P(-z*.3)} ${P(-z*.3)}h${P(z*.4)}" stroke="#fff" stroke-width="1.200" stroke-linecap="round" opacity=".5"/>`,
half:(c,z)=>`<path d="M${-z} ${P(z*.42)}A${z} ${z} 0 0 1 ${z} ${P(z*.42)}Z" fill="${mix(c,'#7a2a00',.2)}"/><path d="M${P(-z*.88)} ${P(z*.26)}A${P(z*.88)} ${P(z*.88)} 0 0 1 ${P(z*.88)} ${P(z*.26)}Z" fill="${c}"/><path d="M${P(-z*.42)} ${P(z*.22)}A${P(z*.42)} ${P(z*.42)} 0 0 1 ${P(z*.42)} ${P(z*.22)}Z" fill="${mix(c,'#ffffff',.3)}"/>`,
coin:(c,z)=>`<circle r="${z}" fill="${c}"/><circle cx="-.6" cy="-.6" r="${P(z*.78)}" fill="${mix(c,'#fff6e0',.66)}"/><circle cx="-.4" cy="-.4" r="${P(z*.3)}" fill="${mix(c,'#fff6e0',.42)}"/>`,
mush:c=>`<path d="${CAP}" fill="${c}" stroke="${mix(c,'#4a2c14',.42)}" stroke-width=".9"/><path d="M-6.500-.4C-4-3.400 4-3.400 6.500-.4" fill="none" stroke="${mix(c,'#4a2c14',.34)}" stroke-width="1.100" stroke-linecap="round"/>`,
floret:c=>`<path d="M-3.200 3L-2.400 13Q0 14.500 2.400 13L3.200 3Z" fill="${mix(c,'#eef6d2',.62)}"/>${[[-8,1,5.200],[8,1,5.200],[-4.500,-4.500,5.800],[4.500,-4.500,5.800],[0,-7.500,5],[0,1.500,6]].map((q,i)=>`<circle cx="${q[0]}" cy="${q[1]}" r="${q[2]}" fill="${i%2?mix(c,'#0d2a08',.14):c}"/>`).join('')}${[[-8,-.6],[-4.800,-6.300],[.6,-9.200],[4.500,-6],[8,-.4],[-1,-1.600],[2.800,0]].map(q=>`<circle cx="${q[0]}" cy="${q[1]}" r="1.300" fill="${mix(c,'#ffffff',.36)}"/>`).join('')}`,
clam:c=>`<path d="${SHELL}" fill="${c}"/><path d="M-6.500-.5C-4-5 4-5 6.500-.5M-5.500 3C-3-.8 3-.8 5.500 3" fill="none" stroke="${mix(c,'#ffffff',.5)}" stroke-width="1.200" stroke-linecap="round"/>`,
herb:c=>`<path d="M0 9.500V0" stroke="${mix(c,'#ffffff',.2)}" stroke-width="1.100" stroke-linecap="round"/>${[-64,64,0].map(q=>`<path d="${LOBE}" fill="${q?c:mix(c,'#ffffff',.16)}" transform="rotate(${q})"/>`).join('')}`,
basil:c=>`<path d="${LEAF}" fill="${c}"/><path d="M0 10C6.500 6 7.500-4 0-11Z" fill="${mix(c,'#0b2a0b',.2)}"/><path d="M0 9.500V-9M0 4L-3.600 1M0-1L-3.800-4M0 4L3.600 1M0-1L3.800-4" fill="none" stroke="${mix(c,'#ffffff',.38)}" stroke-width=".7" stroke-linecap="round"/>`,
dill:c=>`<path d="M0 11C-.5 4 .5-4 0-11${[-8,-4.500,-1,2.500,6].map((y,i)=>{const w=3.400+i*.9;return`M0 ${y}L${-w} ${P(y-3.600)}M0 ${y}L${w} ${P(y-3.600)}M${P(-w*.55)} ${P(y-2)}L${P(-w*.9)} ${P(y-.6)}M${P(w*.55)} ${P(y-2)}L${P(w*.9)} ${P(y-.6)}`}).join('')}" fill="none" stroke="${c}" stroke-width="1" stroke-linecap="round"/>`,
mint:c=>[45,135,225,315,0,180].map((q,i)=>`<g transform="rotate(${q})translate(0 -7)scale(${i<4?.86:.62})"><path d="${LEAF}" fill="${i%2?c:mix(c,'#ffffff',.14)}"/><path d="M0 9V-8" stroke="${mix(c,'#ffffff',.4)}" stroke-width=".8"/></g>`).join(''),
blob:c=>`<path d="${DOLL}" fill="${mix(c,'#7a5a50',.2)}" transform="translate(1.200 1.800)"/><path d="${DOLL}" fill="${c}"/><path d="${ribbon(Array.from({length:22},(_,i)=>{const a=1+i*.36,q=13-i*.52;return[q*Math.cos(a),q*Math.sin(a)]}),t=>1.300*Math.sin(Math.PI*t))}" fill="${mix(c,'#7a5a50',.2)}"/>`,
slice:c=>`<circle r="23" fill="${mix(c,'#8a5a00',.12)}"/><circle r="22" fill="${c}"/><circle r="19.200" fill="#fffbe9"/>${Array.from({length:9},(_,i)=>`<path d="M0-3L-5-14.500Q0-19.500 5-14.500Z" fill="${mix(c,'#fffbe0',.36)}" stroke="${mix(c,'#fffbe0',.36)}" stroke-width="1.600" stroke-linejoin="round" transform="rotate(${i*40})"/>`).join('')}`,
toast:c=>`<ellipse cx="2" cy="4" rx="43" ry="28" fill="#7c4619"/><ellipse rx="42" ry="27" fill="#b06c2b"/><ellipse rx="38" ry="23.500" fill="${c}"/><path d="M-32-6C-25-20-7-17 3-19C19-22 33-10 31 0C35 11 19 17 9 14C-3 20-20 18-27 10C-35 6-36 0-32-6Z" fill="#ffdf8c"/><path d="M-26-7C-18-15-5-13 5-15C16-17 25-9 25-3" fill="none" stroke="#fff3c4" stroke-width="2.600" stroke-linecap="round"/><g fill="#cf7f28" opacity=".7"><ellipse cx="-14" cy="-3" rx="6.500" ry="3.600"/><ellipse cx="12" cy="6" rx="7.500" ry="3.800"/><ellipse cx="15" cy="-8" rx="4" ry="2.400"/><ellipse cx="-7" cy="10" rx="4" ry="2.200"/></g>`,
yolk:c=>`<path d="${EGG}" fill="#fffdf7"/><circle r="11.500" fill="${mix(c,'#7a2a00',.26)}"/><circle cx="-.6" cy="-.8" r="10.700" fill="${c}"/><ellipse cx="-4" cy="-5" rx="3.400" ry="2" fill="#fff" opacity=".7" transform="rotate(-30 -4 -5)"/>`,
berry:(c,z)=>`<circle r="${z}" fill="${mix(c,'#000000',.2)}"/><circle cx="-.7" cy="-.8" r="${P(z*.92)}" fill="${c}"/><circle cx="${P(-z*.32)}" cy="${P(-z*.36)}" r="${P(z*.24)}" fill="#fff" opacity=".45"/>`,
cherry:c=>`<path d="M1-9C4-24 14-33 27-38" fill="none" stroke="#5f7f3b" stroke-width="2" stroke-linecap="round"/><circle r="13" fill="${mix(c,'#3a0000',.34)}"/><circle cx="-.8" cy="-.9" r="12" fill="${c}"/><ellipse cx="-4.500" cy="-5.500" rx="4" ry="2.400" fill="#fff" opacity=".6" transform="rotate(-35 -4.500 -5.500)"/>`,
ichi:c=>[[-12,5,-26],[13,-4,22]].map(([x,y,a])=>`<g transform="translate(${x} ${y})rotate(${a})scale(1.200)"><path d="M0-9C8-13 14-6 10 2C7 9 2 13 0 14C-2 13-7 9-10 2C-14-6-8-13 0-9Z" fill="${c}"/><path d="M0-6C5.500-9 9-4 6.500 2C4.500 6.500 1 9.500 0 10C-1 9.500-4.500 6.500-6.500 2C-9-4-5.500-9 0-6Z" fill="${mix(c,'#ffffff',.6)}"/><path d="M0-2V6" stroke="${mix(c,'#ffffff',.2)}" stroke-width="1.600" stroke-linecap="round"/></g>`).join('')
};
const SIZE={cube:9,half:8.5,coin:8,mush:11,floret:12,clam:9,herb:8,basil:10,dill:9,mint:17,blob:20,slice:23,toast:40,yolk:20,berry:9,cherry:13,ichi:18},ONE='mint blob slice toast yolk cherry ichi';
/* 具は中央に寄せ、重なりすぎないように置く。油・こしょう・ねぎは散らす */
function dress(spec,rd){
  if(!spec)return'';
  const L=spec.split(' ').map(s=>{const[k,c,n,z]=s.split(':');return{k,c,z:+z||SIZE[k]||0,n:ONE.includes(k)?1:+n||5}}),solid=L.filter(p=>ITEM[p.k]);
  const R=Math.max(12,Math.min(47,Math.sqrt(solid.reduce((a,p)=>a+p.n*p.z*p.z,0))*1.32+4)),ox=P(rd()*8-4),oy=P(rd()*8-4),used=[];
  const spot=z=>{let b=null,bd=-1e9;for(let i=0;i<40;i++){const a=rd()*TAU,q=R*Math.sqrt(rd()),x=ox+q*Math.cos(a),y=oy+q*Math.sin(a),d=Math.min(9,...used.map(u=>Math.hypot(u[0]-x,u[1]-y)-(u[2]+z)*.86));if(d>bd){bd=d;b=[x,y]}if(d>=9)break}used.push([...b,z]);return b};
  const fan=(n,R)=>{const o=rd()*TAU;return Array.from({length:n},(_,i)=>{const q=R*Math.sqrt((i+.6)/n),a=o+i*2.4+rd()*.6;return[P(q*Math.cos(a)),P(q*Math.sin(a)),Math.round(rd()*360)]})};
  const FREE={
    swirl:c=>{const o=rd()*TAU,p=Array.from({length:46},(_,i)=>{const t=i/45,a=o+t*9.2,q=6+36*t;return[q*Math.cos(a),q*Math.sin(a)]});return`<path d="${ribbon(p,t=>.5+3*Math.sin(Math.PI*(.06+.9*t))**.8)}" fill="${c}" opacity=".94"/>`},
    dot:(c,n)=>fan(n,50).map(([x,y])=>`<circle cx="${x}" cy="${y}" r="${P(.6+rd()*.9)}" fill="${c}"/>`).join(''),
    oil:(c,n)=>fan(n,46).map(([x,y])=>{const q=P(1.800+rd()*3.400);return`<circle cx="${x}" cy="${y}" r="${q}" fill="${c}" opacity=".82"/><circle cx="${P(x-q*.3)}" cy="${P(y-q*.35)}" r="${P(q*.26)}" fill="#fff" opacity=".7"/>`}).join(''),
    seed:(c,n,z)=>fan(n,34).map(([x,y,a])=>`<ellipse rx="${z}" ry="${P(z*.56)}" fill="${c}" transform="translate(${x} ${y})rotate(${a})"/>`).join(''),
    ring:(c,n)=>fan(n,42).map(([x,y])=>`<circle cx="${x}" cy="${y}" r="3.300" fill="${mix(c,'#ffffff',.74)}" stroke="${c}" stroke-width="1.700"/>`).join(''),
    thread:(c,n)=>fan(n,30).map(([x,y,a])=>`<path d="M-9 0q4.500-5 9 0t9 0" fill="none" stroke="${c}" stroke-width="1.800" stroke-linecap="round" transform="translate(${x} ${y})rotate(${a})"/>`).join(''),
    cheese:(c,n)=>fan(n,38).map(([x,y,a])=>`<path d="M-4.500 0Q0-2.200 4.500 0" fill="none" stroke="${c}" stroke-width="1.900" stroke-linecap="round" transform="translate(${x} ${y})rotate(${a})"/>`).join('')};
  return L.map(p=>{
    if(FREE[p.k])return FREE[p.k](p.c,p.n,p.z||5);
    return Array.from({length:p.n},()=>{const[x,y]=ONE.includes(p.k)&&p.k!=='yolk'?[ox,oy]:spot(p.z),a=p.k==='toast'?-24:p.k==='cherry'||p.k==='ichi'?0:p.k==='mush'||p.k==='floret'?Math.round(rd()*90-45):Math.round(rd()*360),q=ITEM[p.k](p.c,p.z);
      return`<g transform="translate(${P(x)} ${P(y)})"><g transform="translate(1.700 2.600)rotate(${a})" fill="#2a1002" opacity=".2">${SHADE[p.k](p.z)}</g><g transform="rotate(${a})">${q}</g></g>`}).join('')}).join('');
}
/* 同じ器を何度も描き直さない（文字を打つたびに一覧を作り直すため） */
const drawn=new Map();
const bowl=r=>{const k=[kind(r),r.id,r.c,r.g,r.pasta?1:0,r.cat==='drink'?1:0].join('|');let h=drawn.get(k);if(!h){if(drawn.size>400)drawn.clear();drawn.set(k,h=drawBowl(r))}return h};
function drawBowl(r){
  const c=/^#[0-9a-f]{6}$/i.test(r.c)?r.c:'#e6b956',rd=rng(r.id),s=kind(r),g=r.g==null?'herb:#4e8f47:2 dot:#4a3524:8':r.g,cup=r.cat==='drink';
  const top=(q,y)=>`<circle cx="100" cy="${y}" r="${q}" fill="${mix(c,'#3a1a08',.24)}"/><circle cx="100" cy="${y+.9}" r="${q-.7}" fill="${c}"/><circle cx="100" cy="${y+.9}" r="${q-.7}" fill="url(#g-dep)"/><circle cx="100" cy="${y+.9}" r="${q-2.2}" fill="none" stroke="${mix(c,'#ffffff',.5)}" stroke-width="1" opacity=".55"/>`;
  const shine=q=>`<path d="${ribbon(Array.from({length:14},(_,i)=>{const a=3.35+i*.062;return[100+q*Math.cos(a),100+q*Math.sin(a)]}),t=>1.900*Math.sin(Math.PI*t))}" fill="#fff" opacity=".62"/>`;
  if(cup)return`<svg class="bowl" viewBox="0 0 200 200" aria-hidden="true"><use href="#v-g${s}"/>${top(60,100)}${shine(52)}<g transform="translate(100 101)scale(.86)">${dress(g,rd)}</g></svg>`;
  const q=s==='o'?67.5:s==='m'?71:70;let body=top(q,101)+shine(q-8),k=s==='m'?1.04:1;
  if(r.pasta){let p='',d='';for(let i=0;i<9;i++)p+=`<ellipse cx="${P(100+rd()*8-4)}" cy="${P(101+rd()*8-4)}" rx="${P(q-4.500-i*3.900)}" ry="${P(q-6.500-i*3.700)}" transform="rotate(${rd()*180|0} 100 101)" stroke="${['#f6dc98','#e6c06a','#f0cf82'][i%3]}"/>`;
    for(let i=0;i<=60;i++){const a=i/60*TAU,w=41+3.600*Math.sin(3*a+1)+2.300*Math.sin(5*a)+1.200*Math.sin(9*a);d+=(i?'L':'M')+P(100+w*Math.cos(a))+' '+P(101+w*Math.sin(a))}
    body=`<circle cx="100" cy="101" r="${q}" fill="#dcb565"/><g fill="none" stroke-width="3.600">${p}</g><circle cx="100" cy="101" r="${q}" fill="url(#g-dep)" opacity=".6"/><path d="${d}Z" fill="#4a2408" opacity=".34" transform="translate(1.600 2.600)"/><path d="${d}Z" fill="${c}"/><path d="${d}Z" fill="url(#g-dep)" opacity=".8"/>`;k=.68}
  return`<svg class="bowl" viewBox="0 0 200 200" aria-hidden="true"><use href="#v-${s}"/>${body}<g transform="translate(100 101)scale(${k})">${dress(g,rd)}</g></svg>`;
}
let uid=0;
function pot(items,o={}){
  const n=o.upto??items.length,K=.345,B=256,X=88,W=118,id='cv'+(++uid),labs=[];let y=B,out='',seas=false;
  items.slice(0,n).forEach((x,i)=>{
    const f=info(x),h=Math.max(0,x.q*f.v*K),t=y-h,r=rng(f.n+i);if(h<=0)return;
    let g=`<rect x="${X}" y="${P(t)}" width="${W}" height="${P(h+.6)}" fill="${f.c}"/>`;
    if('VMDG'.includes(f.t)&&!f.flat&&h>4){const small=f.t==='G'||/コーン缶|枝豆/.test(f.n),s=small?5.500:Math.min(14,Math.max(6,h*.62)),k=Math.min(small?60:30,Math.round(W*h/(s*s)*.66));let q='';for(let j=0;j<k;j++){const px=P((j+r()*.8)*W/k),py=P(s*.4+r()*Math.max(1,h-s*.8)),c=j%3===0?mix(f.c,'#ffffff',.36):j%3===1?mix(f.c,'#4a2408',.13):mix(f.c,'#4a2408',.05);q+=small?`<circle cx="${px}" cy="${py}" r="${s/2}" fill="${c}"/>`:`<rect x="${P(px-s/2)}" y="${P(py-s/2)}" width="${P(s)}" height="${P(s*(.72+r()*.3))}" rx="${P(s*.26)}" fill="${c}" transform="rotate(${r()*60-30|0} ${px} ${py})"/>`}g+=`<svg x="${X}" y="${P(t)}" width="${W}" height="${P(h)}">${q}</svg>`}
    g+=`<path d="M${X} ${P(t+.5)}h${W}" stroke="${f.t==='L'?'#fff':mix(f.c,'#2a1002',.3)}" stroke-width="1" opacity=".5"/>`;
    out+=`<g${o.fresh===i?' class="ly-in"':''}>${g}</g>`;
    if(f.t==='S'||f.t==='F'){if(!seas){seas=true;labs.push([y-h/2,'調味料'])}}else labs.push([y-h/2,f.n.length>8?f.n.slice(0,7)+'…':f.n]);
    y=t});
  let prev=999;const tags=o.quiet?'':labs.map(([m,s])=>{const ly=Math.min(m,prev-18);prev=ly;return`<path d="M207 ${P(m)}H218L227 ${P(ly)}" fill="none" stroke="var(--sub)" stroke-width=".9" opacity=".7"/><text x="232" y="${P(ly+5)}">${esc(s)}</text>`}).join('');
  const yy=v=>P(B-v*K),cav=`M${X} 22V240Q${X} ${B} 104 ${B}H190Q206 ${B} 206 240V22Z`;
  return`<svg viewBox="${o.quiet?'0 0 294 294':'0 0 352 294'}" role="img" aria-label="ポットの断面図。${sum(items.slice(0,n)).T}mlまで入っている" class="${o.run?'run':''}"><clipPath id="${id}"><path d="${cav}"/></clipPath>
  <path d="M82 22V246Q82 266 102 266H192Q212 266 212 246V22H206V240Q206 ${B} 190 ${B}H104Q${X} ${B} ${X} 240V22Z" fill="var(--wall)" stroke="var(--ink)" stroke-width="1.200" stroke-linejoin="round"/><path d="${cav}" fill="var(--cav)"/>
  <g clip-path="url(#${id})">${out}${o.blend!=null?`<rect id="blend" x="${X}" y="${P(y)}" width="${W}" height="${P(B-y)}" fill="${o.color}" opacity="${o.blend}"/>`:''}<path d="${cav}" fill="url(#g-cyl)"/></g>
  <g fill="#8995ae" stroke="#fff" stroke-width=".8"><g class="blade"><path d="M147 247C131 248 119 243 111 232C125 234 138 238 147 243Z"/><path d="M147 247C163 248 175 243 183 232C169 234 156 238 147 243Z"/></g><rect x="141.500" y="242" width="11" height="14" rx="3"/></g>
  <path d="M90 266H204L208 283Q208 290 201 290H93Q86 290 86 283Z" fill="var(--ai)" stroke="var(--ink)" stroke-width="1.200"/>
  ${o.lid?'<path d="M76 24Q76 11 89 11H205Q218 11 218 24Z" fill="var(--ai)" stroke="var(--ink)" stroke-width="1.200"/><path d="M134 11V7Q134 2.500 138.500 2.500H155.500Q160 2.500 160 7V11Z" fill="var(--ai)" stroke="var(--ink)" stroke-width="1.200"/>':''}
  ${[100,200,400,500].map(v=>`<path d="M${X} ${yy(v)}h6" stroke="var(--ink)" stroke-width="1" opacity=".5"/>`).join('')}
  <path d="M${X} ${yy(LOW)}h${W}" stroke="#fff" stroke-width="2.600" opacity=".8"/><path d="M${X} ${yy(LOW)}h${W}" stroke="#1b2338" stroke-width="1.200" stroke-dasharray="5 4"/>
  <path d="M${X} ${yy(MAX)}h${W}" stroke="#c23a24" stroke-width="1.800"/>
  <text x="74" y="${yy(LOW)+5}" text-anchor="end">液体300</text><text x="74" y="${yy(MAX)+5}" text-anchor="end" style="fill:var(--shu);font-weight:600">Max600</text>${tags}</svg>`;
}

//@@ store.js
/* ───────── 状態 ───────── */
const ui={view:'list',id:null,ver:null,q:'',src:LS.get('src','all'),cat:'',tags:[],adj:{},adjOpen:false,people:{},draft:null};
if(!['all','o','a','m'].includes(ui.src))ui.src='all';
let pantry=LS.get('pantry',[]),recent=LS.get('recent',[]),cook=LS.get('cook',null),listY=0,want=null,got=null,seen='',base='',here=null;
/* 書きかけの入力は端末にも残す。公式ページを見に行っている間にアプリが読み直されても消えない */
let draftT=0;const keepDraft=n=>{clearTimeout(draftT);draftT=setTimeout(()=>LS.set('draft',ui.draft),n??250)};
ui.draft=(d=>d&&d.id&&Array.isArray(d.items)?d:null)(LS.get('draft',null));
const now=()=>Date.now(),hm=d=>{d=new Date(d);return`${d.getHours()}:${String(d.getMinutes()).padStart(2,'0')}`};
const today=()=>{const d=new Date();return`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`};
const nums=l=>Array.isArray(l)?l.map(x=>({...x,q:+x.q||0})):[],strs=l=>Array.isArray(l)?l.map(String):[],rowsOf=t=>String(t||'').split('\n').map(x=>x.trim()).filter(Boolean),br=t=>esc(t).replace(/\n/g,'<br>');
const mine=()=>Object.entries(store.recipes).filter(([,r])=>!r.imp).map(([id,r])=>{const m=MODE[r.m]?r.m:'P';const s=v=>typeof v==='string'?v:'';return{...r,id,name:String(r.name||'名前のないレシピ'),m,cat:MODE[m].cat,c:/^#[0-9a-f]{6}$/i.test(r.c)?r.c:'#e6b956',g:/^[\w#:. ]+$/.test(r.g)?r.g:undefined,t:s(r.t),f:s(r.f),h:s(r.h),items:nums(r.items),how:strs(r.how),fin:strs(r.fin),mine:true,of:false}});
const inId=o=>'i-'+o.id.slice(2);
const full=o=>{const d=store.recipes[inId(o)];return d&&d.imp&&Array.isArray(d.items)&&d.items.length?{...o,m:MODE[d.m]?d.m:'P',items:nums(d.items),how:strs(d.how),fin:strs(d.fin),h:String(d.h||''),sv:+d.sv||0,at:+d.at||0}:o};
const all=()=>[...OFFICIAL.map(full),...BUILT,...mine()],find=id=>{const o=OFFICIAL.find(r=>r.id===id);return o?full(o):BUILT.find(r=>r.id===id)||mine().find(r=>r.id===id)};
/* 公式の料理のページは、オリジナルの配合と公式の分量を切り替えて見せる。取り込む前はオリジナルを出す */
const shown=()=>{const r=find(ui.id);if(!r||!MATE[r.id])return r;const v=ui.ver||(r.of&&!r.items.length?'a':kind(r));return v===kind(r)?r:find(MATE[r.id])};
/* お気に入り・回数・メモは、同じ料理の公式とオリジナルでひとつにまとめる */
const mid=r=>r.of||!MATE[r.id]?r.id:MATE[r.id],mk=r=>store.marks[mid(r)]||store.marks[r.id]||{};
const mark=(r,p)=>{const id=mid(r);put('marks',id,id!==r.id&&!store.marks[id]&&store.marks[r.id]?{...store.marks[r.id],...p}:p)};
const cur=r=>{const a=ui.adj[r.id];return a?r.items.map((x,i)=>a[i]==null||a[i]===x.q?x:{...x,q:a[i],a:''}):r.items};
const perish=r=>r.items.map(info).filter(f=>f.p&&f.k!=='asarij').map(f=>f.n);
const canBook=r=>r.items.length>0&&r.m!=='J'&&!perish(r).length;
const MILK=/牛乳|ミルク|バター|チーズ|クリーム(?!コーン)|ヨーグルト|練乳/,milky=r=>[...r.items.map(x=>info(x).n),r.f||'',...(r.fin||[])].some(t=>MILK.test(t.replace(/ココナッ?ツ(?:ミルク|クリーム)/g,'')));
const SEASON='冬冬春春春夏夏夏秋秋秋冬'[new Date().getMonth()];
const has=c=>r=>!r.of&&(r.t||'').includes(c);
const TAGS={fav:['お気に入り',r=>mk(r).fav],season:[SEASON+'におすすめ',r=>has(SEASON)(r)&&!r.mine],book:['予約向き',canBook],milk:['牛乳・バターなし',r=>r.items.length>0&&!milky(r)],kids:['子ども向き',has('子')],morn:['朝ごはん',has('朝')],rice:['ごはん・パスタに',has('飯')]};
const norm=s=>String(s).normalize('NFKC').toLowerCase().replace(/[\u30a1-\u30f6]/g,c=>String.fromCharCode(c.charCodeAt(0)-96));
const CATW={pot:'ポタージュ',soup:'スープ 汁もの',stew:'煮込み',men:'麺 ごはん',drink:'飲み物 ドリンク',baby:'離乳食 ペースト'};
const words=r=>norm([r.name,SRC[kind(r)],CATW[r.cat],r.pasta?'パスタ':'',r.m?MODE[r.m].n:'',...[...(r.of?r.keys.map(k=>FOOD[k]):[]),...r.items.map(info)].flatMap(f=>[f.n,f.al||'']),...Object.values(TAGS).filter(t=>t[1](r)).map(t=>t[0])].join(' '));
const cuts=r=>{if(!r.mine)return r.n.split('|');try{const o=[];for(const{segment:s}of new Intl.Segmenter('ja',{granularity:'word'}).segment(r.name))/^[\u3041-\u309f）」]$/.test(s)&&o.length?o[o.length-1]+=s:o.push(s);return o}catch{return[r.name]}};
const title=r=>cuts(r).map(esc).join('<wbr>');
/* 縦書きの料理名：3行以内で、いちばん長い行が短くなる切り方を選ぶ */
const lines=r=>{let s=cuts(r);while(s.length>7)s=s.slice(0,-2).concat(s.at(-2)+s.at(-1));let b=null,bs=1e9;for(let m=0;m<1<<(s.length-1);m++){const g=[s[0]];for(let i=1;i<s.length;i++)m>>(i-1)&1?g.push(s[i]):g[g.length-1]+=s[i];const x=Math.max(...g.map(t=>t.length)),v=g.length>3?1e6+g.length:x<=7?g.length*10+x:200+x*10;if(v<bs){bs=v;b=g}}return b};
const wide=s=>s.replace(/[0-9]/g,c=>String.fromCharCode(c.charCodeAt(0)+0xfee0));
const tag=r=>`<i class="tag ${kind(r)}">${SRC[kind(r)]}</i>`;
const time=r=>r.of?r.tm:`${MODE[r.m].min}分`;

//@@ read.js
/* ───────── 一覧 ───────── */
const DAYS={'1-1':['kabu','お正月の一杯に'],'1-7':['chugayu','七草の日はおかゆを'],'10-31':['kabocha','ハロウィンの一杯に'],'12-22':['kabocha','冬至はかぼちゃを'],'12-24':['creamstew','イブの夜の一杯に'],'12-25':['creamstew','クリスマスの一杯に']};
function pick(){if(ui.roll){const s=BUILT.filter(r=>r.m!=='J'&&r.cat!=='baby');return[s[ui.roll%s.length],'こちらはいかが']}const d=new Date(),k=DAYS[`${d.getMonth()+1}-${d.getDate()}`];if(k)return[find(k[0]),k[1]];const s=BUILT.filter(r=>r.m!=='J'&&r.t.includes(SEASON)),n=Math.floor((new Date(d.getFullYear(),d.getMonth(),d.getDate())-new Date(d.getFullYear(),0,0))/864e5);return[s[n*7%s.length],`${d.getMonth()+1}月${d.getDate()}日の一杯に`]}
function hero(r,say){const l=lines(r),h=say?'h2':'h1';return`<div class="hero" style="--len:${Math.max(5,...l.map(s=>s.length))}"><div class="in">${bowl(r)}<${h} class="name" aria-label="${esc(r.name)}">${l.map(s=>`<span>${esc(wide(s))}</span>`).join('')}</${h}><div class="cap"><p>${tag(r)}<br>${say?`${say}<br>`:''}${r.of?`公式の所要時間 ${r.tm}${r.items.length?`<br>${MODE[r.m].n}モード`:''}`:`${MODE[r.m].n}モード ${MODE[r.m].range}`}</p>${say?`<div class="go"><button class="roll" data-act="roll">別の料理にする</button><a class="btn" href="#r-${r.id}">作り方を見る</a></div>`:''}</div></div>${say?'':vers(r)}</div>`}
const vers=r=>{const o=r.of?r:MATE[r.id]&&find(MATE[r.id]);if(!o)return'';const b=(v,t,d)=>`<button data-act="ver" data-v="${v}" aria-pressed="${kind(r)===v}"><b>${t}</b><small>${d}</small></button>`;return`<div class="ver" role="group" aria-label="分量の出どころ">${b('a','オリジナル','このアプリの配合')}${b('o','公式',o.items.length?'取り込んだ分量':'分量を取り込む')}</div>`};
const FINK={卵黄:'tamago',温泉卵:'tamago'},finKey=t=>{const[n,a]=cutFin(t),k=a==='少し'?'':FINK[n]||BYNAME[n]?.k;return k&&!FOOD[k].staple?k:''};
/* 必要な材料。公式で分量をまだ取り込んでいない料理は、開くと出るオリジナルの配合で数える */
const need=r=>{const s=r.of&&!r.items.length?find(MATE[r.id])||r:r;return[...new Set([...s.items.map(info).filter(f=>!f.staple).map(f=>f.k||f.n),...(s.fin||[]).map(finKey)])].filter(Boolean)};
/* たがいに替えても、同じ料理として作れる材料 */
const SWAP=[['bacon','sausage','ham'],['tomatoj','tomatopuree'],['gyunyu','tonyu'],['shimeji','mushroom','shiitake'],['aibiki','butahiki','torihiki'],['slicecheese','pizzacheese','cheese'],['naganegi','tamanegi'],['chukamen','udon']];
const swapOf=(k,have)=>(SWAP.find(g=>g.includes(k))||[]).find(x=>x!==k&&have.includes(x));
function card(r,miss,sw=[]){
  const k=mk(r);
  return`<li><a class="card" href="#r-${r.id}">${bowl(r)}<b>${title(r)}</b><span>${tag(r)}${miss?'':time(r)}${k.fav?'<svg aria-label="お気に入り"><use href="#ic-star"/></svg>':''}</span>${miss?`<span>${miss.length?`足りない：${miss.map(x=>esc((r.items.map(info).find(f=>(f.k||f.n)===x)||FOOD[x]||{n:x}).n)).join('・')}`:sw.length?'':'ぜんぶ家にあります'}</span>${sw.length?`<span>代わり：${sw.map(([a,b])=>`${FOOD[a].n}→${FOOD[b].n}`).join('・')}</span>`:''}`:[r.of&&r.items.length?'公式の分量あり':'',k.count?`${k.count}回作った`:''].filter(Boolean).map(t=>`<span>${t}</span>`).join('')}</a></li>`;
}
const ADD=()=>`<li><a class="card" href="#edit" data-act="newRecipe"><svg class="bowl" viewBox="0 0 200 200" aria-hidden="true"><circle cx="100" cy="100" r="91" fill="none" stroke="currentColor" stroke-width="1.300" stroke-dasharray="3 6" stroke-linecap="round" opacity=".6"/><path d="M100 78V122M78 100H122" stroke="currentColor" stroke-width="2.600" stroke-linecap="round"/></svg><b>自分の<wbr>レシピを<wbr>足す</b></a></li>`;
const hits=()=>{const qs=norm(ui.q).split(/\s+/).filter(Boolean);return all().filter(r=>(!ui.cat||r.cat===ui.cat)&&ui.tags.every(t=>TAGS[t][1](r))&&qs.every(q=>words(r).includes(q)))};
const NOTE_SRC={all:'染付の器は公式サイトにある料理、白磁の器はこのアプリだけの料理です。どれも、材料から作り方までこのアプリで見られます。',o:`SharkNinja公式サイトにある${OFFICIAL.length}品です。開くと、このアプリの配合ですぐ作れます。公式の分量は、一度貼り付ければ切り替えて使えます。`,a:`このアプリで考えた${BUILT.length}品の配合です。公式レシピではなく、実機での試作もしていません。`,m:'自分で登録したレシピです。'};
/* 出どころごとの一覧。「すべて」では、公式の料理とそのオリジナル配合を1枚にまとめる */
function listOf(k,H,have){
  let l=H.filter(r=>k==='all'||kind(r)===k);
  if(have.length)l=l.filter(r=>need(r).some(x=>have.includes(x)||swapOf(x,have)));
  if(k==='all'){const ids=new Set(l.map(r=>r.id));l=l.filter(r=>r.of||!ids.has(MATE[r.id]))}
  return l;
}
function grid(){
  const have=pantry.filter(k=>FOOD[k]),H=hits(),l=listOf(ui.src,H,have),n=k=>listOf(k,H,have).length,only=ui.tags.some(t=>t!=='fav');
  $('#from-in').innerHTML=[['all','すべて'],['o','公式'],['a','オリジナル'],['m','マイ']].map(([k,t])=>`<button data-act="src" data-v="${k}" aria-pressed="${ui.src===k}">${k==='all'?'':`<i class="v ${k}"></i>`}${t}<small>${n(k)}</small></button>`).join('');
  $('#cats').innerHTML=[['','全種類'],...Object.entries(CAT)].map(([k,t])=>`<button data-act="cat" data-v="${k}" aria-pressed="${ui.cat===k}">${t}</button>`).join('');
  $('#from-note').textContent=have.length?'選んだ材料を使う料理を、足りないものが少ない順に並べています。ベーコンとハムのように、替えても作れるものは「代わり」と出ます。':only&&ui.src!=='a'&&ui.src!=='m'?'公式の料理は、公式の分量を取り込んだものだけをこの条件で探せます。':NOTE_SRC[ui.src];
  $('#quick').innerHTML=`<button class="chip pan" data-act="pantry" aria-pressed="${have.length>0}"><svg aria-hidden="true"><use href="#ic-bag"/></svg>家にある材料で探す</button>`+Object.entries(TAGS).map(([k,t])=>`<button class="chip" data-act="tag" data-v="${k}" aria-pressed="${ui.tags.includes(k)}">${t[0]}</button>`).join('');
  $('#on').innerHTML=have.length?have.map(k=>`<button class="pill" data-act="have" data-v="${k}" aria-label="${FOOD[k].n}を外す">${FOOD[k].n}<span aria-hidden="true">×</span></button>`).join('')+`<button class="pill more" data-act="pantry">材料を足す</button><button class="btn text" data-act="haveClear">材料をすべて外す</button>`:'';
  const cnt=ui.tags.length+(have.length?1:0),tb=$('#tune');tb.innerHTML=`<svg aria-hidden="true"><use href="#ic-tune"/></svg>${cnt?`<em>${cnt}</em>`:''}`;
  const sec=(h,c,p='')=>`<div class="grp"><h2>${h}</h2><p>${p}</p></div><ul class="bowls">${c}</ul>`;let h='';
  if(have.length){
    const a=l.map(r=>{const x=need(r),no=x.filter(k=>!have.includes(k)),alt=k=>r.m==='J'||r.of&&r.tm==='5分'?'':swapOf(k,have),sw=no.map(k=>[k,alt(k)]).filter(p=>p[1]),m=no.filter(k=>!alt(k));return{r,m,sw,hit:x.length-m.length}}).filter(x=>x.hit).sort((a,b)=>a.m.length-b.m.length||a.sw.length-b.sw.length||b.hit-a.hit);
    [['すぐ作れる',0,0],['あと1つで作れる',1,1],['あと2つで作れる',2,2],['あと3つ以上',3,99]].forEach(([t,lo,hi])=>{const g=a.filter(x=>x.m.length>=lo&&x.m.length<=hi);if(g.length)h+=sec(t,g.map(x=>card(x.r,x.m,x.sw)).join(''),`${g.length}品`)});
  }else if(ui.q||ui.tags.length||ui.cat){
    const t=ui.cat&&!ui.q&&!ui.tags.length?CAT[ui.cat]:ui.tags.length===1&&!ui.q&&!ui.cat?TAGS[ui.tags[0]][0]:'見つかったレシピ';
    if(l.length||ui.src==='m')h=sec(t,l.map(r=>card(r)).join('')+(ui.src==='m'?ADD():''),`${l.length}品`);
  }else{
    h=Object.entries(CAT).map(([k,t])=>{const g=l.filter(r=>r.cat===k);return g.length?sec(t,g.map(r=>card(r)).join(''),`${g.length}品`):''}).join('');
    const rc=ui.src==='all'?recent.map(find).filter(Boolean):[];if(rc.length>1)h=`<div class="grp"><h2>最近見たレシピ</h2></div><div class="scroll bleed"><ul class="bowls recent">${rc.map(r=>card(r)).join('')}</ul></div>`+h;
    if(ui.src==='all'||ui.src==='m')h+=ui.src==='m'&&l.length?`<ul class="bowls" style="padding-top:30px">${ADD()}</ul>`:sec('マイレシピ',ADD());
  }
  if(h&&ui.tags.includes('milk'))h=`<p class="tip">コンソメやソースには、乳・小麦を含む製品があります。アレルギーのある人は商品の表示を確かめてください。</p>`+h;
  if(h&&ui.tags.includes('book'))h=`<p class="tip">水と野菜、乾物だけのレシピです。それでも室温が高い季節は、長い予約を避けてください。</p>`+h;
  $('#grid').innerHTML=h||`<div class="none"><p>${ui.tags.includes('fav')&&!Object.values(store.marks).some(m=>m.fav)?'お気に入りはまだありません。レシピの右上の星を押すと、ここに集まります。':'条件に合うレシピがありません。'}</p>${ui.src!=='all'&&n('all')?`<button class="btn" data-act="src" data-v="all">すべてから探す（${n('all')}品）</button> `:''}<button class="btn line" data-act="clear">条件をすべて外す</button></div>`;
  const b=$('#see');if(b)b.textContent=`${$$('#grid .bowls:not(.recent) a:not([data-act])').length}品を見る`;
}
/* 途中でやめた入力と、公式ページを見に行ったままの取り込みに、一覧から戻れるようにする */
function resume(){
  const d=LS.get('draft',null),[t,at]=LS.get('take',[]),o=t&&now()-at<36e5&&find(t),x=(h,a,s,b)=>`<div class="resume"><a href="${h}" data-act="${a}"><small>${s}</small><b>${b}</b></a><button class="x" data-act="forget" aria-label="消す">×</button></div>`;
  $('#resume').innerHTML=d&&d.id&&Array.isArray(d.items)?x('#edit','goDraft','入力の途中',d.imp?`${esc(d.name)}（公式の分量）`:esc(d.name||'自分のレシピ')):o&&o.of&&!o.items.length?x('#r-'+o.id,'goTake','公式の分量を取り込む途中',esc(o.name)):'';
}
function vList(){const[r,s]=pick();$('#hero').innerHTML=hero(r,s);$('#q').value=ui.q;resume();grid()}
const OFTEN='tamanegi jagaimo ninjin cabbage naganegi tamago gyunyu bacon sausage ham aibiki torimomo tofu slicecheese cheese tomatoj tomatopuree corn tuna kome spaghetti'.split(' ');
function sheet(k){
  const g={often:OFTEN.map(k=>FOOD[k]),veg:[],meat:[],dairy:[],dry:[]},T={often:'よく使うもの',veg:'野菜・果物',meat:'肉・魚',dairy:'卵・乳製品・豆腐',dry:'米・麺・缶・乾物'};Object.values(FOOD).forEach(f=>{if(!f.staple&&g[f.s]&&!OFTEN.includes(f.k))g[f.s].push(f)});
  const chip=(a,v,t,on)=>`<button class="chip" data-act="${a}" data-v="${v}" aria-pressed="${on}">${t}</button>`;
  if(k==='have'){$('#filter').innerHTML=`<header><h2>家にある材料</h2><button class="x" data-act="close" aria-label="閉じる">×</button></header><div class="body"><p class="lead">選ぶと、足りないものが少ない順に料理が並びます。塩や油などの調味料は、選ばなくてかまいません。</p><label class="search"><svg aria-hidden="true"><use href="#ic-find"/></svg><input id="have-q" type="search" placeholder="材料名でさがす" aria-label="材料名でさがす" autocomplete="off" enterkeyhint="search"></label>${Object.entries(g).map(([s,l])=>`<h3>${T[s]}</h3><div class="set">${l.map(f=>`<button class="chip" data-act="have" data-v="${f.k}" data-w="${esc(norm(f.n+' '+f.al))}" aria-pressed="${pantry.includes(f.k)}">${f.n}</button>`).join('')}</div>`).join('')}<p class="none" id="have-none" hidden>その名前の材料は、このアプリのレシピで使っていません。</p></div><footer><button class="btn text" data-act="haveClear">すべて外す</button><button class="btn" id="see" data-act="close">見る</button></footer>`;return}
  $('#filter').innerHTML=`<header><h2>しぼりこみ</h2><button class="x" data-act="close" aria-label="閉じる">×</button></header><div class="body"><h3>こだわり<small>公式は、分量を取り込んだ料理だけが対象</small></h3><div class="set">${Object.entries(TAGS).map(([k,t])=>chip('tag',k,t[0],ui.tags.includes(k))).join('')}</div><h3>材料から探す</h3><button class="btn line" data-act="pantry">家にある材料を選ぶ</button></div><footer><button class="btn text" data-act="clear">すべて外す</button><button class="btn" id="see" data-act="close">見る</button></footer>`;
}

/* ───────── レシピ詳細 ───────── */
const lvl=(s,r)=>{const[,t]=judge(r,s),w=v=>P(Math.min(100,v/6.6));return`<div class="bar"><span style="width:${w(s.L)}%"></span><span style="width:${w(s.T-s.L)}%"></span><i style="left:${w(LOW)}%"></i><i style="left:${w(MAX)}%"></i></div><p>合計${s.T}ml。${t}</p>`};
const gaugeP=(s,r)=>{const[c,t]=judge(r,s);return`<p class="gauge ${c}"><b>${s.T}ml</b>${t}</p>`};
const rows=(items,edit)=>items.map((x,i)=>{const f=info(x);return`<li><span class="no" style="background:${f.c};color:${dark(f.c)?'#fff':'#1b2338'}">${i+1}</span><span><b>${esc(f.n)}</b>${x.cut?`<small>${esc(x.cut)}</small>`:''}</span>${edit?`<span class="step"><button data-act="q" data-i="${i}" data-d="-1" aria-label="${esc(f.n)}を減らす">−</button><span>${esc(amount(x))}</span><button data-act="q" data-i="${i}" data-d="1" aria-label="${esc(f.n)}を増やす">＋</button></span>`:`<span class="amt">${esc(amount(x))}<small>${pcs(x)}</small></span>`}</li>`}).join('');
const record=k=>`<div class="wrap blk"><div class="row"><h2>記録とメモ</h2><button class="btn line" data-act="made">作った</button></div><p id="made" style="margin-bottom:12px;color:var(--sub);font-size:15px"></p><textarea class="field" id="memo" maxlength="1000" placeholder="例：次は塩を少し減らす" aria-label="メモ">${esc(k.memo||'')}</textarea></div>`;
const rel=(t,l)=>l.length?`<div class="wrap blk rel"><h2>${t}</h2><ul class="bowls" style="padding-top:8px">${l.map(r=>card(r)).join('')}</ul></div>`:'';
const when=t=>{const d=new Date(t);return`${d.getFullYear()===new Date().getFullYear()?'':d.getFullYear()+'年'}${d.getMonth()+1}月${d.getDate()}日`};
const steps=l=>`<ol class="howto">${l.map(t=>`<li><span>${esc(t)}</span></li>`).join('')}</ol>`;
const endText=r=>r.cat==='drink'?'器に注ぐ。':r.cat==='baby'?'粒が残っていないか確かめる。':'味を見て、塩でととのえる。';
const cutFin=t=>{const m=/^(.*\S)\s+(\S+)$/.exec(t);return m?[m[1],m[2]]:[t,'']};
const sigOf=r=>JSON.stringify(r&&[r.id,r.name,r.m,r.items,r.how,r.fin,r.f,r.h]);
const BABY='離乳食にするときは、月齢に合うかたさか確かめる。生後5〜6か月ごろは、なめらかにすりつぶしたものを1日1回、1さじずつ始めるのが目安とされている（厚生労働省「授乳・離乳の支援ガイド」）。アレルギーや進め方が心配なときは、かかりつけ医か自治体の保健センターに相談する。';
/* まだ公式の分量が入っていないとき：公式ページの文字を一度だけ貼り付けてもらう */
const vTake=o=>`<div class="strip"><p class="wrap">公式の分量と作り方は、このアプリには載せていません。一度だけ貼り付ければ、次からは公式ページを開かずに、この画面だけで作れます。</p></div>
  <div class="wrap blk take"><h2>公式の分量を取り込む</h2><ol class="howto"><li><span>公式ページの「材料」から「作り方」の最後までを選んで、コピーする。ページ全体でもよい。<a class="btn line" href="${o.url}" target="_blank" rel="noopener" data-act="leave">公式ページを開く<svg aria-hidden="true"><use href="#ic-out"/></svg></a></span></li><li><span><label for="paste">下の枠を長押しして、貼り付ける。</label><textarea class="field" id="paste" placeholder="ここに貼り付け" autocomplete="off" spellcheck="false"></textarea></span></li></ol>
  <div id="took" role="status"></div><p class="byhand">コピーできないときは<button class="btn text" data-act="takeHand">手で入力する</button></p></div>`;
function readNow(){
  const t=$('#paste').value,out=$('#took'),o=shown();got=t.trim()?readPage(t):null;if(!got)return out.innerHTML='';
  const x=got.ids.length&&!got.ids.includes(o.id)&&OFFICIAL.find(r=>r.id===got.ids[0]),c=[[got.items.length,'材料','品'],[got.fin.length,'仕上げ','品'],[got.how.length,'作り方','手順']].filter(q=>q[0]).map(q=>q.slice(1,2)+q[0]+q[2]).join('、');
  out.innerHTML=got.items.length?`${x?`<p class="warn">「${x.name}」のページのようです。いま開いている料理は「${o.name}」です。</p>`:''}<p>${c}を読み取りました。</p><button class="btn" data-act="takeCheck">内容を確かめる</button>`:'<p class="warn">材料を読み取れませんでした。「材料」から「作り方」までが入っているか確かめてください。</p>';
}
/* 「家にある材料」を選んであるとき、このレシピで足りないもの。代わりになる材料があれば、それも返す */
const lacks=r=>{const have=pantry.filter(k=>FOOD[k]);return have.length?need(r).filter(k=>!have.includes(k)).map(k=>[k,r.m==='J'?'':swapOf(k,have)||'']):null};
function lackBox(r){
  const l=lacks(r);if(!l)return'';const n=k=>esc(FOOD[k]?.n||k),buy=l.filter(([,s])=>!s),alt=l.filter(([,s])=>s);
  return`<div class="lack"><p>${buy.length?`<b>家にないもの</b>${buy.map(([k])=>n(k)).join('、')}`:'<b>材料は家にそろっています</b>'}</p>${alt.length?`<p><b>代わりに使えるもの</b>${alt.map(([k,s])=>`${n(k)} → ${n(s)}`).join('、')}</p>`:''}${buy.length?'<button class="btn line" data-act="shopLack">ないものだけ買い物リストへ</button>':''}</div>`;
}
/* ないときの代わり。かさが増えてあふれそうなときは、具を減らす量も出す */
const CUBE={.5:'4分の1個',1:'半分',1.5:'4分の3個',2:'1個'};
function swaps(r,items,s){
  if(r.of||r.cat==='baby')return'';
  const q=k=>items.reduce((a,x)=>a+(info(x).k===k?x.q:0),0),R=n=>Math.max(5,Math.round(n/5)*5),o=[],add=(k,t)=>{if(q(k))o.push([FOOD[k].n,amount({k,q:q(k)}),t(q(k))])};
  add('tomatoj',n=>{const p=R(n*.35),v=s.T+p*.95-590;return`水${n}ml＋トマトピューレ${p}g（トマトペーストなら${R(n*.18)}g）。水は300mlより減らさない${v>0?`。全体が増えるので、具を${Math.ceil(v/5)*5}gほど減らす`:''}`});
  add('bacon',()=>'同じ重さのハムかウインナー');add('ham',()=>'同じ重さのベーコンかウインナー');add('sausage',()=>'同じ重さのベーコンかハム');
  add('aibiki',()=>'同じ重さの豚ひき肉か鶏ひき肉');add('butahiki',()=>'同じ重さの鶏ひき肉か合いびき肉');add('torihiki',()=>'同じ重さの豚ひき肉');
  add('gyunyu',()=>'同じ量の調製豆乳。分離することがある');
  add('butter',n=>`オリーブオイル${spoon(Math.round(n/5*2)/2)}`);
  if(CUBE[q('consomme')])add('consomme',n=>`固形コンソメ${CUBE[n]}を、細かくくずして入れる`);
  add('naganegi',()=>'同じ重さの玉ねぎ');
  return o.length?`<details class="how swap"><summary>ないときの代わり</summary><dl>${o.map(([a,b,c])=>`<div><dt>${a}<small>${b}</small></dt><dd>${c}</dd></div>`).join('')}</dl></details>`:'';
}
/* 同じ材料を使う料理。どの料理にも入る玉ねぎや牛乳は数えない */
function kin(r){
  const a=need(r).filter(k=>!['tamanegi','jagaimo','gyunyu','ninniku','shoga','naganegi','spaghetti','kome'].includes(k)),had=new Set([mid(r)]);
  return BUILT.filter(x=>x.cat!=='baby').map(x=>[x,need(x).filter(k=>a.includes(k)||swapOf(k,a)).length]).filter(x=>x[1]).sort((p,q)=>q[1]-p[1]||(q[0].cat===r.cat)-(p[0].cat===r.cat)).filter(([x])=>!had.has(mid(x))&&had.add(mid(x))).slice(0,4).map(x=>x[0]);
}
function vRecipe(){
  const r=shown();if(!r)return jump('#list',true);
  const k=mk(r),o=r.of?r:MATE[r.id]&&find(MATE[r.id]),base=r.mine&&r.src&&find(r.src);seen=sigOf(r);
  if(r.of&&!r.items.length){got=null;$('#v-recipe').innerHTML=hero(r)+vTake(r);return}
  const items=cur(r),s=sum(items),m=MODE[r.m],raw=items.some(x=>info(x).r),honey=items.some(x=>/はちみつ|ハチミツ|蜂蜜/.test(info(x).n)),e=ui.adjOpen,own=r.how&&r.how.length>0;
  const tips=[r.h?br(r.h):'',own&&raw?'肉や魚が入っている。食べる前に、中まで火が通ったか確かめる。':'',honey?'はちみつ入り。1歳未満の乳児には与えない。':''].filter(Boolean);
  $('#v-recipe').innerHTML=`${hero(r)}
  <div class="strip"><p class="wrap">${r.of?`公式サイトの分量と作り方です。${when(r.at)}に取り込みました。`:r.mine?(base?`${SRC[kind(base)]}の「${esc(base.name)}」をもとにした、自分のレシピです。<a href="#r-${base.id}">もとの料理を見る</a>`:'自分で登録したレシピです。'):o?`公式の「${o.name}」に近い、このアプリの配合です。公式の分量ではなく、実機での試作もしていません。`:'このアプリで考えた配合です。公式レシピではなく、実機での試作もしていません。'}</p></div>
  <div class="wrap two"><div class="fig"><div id="fig">${pot(items)}</div><div id="gauge">${gaugeP(s,r)}</div></div>
  <div><div class="row"><h2>入れる順</h2><button class="btn text" data-act="adj" aria-pressed="${e}">${e?'調整を終える':'量を変える'}</button></div>
  ${e?`<div class="lvl ${judge(r,s)[0]}" id="lvl" aria-live="polite">${lvl(s,r)}</div>`:''}
  <ol class="ing" id="ing">${rows(items,e)}</ol>
  ${r.fin&&r.fin.length?`<h3 class="fin">仕上げに使うもの</h3><ul class="ing">${r.fin.map(cutFin).map(([n,a])=>`<li><span></span><b>${esc(n)}</b><span class="amt">${esc(a)}</span></li>`).join('')}</ul>`:''}
  ${lackBox(r)}
  ${ui.adj[r.id]?`<div class="row" style="padding-top:14px"><button class="btn line" data-act="adjSave">この分量をマイレシピに保存</button><button class="btn text" data-act="adjReset">元の分量に戻す</button></div>`:''}</div></div>
  <div class="wrap blk"><h2>作り方</h2>${own?steps(r.how)+(r.mine&&r.f?`<p style="margin-top:14px;max-width:44em">仕上げ：${esc(r.f)}</p>`:''):`<ol class="howto"><li><span>材料を切り、上の順にポットへ入れる。本体のMaxラインを超えていないか見る。</span></li><li><span>フタを閉め、「${m.btn}」を選んでスタート。${m.range}。</span></li><li><span>${raw?'肉や魚の中まで火が通ったか確かめる。赤みが残っていたら、鍋か電子レンジで加熱する。':''}${esc(r.f)||endText(r)}</span></li></ol>`}
  ${tips.length?`<p class="tip">${tips.join('<br>')}</p>`:''}${r.cat==='baby'?`<p class="tip">${BABY}</p>`:''}${swaps(r,items,s)}</div>
  <div class="wrap blk"><div class="row"><h2>何人分作る？</h2><span class="step"><button data-act="ppl" data-d="-1" aria-label="人数を減らす">−</button><span id="ppl"></span><button data-act="ppl" data-d="1" aria-label="人数を増やす">＋</button></span></div><div id="batch"></div></div>
  ${r.m==='J'?'':`<div class="wrap blk"><h2>予約で作る</h2><div class="row"><label for="eat-at">食べたい時刻</label><input class="field" type="time" id="eat-at" value="${esc(LS.get('eat','07:00'))}"></div><div class="plan" id="plan" aria-live="polite"></div></div>`}
  ${record(k)}
  ${r.mine?`<div class="wrap blk row"><button class="btn line" data-act="edit">レシピを編集</button><button class="btn text" data-act="delRecipe">削除</button></div>`:r.of?`<div class="wrap blk row"><button class="btn line" data-act="takeEdit">取り込んだ内容を直す</button><button class="btn text" data-act="takeDel">取り込みを消す</button></div>`:''}
  ${r.mine?'':rel('この料理のマイレシピ',mine().filter(x=>x.src&&(x.src===r.id||x.src===MATE[r.id])))}
  ${r.cat==='baby'?'':rel('同じ材料で作れる料理',kin(r))}
  <p class="wrap" style="padding-top:36px;font-size:14px;color:var(--sub)">${r.of?'分量と作り方は、取り込んだ公式の内容です。投入量の計算とタイマーは、このアプリの目安です。':'Max600ml、液体300ml以上、モードの時間、予約と休ませる時間は<i class="tag o">公式</i>の情報です。そのほかはこのアプリの目安です。'}</p>
  <div class="dock"><div><button class="btn line" data-act="shop">買い物リストへ</button><button class="btn" data-act="cook">作りはじめる</button></div></div>`;
  batch(r);plan(r);made(r);
}
const per=r=>r.sv||3,ppl=r=>ui.people[r.id]||per(r),laps=r=>Math.ceil(ppl(r)/per(r));
function batch(r){
  const n=ppl(r),b=laps(r),mi=mins(r),rest=r.m==='J'?0:REST,T=b*mi+(b-1)*rest,seg=[];
  for(let i=1;i<=b;i++){seg.push(`<span style="flex:${mi}">${b>1?i+'回目<br>':''}${mi}分</span>`);if(i<b&&rest)seg.push(`<span class="rest" style="flex:${rest}">休ませる<br>${rest}分</span>`)}
  $('#ppl').textContent=n+'人分';
  $('#batch').innerHTML=(b>1?`<div class="lane">${seg.join('')}</div>`:'')+`<p style="max-width:44em">${b===1?'1回でできるのは'+(r.sv||'2〜3')+'人分まで。上の分量のまま作ります。':`1回にできるのは${per(r)}人分までなので、${b}回に分けます。${rest?`加熱のあと${rest}分以上休ませるため、`:''}全部で約${T>=60?`${Math.floor(T/60)}時間${T%60?T%60+'分':''}`:T+'分'}。買い物リストには${b}回分を入れます。`}</p>`;
}
function plan(r){
  const el=$('#plan');if(!el||!r)return;const mi=mins(r),bad=perish(r),n=new Date(),[H,M]=String(LS.get('eat','07:00')).split(':').map(Number),t=new Date(n);
  t.setHours(H||0,M||0,0,0);if(t<=n)t.setDate(t.getDate()+1);
  const diff=Math.floor((t-n)/6e4),h=Math.floor(diff/60),off=diff%60,names=bad.slice(0,3).map(esc).join('・');let o;
  if(diff<mi)o=`<p>今すぐ始めても、できあがりは${hm(now()+mi*6e4)}ごろです。</p>`;
  else if(h<1)o=`<strong>今すぐスタート</strong><p>予約は1時間単位なので使いません。${hm(now()+mi*6e4)}ごろにできます。</p>`;
  else if(bad.length&&h>2)o=`<strong>${hm(t-mi*6e4)}にスタート</strong><p><span class="warn">${names}を室温に長く置くことになるので、このレシピの長い予約はすすめません。</span>食べる直前に始めてください。<a href="#list" data-act="toBook">予約向きのレシピを見る</a></p>`;
  else if(h>12)o=`<strong>${hm(t-12*36e5)}以降にセット</strong><p>予約できるのは12時間先まで。その時刻になったら「12時間」に設定します。</p>`;
  else o=`<strong>${h}時間に設定</strong><p>今スタートすると${hm(now()+h*36e5)}ごろにできます。${off?`${hm(t-h*36e5)}まで待ってからスタートすれば、ちょうど${hm(t)}です。`:''}保温は自動で始まりません。${bad.length?`<span class="warn">${names}が入るので、よく冷えたものを使ってください。</span>`:'材料は冷蔵庫で冷えたものを使い、室温が高い季節は避けてください。'}</p>`;
  el.innerHTML=o;
}
function made(r){const k=mk(r),d=/^(\d+)-(\d+)-(\d+)$/.exec(k.last||'');$('#made').textContent=k.count?`これまでに${k.count}回${d?`。最後は${+d[1]}年${+d[2]}月${+d[3]}日`:''}`:'まだ作っていません。'}
function favBtn(){const r=shown(),b=$('#top .fav[data-act=fav]');if(b&&r)b.setAttribute('aria-pressed',!!mk(r).fav)}

/* ───────── 調理ガイド ───────── */
const STEPS=['下準備','入れる','スタート','仕上げ','洗う'];
const prep=x=>x.cut&&info(x).t!=='L'&&!/ほぐす|無糖/.test(x.cut);
const saveCook=()=>LS.set('cook',cook);
const left=()=>cook?.end?Math.max(0,cook.end-now()):0;
const mmss=ms=>{const s=Math.ceil(ms/1000);return`${Math.floor(s/60)}:${String(s%60).padStart(2,'0')}`};
/* 本体が動いている間にしておくこと。麺は、できあがりに合うゆで始めの時刻も出す */
function meanwhile(c){
  const F=(c.fin||[]).map(cutFin),m=F.find(([n])=>/スパゲティ|ペンネ|うどん|中華麺/.test(n)),at=c.end-10*6e4,o=[];
  if(m)o.push(at>now()?`${esc(m[0])}は、${hm(at)}ごろからゆで始めると、できあがりに間に合う。`:`${esc(m[0])}をゆで始める。`);
  if(F.some(([n])=>/^卵$|^卵黄$/.test(n)))o.push('卵は冷蔵庫から出し、使う直前にとく。');
  if(F.some(([n])=>/^ごはん$/.test(n)))o.push('ごはんを用意しておく。');
  const x=F.filter(([n,a])=>a&&a!=='少し'&&!/スパゲティ|ペンネ|うどん|中華麺|^卵|^ごはん$/.test(n)).map(([n,a])=>`${esc(n)} ${esc(a)}`);if(x.length)o.push(`出しておくもの：${x.join('、')}`);
  return o.length?`<p class="tip"><b>待っている間に</b><br>${o.join('<br>')}</p>`:'';
}
function vCook(fresh){
  const c=cook;if(!c)return jump('#list',true);
  const m=MODE[c.m],mi=c.min||m.min,heat=c.m!=='J',run=c.end&&!c.rang,own=c.how&&c.how.length>0;let h='';
  const guide=open=>own?`<details class="how" ${open?'open':''}><summary>${c.of?'公式の作り方':'作り方'}</summary>${steps(c.how)}${c.h?`<p class="tip">${br(c.h)}</p>`:''}</details>`:'';
  if(c.step===0){const l=c.items.map((x,i)=>[x,i]).filter(([x])=>prep(x));h=`<h2>材料の下準備</h2><p class="say">${own?'作り方を先に読み、切る大きさを確かめる。':''}済んだものに印をつける。大きすぎる具は、途中で止まる原因になる。</p>${guide(true)}<div class="chk" style="padding-top:8px">${l.map(([x,i])=>`<label><input type="checkbox" data-cut="${i}" ${c.cut.includes(i)?'checked':''}><span><b>${esc(info(x).n)}</b><small>${esc(x.cut)}</small></span><span class="q">${esc(amount(x))}</span></label>`).join('')||(own?'':'<p class="say">切るものはありません。</p>')}</div><div class="acts"><button class="btn" data-act="cstep" data-v="1">次は入れる</button></div>`}
  if(c.step===1){const n=c.put,x=c.items[n],s=sum(c.items);h=`<div class="fig" style="padding-top:16px">${pot(c.items,{upto:n,fresh})}</div>${x?`<div class="next" aria-live="polite"><b>${esc(info(x).n)}</b><span>${esc(amount(x))}${pcs(x)?`（${pcs(x)}）`:''}${x.cut?`<br>${esc(x.cut)}`:''}</span></div>`:`<div class="next"><b>全部入りました</b><span class="${(c.of?s.T>MAX:verdict(s)[0])?'warn':''}">計算では${s.T}ml。本体のMaxラインの下にあるか、目で確かめる。</span></div>`}<div class="acts">${n?`<button class="btn line" data-act="unput">ひとつ戻す</button>`:''}${x?`<button class="btn" data-act="putin">入れた</button>`:`<button class="btn" data-act="cstep" data-v="2">フタを閉める</button>`}</div>${guide()}`}
  if(c.step===2){
    const cool=LS.get('cool',0),hot=heat&&cool>now()&&!run;
    h=run?`<div class="fig" style="padding-top:16px">${pot(c.items,{quiet:true,lid:true,run:true,color:c.c,blend:(1-left()/c.dur).toFixed(3)})}</div><div class="clock"><b data-clock>${mmss(left())}</b><p>${hm(c.end)}ごろにできあがり</p></div><div class="acts"><button class="btn line" data-act="tadj" data-d="-1">1分短く</button><button class="btn line" data-act="tadj" data-d="1">1分長く</button></div>${meanwhile(c)}<p class="say" style="margin-top:18px">本体の残り時間とずれたら、ここで合わせる。途中でフタを開けると止まるが、2分以内に閉めれば続きから動く。終わりの音が鳴るのは、この画面を開いている間だけ。</p><div class="acts"><button class="btn text" data-act="ring">もう終わった</button></div>`
    :`<h2>本体をスタート</h2>${hot?`<p class="say warn">前の加熱から${REST}分たっていません。${hm(cool)}まで休ませてください。</p>`:''}<ol class="ops"><li>フタをしっかり閉める。開いていると動かない。</li><li><kbd>モード選択</kbd> で「${m.btn}」に合わせる。</li><li><kbd>スタート</kbd> を押す。</li></ol><div class="acts"><button class="btn" data-act="start">押した。${mi}分はかる</button></div><div class="acts" style="margin-top:6px"><button class="btn text" data-act="cstep" data-v="3">はからずに進む</button></div>${guide()}`}
  if(c.step===3){const raw=c.items.some(x=>info(x).r),r=find(c.id),fin=c.fin&&c.fin.length,taste=!own&&heat&&!['drink','baby'].includes(c.cat);h=`<h2>${c.rang?'できあがり':'仕上げ'}</h2><ol class="howto" style="margin-top:14px">${raw?'<li><span>肉や魚の中まで火が通ったか確かめる。赤みが残っていたら、鍋か電子レンジで加熱する。</span></li>':''}${taste?'<li><span>味を見て、足りなければ塩をひとつまみ足す。</span></li>':''}${fin?`<li><span>仕上げに使うもの：${c.fin.map(esc).join('、')}</span></li>`:''}${c.f||!own?`<li><span>${esc(c.f)||'器に注ぐ。'}</span></li>`:''}</ol>${guide(true)}${heat?'<p class="tip">すぐ食べないときは「保温」を選ぶ。約75℃で30分、1回だけ使える。</p>':''}<div class="acts">${r?`<button class="btn line" data-act="cmade" ${c.made?'disabled':''}>${c.made?'記録しました':'作った'}</button>`:''}<button class="btn" data-act="cstep" data-v="4">次は洗う</button></div>`}
  if(c.step===4){h=`<h2>洗っておく</h2><p class="say"><i class="tag o">公式</i> メーカーの洗い方です。</p><ol class="howto" style="margin-top:16px"><li><span>水かぬるま湯を300〜600ml入れ、「ジュース・洗浄」で3分。油が多い日は「モード選択」を3秒長押しして強力洗浄、10分。洗剤は入れない。</span></li><li><span>本体が常温に戻ったら、内側を食器用洗剤とブラシで洗う。外側と底はぬらさない。</span></li></ol>${heat&&c.end?`<p class="tip">次に加熱するなら${hm(c.end+REST*6e4)}以降。ジュースと洗浄はすぐ使える。</p>`:''}<div class="acts"><button class="btn" data-act="cend">終わる</button></div>`}
  $('#v-cook').innerHTML=`<div class="prog">${STEPS.map((s,i)=>`<button data-act="cstep" data-v="${i}" class="${i===c.step?'now':i<c.step?'done':''}" ${i===c.step?'aria-current="step"':''}>${s}</button>`).join('')}</div>${h}`;
}
let ac=null;
const sound=()=>{try{ac??=new(window.AudioContext||window.webkitAudioContext)();ac.resume()}catch{}};
function beep(){try{navigator.vibrate?.([200,100,200])}catch{}if(!ac)return;try{ac.resume();[0,.35,.7].forEach(t=>{const o=ac.createOscillator(),g=ac.createGain(),s=ac.currentTime+t;o.frequency.value=1046;g.gain.setValueAtTime(0,s);g.gain.linearRampToValueAtTime(.25,s+.02);g.gain.exponentialRampToValueAtTime(.001,s+.28);o.connect(g).connect(ac.destination);o.start(s);o.stop(s+.3)})}catch{}}
function ring(){cook.end=Math.min(cook.end,now());cook.rang=true;if(cook.m!=='J')LS.set('cool',cook.end+REST*6e4);if(cook.step===2)cook.step=3;saveCook()}
function tick(){
  const b=$('#now');
  if(cook&&cook.end&&!cook.rang){
    if(left()<=0){ring();beep();if(ui.view==='cook')vCook();else toast(`${cook.name}ができました。`)}
    else{const t=mmss(left());$$('[data-clock],[data-left]').forEach(e=>e.textContent=t);const bl=$('#blend');if(bl)bl.setAttribute('opacity',(1-left()/cook.dur).toFixed(3))}
  }
  const show=!!cook&&!['cook','recipe','edit'].includes(ui.view);b.hidden=!show;document.body.classList.toggle('has-now',show);
  if(show){b.querySelector('span').textContent=`調理中：${cook.name}`;b.querySelector('[data-left]').textContent=cook.end&&!cook.rang?mmss(left()):cook.rang?'できあがり':STEPS[cook.step]}
}

/* ───────── 買い物リスト ───────── */
const hid=s=>{let h=5381;for(const c of s)h=(h*33^c.charCodeAt(0))>>>0;return'c-'+h.toString(36)};
/* 呼び方が違うだけの同じ品は、買い物リストで1つにまとめる */
const EQ={コンソメ:'consomme',トマトケチャップ:'ketchup',鶏がらスープの素:'torigara',味噌:'miso',醤油:'shoyu',生姜:'shoga',キムチ:'kimchi',人参:'ninjin',胡椒:'kosho',コショウ:'kosho'};
/* only があるときは、その材料だけを入れる（家にないものだけを買うとき） */
function toShop(r,n,only){
  const l=cur(r).map(x=>[x,info(x)]).filter(([,f])=>f.k!=='mizu'&&f.k!=='asarij'&&(!only||only.includes(f.k||f.n))),F=(r.fin||[]).filter(t=>!only||only.includes(finKey(t))).map(cutFin).filter(([x])=>x);
  const from=o=>o&&!o.done?[...new Set([...(o.from||[]),r.name])].slice(-6):[r.name];
  const CUT=/切|スライス|角|幅|厚|みじん|すり|おろ|ちぎ|ほぐ|除|取|とる|むく|むい|洗|きる|浸|汁|分け|割|まぶ|ゆで|茹|戻/;let n1=0;
  l.forEach(([x,f])=>{const own=x.n&&(!f.k||x.n!==FOOD[f.k].n&&!(EQ[x.n]===f.k&&!/固形|白/.test(x.cut||''))),n0=f.n+(own&&x.cut&&!CUT.test(x.cut)?`（${x.cut.replace(/^【.】/,'')||''}）`.replace('（）',''):''),nm=own?n0:f.k?FOOD[f.k].n:f.n,id=!own&&f.k||hid(n0+f.u),o=store.shopping[id],live=o&&!o.done;n1++;
    put('shopping',id,{n:nm,u:f.u,s:f.s||'other',q:P(((live&&o.u===f.u?o.q:0)||0)*100+x.q*n*100)/100,a:x.a&&n===1&&!live?x.a:'',done:false,from:from(o),at:now()})});
  F.forEach(([t,a])=>t.replace(/[(（]([^()（）]*)[)）]/g,(m,q)=>CUT.test(q)?'':m).split(/、(?![^（(]*[)）])/).filter(Boolean).forEach(x=>{const id=hid(x),o=store.shopping[id];n1++;put('shopping',id,{n:x,u:'',s:BYNAME[x]?.s||'other',q:0,a,done:false,from:from(o),at:now()})}));
  return n1;
}
const shopAmt=o=>o.a||(o.q?(o.u==='tsp'?spoon(o.q):`${P(o.q)}${o.u}`):''),shopPcs=(id,o)=>o.a||!FOOD[id]?'':pieces(o.q||0,FOOD[id]);
const left2=()=>Object.values(store.shopping).filter(o=>!o.done).length;
function vShop(){
  const e=Object.entries(store.shopping),g={};e.sort((a,b)=>(a[1].at||0)-(b[1].at||0)).forEach(([id,o])=>(g[SHOP[o.s]?o.s:'other']??=[]).push([id,o]));
  $('#shop-sum').textContent=e.length?(left2()?`あと${left2()}品`:'全部そろいました'):'レシピの「買い物リストへ」を押すと、材料がここに並びます。';
  $('#shop-list').innerHTML=Object.keys(SHOP).filter(s=>g[s]).map(s=>`<h2 class="sec">${SHOP[s]}</h2><ul class="chk shop">${g[s].map(([id,o])=>`<li><label><input type="checkbox" data-shop="${esc(id)}" ${o.done?'checked':''}><span><b>${esc(o.n)}</b>${o.from?.length?`<small>${o.from.map(esc).join('、')}</small>`:''}</span><span class="q">${esc(shopAmt(o))}${shopPcs(id,o)?`<small>${shopPcs(id,o)}</small>`:''}</span></label><button class="x" data-act="shopDel" data-v="${esc(id)}" aria-label="${esc(o.n)}を消す">×</button></li>`).join('')}</ul>`).join('');
  $('#shop-acts').hidden=!e.length;badge();
}
const badge=()=>{const n=left2(),b=$('#shop-n');b.hidden=!n;b.textContent=n};

/* ───────── マイレシピの編集 ───────── */
const SW=['#ee9a2b','#f6ce4b','#f2e6c4','#e6b956','#ec7a2c','#86ae4e','#b7ce74','#b89a78','#c99a63','#db4a2b','#7c3520','#c7336c','#f2a0ab'];
const near=c=>SW.reduce((a,b)=>{const d=x=>hex(x).reduce((s,v,i)=>s+(v-hex(c)[i])**2,0);return d(b)<d(a)?b:a});
const blank=()=>({id:'my-'+now().toString(36),name:'',m:'P',c:SW[0],f:'',h:'',how:'',src:'',items:[{n:'牛乳',q:200,u:'ml',cut:''},{n:'水',q:100,u:'ml',cut:''},{n:'',q:'',u:'g',cut:''}]});
const draftItems=()=>ui.draft.items.filter(x=>x.n.trim()&&(+x.q>0||x.a)).map(x=>{const n=x.n.trim(),tb=x.u==='tbsp',g=guess(n),o={n,q:(tb?+x.q*3:+x.q)||0,u:tb?'tsp':x.u,cut:x.cut.trim()};if(g)o.k=g.k;if(x.a)o.a=x.a;return o});
const toRow=x=>{const f=info(x),tb=f.u==='tsp'&&x.q>=3&&x.q%1.5===0;return{n:f.n,q:(tb?x.q/3:x.q)||'',u:tb?'tbsp':f.u,cut:x.cut||'',a:x.a||''}};
function dRows(){$('#d-rows').innerHTML=ui.draft.items.map((x,i)=>`<li><input class="field" data-d="n" data-i="${i}" list="foods" value="${esc(x.n)}" placeholder="材料" aria-label="材料${i+1}の名前" maxlength="40"><input class="field" data-d="q" data-i="${i}" inputmode="decimal" value="${esc(x.q)}" placeholder="量" aria-label="材料${i+1}の量"><select class="field" data-d="u" data-i="${i}" aria-label="材料${i+1}の単位">${[['g','g'],['ml','ml'],['tsp','小さじ'],['tbsp','大さじ']].map(([v,n])=>`<option value="${v}" ${x.u===v?'selected':''}>${n}</option>`).join('')}</select><button class="x" data-act="dDel" data-i="${i}" aria-label="材料${i+1}を消す">×</button><input class="field cut" data-d="cut" data-i="${i}" value="${esc(x.cut)}" placeholder="切り方・メモ" aria-label="材料${i+1}の切り方・メモ" maxlength="80">${x.a?`<small class="as${unread(x)?' warn':''}">公式の書き方：${esc(x.a)}${unread(x)?'。重さを数字で入れると、投入量に数えます。':''}</small>`:''}</li>`).join('')}
function dLvl(){const l=draftItems(),s=sum(l),b=$('#d-lvl'),r=ui.draft.imp?{of:true,id:'',items:l}:null;b.className='lvl '+judge(r,s)[0];b.innerHTML=lvl(s,r)}
function vEdit(){
  if(!ui.draft){ui.draft=blank();base=JSON.stringify(ui.draft)}
  const d=ui.draft,o=d.src&&find(d.src),old=store.recipes[d.id],area=(k,t,v,n,ph='')=>`<div><label for="d-${k}">${t}</label><textarea class="field" id="d-${k}" data-t="${k}" maxlength="${n}" placeholder="${ph}">${esc(v||'')}</textarea></div>`;
  $('#v-edit').innerHTML=`<div class="wrap ttl"><h1>${d.imp?'公式の分量を確かめる':old?'レシピを編集':'自分のレシピを足す'}</h1>${d.imp?`<p>「${o.name}」の内容です。公式ページと見比べて、違うところを直してから保存してください。<a href="${o.url}" target="_blank" rel="noopener">公式ページを開く</a></p>`:o?`<p>${SRC[kind(o)]}の「${esc(o.name)}」をもとにしています。</p>`:''}</div>
  <div class="wrap"><div id="d-lvl" class="lvl" aria-live="polite"></div><div class="form">
  ${d.imp?'':`<div><label for="d-name">名前</label><input class="field" id="d-name" value="${esc(d.name)}" maxlength="30" placeholder="例：里芋の和風ポタージュ"></div>`}
  <fieldset><legend>モード</legend><div class="seg">${Object.entries(MODE).map(([k,m])=>`<label><input type="radio" name="d-m" value="${k}" ${d.m===k?'checked':''}>${m.n}</label>`).join('')}</div></fieldset>
  ${d.imp?'':`<fieldset><legend>スープの色</legend><div class="sw">${SW.map((c,i)=>`<label style="--c:${c}"><input type="radio" name="d-c" value="${c}" aria-label="色${i+1}" ${d.c===c?'checked':''}></label>`).join('')}</div></fieldset>`}
  <fieldset><legend>材料（入れる順）</legend><p style="font-size:15px;color:var(--sub)">${d.imp?'公式の書き方のまま表示し、数字は投入量の計算に使います。':'mlで書いた材料を液体として数えます。保存すると液体が先頭に並びます。'}</p><ul class="rows" id="d-rows"></ul><button class="btn line" data-act="dAdd" style="margin-top:14px">材料を足す</button></fieldset>
  ${d.imp?area('fin','仕上げに使うもの（1行に1つ）',d.fin,600)+area('how','作り方（1行に1手順）',d.how,6000)+area('h','ポイントと注意',d.h,1500):area('how','作り方（1行に1手順）',d.how,6000,'書かないときは、基本の手順を表示します')+area('f','仕上げ',d.f,300)+area('h','コツ',d.h,1500)}
  <p class="warn" id="d-msg" role="alert"></p></div></div>
  <div class="dock"><div><a class="btn line" href="${d.imp?'#r-'+d.src:old?'#r-'+d.id:o?'#r-'+o.id:'#list'}" data-act="dCancel">やめる</a><button class="btn" data-act="dSave">保存する</button></div></div>`;
  dRows();dLvl();
}
/* ───────── 本体メモ：表示コード（公式FAQの要点） ───────── */
const ERR={OP:['フタが開いています','フタを閉める。2分以内に閉めれば続きから動き、2分を過ぎると中止になる。'],E3:['液体不足か、熱くなりすぎです','プラグを抜いて約40分休ませる。再開する前に、液体が300ml以上あるか確かめる。'],E5:['食材が大きすぎるか、多すぎます','食材を取り出し、5分ほど休ませる。小さく切り直し、量を減らしてから始める。']};
['E1','E2','E4','E6'].forEach(k=>ERR[k]=['内部の不具合か、水ぬれかもしれません','使うのをやめて、メーカーに問い合わせる。']);
let errK='';
function vDevice(){$('#err').innerHTML=['OP','E1','E2','E3','E4','E5','E6'].map(k=>`<button data-act="err" data-v="${k}" aria-pressed="${k===errK}">${k}</button>`).join('');$('#err-out').innerHTML=errK?`<p><b>${ERR[errK][0]}</b></p><p>${ERR[errK][1]}</p>`:''}

/* ───────── 画面の切り替え（一覧と詳細のあいだは、器がつながって動く） ───────── */
const viewOf=h=>h.startsWith('r-')?'recipe':['cook','edit','shopping','device'].includes(h)?h:'list';
/* 行き先が今の画面と同じなら描き直すだけ。動きの途中で画面がまだ切り替わっていなければ、先に切り替える（そうしないと、消したレシピを描こうとして止まらなくなる） */
const jump=(h,swap)=>{if(h==='#'+here){const v=viewOf(here);if(ui.view!==v){ui.view=v;ui.id=v==='recipe'?here.slice(2):null}return draw()}swap?location.replace(h):location.hash=h;route()};
function route(){
  const h=location.hash.slice(1);if(h===here)return;here=h;const prev=ui.view,pid=ui.id;if(prev==='list')listY=scrollY;
  const view=viewOf(h),id=h.startsWith('r-')?h.slice(2):null;
  if(now()-told>600){$('#toast').innerHTML='';undo=null}
  const dlg=$('#filter');if(dlg.open)dlg.close();
  const w=want;want=null;
  const go=()=>{if(here!==h)return; /* 動きの途中で次の画面へ移ったら、前の切り替えは捨てる */
    ui.view=view;if(id!==ui.id){const[t,at]=LS.get('take',[]);ui.adjOpen=false;ui.ver=w||(id&&t===id&&now()-at<36e5&&!find(id)?.items.length?'o':null)}ui.id=id;if(id&&find(id)){const m=mid(find(id));recent=[id,...recent.filter(x=>{const r=find(x);return r&&mid(r)!==m})].slice(0,8);LS.set('recent',recent)}draw();scrollTo(0,view==='list'?listY:0)};
  const key=prev==='list'&&view==='recipe'?id:prev==='recipe'&&view==='list'?pid:null;
  const el=v=>{if(v==='recipe')return $('#v-recipe .hero svg.bowl');const l=$$(`#v-list a[href="#r-${CSS.escape(key)}"]`).map(a=>a.closest('.hero')?.querySelector('svg.bowl')||a.querySelector('svg.bowl')).filter(s=>{const b=s?.getBoundingClientRect();return b&&b.bottom>0&&b.top<innerHeight});return l[0]};
  if(key)morph(el(prev),go,()=>el(view));else go();
}
function morph(a,go,pick){
  if(!a||!document.startViewTransition||matchMedia('(prefers-reduced-motion:reduce)').matches)return go();
  a.style.viewTransitionName='bowl';let b=null;
  const t=document.startViewTransition(()=>{a.style.viewTransitionName='';go();b=pick();if(b)b.style.viewTransitionName='bowl'});
  t.finished.catch(()=>{}).then(()=>{if(b)b.style.viewTransitionName=''});t.ready.catch(()=>{});
}
/* 調理の画面を開いている間は、画面が消えないようにする（終わりの音をのがさないため）。使えないときは何もしない */
let lamp=null;const awake=async on=>{try{if(on&&!lamp&&document.visibilityState==='visible'){lamp=await navigator.wakeLock?.request('screen')||null;lamp?.addEventListener('release',()=>{lamp=null});if(ui.view!=='cook')lamp?.release()}else if(!on&&lamp)lamp.release()}catch{lamp=null}};
document.addEventListener('visibilitychange',()=>awake(ui.view==='cook'));
function draw(){
  const v=ui.view;awake(v==='cook');document.body.dataset.view=v;
  ['list','recipe','cook','edit','shopping','device'].forEach(k=>$('#v-'+k).hidden=k!==v);
  const back=(h,t)=>`<a class="back" href="${h}"><svg aria-hidden="true"><use href="#ic-back"/></svg><span>${t}</span></a>`;
  $('#top-in').innerHTML=v==='recipe'?back('#list','レシピ一覧')+'<button class="fav" data-act="fav" aria-pressed="false" aria-label="お気に入り"><svg aria-hidden="true"><use href="#ic-star"/></svg><span>お気に入り</span></button>':v==='cook'?back(cook&&find(cook.id)?'#r-'+cook.id:'#list',esc(cook?.name||'レシピ'))+'<button class="fav" data-act="cquit">やめる</button>':v==='list'?'<h1>ニンジャスープのレシピ帖</h1>':'<a class="brand" href="#list">ニンジャスープのレシピ帖</a>';
  $('#tabs').hidden=['recipe','cook','edit'].includes(v);
  $$('#tabs a').forEach(a=>a.getAttribute('href')==='#'+v?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'));
  ({list:vList,recipe:vRecipe,cook:vCook,edit:vEdit,shopping:vShop,device:vDevice})[v]();favBtn();badge();tick();
}
function refresh(c){const v=ui.view;badge();if(v==='list'&&c!=='shopping')grid();if(v==='shopping'&&c==='shopping')vShop();if(v==='recipe'&&c==='marks'){const r=shown();if(r){favBtn();if($('#made')){made(r);const t=$('#memo');if(t!==document.activeElement)t.value=mk(r).memo||''}}}if(v==='recipe'&&c==='recipes'&&!['paste','memo'].includes(document.activeElement?.id)&&(!$('#v-recipe').innerHTML||sigOf(shown())!==seen))vRecipe()}
let undo=null,tt=0,told=0;
function toast(s,u){clearTimeout(tt);undo=u||null;told=now();$('#toast').innerHTML=`<div><span>${esc(s)}</span>${u?'<button data-act="undo">元に戻す</button>':''}</div>`;tt=setTimeout(()=>{$('#toast').innerHTML='';undo=null},u?7000:3500)}

/* ───────── 操作 ───────── */
const copyText=async t=>{ // 埋め込み画面では新しい方法が使えないことがあるので、古い方法を先に試す
  const a=document.createElement('textarea');a.value=t;a.readOnly=true;a.style.cssText='position:fixed;top:0;left:0;opacity:0;font-size:16px';document.body.append(a);a.select();a.setSelectionRange(0,t.length);let ok=false;try{ok=document.execCommand('copy')}catch{}a.remove();
  if(!ok)try{await navigator.clipboard.writeText(t);ok=true}catch{}return ok};
const press=(s,f)=>$$(s).forEach(e=>e.setAttribute('aria-pressed',!!f(e)));
const again=()=>{const y=scrollY;vRecipe();scrollTo(0,y)};
const toGrid=()=>{const t=$('#from').getBoundingClientRect().top+scrollY;if(scrollY>t)scrollTo(0,t)};
const guessMode=o=>o.cat==='drink'&&o.tm==='5分'?'J':o.cat==='stew'?'N':o.cat==='soup'||o.cat==='men'?'S':'P';
const ACT={
src(b){ui.src=b.dataset.v;LS.set('src',ui.src);grid();toGrid();$(`#from [data-v=${ui.src}]`).focus({preventScroll:true})},
cat(b){ui.cat=ui.cat===b.dataset.v?'':b.dataset.v;const x=$('#cats').parentNode.scrollLeft;grid();$('#cats').parentNode.scrollLeft=x;$(`#cats [data-v="${ui.cat}"]`).focus({preventScroll:true})},
filter(){sheet();$('#filter').showModal();grid()},
pantry(){const d=$('#filter');sheet('have');if(!d.open)d.showModal();d.querySelector('.body').scrollTop=0;grid()},
roll(){let r=pick()[0].id,n=0;do ui.roll=1+Math.floor(Math.random()*9973);while(pick()[0].id===r&&n++<9);const[x,s]=pick();$('#hero').innerHTML=hero(x,s);$('#hero .roll').focus({preventScroll:true})},close(){$('#filter').close();$('#from').scrollIntoView({block:'start'})},
tag(b){const v=b.dataset.v;ui.tags=ui.tags.includes(v)?ui.tags.filter(x=>x!==v):[...ui.tags,v];press('#filter [data-act=tag]',e=>ui.tags.includes(e.dataset.v));const q=b.closest('#quick');grid();if(q)$(`#quick [data-v=${v}]`).focus({preventScroll:true})},
have(b){const v=b.dataset.v;pantry=pantry.includes(v)?pantry.filter(x=>x!==v):[...pantry,v];LS.set('pantry',pantry);b.setAttribute('aria-pressed',pantry.includes(v));grid();if(!b.isConnected)$('#quick .pan').focus({preventScroll:true})},
haveClear(){pantry=[];LS.set('pantry',pantry);press('#filter [data-act=have]',()=>false);grid()},
clear(){ui.q='';ui.cat='';ui.tags=[];pantry=[];LS.set('pantry',[]);$('#q').value='';press('#filter .chip',()=>false);grid()},
fav(){const r=shown();mark(r,{fav:!mk(r).fav});favBtn()},
ver(b){const v=b.dataset.v,y=scrollY,id=ui.id,bowlEl=()=>$('#v-recipe .hero svg.bowl');if(kind(shown())===v)return;memoSave();morph(bowlEl(),()=>{if(ui.id!==id||here!=='r-'+id)return;ui.ver=v;ui.adjOpen=false;vRecipe();favBtn();scrollTo(0,y);$(`.ver [data-v=${v}]`)?.focus({preventScroll:true})},bowlEl)},
adj(){ui.adjOpen=!ui.adjOpen;again();$('#v-recipe [data-act=adj]').focus({preventScroll:true})},
q(b){const r=shown(),i=+b.dataset.i,had=!!ui.adj[r.id],a=ui.adj[r.id]??=r.items.map(x=>x.q),x={...r.items[i],q:a[i]},up=+b.dataset.d;let s=stepOf(x);if(up<0&&s===10&&x.q-10<20)s=x.q>20?x.q-20||1:1;a[i]=Math.max(0,Math.round((x.q+up*s)*100)/100);
  if(!had){again();$(`#ing [data-i="${i}"][data-d="${up}"]`).focus({preventScroll:true})}
  const items=cur(r),t=sum(items);b=$(`#ing [data-i="${i}"][data-d="${up}"]`);b.parentNode.children[1].textContent=amount(items[i]);$('#fig').innerHTML=pot(items);$('#gauge').innerHTML=gaugeP(t,r);const l=$('#lvl');l.className='lvl '+judge(r,t)[0];l.innerHTML=lvl(t,r)},
adjReset(){delete ui.adj[shown().id];again()},
adjSave(){const r=shown(),id='my-'+now().toString(36),items=cur(r).filter(x=>x.q>0||x.a).map(x=>{const f=info(x),o={n:f.n,q:x.q,u:f.u,cut:x.cut||''};if(x.k)o.k=x.k;if(x.a)o.a=x.a;return o});put('recipes',id,{name:r.name.slice(0,26)+'（調整）',m:r.m,c:r.c,g:r.g||'',pasta:r.pasta||0,t:r.t||'',f:r.f||(r.fin?.length?r.fin.join('、'):''),h:r.h||'',how:r.how||[],fin:r.fin||[],src:r.src||r.id,items,at:now()});delete ui.adj[r.id];jump('#r-'+id);toast('マイレシピに保存しました。')},
ppl(b){const r=shown();ui.people[r.id]=Math.min(9,Math.max(1,ppl(r)+ +b.dataset.d));batch(r)},
made(){const r=shown(),k={...mk(r)};mark(r,{count:(k.count||0)+1,last:today()});made(r);toast('作った回数に足しました。',()=>{mark(r,{count:k.count||0,last:k.last||''});if($('#made'))made(r)})},
shopLack(b){const l=lacks(shown());if(!l)return again();ACT.shop(b,null,l.filter(([,s])=>!s).map(([k])=>k))},
shop(_,e,only){const r=shown(),b=laps(r),was=JSON.parse(JSON.stringify(store.shopping)),n=toShop(r,b,only);badge();toast(`${n}品を買い物リストに入れました${b>1?`（${b}回分）`:''}。`,()=>{Object.keys(store.shopping).forEach(id=>{if(!was[id])del('shopping',id);else if(JSON.stringify(was[id])!==JSON.stringify(store.shopping[id]))put('shopping',id,was[id])});badge()})},
toBook(){ui.tags=['book'];ui.src='a';ui.cat='';ui.q='';pantry=[];LS.set('pantry',[]);LS.set('src','a');listY=0},
leave(){LS.set('take',[shown().id,now()])},
takeCheck(){const o=shown();if(!got||!o)return;ui.draft={imp:true,id:inId(o),src:o.id,name:o.name,m:got.m||guessMode(o),c:near(o.c),sv:got.sv,fin:got.fin.join('\n'),how:got.how.join('\n'),h:got.h,items:got.items.map(toRow)};base='';keepDraft(0);LS.set('take',[]);jump('#edit')},
takeHand(){const o=shown();ui.draft={imp:true,id:inId(o),src:o.id,name:o.name,m:guessMode(o),c:near(o.c),sv:0,fin:'',how:'',h:'',items:['ml','g','g','g'].map(u=>({n:'',q:'',u,cut:'',a:''}))};base=JSON.stringify(ui.draft);jump('#edit')},
takeEdit(){const o=shown();ui.draft={imp:true,id:inId(o),src:o.id,name:o.name,m:o.m,c:near(o.c),sv:o.sv,fin:o.fin.join('\n'),how:o.how.join('\n'),h:o.h,items:o.items.map(toRow)};base=JSON.stringify(ui.draft);jump('#edit')},
takeDel(){const o=shown(),id=inId(o),was=store.recipes[id],back=()=>{if(ui.view==='recipe'){vRecipe();favBtn()}};del('recipes',id);delete ui.adj[o.id];ui.ver='o';vRecipe();favBtn();scrollTo(0,0);toast('取り込んだ内容を消しました。',()=>{put('recipes',id,was);back()})},
cook(){const r=shown(),own=r.how&&r.how.length>0,items=cur(r).filter(x=>x.q>0||x.a);if(cook&&cook.end&&!cook.rang&&cook.id!==r.id){toast(`${cook.name}の調理中です。終わってから始めてください。`);jump('#cook');return}
  if(!cook||cook.id!==r.id||cook.rang||!cook.end&&JSON.stringify(cook.items)!==JSON.stringify(items))cook={id:r.id,name:r.name,of:!!r.of,cat:r.cat,m:r.m,min:mins(r),c:r.c,f:r.f||'',h:own?r.h||'':'',how:own?r.how:[],fin:r.fin||[],items,step:own||items.some(prep)?0:1,cut:[],put:0,end:0,dur:0,rang:false,made:false};saveCook();jump('#cook')},
cstep(b){cook.step=+b.dataset.v;saveCook();vCook();scrollTo(0,0)},
putin(){cook.put++;saveCook();vCook(cook.put-1);$('#v-cook .acts .btn:last-child').focus({preventScroll:true})},
unput(){cook.put--;saveCook();vCook()},
start(){sound();cook.dur=(cook.min||MODE[cook.m].min)*6e4;cook.end=now()+cook.dur;cook.rang=false;saveCook();vCook();scrollTo(0,0)},
tadj(b){const d=+b.dataset.d*6e4;if(left()+d<5000)return;cook.end+=d;cook.dur=Math.max(cook.dur+d,left());saveCook();vCook()},
ring(){ring();vCook();scrollTo(0,0)},
cmade(b){const r=find(cook.id);if(r)mark(r,{count:(mk(r).count||0)+1,last:today()});cook.made=true;saveCook();b.disabled=true;b.textContent='記録しました'},
cend(){cook=null;saveCook();jump('#list')},
cquit(){const c=cook;cook=null;saveCook();jump(c&&find(c.id)?'#r-'+c.id:'#list');toast('調理をやめました。',()=>{cook=c;saveCook();jump('#cook')})},
shopDel(b){const id=b.dataset.v,o=store.shopping[id];del('shopping',id);vShop();toast(`${o.n}を消しました。`,()=>{put('shopping',id,o);if(ui.view==='shopping')vShop()})},
shopDone(){wipe(o=>o.done,'買ったもの')},shopAll(){wipe(()=>true,'リスト')},
async shopCopy(){const g={};Object.entries(store.shopping).forEach(([id,o])=>{if(!o.done)(g[SHOP[o.s]?o.s:'other']??=[]).push(`・${o.n} ${shopAmt(o)}${shopPcs(id,o)?`（${shopPcs(id,o)}）`:''}`.trim())});const t='買い物リスト\n'+Object.keys(SHOP).filter(s=>g[s]).map(s=>`\n${SHOP[s]}\n${g[s].join('\n')}`).join('\n');toast(await copyText(t)?'コピーしました。LINEなどに貼り付けられます。':'この画面ではコピーできませんでした。')},
newRecipe(){ui.draft=blank();base=JSON.stringify(ui.draft)},
goDraft(){ui.draft=LS.get('draft',null);base=''},goTake(){want='o'},forget(){LS.set('draft',null);LS.set('take',[]);ui.draft=null;resume()},
edit(){const r=find(ui.id);ui.draft={id:r.id,name:r.name,m:r.m,c:r.c,f:r.f,h:r.h,how:r.how.join('\n'),src:r.src||'',items:r.items.map(toRow)};base=JSON.stringify(ui.draft);jump('#edit')},
delRecipe(){const r=store.recipes[ui.id],id=ui.id;del('recipes',id);jump('#list');toast(`${r.name}を削除しました。`,()=>{put('recipes',id,r);if(ui.view==='list')grid()})},
dAdd(){ui.draft.items.push({n:'',q:'',u:'g',cut:''});keepDraft();dRows();$('#d-rows li:last-child input').focus()},
dDel(b){ui.draft.items.splice(+b.dataset.i,1);keepDraft();dRows();dLvl()},
dCancel(b,e){e.preventDefault();const d=ui.draft,h=b.getAttribute('href'),w=d&&d.imp?'o':null,lost=d&&JSON.stringify(d)!==base;ui.draft=null;keepDraft(0);want=w;jump(h,true);if(lost)toast('入力をやめました。',()=>{ui.draft=d;base='';keepDraft(0);jump('#edit')})},
dSave(){const d=ui.draft,l=draftItems(),m=$('#d-msg');if(d.imp){if(!l.length){m.textContent='材料の名前と量を1つ以上入れてください。';return}
  put('recipes',d.id,{imp:true,src:d.src,name:d.name,m:d.m,items:l,fin:rowsOf(d.fin),how:rowsOf(d.how),h:d.h.trim(),sv:d.sv||0,at:now()});LS.set('take',[]);delete ui.adj[d.src];ui.draft=null;keepDraft(0);jump('#r-'+d.src,true);toast('公式の分量を取り込みました。');return}
  if(!d.name.trim()){m.textContent='名前を入れてください。';$('#d-name').focus();return}if(!l.length){m.textContent='材料の名前と量を1つ以上入れてください。';return}
  const L=l.filter(x=>x.u==='ml'),O=l.filter(x=>x.u!=='ml'),old=store.recipes[d.id]||{};put('recipes',d.id,{name:d.name.trim(),m:d.m,c:d.c,g:old.g||'',pasta:old.pasta||0,t:old.t||'',f:d.f.trim(),h:d.h.trim(),how:rowsOf(d.how),src:d.src||'',items:[...L,...O],at:old.at||now()});const id=d.id;ui.draft=null;keepDraft(0);delete ui.adj[id];jump('#r-'+id,true);toast('保存しました。')},
err(b){errK=b.dataset.v;vDevice();$(`#err [data-v=${errK}]`).focus({preventScroll:true})},
undo(){const u=undo;undo=null;$('#toast').innerHTML='';u&&u()}
};
function wipe(f,n){const was=Object.entries(store.shopping).filter(([,o])=>f(o));if(!was.length)return toast('消すものがありません。');was.forEach(([id])=>del('shopping',id));vShop();toast(`${n}を消しました。`,()=>{was.forEach(([id,o])=>put('shopping',id,o));if(ui.view==='shopping')vShop()})}
document.addEventListener('click',e=>{if(e.target.id==='filter')return e.target.close();if(cook&&cook.end&&!cook.rang)sound();const b=e.target.closest('[data-act]');if(!b||!ACT[b.dataset.act]||ui.view==='recipe'&&b.closest('#v-recipe,#top')&&!shown())return;ACT[b.dataset.act](b,e)});
document.addEventListener('change',e=>{const t=e.target;
  if(t.dataset.cut!=null){const i=+t.dataset.cut;cook.cut=t.checked?[...cook.cut,i]:cook.cut.filter(x=>x!==i);saveCook()}
  if(t.dataset.shop){put('shopping',t.dataset.shop,{done:t.checked});$('#shop-sum').textContent=left2()?`あと${left2()}品`:'全部そろいました';badge()}
  if(t.name==='d-m')ui.draft.m=t.value;if(t.name==='d-c')ui.draft.c=t.value;if(ui.draft&&t.closest('#v-edit'))keepDraft();
  if(t.dataset.d==='n'){const f=guess(t.value),x=ui.draft.items[+t.dataset.i];if(f&&x.q===''&&!x.a){x.u=f.u;$(`#d-rows select[data-i="${t.dataset.i}"]`).value=f.u;dLvl()}}
});
let memoT=0,memoV=null;const memoSave=()=>{clearTimeout(memoT);if(memoV){const r=find(memoV[0]);if(r)mark(r,{memo:memoV[1]});memoV=null}};
const flushAll=()=>{memoSave();if(ui.draft&&ui.view==='edit'&&JSON.stringify(ui.draft)!==base)LS.set('draft',ui.draft)};
addEventListener('pagehide',flushAll);let qT=0;
document.addEventListener('input',e=>{const t=e.target;
  if(t.id==='have-q'){const q=norm(t.value.trim());let n=0;$$('#filter .set').forEach(s=>{let k=0;[...s.children].forEach(b=>{b.hidden=!!q&&!b.dataset.w.includes(q);k+=!b.hidden});s.hidden=s.previousElementSibling.hidden=!k;n+=k});$('#have-none').hidden=!!n}
  if(t.id==='q'){ui.q=e.isComposing?t.value.replace(/[a-zａ-ｚ]+$/i,''):t.value;clearTimeout(qT);qT=setTimeout(grid,90)}   // 変換中のローマ字は検索に入れない
  if(ui.draft&&t.closest('#v-edit'))keepDraft();
  if(t.id==='eat-at'&&t.value){LS.set('eat',t.value);plan(shown())}
  if(t.id==='memo'){const r=shown();if(r)memoV=[r.id,t.value];clearTimeout(memoT);memoT=setTimeout(memoSave,500)}
  if(t.dataset.d&&ui.draft){const x=ui.draft.items[+t.dataset.i];x[t.dataset.d]=t.dataset.d==='q'?t.value.normalize('NFKC').replace(/[^\d.]/g,''):t.value;if('qu'.includes(t.dataset.d)&&x.a){x.a='';t.parentNode.querySelector('.as')?.remove()}dLvl()}
  if(t.id==='paste')readNow();if(t.dataset.t&&ui.draft)ui.draft[t.dataset.t]=t.value;
  if(t.id==='d-name')ui.draft.name=t.value;
});
document.addEventListener('keydown',e=>{if(e.key==='Enter'&&e.target.id==='q'&&!e.isComposing)e.target.blur()});
$('#shop-add').addEventListener('submit',e=>{e.preventDefault();const i=$('#shop-new'),n=i.value.trim();if(!n)return;put('shopping',hid(n),{n,q:0,u:'',s:BYNAME[n]?.s||'other',done:false,from:[],at:now()});i.value='';vShop();i.focus()});
$('#foods').innerHTML=Object.values(FOOD).map(f=>`<option value="${f.n}">`).join('');

/* ───────── 起動 ───────── */
history.scrollRestoration='manual';addEventListener('hashchange',route);
document.addEventListener('visibilitychange',()=>{if(document.hidden)flushAll();else{if(ac&&cook?.end&&!cook.rang)ac.resume?.();tick();const r=ui.view==='recipe'&&shown();if(r)plan(r)}});
setInterval(tick,500);setInterval(()=>{const r=ui.view==='recipe'&&shown();if(r&&!document.hidden)plan(r)},30000);
route();
const hot=window.claude?.hot;
hot?.snapshot?.(()=>({ver:ui.ver,q:ui.q,src:ui.src,cat:ui.cat,tags:ui.tags,adj:ui.adj,adjOpen:ui.adjOpen,people:ui.people,draft:ui.draft}));
hot?.ready?.(d=>{if(d&&Object.keys(d).length){for(const k of['ver','q','src','cat','tags','adj','adjOpen','people','draft'])if(k in d&&(k!=='draft'||d[k]))ui[k]=d[k];ui.tags=(ui.tags||[]).filter(t=>TAGS[t]);draw()}});
connect();
})();
