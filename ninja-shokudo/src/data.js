/* 材料：なまえ（みえない くぎりは、せまい ときの おりかえし ばしょ）、しゅるい（L えきたい / S ちょうみりょう / V やさい / M おにく）、切ったときの形 */
const FOOD = {
  kabocha: ['かぼちゃ', 'V', 'cube', '#f29a2e', '#3d6b45'], tamanegi: ['たまねぎ', 'V', 'arc', '#fdf6df', '#cdb98a'], corn: ['コーン', 'V', 'kernel', '#f3b72f'], jagaimo: ['じゃがいも', 'V', 'cube', '#f5e0a2', '#c9985a'],
  broccoli: ['ブロッ​コリー', 'V', 'floret', '#5b9440'], beet: ['ビーツ', 'V', 'cube', '#a8265a', '#6d163c'], ninjin: ['にんじん', 'V', 'coin', '#ee7a2b', '#c9561a'], cabbage: ['キャベツ', 'V', 'leaf', '#bcd57a'],
  tomato: ['トマト', 'V', 'cube', '#e8452f', '#a82a1c'], daikon: ['だいこん', 'V', 'cube', '#fffdf6', '#b9c79a'], tofu: ['とうふ', 'V', 'cube', '#fffdf6', '#cfc6ae'], ichigo: ['いちご', 'V', 'half', '#e2374a'], banana: ['バナナ', 'V', 'coin', '#f8e7ad', '#e0a11c'],
  kome: ['おこめ', 'V', 'grain', '#fffdf6'], negi: ['ねぎ', 'V', 'ring', '#8cc04f'], satsuma: ['さつま​いも', 'V', 'coin', '#f7d676', '#a83a56'], ringo: ['りんご', 'V', 'cube', '#fbeeb8', '#d8332e'], kinoko: ['きのこ', 'V', 'slice', '#f3e3c3', '#a9693a'], mikan: ['みかん', 'V', 'half', '#f39a2b'],
  bacon: ['ベーコン', 'M', 'strip', '#d4574a'], hikiniku: ['ひきにく', 'M', 'crumb', '#a8554a'], sausage: ['ウインナー', 'M', 'coin', '#e08058', '#a8452a'], tori: ['とりにく', 'M', 'cube', '#f3b8a2', '#d99a6c'], buta: ['ぶたにく', 'M', 'strip', '#ee9f98'],
  mizu: ['みず', 'L', '', '#b5dbe8'], gyunyu: ['ぎゅう​にゅう', 'L', '', '#fffaf0'], tomatoj: ['トマト ジュース', 'L', '', '#df452f'],
  butter: ['バター', 'S', '', '#fbe08a'], consomme: ['コンソメ', 'S', '', '#e3b46a'], miso: ['みそ', 'S', '', '#b9793f'], curry: ['カレーこ', 'S', '', '#d99a1f'], sato: ['さとう', 'S', '', '#fffdf6'], shoyu: ['しょうゆ', 'S', '', '#8a5530'], cocoa: ['ココア', 'S', '', '#7a4a2c'],
  cream: ['クリーム', 'T'], parsley: ['パセリ', 'T'], konachi: ['こな​チーズ', 'T'], cheese: ['スライス​チーズ', 'T'], tamago: ['たまご', 'T'], konegi: ['きざみねぎ', 'T'], shinamon: ['シナモン', 'T'], mochi: ['おもち', 'T'],
};
const KIND = { L: 'えきたい', S: 'ちょうみりょう', V: 'やさい', M: 'おにく' };
/* スープメーカーの 4つの モード。大きさは 切る ときの めやす */
const MODE = {
  P: { n: 'ポタージュ', d: 'とろとろ なめらか', min: 40, size: 'ちいさく', c: '#e8932c' },
  S: { n: 'スープ・ソース', d: 'すこし つぶつぶ', min: 35, size: 'ちいさく', c: '#d8452f' },
  N: { n: '煮込み', yomi: 'にこみ', d: 'ごろごろ のこる', min: 50, size: 'ごろごろ', c: '#5b8a3c' },
  J: { n: 'ジュース', d: 'つめたい まま まぜる', min: 3, size: 'ちいさく', c: '#3f78b0' },
};
/* top：t は swirl（なぞる）/ shake（ふる）/ place（おく） */
const DISH = [
  { id: 'ichigo', n: 'いちご ミルク', m: 'J', l: 'gyunyu', ml: 300, s: 'sato', v: ['ichigo'], cut: ['ichigo'], c: '#f3a3ac', b: 'glass', deco: 'ichigo', yen: 180, day: 1, say: 'ピンクで あまーい の！' },
  { id: 'kabocha', n: 'かぼちゃの ポタージュ', m: 'P', l: 'gyunyu', ml: 300, s: 'consomme', v: ['kabocha', 'tamanegi'], cut: ['kabocha', 'tamanegi'], c: '#efab3c', b: 'wan', w: 0, top: { t: 'swirl', k: 'cream', c: '#fffaf0' }, yen: 240, day: 1, say: 'きいろくて とろとろ！' },
  { id: 'corn', n: 'コーン ポタージュ', m: 'P', l: 'gyunyu', ml: 300, s: 'butter', v: ['corn', 'jagaimo'], cut: ['jagaimo'], c: '#f6d468', b: 'wan', w: 1, top: { t: 'shake', k: 'parsley', c: '#5c8c3a' }, yen: 220, day: 1, say: 'コーンの つぶつぶが すき！' },
  { id: 'minestrone', n: 'ミネストローネ', m: 'S', l: 'tomatoj', ml: 310, s: 'consomme', v: ['ninjin', 'cabbage', 'jagaimo'], cut: ['cabbage', 'ninjin'], c: '#d9502f', b: 'wan', w: 2, bits: ['ninjin', 'cabbage', 'jagaimo', 'ninjin', 'cabbage'], top: { t: 'shake', k: 'konachi', c: '#fff0b8' }, yen: 280, day: 2, say: 'やさいが いっぱいの あかい スープ！' },
  { id: 'creamstew', n: 'クリーム シチュー', m: 'N', l: 'gyunyu', ml: 300, s: 'butter', v: ['jagaimo', 'ninjin'], mt: 'tori', cut: ['jagaimo', 'ninjin'], c: '#f7ecd0', b: 'wan', w: 3, bits: ['jagaimo', 'ninjin', 'tori', 'jagaimo', 'ninjin', 'tori'], top: { t: 'place', k: 'broccoli', n: 3 }, yen: 340, day: 3, say: 'ごろごろで あったかい の！' },
  { id: 'tonjiru', n: 'とんじる', m: 'N', l: 'mizu', ml: 320, s: 'miso', v: ['daikon', 'ninjin'], mt: 'buta', cut: ['daikon', 'ninjin'], c: '#c99a5c', b: 'wan', w: 4, bits: ['daikon', 'ninjin', 'buta', 'daikon', 'ninjin', 'buta'], top: { t: 'shake', k: 'konegi', c: '#7db343' }, yen: 300, day: 3, say: 'おみその においが する やつ！' },
  { id: 'cocoabanana', n: 'バナナ ココア ミルク', m: 'J', l: 'gyunyu', ml: 300, s: 'cocoa', v: ['banana'], cut: ['banana'], c: '#ab7a54', b: 'glass', deco: 'banana', yen: 200, day: 4, say: 'ちゃいろくて あまい の！' },
  { id: 'meatsauce', n: 'ミート ソース', m: 'S', l: 'tomatoj', ml: 300, s: 'consomme', v: ['tamanegi', 'ninjin'], mt: 'hikiniku', cut: ['tamanegi', 'ninjin'], c: '#b8452c', b: 'pasta', bits: ['hikiniku', 'ninjin', 'hikiniku', 'hikiniku', 'ninjin', 'hikiniku'], top: { t: 'shake', k: 'konachi', c: '#fff0b8' }, yen: 380, day: 5, say: 'めんに かける あかい ソース！' },
  { id: 'beet', n: 'ビーツの ピンク ポタージュ', m: 'P', l: 'gyunyu', ml: 310, s: 'consomme', v: ['beet', 'jagaimo'], cut: ['beet', 'jagaimo'], c: '#d95f94', b: 'wan', w: 3, top: { t: 'swirl', k: 'cream', c: '#fffaf0' }, yen: 320, day: 6, say: 'まほうみたいな ピンク！' },
  { id: 'porkcurry', n: 'ポーク カレー', m: 'N', l: 'mizu', ml: 300, s: 'curry', v: ['jagaimo', 'ninjin'], mt: 'buta', cut: ['jagaimo', 'ninjin'], c: '#b0732c', b: 'rice', bits: ['jagaimo', 'ninjin', 'buta', 'jagaimo', 'ninjin'], yen: 380, day: 7, say: 'ごはんに かける ちゃいろ！' },
  { id: 'tomatotamago', n: 'トマトと たまごの スープ', m: 'S', l: 'mizu', ml: 350, s: 'shoyu', v: ['tomato', 'negi'], cut: ['tomato'], c: '#e79a62', b: 'wan', w: 1, bits: ['tomato', 'negi', 'tomato', 'negi', 'tomato'], top: { t: 'swirl', k: 'tamago', c: '#ffe07a' }, yen: 280, day: 8, say: 'ふわふわ たまごの！' },
  { id: 'broccoli', n: 'ブロッコリーの ポタージュ', m: 'P', l: 'gyunyu', ml: 310, s: 'butter', v: ['broccoli', 'jagaimo'], cut: ['broccoli', 'jagaimo'], c: '#97b858', b: 'wan', w: 0, top: { t: 'shake', k: 'konachi', c: '#fff0b8' }, yen: 260, day: 9, say: 'みどりの とろとろ！' },
  { id: 'tomatocheese', n: 'ウインナーの トマトチーズ パスタ', m: 'S', l: 'mizu', ml: 300, s: 'consomme', v: ['tomato', 'tamanegi'], mt: 'sausage', cut: ['tamanegi', 'sausage'], c: '#d65c3e', b: 'pasta', bits: ['sausage', 'sausage', 'tomato', 'sausage', 'sausage'], top: { t: 'place', k: 'cheese', n: 3 }, yen: 420, day: 10, say: 'チーズが とろーり する めん！' },
  { id: 'potaufeu', n: 'ポトフ', m: 'N', l: 'mizu', ml: 320, s: 'consomme', v: ['jagaimo', 'cabbage', 'ninjin'], mt: 'sausage', cut: ['jagaimo', 'cabbage'], c: '#e6c67c', b: 'wan', w: 2, bits: ['jagaimo', 'cabbage', 'sausage', 'ninjin', 'jagaimo', 'sausage', 'cabbage'], top: { t: 'shake', k: 'parsley', c: '#5c8c3a' }, yen: 340, day: 11, say: 'ウインナーと おおきい やさい！' },
  { id: 'zosui', n: 'とりと たまごの ぞうすい', m: 'S', l: 'mizu', ml: 440, s: 'shoyu', v: ['kome', 'negi'], mt: 'tori', cut: ['negi', 'tori'], c: '#f3e3b4', b: 'wan', w: 4, bits: ['kome', 'kome', 'negi', 'kome', 'tori', 'kome', 'kome', 'negi', 'kome'], top: { t: 'swirl', k: 'tamago', c: '#ffd95e' }, yen: 300, day: 12, say: 'おなかに やさしい ごはん！' },
  { id: 'satsumaringo', n: 'さつまいもと りんごの ポタージュ', m: 'P', l: 'gyunyu', ml: 310, s: 'butter', v: ['satsuma', 'ringo'], cut: ['satsuma', 'ringo'], c: '#ecc873', b: 'wan', w: 1, top: { t: 'shake', k: 'shinamon', c: '#8a5530' }, yen: 300, day: 13, say: 'おいもと くだものの！' },
  { id: 'mabo', n: 'マーボーどうふ ふう', m: 'N', l: 'mizu', ml: 310, s: 'miso', v: ['tofu', 'negi'], mt: 'hikiniku', cut: ['tofu', 'negi'], c: '#b5542a', b: 'rice', bits: ['tofu', 'hikiniku', 'tofu', 'hikiniku', 'tofu', 'hikiniku'], top: { t: 'shake', k: 'konegi', c: '#7db343' }, yen: 380, day: 14, say: 'しろい しかくが はいってる の！' },
  { id: 'misoramen', n: 'みそバター コーン ラーメン', m: 'S', l: 'mizu', ml: 360, s: 'miso', v: ['corn', 'negi'], mt: 'hikiniku', cut: ['negi'], c: '#c9924c', b: 'ramen', bits: ['corn', 'corn', 'hikiniku', 'corn', 'negi', 'hikiniku', 'corn', 'corn'], top: { t: 'place', k: 'butter', n: 1 }, yen: 450, day: 15, say: 'バターが とける めん！' },
  { id: 'mixjuice', n: 'ミックス ジュース', m: 'J', l: 'gyunyu', ml: 300, s: 'sato', v: ['banana', 'mikan'], cut: ['banana', 'mikan'], c: '#f8d586', b: 'glass', deco: 'mikan', yen: 240, day: 16, say: 'くだもの いろいろ ジュース！' },
  { id: 'currymilk', n: 'カレー ミルクスープ', m: 'S', l: 'gyunyu', ml: 300, s: 'curry', v: ['jagaimo', 'ninjin'], mt: 'sausage', cut: ['jagaimo', 'sausage'], c: '#e8b95a', b: 'wan', w: 3, bits: ['jagaimo', 'ninjin', 'sausage', 'jagaimo', 'sausage', 'ninjin'], top: { t: 'shake', k: 'parsley', c: '#5c8c3a' }, yen: 320, day: 17, say: 'まろやかな きいろ！' },
  { id: 'onioncheese', n: 'たまねぎと チーズの ポタージュ', m: 'P', l: 'gyunyu', ml: 310, s: 'consomme', v: ['tamanegi', 'jagaimo'], cut: ['tamanegi', 'jagaimo'], c: '#f3dfa4', b: 'wan', w: 2, top: { t: 'place', k: 'cheese', n: 2 }, yen: 300, day: 18, say: 'あまい たまねぎの！' },
  { id: 'chickenmush', n: 'とりと きのこの クリームに', m: 'N', l: 'gyunyu', ml: 300, s: 'butter', v: ['kinoko', 'tamanegi'], mt: 'tori', cut: ['kinoko', 'tori'], c: '#efe1c0', b: 'wan', w: 4, bits: ['kinoko', 'tori', 'kinoko', 'tori', 'kinoko', 'tori'], top: { t: 'shake', k: 'parsley', c: '#5c8c3a' }, yen: 380, day: 19, say: 'もりの かおりが する の！' },
  /* おしょうがつ げんてい（12/28〜1/7）。レシピ帖には ない、この ゲームだけの 一品 */
  { id: 'zoni', n: 'おぞうに', m: 'N', l: 'mizu', ml: 320, s: 'shoyu', v: ['daikon', 'ninjin'], mt: 'tori', cut: ['daikon', 'ninjin'], c: '#ecd9a6', b: 'wan', w: 5, bits: ['daikon', 'ninjin', 'tori', 'daikon', 'ninjin', 'tori'], top: { t: 'place', k: 'mochi', n: 2 }, yen: 420, day: 1, season: [1228, 107], say: 'おしょうがつの おもちの！' },
];
const DID = Object.fromEntries(DISH.map(d => [d.id, d]));
/* じょうれんさん。like：すきな りょうり、story：なかよく なると きける はなし */
const FOLK = [
  { id: 'pyon', n: 'ぴょんた', w: 'かけっこが とくいな うさぎ', like: ['minestrone', 'creamstew', 'tonjiru'], rank: 0, hi: ['はやく はやく！', 'はしって きたよ！'], yum: 'ぴょーん！ おいしい！', gift: 'hachimaki', story: ['じつは ぼく、にんじんが にがてだったんだ。', 'ここの スープで すきに なったんだよ！', 'こんどの うんどうかい、いちばんに なれたよ。スープの おかげ！', 'となりの むらまで はしって、この みせの はなしを してきたよ！', 'これ、いちばんに なったときの はちまき。きみに あげる！'] },
  { id: 'ponkichi', n: 'ぽんきち', w: 'たべるのが だいすきな たぬき', like: ['tonjiru', 'satsumaringo', 'porkcurry'], rank: 0, hi: ['おなか ぺこぺこ〜', 'いい におい！'], yum: 'ぽんぽこぽん！ おかわり！', gift: 'taiko', story: ['おれ、はらつづみの せんせい なんだ。', 'まんぷくの ときが いちばん いい おとが でるのさ。', 'まつりの ひ、おみせの まえで たたいて やるよ！', 'でしが できたんだ。こだぬきが 3びき！', 'おれの たいこ、うけとって くれ。おみせに にあうぞ！'] },
  { id: 'mike', n: 'みけ', w: 'ねこじたの かんばんむすめ', like: ['ichigo', 'cocoabanana', 'mixjuice'], rank: 0, hi: ['あつあつは にがてニャ', 'ひんやり したのが いいニャ'], yum: 'ごろごろ… しあわせニャ', gift: 'suzu', story: ['となりの ちゃやで はたらいてるニャ。', 'あつい おちゃが のめないのは ないしょニャ。', 'ふーふー すれば のめるように なったニャ！ みてニャ！', 'きょうは おちゃを 3ばいも のんだニャ！', 'くびの すず、おそろいを つくったニャ。ひとつ あげるニャ！'] },
  { id: 'kero', n: 'けろべえ', w: 'あめが すきな かえる', like: ['broccoli', 'potaufeu', 'onioncheese'], rank: 0, hi: ['きょうは あめかな', 'みどりの もの、あるかい'], yum: 'けろけろ！ うまい！', gift: 'kasa', story: ['わしは てんきを あてるのが しごとじゃ。', 'スープの ゆげが まっすぐ のぼる ひは、はれるんじゃよ。', 'あした？ …にじが でるぞ。そらを みてごらん。', 'にじは みたか？ あれは わしからの おれいじゃ。', 'あめの ひも たのしく なる かさじゃ。もって おゆき。'] },
  { id: 'konko', n: 'こんこ', w: 'おしゃれな きつね', like: ['beet', 'kabocha', 'tomatotamago'], rank: 1, hi: ['きれいな いろの、くださいな', 'もりつけも だいじよ？'], yum: 'まあ すてき！ おいしいわ', gift: 'omen', story: ['ばけるのが とくいなの。だれに ばけてたか わかる？', 'このまえ きた おばあさん、あれ わたしよ。', 'でも ここでは、ほんとうの すがたが いちばん おちつくの。', 'こんどは スープに ばけて みようかしら。ふふ、たべないでね。', 'おきにいりの おめんよ。つけたら あなたも ばけられるかも？'] },
  { id: 'chuta', n: 'ちゅうた', w: 'チーズに めが ない ねずみ', like: ['tomatocheese', 'onioncheese', 'meatsauce'], rank: 1, hi: ['チーズ のってる？', 'ちっちゃい おさらで いいよ'], yum: 'ちゅー！ とろけるー！', gift: 'chizu', story: ['おとうとが 9ひき いるんだ。', 'いつか みんなを つれて きたいなあ。', 'きょうは おみやげ、ありがとう。みんな おおよろこび！', 'みんなで きたよ！ ほら、せきの したに 9ひき！', 'みんなで つくった チーズの おきもの！ たべられないよ！'] },
  { id: 'kuma', n: 'くまごろう', w: 'やさしい きこりの くま', like: ['creamstew', 'chickenmush', 'potaufeu'], rank: 2, hi: ['しごとの あとは これだな', 'おおもりで たのむ'], yum: 'うおお！ ちからが わく！', gift: 'kibori', story: ['この みせの カウンターは、おれが きった きなんだ。', 'ふゆに ねむらないのは、ここの シチューの せいだぞ。', 'らいねんは さくらの きを うえに くるよ。', 'うえたぞ、さくら。まいあさ みずを やって くれよな。', 'ひまな ときに ほった くまだ。おれに にてるだろ？'] },
  { id: 'samurai', n: 'だいはちろう', w: 'だいこんを せおった おさむらい', like: ['tonjiru', 'mabo', 'misoramen'], rank: 2, hi: ['たのもう！', 'はらが へっては いくさは できぬ'], yum: 'あっぱれ！ みごとな あじ！', gift: 'ippon', story: ['これは かたなでは ござらん。だいこんで ござる。', 'たたかいを やめて、はたけを はじめたので ござる。', 'だいこんは にると あまい。ひとも おなじで ござるな。', 'むかしの なかまも、いまでは みんな はたけで ござる。', 'わが はたけ いちばんの だいこん。そなたに たくす！'] },
  { id: 'hou', n: 'ほうじい', w: 'ものしりな ふくろう', like: ['zosui', 'kabocha', 'chickenmush'], rank: 3, hi: ['ほっほう、よい よるじゃ', 'からだに やさしいものを'], yum: 'ほう！ しみわたるのう', gift: 'makimono', story: ['むかし、この さとにも おおきな しょくどうが あってのう。', 'みせの なは「ニンジャ食堂」。そなたの おじいさんの みせじゃ。', 'あの あじが、もどって きた。わしは うれしいぞい。', 'おじいさんも さいしょは よく しっぱい して おったわい。ほっほう。', 'おじいさんの まきものじゃ。わしが ずっと あずかって いた。'] },
  { id: 'hime', n: 'あかりひめ', w: 'おしのびで くる おひめさま', like: ['beet', 'ichigo', 'corn'], rank: 4, hi: ['しーっ、ないしょで きたの', 'おしろの ごはんは つめたくて…'], yum: 'あったかい… なみだが でそう', gift: 'ougi', story: ['おしろでは、どくみの あいだに さめて しまうの。', 'あったかい ごはんって、こんなに おいしいのね。', 'おとうさまに おねがいして、この みちに ちょうちんを つけたのよ。', 'おとうさまも こっそり きたのよ。ひげの おじさん、いなかった？', 'わたくしの おうぎを あげる。ともだちの しるしよ。'] },
];
/* なかよしが あがる てんすう */
const HEART = [3, 8, 15, 24, 36];
const FID = Object.fromEntries(FOLK.map(f => [f.id, f]));
/* にんじゃの くらい。star：あつめた ほしの かず */
const RANK = [
  { n: 'みならい', star: 0 }, { n: 'げにん', star: 15, get: 'じゅつ「ぶんしん」' }, { n: 'ちゅうにん', star: 45, get: 'じゅつ「はやぎり」' }, { n: 'じょうにん', star: 90, get: 'じゅつ「ときとめ」' }, { n: 'おかしら', star: 150, get: 'じゅつが 1にちに 2かい' }, { n: 'でんせつの しのび', star: 240, get: 'じゅつが 1にちに 3かい' },
];
const JUTSU = {
  bunshin: { n: 'ぶんしん', rank: 1, d: 'ざいりょうを ぜんぶ えらんで くれる', at: ['pick'] },
  hayagiri: { n: 'はやぎり', rank: 2, d: 'ざいりょうを いっしゅんで きれいに きる', at: ['cut'] },
  tokitome: { n: 'ときとめ', rank: 3, d: 'おきゃくさんが ずっと まってくれる', at: ['pick', 'cut', 'pot', 'mode', 'pour', 'top'] },
};
/* どうぐ（3だんかい）と、かざり */
const TOOL = {
  hocho: { n: 'よく きれる ほうちょう', d: 'すくない かいすうで きれる', yen: [500, 1200, 2600], art: 'hocho' },
  otama: { n: 'ぴたり おたま', d: 'そそぐときの みどりが ひろがる', yen: [500, 1200, 2600], art: 'otama' },
  zabuton: { n: 'ふかふか ざぶとん', d: 'おきゃくさんが ゆっくり まってくれる', yen: [400, 1000, 2200], art: 'zabuton' },
  seki: { n: 'おきゃくさんの せき', d: '1にちに くる おきゃくさんが ふえる', yen: [800, 2400, 5000], art: 'seki' },
};
const DECO = {
  noren: { n: 'のれん', a: [['ai', 'あいいろ', 0], ['shu', 'しゅいろ', 600], ['ichimatsu', 'いちまつ', 1200], ['asanoha', 'あさのは', 2000], ['sakura', 'さくら', 3000]] },
  niwa: { n: 'まどの けしき', a: [['yoru', 'まんまる おつきさま', 0], ['take', 'たけの はやし', 1000], ['hotaru', 'ほたるの かわ', 2200], ['momiji', 'もみじの やま', 3200], ['yuki', 'ゆきの よる', 4200], ['hanabi', 'はなび', 6000]] },
  chochin: { n: 'ちょうちん', a: [['aka', 'あか', 0], ['ki', 'きいろ', 500], ['neko', 'ねこの かお', 1500], ['kingyo', 'きんぎょ', 2600]] },
  oki: { n: 'たなの かざり', multi: 1, a: [['daruma', 'だるま', 700], ['neko', 'まねきねこ', 1500], ['kazaguruma', 'かざぐるま', 900], ['kokeshi', 'こけし', 1300], ['bonsai', 'ぼんさい', 2400], ['kinshachi', 'きんの しゃちほこ', 8000],
    /* おくりもの（なかよし 5で もらえる。かう ことは できない） */
    ['hachimaki', 'いちばんの はちまき', -1], ['taiko', 'ぽんきちの たいこ', -1], ['suzu', 'おそろいの すず', -1], ['kasa', 'にじの かさ', -1], ['omen', 'きつねの おめん', -1], ['chizu', 'チーズの おきもの', -1], ['kibori', 'きぼりの くま', -1], ['ippon', 'いちばんの だいこん', -1], ['makimono', 'おじいさんの まきもの', -1], ['ougi', 'ひめの おうぎ', -1]] },
};
/* はんこ（できたことの きろく） */
const STAMP = [
  ['first', 'はじめての おきゃくさん', s => s.served >= 1], ['serve30', '30にんに おだし', s => s.served >= 30], ['serve100', '100にんに おだし', s => s.served >= 100], ['perfect1', 'ほし3つを とる', s => s.three >= 1], ['perfect10', 'ほし3つを 10かい', s => s.three >= 10], ['perfect50', 'ほし3つを 50かい', s => s.three >= 50],
  ['allday', '1にち ぜんぶ ほし3つ', s => s.allday >= 1], ['dish10', '10しゅるい つくる', s => Object.keys(s.book).filter(k => DID[k]).length >= 10], ['dish20', '20しゅるい つくる', s => Object.keys(s.book).filter(k => DID[k]).length >= 20], ['modes', '4つの モードを つかう', s => ['P', 'S', 'N', 'J'].every(m => Object.keys(s.book).some(k => DID[k]?.m === m))],
  ['shoo20', 'つまみぐいを 20かい ふせぐ', s => s.shoo >= 20], ['shoo100', 'つまみぐいを 100かい ふせぐ', s => s.shoo >= 100], ['like10', 'すきな りょうりを 10かい', s => s.liked >= 10], ['friend1', 'だれかと なかよし 3', s => Object.values(s.folk).some(v => v >= HEART[2])], ['friend5', '5にんと なかよし 3', s => Object.values(s.folk).filter(v => v >= HEART[2]).length >= 5],
  ['gift1', 'おくりものを もらう', s => Object.values(s.folk).some(v => v >= HEART[4])], ['gift10', 'ぜんいんから おくりもの', s => FOLK.every(f => (s.folk[f.id] || 0) >= HEART[4])], ['gold1', 'ふつうモードで きんの わく', s => Object.values(s.book).some(b => b.max >= 97)], ['gold10', 'きんの わくを 10こ', s => Object.values(s.book).filter(b => b.max >= 97).length >= 10],
  ['tool', 'どうぐを ひとつ さいごまで', s => Object.values(s.tool).some(v => v >= 3)], ['deco3', 'かざりを 3つ', s => s.own.length >= 3], ['deco12', 'かざりを 12こ', s => s.own.length >= 12], ['idea', 'ひらめき なべで つくる', s => s.idea.length >= 1], ['day7', '7にち おみせを あける', s => s.day > 7], ['day30', '30にち おみせを あける', s => s.day > 30], ['zoni', 'おぞうにを つくる', s => !!s.book.zoni],
];
