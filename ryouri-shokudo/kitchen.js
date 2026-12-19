const hexRGB = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
const rgbHex = a => '#' + a.map(v => Math.min(255,Math.max(0,Math.round(v))).toString(16).padStart(2, '0')).join('');
function colorBetween(a,b,k) {
  const A=hexRGB(a),B=hexRGB(b); return rgbHex(A.map((x,i)=>x+(B[i]-x)*Math.min(1,Math.max(0,k))));
}
// 調理中の絵は、道具・食材・切り口を同じ SVG 座標で描く。
// 内側の svg に別のスケールを設定すると WebKit で食材の位置と大きさがずれる。
const Kitchen = (() => {
  'use strict';
  const round = n => +n.toFixed(2);
  const unit = v => Math.min(1, Math.max(0, v));
  const smooth = t => { t = unit(t); return t*t*(3-2*t); };
  const times = (n, f) => Array.from({length:n}, (_,i) => f(i)).join('');
  const group = (at, body) => '<g transform="'+at+'">'+body+'</g>';
  const at = (x,y,art,scale=1,angle=0) => group('translate('+round(x)+' '+round(y)+') rotate('+round(angle)+') scale('+round(scale)+')',art);
  const oval = (x,y,rx,ry,c,extra='') => '<ellipse cx="'+round(x)+'" cy="'+round(y)+'" rx="'+round(rx)+'" ry="'+round(ry)+'" fill="'+c+'" '+extra+'/>';
  const line = (d,c,w=1) => '<path fill="none" d="'+d+'" stroke="'+c+'" stroke-width="'+w+'" stroke-linecap="round" stroke-linejoin="round"/>';
  const path = (d,c,edge='none',w=1) => '<path d="'+d+'" fill="'+c+'" stroke="'+edge+'" stroke-width="'+w+'" stroke-linejoin="round"/>';
  const brown = '#72391f', milk = '#fffdf2';

  // 右から一切れずつ。輪郭の実寸は全工程で固定し、新しい断面だけに皮と身を描き足す。
  const produce = {
    'にんじん': {
      w:198, edge:'#9c4319', skin:'#f68b25', core:'#ffc654',
      d:'M-98 -8 Q-99 -32 -80 -35 C-43 -38 39 -22 91 -6 Q108 1 90 8 C29 24 -33 37 -78 36 Q-98 35 -98 13Z',
      detail: path('M-98 1Q-94 30 -71 24Q-5 20 96 1Q70 15 -58 38L-96 30Z','#e46b19')+
        line('M-83 -21Q-77 -27 -61 -25M-51 -24L-36 -22','#fff2b0',6)+
        line('M-67 34l6 -13M-37 -34l3 12M-13 30l5 -11M16 -26l1 10M47 18l-2 -7M-93 -4l12 2','#cb5c19',4)
    },
    'たまねぎ': {
      w:138, edge:'#8c4b23', skin:'#ffc970', core:'#fff1c8',
      d:'M-68 7Q-67 -28 -25 -44Q-9 -50 -7 -58L8 -58Q13 -49 23 -45Q67 -31 68 5Q70 42 26 52Q-9 59 -39 48Q-68 35 -68 7Z',
      detail: path('M-68 2Q-47 63 26 31Q61 13 47 -39L74 -9L70 57L-70 59Z','#eaa04b')+
        line('M-4 -50C-58 -25 -60 32 -21 51M5 -51C55 -28 56 30 21 51M0 -46Q-13 4 0 51','#d98635',3.4)+
        line('M-46 -17Q-41 -25 -28 -31M-52 -4L-52 -2','#fff9d9',7)+line('M-7 -53L7 -53','#b97532',4)
    },
    'じゃがいも': {
      w:164, edge:'#8c5024', skin:'#efb95e', core:'#ffe392',
      d:'M-81 2Q-79 -32 -46 -41C-27 -47 -11 -38 7 -46C51 -59 82 -29 81 2Q82 42 42 48Q7 53 -19 47C-55 45 -82 37 -81 2Z',
      detail: path('M-82 3Q-62 35 -29 30Q71 46 74 -22L87 55L-83 55Z','#d99243')+
        line('M-60 -15Q-48 -27 -32 -27M-22 -26L-19 -26','#fff1b7',7)+
        times(9,i=>oval(i*17-67,i*19%51-19,3.2,2.2,'#bd752e'))
    },
    'ねぎ': {
      w:210, edge:'#377240', skin:'#fbfddd', core:'#bcdf73',
      d:'M-104 -32L-31 -22L97 -20Q109 0 97 20L-31 22L-104 30L-104 8L-61 0L-104 -8Z',
      detail: path('M-108 -36L-13 -25Q-28 -7 2 -1Q-23 10 -8 30L-108 37Z','#4eaf55')+
        path('M-69 24Q-12 8 104 11V24L-70 33Z','#bfdd77')+
        line('M-94 -20L-33 -12M-96 17L-43 10','#95db65',6)+line('M-13 -11L86 -10','#fff',5)+
        line('M93 -17Q84 2 93 17','#8dc959',3)
    },
    'とうふ': {
      w:166, edge:'#a66a35', skin:milk, core:'#ffeabc',
      d:'M-82 -35Q-82 -42 -74 -42H74Q82 -42 82 -35V35Q82 43 74 43H-74Q-82 43 -82 35Z',
      detail:path('M-82 20Q-80 25 -76 25H77L82 21V44H-82Z','#f1d1a0')+
        line('M-80 22Q-78 25 -74 25H74Q78 25 81 22','#deae76',2.6)+
        times(13,i=>oval(i*12-72,i*17%47-30,2,1.45,'#f4e1bd'))
    }
  };
  function stock(name) {
    const p=produce[name];
    if (p) return {...p, art:path(p.d,p.skin,p.edge,4.2)+'<g clip-path="url(#food-outline)">'+p.detail+'</g>'};
    const whole=WHOLE_PRODUCE[name];
    const scale=whole ? 2.1 : 5;
    // 自作料理も、選んだ一つの食材の同じ原画を分割する。
    return {w:whole ? 95 : 90,art:at(0,0,whole||loosePiece(name),scale)};
  }
  const knife = '<g stroke-linejoin="round" stroke-linecap="round">'+
    path('M0 62L25 62L28 157Q27 178 0 196Z','#bbcfda','#3c4856',3.5)+
    path('M2 70H9V181L2 191Z','#f9fdff')+
    path('M10 106L24 93V112L10 125ZM10 133L24 120V126L10 139Z','#dfeef5')+
    path('M7 69L8 57H26L25 72Z','#869bab','#414354',3)+
    path('M6 58L11 17Q12 6 24 7Q36 8 34 18L28 60Q18 64 6 58Z','#b75728','#5d301c',3.7)+
    line('M15 17L12 42','#f79a4a',3.5)+oval(22,21,4,4,'#ffe49a')+oval(19,48,4,4,'#ffe49a')+'</g>';
  function cuttingBoard(name,n,count) {
    const p=stock(name), w=p.w, length=w/(n+1);
    const slices=times(n+1,i=>{
      const x=-w/2+length*i, a=i?x:x-18, b=i<n?x+length:x+length+18;
      // 隣り合う断片の範囲はもとの絵を重複なく覆う。未切断部分は別に一度だけ描画する。
      return '<clipPath id="slice-'+i+'"><rect x="'+a+'" y="-78" width="'+(b-a)+'" height="156"/></clipPath>'+
        '<g data-slice="'+i+'" clip-path="url(#slice-'+i+')"><use href="#uncut"/>'+
        (p.d && i?'<g clip-path="url(#food-outline)">'+line('M'+(x+1.2)+' -70v140',p.edge,2.6)+line('M'+(x+4.2)+' -70v140',p.core,4)+'</g>':'')+
        (p.d && i<n?'<g clip-path="url(#food-outline)">'+line('M'+(x+length-1)+' -70v140',p.edge,2.4)+'</g>':'')+'</g>';
    });
    const defs='<defs>'+(p.d?'<clipPath id="food-outline"><path d="'+p.d+'"/></clipPath>':'')+
      '<g id="uncut">'+p.art+'</g><clipPath id="remaining"><rect id="rest-width" x="'+(-w/2-18)+'" y="-78" width="'+(w+36)+'" height="156"/></clipPath></defs>';
    const board='<svg class="cutting" viewBox="0 0 340 222" aria-hidden="true" data-width="'+w+'" data-cuts="'+n+'">'+defs+
      '<g transform="translate(170 135)"><g id="rest" clip-path="url(#remaining)"><use href="#uncut"/></g>'+slices+'</g>'+
      '<g id="knife"><path d="M0 75V208" stroke="#743817" stroke-dasharray="4 6" stroke-width="2.7" stroke-linecap="round" opacity=".58"/><g id="blade">'+knife+'</g></g></svg>';
    const temp=document.createElement('template');
    temp.innerHTML=board;
    const svg=temp.content.firstElementChild;
    cutFrame(svg,count,0);
    return svg.outerHTML;
  }
  // 接触までは食材を動かさず、切り口が開いた後で次の位置へ包丁を移す。
  function cutFrame(svg,c,t) {
    const n=+svg.dataset.cuts,w=+svg.dataset.width, gap=Math.min(13,84/n), step=w/(n+1);
    const contact=t>=.38, done=Math.min(n,c+Number(contact));
    const split=c+smooth((t-.38)/.45), move=gap*split/2;
    const rest=svg.querySelector('#rest');
    rest.setAttribute('transform','translate('+(-move)+' 0)');
    rest.setAttribute('visibility',done===n?'hidden':'visible');
    svg.querySelector('#rest-width').setAttribute('width',w+18-step*done+(done===0?18:0));
    for(const piece of svg.querySelectorAll('[data-slice]')){
      const i=+piece.dataset.slice, cut=done===n||i>n-done;
      piece.setAttribute('visibility',cut?'visible':'hidden');
      if(cut){
        const order=n-i, amount=unit(split-order);
        const x= -move+gap*Math.max(0,split-order), y=(i%2?3:-3)*amount;
        piece.setAttribute('transform','translate('+round(x)+' '+round(y)+')');
      }
    }
    const blade=svg.querySelector('#knife');
    const u=c+smooth((t-.62)/.38);
    blade.setAttribute('transform','translate('+round(170+w/2-step*(u+1)-gap*u/2)+' 0)');
    blade.setAttribute('opacity',c>=n?0:c===n-1 ? 1-smooth((t-.55)/.4):1);
    const lift=1-smooth(t/.38)+smooth((t-.44)/.36);
    svg.querySelector('#blade').setAttribute('transform','translate('+round(10*lift)+' '+round(10-4*lift)+') rotate('+round(-3*lift)+' 0 143)');
  }

  // 三角おにぎり。にぎる途中からお客さんに出すまで同じ一皿を使う。
  const plate=oval(60,53,56,34,'#d8b995')+oval(60,49,56,34,'#fffdf7','stroke="#69391f" stroke-width="2.4"')+
    oval(60,49,48,27,'#fff2d9','stroke="#e4cfac" stroke-width=".8"')+
    times(8,i=>{const a=(i+.5)*Math.PI/4;
      return at(60+52*Math.cos(a),49+30*Math.sin(a),times(5,j=>oval(2*Math.cos(j*1.257),1.7*Math.sin(j*1.257),1.35,1.1,'#4279bf'))+oval(0,0,1,1,'#ffe599'),.94);
    });
  function riceShape(k) {
    const top=32-23*k, w=43-8*k;
    const h=67-top;
    const side=s=>
      'Q'+(60+s*w*.37)+' '+(top-2)+' '+(60+s*w*.56)+' '+(top+h*(.15+.14*k))+
      'Q'+(60+s*w*.77)+' '+(top+h*(.24+.14*k))+' '+(60+s*w*.81)+' '+(top+h*.55)+
      'Q'+(60+s*w*1.02)+' '+(top+h*.72)+' '+(60+s*w*.94)+' '+(top+h*.84)+
      'Q'+(60+s*w*.95)+' 69 '+(60+s*w*.65)+' 67';
    const outline='M60 '+top+side(1)+'Q78 69 70 67Q60 69 50 67Q42 69 '+(60-w*.65)+' 67'+
      'Q'+(60-w*.95)+' 69 '+(60-w*.94)+' '+(top+h*.84)+
      'Q'+(60-w*1.02)+' '+(top+h*.72)+' '+(60-w*.81)+' '+(top+h*.55)+
      'Q'+(60-w*.77)+' '+(top+h*(.24+.14*k))+' '+(60-w*.56)+' '+(top+h*(.15+.14*k))+
      'Q'+(60-w*.37)+' '+(top-2)+' 60 '+top+'Z';
    const grains=times(31,i=>{
      const u=(i*7%31+.8)/32, x=60+Math.sin(i*4.3)*(.14+.65*u)*w*.89, y=top+5+u*(h-11);
      return at(x,y, i%4===0?line('M-2 .7Q0 -2.6 2 .7','#ebcfa1',1.6):oval(0,0,2.7,1.35,i%3?'#ffffff':'#f9e5c2'),1,(i*53%115)-55);
    });
    return oval(60,64,34,6,'#bf916a','opacity=".38"')+
      path(outline,'#fff9e9','#724026',2.5)+
      path('M'+(60-w*.86)+' 58Q57 70 '+(60+w*.87)+' 57Q'+(60+w*.88)+' 67 80 65Q60 67 40 65Q'+(60-w*.87)+' 66 '+(60-w*.86)+' 58','#f5dfbc')+
      grains+line('M'+(60-w*.4)+' '+(top+13)+'q3 -5 9 -7','#fff',3.2)+
      times(10,i=>{
        const x=60+(i%2?-1:1)*((1-k)*(34+(i*7)%12)+k*16);
        return at(x,55+(i*11)%15,oval(0,0,2.7,1.65,milk,'stroke="#b78052" stroke-width=".65"'),1-k,i*50);
      });
  }
  function rice(k=1,salt='') {
    return plate+'<g data-rice="formed">'+riceShape(k)+'</g>'+salt;
  }
  // 海苔の付け根は底辺に固定。手前に寝た状態から持ち上げて表面に沿わせる。
  function seaweed(fold) {
    const a=fold*Math.PI, z=Math.sin(a), w=16+4*(1-fold)+z*3;
    const y=67+(fold<.5?20:26)*Math.cos(a)-z*9;
    const bow=2+z*7, sign=y>67?1:-1;
    const d='M44 67Q60 69 76 67L'+(60+w)+' '+y+'Q60 '+(y+bow)+' '+(60-w)+' '+y+'Z';
    return '<g data-fold="'+round(fold)+'">'+path(d,sign<0?'#334d36':'#537145','#253121',2.1)+
      '<clipPath id="seaweed-edge"><path d="'+d+'"/></clipPath><g clip-path="url(#seaweed-edge)">'+
      times(11,i=>line('M'+(7+i*7)+' 84l43 -48',i%2?'#496945':'#60794b',2.6))+'</g>'+
      line('M'+(62-w)+' '+(y-1*sign)+'Q60 '+(y+bow-sign)+' '+(58+w)+' '+(y-sign),'#95ad68',1.35)+
      line('M45 67Q60 69 75 67','#222f20',1.7)+'</g>';
  }
  function squeeze(k,press) {
    const palm=path('M6 51L5 33Q5 27 10 30L11 23Q13 18 17 23Q20 16 24 22L25 27Q31 23 31 31L29 43Q36 36 38 42Q38 47 30 55Q25 65 14 61Q6 59 6 51Z','#ffdaaf','#a45c3a',1.7)+
      line('M11 29L12 40M17 23L18 38M25 27L24 38M29 43Q22 45 21 51','#d08b61',1.2)+
      line('M10 55Q14 60 19 59','#ffeeda',2.3);
    const x=-4+press*6+3*k;
    const hands=at(x,6,palm,.95,-5*press)+group('translate('+(120-x)+' 6) scale(-.95 .95) rotate('+(-5*press)+')',palm);
    return rice(k)+'<g opacity="'+(1-smooth((k-.9)*10))+'">'+hands+'</g>';
  }

  // フライパンの内側は 120 × 64。焼き目が付く頃に一度返す。盛り付けにも同じ絵を使う。
  function patty(k,burn=0) {
    const crust=colorBetween(colorBetween('#fd9a8a','#c56732',k),'#4d281d',burn);
    const edge=colorBetween(colorBetween('#a74e42','#7f361b',k),'#321913',burn);
    const fat=colorBetween('#ffdfb0','#efa45d',k), hot=smooth((k-.32)/.65);
    return path('M18 30C16 45 22 49 33 55Q43 61 52 60Q69 64 83 57C98 52 104 45 102 30Z',edge,brown,2.3)+
      path('M18 31Q16 23 24 17Q28 10 41 9Q48 4 61 6Q73 4 81 10Q92 10 98 22Q106 31 98 40Q94 49 82 50Q75 55 60 54Q49 57 36 51Q22 50 18 36Z',crust,edge,2.2)+
      times(44,i=>{
        const a=i*2.4,d=Math.sqrt((i+.4)/44);
        return at(60+37*Math.cos(a)*d,30+20*Math.sin(a)*d,oval(0,0,i%4===0?2.3:1.15,.86,i%3?fat:edge,'opacity="'+(.72-.28*k)+'"'),1,i*71%75-40);
      })+
      '<g opacity="'+hot+'">'+line('M29 30L50 15M38 41L73 15M57 45L88 22M78 43L92 32',edge,4.7)+
      line('M32 32L49 20M39 44L73 19M61 46L88 26','#e88844',1.1)+'</g>'+
      '<g opacity="'+(.96-.6*burn)+'">'+line('M28 22Q31 16 39 15M26 28v1',milk,3.3)+
      line('M75 55Q87 53 93 48','#df8d4b',1.9)+'</g>';
  }
  function pancake(k,burn=0) {
    const edge=colorBetween('#cb8e42','#8d451e',k);
    const side=colorBetween(colorBetween('#ffe4a2','#f9b949',k),'#8f512d',burn);
    const top=colorBetween(colorBetween('#fff2cb','#ffab31',k),'#63321c',burn);
    const h=1+7*k;
    return oval(60,31+h,44,23,side,'stroke="'+edge+'" stroke-width="2"')+
      oval(60,30,44,23,colorBetween('#fff1c6','#ffdb73',k),'stroke="'+edge+'" stroke-width="2.3"')+
      oval(60,29,39.5,19.6,top)+
      times(30,i=>{
        const a=i*2.4,d=Math.sqrt((i+.7)/30),x=60+Math.cos(a)*d*36,y=29+Math.sin(a)*d*17;
        const open=unit(k*6-i%5*.3)*(1-k);
        return oval(x,y,.65+open*(i%3+1),.46+open*1.55,'#ad5f25','opacity="'+(.15+.74*open)+'"');
      })+line('M30 23Q33 19 41 17M27 28v.1','#fff8d4',3.4)+
      line('M47 54Q61 57 74 54','#fff1a5',k*1.8);
  }
  function fry(kind,k,burn) {
    const turn=smooth((k-.36)/.27), lift=Math.sin(turn*Math.PI);
    const cooked=turn<.5 ? k*.52 : .62+k*.38;
    const face=kind==='hamburg'?patty(cooked,burn):pancake(cooked,burn);
    const scaleY=Math.max(.12,Math.abs(Math.cos(turn*Math.PI)));
    return oval(60,38,45,23,'#151828','opacity="'+(.5-.25*lift)+'"')+
      group('translate(60 '+round(32-15*lift)+') scale(1 '+round(scaleY)+') translate(-60 -32)',face);
  }
  function omelet(k,burn) {
    // ご飯を置いた薄焼き卵を奥からかぶせる。
    const fold=smooth((k-.46)/.52), front=22+fold*27;
    const gold=colorBetween(colorBetween('#ffbe3c','#ffdf41',k),'#af5321',burn);
    const edge=colorBetween('#d77b19','#70301c',burn);
    return oval(60,34,46,23,gold,'stroke="'+edge+'" stroke-width="2"')+
      '<g opacity="'+smooth((k-.2)/.23)+'">'+
        group('translate(60 '+round(35+6*fold)+') scale(.9 .78) translate(-60 -33)',friedRiceArt(1,['ごはん','たまねぎ']))+'</g>'+
      path('M14 34Q16 7 60 8Q104 7 106 34Q101 '+front+' 60 '+front+'Q19 '+front+' 14 34Z',gold,edge,1.6)+
      line('M26 25Q31 18 43 16M24 30v.2','#fffbd1',3.1)+
      line('M83 19Q94 22 97 30','#f7aa20',3.4);
  }
  function stirFry(k,names,burn) {
    const a=k*Math.PI*5, x=60+Math.sin(a)*24,y=33+Math.cos(a)*12;
    return group('translate('+round(Math.sin(a)*2)+' '+round(Math.cos(a)*2)+')',friedRiceArt(k+burn*.5,names))+
      at(x,y,path('M-8 2Q-8 -7 1 -8L7 -6L32 -29Q40 -32 37 -24L12 -1Q13 7 5 10Q-5 11 -8 2','#bd702e','#6c391d',1.6)+
        line('M-4 2L1 -3M2 5L7 0M10 -4L33 -25','#ffcb74',1.7),.87);
  }
  const butter=path('M48 32L58 25L72 29V35L62 42L48 38Z','#ffc42d','#a35a15',1.4)+
    path('M48 32L58 25L72 29L62 36Z','#fff18a','#c57a26',.9)+line('M53 32L59 28','#fffcd8',1.6);
  const cakePlate=plate+group('translate(0 12)',pancake(1));
  function saucePlate(isMeat) {
    return plate+group('translate(0 '+(isMeat?15:12)+')',isMeat?patty(1):omelet(1,0));
  }

  // 鍋のふち、食材、液面は一枚に重ねる。具材のならびは投入時から煮込みまで共通。
  const potShell='<g stroke="#632d22" stroke-width="3.6">'+
    path('M43 106H14Q5 106 6 116Q6 123 17 123H43M247 106H276Q285 106 284 116Q284 123 273 123H247','#4a4251','#322536',4)+
    '<path d="M36 100L41 189C44 233 246 233 249 189L254 100Z" fill="#da4a31"/>'+
    '<path d="M40 165Q145 206 250 165L249 184Q145 225 41 184Z" fill="#ffaf38" stroke="none"/>'+
    '<ellipse cx="145" cy="100" rx="110" ry="62" fill="#fff5cb"/><ellipse cx="145" cy="101" rx="102" ry="55" fill="#663823"/></g>'+
    line('M54 148L55 172M56 181L57 190','#ffce8c',6)+line('M70 202Q107 213 151 211','#fa7f4a',3);
  const centers=[[36,25],[65,35],[69,14],[29,39],[46,44],[88,26],[54,23],[78,45],[46,14],[85,37],[58,49],[47,33]];
  function cube(name,k) {
    const colors={
      'にんじん':['#ff9123','#ffbe4c','#ab4716'],
      'じゃがいも':['#ffdd73','#fff19b','#aa6824'],
      'たまねぎ':['#ffeaca','#ffffea','#c38d53'],
      'とうふ':['#fff4d4','#fffef9','#bf8955'],
      'おにく':[colorBetween('#e16d62','#ac5325',k),colorBetween('#ffb0a1','#d9854b',k),'#713721']
    }[name];
    if(!colors)return cutPiece(name,k);
    const [body,top,edge]=colors;
    return path('M-7 -3L-1 -7L7 -4V3L1 7L-7 4Z',body,edge,1.2)+
      path('M-6.5 -3L-1 -6.4L6 -3.8L1 0Z',top)+line('M1 0V6',edge,.6)+
      line('M-4 -3L-1 -5','#fffde0',1.1);
  }
  function soupPieces(names,k,stir=0) {
    if(!names.length)return '';
    return centers.map(([x,y],i)=>{
      const name=['にんじん','じゃがいも','たまねぎ','おにく'][i%4];
      const ingredient=names.includes('にんじん')?name:names[i%names.length];
      if(!names.includes(ingredient))return '';
      return at(x+Math.cos(i*3+k*15)*k*1.2,y+Math.sin(i*7+k*14)*k*1.8,
        cube(ingredient,k),.72+.1*(i%3)-.12*stir,i*53%56-28);
    }).join('');
  }
  function noodles(k) {
    const color=colorBetween('#f1b340','#ffe48a',k);
    return times(6,i=>{
      const left=i===0||i===5?33:24, rad=2+6*k;
      let d='M'+left+' '+(17+i*6);
      for(let j=0;j<(left===33?6:8);j++)d+='q4.5 '+round((j%2?1:-1)*rad)+' 9 0';
      return line(d,'#b8792e',4.6)+line(d,color,3.2);
    });
  }
  function broth(names,k,color,over=0) {
    const liquid=colorBetween(color||'#b8e8ef','#ab702e',over*.5);
    let art=oval(60,32,49,25,liquid);
    if(names.length===1&&names[0]==='たまご') {
      art+=at(60,30+Math.sin(k*22)*k*1.8,path('M0 -20C17 -20 25 21 0 21S-17 -20 0 -20Z','#f1bf85','#a76732',1.6)+
        line('M-7 -6Q-5 -13 -1 -14','#fff8ce',3),1,-18+Math.sin(k*25)*9);
    }else if(names.includes('めん'))art+=noodles(k);
    else art+=soupPieces(names.filter(x=>!LIQUIDS.includes(x)),k);
    return art+oval(60,32,49,25,liquid,'opacity=".12"')+
      line('M20 26Q25 19 33 18M89 47L97 41','#fff5d0',1.7)+
      times(15,i=>{
        const a=i*2.4, r=unit(k*3)*(.4+((k*5+i*.18)%1))*1.85;
        return oval(60+Math.cos(a)*42,32+Math.sin(a)*19,r,r*.76,'#fff9','stroke="white" stroke-width="'+k+'"');
      });
  }
  function pot(contents) {
    return potShell+'<g transform="translate(145 105) scale(1.98 1.91) translate(-60 -32)"><g id="hf">'+contents+'</g></g>';
  }
  function soupBowl(color) {
    return oval(60,80,26,6,'#bd8b6c','opacity=".28"')+
      path('M40 68V80Q60 88 80 80V68','#b63423','#6b2f20',2.4)+
      path('M10 34Q11 76 60 78Q109 76 110 34','#d9482d','#6b2f20',2.6)+
      line('M21 55Q25 62 36 66','#ffb980',3.2)+
      oval(60,34,50,26,'#fff6dc','stroke="#662e20" stroke-width="2.2"')+
      oval(60,34,46,22,color,'stroke="#a44826" stroke-width="1.6"');
  }
  function ramenToppings(used) {
    return (used.has('チャーシュー')?at(39,36,oval(0,0,16,12,'#ffa880','stroke="#913717" stroke-width="1.6"')+
        line('M-11 5C-20 -9 9 -13 9 -2C9 8 -6 8 -5 1Q-4 -3 0 -1','#c05736',2.4)+line('M-11 -4L-7 -7',milk,2.5),1,-20):'')+
      (used.has('たまご')?at(82,36,oval(0,0,13,11,milk,'stroke="#8b471c" stroke-width="1.5"')+
        oval(1,0,7.4,6,'#ffa619','stroke="#e8860d" stroke-width="1"')+line('M-3 -2L0 -4',milk,1.8),1,-25):'')+
      (used.has('ねぎ')?at(60,22,CUT_PRODUCE['ねぎ'],1.12)+at(65,27,CUT_PRODUCE['ねぎ'],.82,22):'');
  }
  const noodleLayer=group('translate(7 7) scale(.88 .84)',noodles(1));
  function ramen(used,base) {
    return (base||soupBowl('#e9a234')+noodleLayer)+ramenToppings(used);
  }
  function topping(name) {
    const box={'チャーシュー':'18 15 42 42','たまご':'64 18 36 36','ねぎ':'44 9 35 35'}[name];
    return '<svg class="ingredient-art" viewBox="'+box+'">'+ramenToppings(new Set([name]))+'</svg>';
  }
  function curry(added) {
    return plate+path('M50 53Q44 22 77 25Q109 27 104 52Q101 72 62 71Q43 69 50 53Z','#b15a22','#773013',2)+
      [[77,34],[90,48],[64,44],[79,59],[95,38],[62,61]].map(([x,y],i)=>at(x,y,cube(['おにく','にんじん','じゃがいも'][i%3],1),.88,i*38)).join('')+
      (added?path('M59 62Q58 71 45 68Q34 71 30 64Q17 63 20 52Q13 42 24 36Q23 27 36 28Q43 16 53 23Q66 22 62 34Q53 50 59 62',milk,brown,2)+
        group('translate(41 46)',riceGrains(0,48,18,19,0,0)):'');
  }
  function mixture(id,ratio) {
    const mixed=smooth(ratio), dissolve=smooth((ratio-.1)/.85), left=1-dissolve;
    let body='';
    if(id==='misoshiru'||id==='curry') {
      const miso=id==='misoshiru', liquid=colorBetween(miso?'#efcd86':'#ebc47a',miso?'#d3954a':'#a45720',mixed);
      const ingredients=miso?['とうふ','ねぎ']:['にんじん','じゃがいも','たまねぎ','おにく'];
      body=oval(60,60,46,46,liquid)+group('translate(-4 1) scale(1.07 1.85)',soupPieces(ingredients,1,mixed))+
        at(60,60,oval(0,0,12,10,miso?'#b45e1b':'#6b2d15'),left)+
        line('M25 64Q23 40 42 34M82 81Q90 76 94 60','#ffda88',2);
    }else{
      const meat=id==='hamburg';
      body=group('translate(60 60) scale('+(1+left*.04)+' '+(1.21+left*.12)+') translate(-60 -32)',
        meat?patty(0):pancake(0))+
        '<g opacity="'+left+'">'+(meat?
          times(8,i=>at(60+32*Math.cos(i*.78),60+26*Math.sin(i*.78),i%2?CUT_PRODUCE['たまねぎ']:loosePiece('パンこ'),.76,i*61)):
          oval(60,61,36,24,'#fffbf4')+at(83,61,loosePiece('こむぎこ'),1.6))+
        oval(52,50,16,13,'#fffdf0','opacity=".91"')+oval(52,50,9,9,'#ffaf19')+oval(50,47,3,1.8,milk)+'</g>'+
        '<g opacity="'+(Math.sin(Math.PI*ratio)*.8)+'">'+line('M27 56Q41 27 78 44T69 77Q45 83 44 63Q43 50 57 53',meat?'#bb6351':'#e5a547',3)+'</g>';
    }
    return '<svg class="mixture" viewBox="0 0 120 120" aria-hidden="true">'+body+'</svg>';
  }
  return {cuttingBoard,cutFrame,rice,squeeze,seaweed,fry,omelet,stirFry,plate,saucePlate,patty,pancake,
    butter,cakePlate,pot,broth,ramen,topping,soupBowl,noodleLayer,curry,mixture};
})();
