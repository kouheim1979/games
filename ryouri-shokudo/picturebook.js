// 絵本の絵。料理、仕込み、食材、お客さん、道具をそれぞれ1枚の画像にまとめて配信する。
window.ShokudoArt = (() => {
  'use strict';
  const root = 'assets/picturebook/';
  const sheets = {
    menu: [4, 3, 120, 90], prep: [3, 2, 120, 90],
    pantry: [8, 5, 100, 100], guests: [4, 3, 100, 100], tools: [4, 4, 100, 100]
  };
  const menu = [
    'onigiri','medamayaki','misoshiru','pancake',
    'omurice','hamburg','curry','ramen',
    'toast','toast_strawberry','toast_blueberry','riceOnly'
  ];
  const pantry = [
    'しょくパン','いちごジャム','ブルーベリージャム','ごはん','しお','のり','たまご','あぶら',
    'しょうゆ','とうふ','ねぎ','みそ','だし','たまねぎ','ケチャップ','じゃがいも',
    'にんじん','おにく','カレールウ','ひきにく','パンこ','こむぎこ','ぎゅうにゅう','バター',
    'めん','スープ','チャーシュー','シロップ','いちご','バナナ','ぶどう','ピーマン',
    'きのこ','チーズ','ブロッコリー','りんご','とうもろこし','ソース','しおコショウ'
  ];
  // SVGの内側に小さい表示領域を切る。背景だけを差し替え、タッチ座標はそのまま使う。
  function tile(sheet, n, x=0, y=0, w=120, h=90, css='') {
    if (n < 0) return '';
    const [cols, rows, cw, ch] = sheets[sheet];
    const box = [n % cols * cw, Math.floor(n / cols) * ch, cw, ch].join(' ');
    const attr = css ? 'class="'+css+'"' : 'x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" preserveAspectRatio="none"';
    return '<svg '+attr+' overflow="hidden" viewBox="'+box+'" aria-hidden="true" pointer-events="none">'+
      '<image href="'+root+sheet+'.webp" width="'+cols*cw+'" height="'+rows*ch+'" preserveAspectRatio="none"/></svg>';
  }
  function material(name) {
    return tile('pantry',pantry.indexOf(name),0,0,0,0,'ingredient-art illust-img');
  }
  function guest(index) {
    return tile('guests',index,0,0,0,0,'guest-portrait');
  }
  const plate = id => tile('menu',menu.indexOf(id));
  const soy = '<path d="M68 53Q69 51 74 52Q82 43 90 50C97 56 86 63 78 61Q67 61 68 53Z" fill="#653013" opacity=".92"/>'+
    '<path d="M78 52Q84 49 87 52" stroke="#ffdaa1" stroke-width="1.4" stroke-linecap="round" fill="none"/><circle cx="63" cy="57" r="2" fill="#863d1b"/>';
  const sauce = '<path d="M29 42Q37 31 57 35T89 38Q99 49 74 52T41 53Q26 52 29 42Z" fill="#501e0d" opacity=".92"/>'+
    '<path d="M36 41Q44 35 59 39T82 41M78 47L84 46" stroke="#c57c3b" stroke-width="2" stroke-linecap="round" fill="none"/>';
  const wave = 'M28 46Q35 27 43 43T58 42T73 42T89 40';
  const ketchup = '<g fill="none" stroke-linecap="round"><path d="'+wave+'" stroke="#ad1c09" stroke-width="5.6"/>'+
    '<path d="'+wave+'" transform="translate(0 -1)" stroke="#ed3220" stroke-width="4.5"/>'+
    '<path d="'+wave+'" transform="translate(-.5 -2)" stroke="#ff9582" stroke-width="1"/></g>';

  function dish(id, bare=false) {
    if (id === 'medamayaki_shio') return plate('medamayaki') + (bare ? '' : grainsSVG(59,44,34,18,true,38,.4));
    if (id === 'medamayaki') return plate(id) + (bare ? '' : soy);
    // 絵の上の空きとソースの楕円を合わせる。提供時も同じ位置を使う。
    if (id === 'omurice' || id === 'hamburg') {
      const top = id === 'omurice' ? ketchup : sauce;
      return tile('menu',menu.indexOf(id),0,4,120,87) + (bare ? '' : top);
    }
    return plate(id);
  }
  // 調味料はかける前には描かない。判定と時間はゲーム本体に任せる。
  function seasoning(id, art) {
    switch (id) {
      case 'medamayaki': case 'medamayaki_shio': return {...art,under:plate('medamayaki')};
      default: return art;
    }
  }
  const toast = () => tile('prep',2,-14,11,268,172);
  return {material,guest,dish,seasoning,toast};
})();
