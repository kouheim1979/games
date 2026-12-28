/* ───────── 食材 ─────────
   キー|名前|種類|1単位のかさ(ml)|色|売り場|1個の重さと数え方|印|別名
   種類 L:液体(ml)  V:野菜果物 M:肉魚 D:豆腐など G:米豆 F:バター(g)  S:調味料(小さじ)
   印   p:傷みやすい  r:生の肉  k:常備品あつかい  f:なめらかなもの（断面図に粒を描かない）  n:調味料でも、家にある材料として選べるもの */
const FOOD={};
`mizu|水|L|1|#bfe1ee|||k
gyunyu|牛乳|L|1|#fffcf1|dairy||p|ミルク
tonyu|調製豆乳|L|1|#f6ebd0|dairy||p|とうにゅう
tomatoj|トマトジュース|L|1|#d9452f|dry
coco|ココナッツミルク|L|1|#f7f3e8|dry||p
orangej|オレンジジュース|L|1|#f6a52a|dry
asarij|あさり缶の汁|L|1|#d9d2b4|||pk
shio|塩|S|2|#ffffff|spice
satou|砂糖|S|2|#fff6e6|spice
consomme|顆粒コンソメ|S|2|#d9a441|spice
torigara|鶏ガラスープの素|S|2|#e0b860|spice
dashi|和風だしの素|S|2|#c99a5b|spice
shoyu|しょうゆ|S|5|#4a2412|spice
miso|みそ|S|5|#b9783f|spice
shiromiso|白みそ|S|5|#ebd7a6|spice
ketchup|ケチャップ|S|5|#c92f1e|spice
sauce|中濃ソース|S|5|#4b2a1c|spice
curry|カレー粉|S|2|#d69a1f|spice
greenpaste|グリーンカレーペースト|S|5|#7e9a3c|spice
nampla|ナンプラー|S|5|#a8632a|spice
kochujang|コチュジャン|S|5|#a32a1c|spice
nerigoma|白ねりごま|S|5|#d9be8c|spice
komugi|薄力粉|S|2|#fbf6ea|spice
katakuri|片栗粉|S|6|#ffffff|spice
kinako|きなこ|S|2|#d9b26a|spice
hachimitsu|はちみつ|S|5|#e9a928|spice
lemon|レモン汁|S|5|#f5e663|spice
oliveoil|オリーブオイル|S|5|#c9be3f|spice
gomaabura|ごま油|S|5|#c98a2e|spice
butter|バター|F|1.05|#ffe27a|dairy
kabocha|かぼちゃ|V|1|#f0a22f|veg|1200個||南瓜 パンプキン
corn|ホールコーン缶|V|1|#ffd84a|dry|120缶|p|とうもろこし
creamcorn|クリームコーン缶|V|.95|#f8d766|dry|180缶|p|とうもろこし
jagaimo|じゃがいも|V|.93|#efd592|veg|130個||ポテト
satsumaimo|さつまいも|V|.95|#efc765|veg|240本||さつま芋
tamanegi|玉ねぎ|V|1.03|#f5edd3|veg|200個||たまねぎ オニオン
naganegi|長ねぎ|V|1.2|#dce8be|veg|100本||ながねぎ ネギ
ninjin|にんじん|V|.97|#ef8230|veg|150本||人参
broccoli|ブロッコリー|V|1.25|#6fa24a|veg|250株
shimeji|しめじ|V|1.25|#cbb595|veg|100パック||きのこ
mushroom|マッシュルーム|V|1.25|#eadcc6|veg|100パック||きのこ
shiitake|しいたけ|V|1.25|#9c7a58|veg|15枚||きのこ 椎茸
gobo|ごぼう|V|1|#cdb78f|veg|160本||牛蒡
paprika|赤パプリカ|V|1.1|#e0402a|veg|130個
beet|ビーツ（水煮）|V|.97|#b32a5e|dry||p
kabu|かぶ|V|1|#fbf8ee|veg|90個||蕪
edamame|枝豆（むき身）|V|1|#9cc552|veg||p|えだまめ
cabbage|キャベツ|V|1.5|#cfe09a|veg|50枚
hakusai|白菜|V|1.3|#eff3d5|veg|100枚||はくさい
daikon|大根|V|1|#fbfbf3|veg|||だいこん
satoimo|里芋|V|.95|#eadfcb|veg|50個||さといも
nasu|なす|V|1.3|#6b4a8e|veg|70本||茄子
tomato|トマト|V|1|#e04a30|veg|150個
shoga|しょうが|V|1|#f0dfa0|veg|15かけ|k|生姜
ninniku|にんにく|V|1|#fbf3df|veg|5かけ|k|大蒜 ガーリック
kimchi|白菜キムチ|V|.95|#d8462c|dairy||p
komatsuna|小松菜|V|1.6|#5e9e45|veg|45株||こまつな
banana|バナナ|V|1|#fff0be|veg|100本
ringo|りんご|V|1.15|#f6ebc5|veg|240個||林檎
ichigo|いちご|V|1.1|#e8455a|veg|15粒||苺
berry|ミックスベリー|V|1.1|#8a2f63|veg|||冷凍 ブルーベリー ラズベリー
mikan|みかん缶|V|1|#f7a534|dry
peach|黄桃缶|V|1|#f9be4c|dry|||もも
tofu|絹ごし豆腐|D|.97|#fffdf6|dairy||p|とうふ
yogurt|ヨーグルト|D|.97|#ffffff|dairy||p
cream|生クリーム|L|1|#fffaf0|dairy||p
redwine|赤ワイン|L|1|#7d2236|dry
tomyumpaste|トムヤムペースト|S|5|#c8502a|spice
togarashi|赤唐辛子（輪切り）|S|2|#b5301c|spice|||とうがらし 鷹の爪
cheese|粉チーズ|S|3|#f5e6a6|dairy||n|パルメザン チーズ
kosho|こしょう|S|2|#4a3b2a|spice|||胡椒 黒こしょう
cauliflower|カリフラワー|V|1.2|#f6efd9|veg|500株
celery|セロリ|V|1.15|#cfe3a6|veg|100本
horenso|ほうれん草|V|1.5|#4f8a3c|veg|200束|p|ほうれんそう
renkon|れんこん|V|1|#f1e4cf|veg|180節||蓮根
moyashi|もやし|V|1.6|#f4efe0|veg|200袋|p
yamaimo|長芋|V|.95|#f8f3e6|veg|||山芋 やまいも ながいも 大和芋
mozuku|もずく|V|1|#5a5030|dairy||p
daizu|蒸し大豆|V|.95|#e6cf9a|dry||p|大豆 水煮大豆
tomatocan|カットトマト缶|V|.98|#d9432f|dry|400缶||トマト缶 ホールトマト カットトマト
tomatopuree|トマトピューレ|V|.95|#c63a26|dry||f|トマトピューレー トマトペースト
katsuobushi|かつお節|V|3|#c9976a|dry|||かつおぶし 鰹節
sakekasu|酒粕|D|.95|#f2e6cc|dry|||さけかす
ebi|むきえび|M|1|#f3b49c|meat||pr|海老 エビ えび
salmon|スモークサーモン|M|1|#f0895c|meat||p
kome|米|G|.7|#fbfaf3|dry|15大さじ||こめ ごはん おかゆ
lentil|赤レンズ豆|G|.75|#e8833c|dry|12大さじ||まめ
bacon|ベーコン|M|1|#e39a8a|meat|18枚|p
asari|あさり水煮缶|M|1|#d8a566|dry||p|貝
aibiki|合いびき肉|M|.95|#c7574a|meat||pr|ひきにく 挽肉
torihiki|鶏ひき肉|M|.95|#edb7a2|meat||pr|とりにく 鶏肉 挽肉 チキン
butahiki|豚ひき肉|M|.95|#e09485|meat||pr|ぶたにく 豚肉 挽肉 ポーク
butakoma|豚こま切れ肉|M|.95|#e3988a|meat||pr|ぶたにく 豚肉 ポーク
torimomo|鶏もも肉|M|.95|#f0bfa6|meat|250枚|pr|とりにく 鶏肉 チキン
gyukoma|牛こま切れ肉|M|.95|#b4473c|meat||pr|ぎゅうにく 牛肉 ビーフ
sausage|ウインナー|M|1|#d0604a|meat|18本|p|ソーセージ ウィンナー
ham|ハム|M|1|#efa79c|meat|15枚|p|ロースハム
tuna|ツナ缶|M|1|#e2c3a0|dry|70缶|p|シーチキン まぐろ
piman|ピーマン|V|1.2|#5d9b3a|veg|30個
mango|冷凍マンゴー|V|1|#f7b531|veg|||まんごー
cocoa|ココアパウダー|S|2.2|#6b4423|dry
tamago|卵|D|.95|#f7d774|dairy|50個|p|たまご 玉子
slicecheese|スライスチーズ|D|1|#ffd766|dairy|18枚|p|とろけるチーズ
pizzacheese|ピザ用チーズ|D|1.5|#ffdf8a|dairy||p|とろけるチーズ シュレッドチーズ
spaghetti|スパゲティ|G|1.3|#f0cf82|dry|||パスタ 麺
chukamen|中華麺|G|1.3|#f3dc8c|dry||p|ラーメン 麺
udon|ゆでうどん|G|1.2|#fbf8ef|dry||p|うどん 麺`.split('\n').forEach(l=>{
  const[k,n,t,v,c,s,pc,fl='',al='']=l.split('|'),w=/^(\d+)(.+)$/.exec(pc||'');
  FOOD[k]={k,n,t,v:+v,c,s:s||'',w:w?+w[1]:0,wu:w?w[2]:'',p:fl.includes('p'),r:fl.includes('r'),staple:!fl.includes('n')&&(fl.includes('k')||t==='S'||t==='F'),flat:fl.includes('f'),al,u:t==='L'?'ml':t==='S'?'tsp':'g'};
});
const BYNAME=Object.fromEntries(Object.values(FOOD).map(f=>[f.n,f]));

