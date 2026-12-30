/* ===== 料理と 材料（中みは 前の版と おなじ） ===== */
const ING_ALL = ['ソース', 'しょくパン', 'いちごジャム', 'ブルーベリージャム', 'ごはん', 'しお', 'のり', 'たまご', 'あぶら', 'しょうゆ', 'とうふ', 'ねぎ', 'みそ', 'だし', 'たまねぎ', 'ケチャップ', 'じゃがいも', 'にんじん', 'おにく', 'カレールウ', 'ひきにく', 'パンこ', 'こむぎこ', 'ぎゅうにゅう', 'バター', 'めん', 'スープ', 'チャーシュー', 'シロップ', 'いちご', 'バナナ', 'ぶどう', 'ピーマン', 'きのこ', 'チーズ', 'ブロッコリー', 'りんご', 'とうもろこし', 'しおコショウ'];
const ING_SET = new Set(ING_ALL);
/* せまい ところで おりかえす ばしょ（みえない くぎり） */
const BREAK = { 'ブルーベリージャム': 'ブルーベリー\u200bジャム', 'いちごジャム': 'いちご\u200bジャム', 'しおコショウ': 'しお\u200bコショウ', 'とうもろこし': 'とうもろ\u200bこし', 'チャーシュー': 'チャー\u200bシュー', 'ブロッコリー': 'ブロッ\u200bコリー', 'ぎゅうにゅう': 'ぎゅう\u200bにゅう', 'カレールウ': 'カレー\u200bルウ', 'ケチャップ': 'ケチャ\u200bップ' };
function addIngredient(x, chip = 'いれる', target = 'plate') { const verb = { 'いれる': 'いれよう', 'のせる': 'のせよう', 'まく': 'まこう', 'ひく': 'ひこう' }[chip]; return { t: 'add', chip, title: x + 'を ' + verb, ingredient: x, target, uses: [x] }; }
const spreadStep = (x, prior = []) => ({ t: 'spread', chip: 'ぬる', title: x + 'を ぬろう', ingredient: x, color: SPREADS[x], prior, uses: ['しょくパン', x] });
const bakeBread = { t: 'heat', chip: 'やく', title: 'しょくパンを やこう', speed: 24, uses: ['しょくパン'] }, fryEgg = { t: 'heat', chip: 'やく', title: 'たまごを やこう', speed: 26, uses: ['たまご'] };
const cutStep = (x, verb, n) => ({ t: 'chop', chip: 'きる', title: x + 'を ' + verb, tool: 'knife', n, uses: [x] });
const RECIPES = [
  { id: 'toast', name: 'トースト', price: 200, unlock: 1, ings: ['しょくパン', 'バター'], steps: [{ t: 'select' }, bakeBread, spreadStep('バター')], opts: [{ opt: 'バター' }, ...['いちごジャム', 'ブルーベリージャム'].map((x, i) => ({ opt: x, art: i ? 'toast_blueberry' : 'toast_strawberry', ings: ['しょくパン', x], steps: [{ t: 'select' }, bakeBread, spreadStep(x)] }))] },
  { id: 'onigiri', name: 'おにぎり', price: 150, unlock: 1, ings: ['ごはん', 'しお', 'のり'], steps: [{ t: 'select' }, { t: 'chop', chip: 'にぎる', title: 'ぎゅっと にぎろう', tool: 'hands', n: 6, uses: ['ごはん'] }, { t: 'shake', chip: 'ふる', title: 'しおを ふろう', shaker: 'しお', uses: ['しお'] }, addIngredient('のり', 'まく')] },
  { id: 'medamayaki', name: 'めだまやき', price: 200, unlock: 1, ings: ['たまご', 'あぶら', 'しょうゆ'], steps: [{ t: 'select' }, addIngredient('あぶら', 'ひく', 'pan'), fryEgg, { t: 'pour', chip: 'かける', title: 'しょうゆを かけよう', color: '#5a2d14', uses: ['しょうゆ'] }],
    /* あじつけは お客さんが えらぶ。opt は 伝票と セリフに でる */
    opts: [{ opt: 'しょうゆ' }, { opt: 'しおコショウ', art: 'medamayaki_shio', ings: ['たまご', 'あぶら', 'しおコショウ'], steps: [{ t: 'select' }, addIngredient('あぶら', 'ひく', 'pan'), fryEgg, { t: 'shake', chip: 'ふる', title: 'しおコショウを ふろう', shaker: 'しおコショウ', uses: ['しおコショウ'] }] }] },
  { id: 'misoshiru', name: 'みそしる', price: 250, unlock: 2, ings: ['とうふ', 'ねぎ', 'みそ', 'だし'], steps: [{ t: 'select' }, cutStep('とうふ', 'きろう', 5), cutStep('ねぎ', 'きざもう', 5), { t: 'heat', chip: 'にる', title: 'だしを にたてよう', pot: true, liquid: '#e8cd93', speed: 24, uses: ['だし'] }, { t: 'stir', chip: 'とかす', title: 'みそを とかそう', turns: 2, uses: ['みそ', 'とうふ', 'ねぎ'] }] },
  { id: 'pancake', name: 'パンケーキ', price: 400, unlock: 3, ings: ['こむぎこ', 'たまご', 'ぎゅうにゅう', 'バター', 'シロップ'], steps: [{ t: 'select' }, { t: 'stir', chip: 'まぜる', title: 'きじを まぜよう', turns: 3, uses: ['こむぎこ', 'たまご', 'ぎゅうにゅう'] }, { t: 'heat', chip: 'やく', title: 'パンケーキを やこう', speed: 24, uses: ['こむぎこ', 'たまご', 'ぎゅうにゅう'] }, addIngredient('バター', 'のせる'), { t: 'pour', chip: 'かける', title: 'シロップを かけよう', color: '#c06a22', uses: ['シロップ'] }] },
  { id: 'omurice', name: 'オムライス', price: 450, unlock: 4, ings: ['たまご', 'ごはん', 'たまねぎ', 'ケチャップ'], steps: [{ t: 'select' }, cutStep('たまねぎ', 'きざもう', 8), { t: 'heat', chip: 'いためる', title: 'ごはんを いためよう', speed: 28, uses: ['ごはん', 'たまねぎ'] }, fryEgg, { t: 'drizzle', chip: 'かける', title: 'ケチャップで おえかき しよう', color: '#d8332e', uses: ['ケチャップ'] }] },
  { id: 'curry', name: 'カレーライス', price: 500, unlock: 5, ings: ['じゃがいも', 'にんじん', 'たまねぎ', 'おにく', 'カレールウ', 'ごはん'], steps: [{ t: 'select' }, cutStep('にんじん', 'きろう', 7), cutStep('じゃがいも', 'きろう', 5), cutStep('たまねぎ', 'きざもう', 5), addIngredient('おにく', 'いれる', 'pot'), { t: 'heat', chip: 'にる', title: 'ぐつぐつ にこもう', pot: true, liquid: '#ebc47a', speed: 22, uses: ['じゃがいも', 'にんじん', 'たまねぎ', 'おにく'] }, { t: 'stir', chip: 'とかす', title: 'ルウを とかそう', turns: 3, uses: ['カレールウ', 'にんじん', 'じゃがいも', 'おにく', 'たまねぎ'] }, addIngredient('ごはん', 'のせる')] },
  { id: 'hamburg', name: 'ハンバーグ', price: 600, unlock: 6, ings: ['ひきにく', 'たまねぎ', 'パンこ', 'たまご', 'ソース'], steps: [{ t: 'select' }, cutStep('たまねぎ', 'きざもう', 8), { t: 'stir', chip: 'こねる', title: 'たねを こねよう', turns: 3, uses: ['ひきにく', 'たまねぎ', 'パンこ', 'たまご'] }, { t: 'heat', chip: 'やく', title: 'ハンバーグを やこう', speed: 30, uses: ['ひきにく'] }, { t: 'drizzle', chip: 'かける', title: 'ソースを かけよう', color: '#6b3517', uses: ['ソース'] }] },
  { id: 'ramen', name: 'ラーメン', price: 650, unlock: 7, ings: ['めん', 'スープ', 'チャーシュー', 'ねぎ', 'たまご'], steps: [{ t: 'select' }, { t: 'heat', chip: 'ゆでる', title: 'めんを ゆでよう', pot: true, liquid: '#d5e8ee', speed: 30, uses: ['めん'] }, cutStep('ねぎ', 'きざもう', 7), { t: 'heat', chip: 'ゆでる', title: 'たまごを ゆでよう', pot: true, liquid: '#d5e8ee', speed: 25, uses: ['たまご'] }, { t: 'pour', chip: 'そそぐ', title: 'スープを そそごう', color: '#dca04a', uses: ['スープ'] }, addIngredient('チャーシュー', 'のせる', 'bowl'), addIngredient('たまご', 'のせる', 'bowl'), addIngredient('ねぎ', 'のせる', 'bowl')] },
];
const RID = Object.fromEntries(RECIPES.map(r => [r.id, r]));
const artOf = r => r.art || r.id;
/* 注文の たびに、えらべる ところ（opts）を 1つ きめる */
const withOpt = r => r.opts ? Object.assign({}, r, r.opts[rnd(r.opts.length)]) : r;
const TOOLS = [
  { id: 'knife', name: 'よく切れる包丁', desc: 'きる・にぎる回数がへるよ', costs: [300, 800, 1600] },
  { id: 'pan', name: 'じょうぶなフライパン', desc: '火加減の「ちょうどいい」が広がるよ', costs: [300, 800, 1600] },
  { id: 'sign', name: 'かわいい看板', desc: 'チップがふえて、お客さんが待ってくれるよ', costs: [400, 1000, 2000] },
];

/* ===== 新メニューづくり ===== */
/* 自作メニューは save.custom に「うつわ・材料・つくりかた・なまえ」だけを 保存し、工程と 絵は 読みこむ たびに 組み立てる */
const CUSTOM_BASE = 6, CUSTOM_SLOT_COST = 1000, ING_MIN = 2, ING_MAX = 5, PLAN_MAX = 3, NAME_KEEP = 20;
const nameMax = () => window.I18N_T ? 20 : 12, own = (o, k) => typeof k === 'string' && Object.prototype.hasOwnProperty.call(o, k);
const VESSELS = [{ id: 'plate', name: 'おさら', desc: 'おかず・おにぎりに' }, { id: 'bowl', name: 'スープざら', desc: 'スープ・めんに' }, { id: 'glass', name: 'グラス', desc: 'パフェ・のみものに' }], VESSEL_IDS = VESSELS.map(v => v.id);
const CATS = [
  { name: 'ごはん・めん', list: ['ごはん', 'めん', 'しょくパン', 'こむぎこ', 'パンこ', 'のり'] }, { name: 'やさい', list: ['たまねぎ', 'にんじん', 'じゃがいも', 'ねぎ', 'ピーマン', 'きのこ', 'ブロッコリー', 'とうもろこし'] }, { name: 'くだもの', list: ['いちご', 'バナナ', 'ぶどう', 'りんご'] },
  { name: 'にく・たまご', list: ['おにく', 'ひきにく', 'チャーシュー', 'たまご', 'とうふ', 'チーズ', 'ぎゅうにゅう', 'バター'] }, { name: 'あじつけ', list: ['しお', 'しおコショウ', 'しょうゆ', 'みそ', 'だし', 'あぶら', 'ケチャップ', 'カレールウ', 'シロップ', 'スープ', 'ソース', 'いちごジャム', 'ブルーベリージャム'] },
];
const ING_COLOR = {
  'ソース': '#6b3517', 'しょくパン': '#f3d9a5', 'いちごジャム': '#d63350', 'ブルーベリージャム': '#6f4a97', 'ごはん': '#fffdf6', 'しお': '#f2f2ee', 'のり': '#2b5038', 'たまご': '#f5c33b', 'あぶら': '#f3c24e', 'しょうゆ': '#5a2d14', 'とうふ': '#fffbf0', 'ねぎ': '#8cc04f', 'みそ': '#b4783a', 'だし': '#e2c27e', 'たまねぎ': '#f1ddb4', 'ケチャップ': '#d8332e', 'じゃがいも': '#f2d27a', 'にんじん': '#f08a24', 'おにく': '#a8492f', 'カレールウ': '#8e4e1c', 'ひきにく': '#a8553f', 'パンこ': '#e8c27a',
  'こむぎこ': '#f6eedd', 'ぎゅうにゅう': '#fbf8f0', 'バター': '#ffe48a', 'めん': '#f3d477', 'スープ': '#dca04a', 'チャーシュー': '#d99a74', 'シロップ': '#c06a22', 'いちご': '#e2364a', 'バナナ': '#f7de6a', 'ぶどう': '#7b3f98', 'ピーマン': '#4f963e', 'きのこ': '#b47b4e', 'チーズ': '#f6c743', 'ブロッコリー': '#4c8f42', 'りんご': '#e04848', 'とうもろこし': '#f6ce3c', 'しおコショウ': '#b9b2a6',
};
const LIQUIDS = ['ソース', 'しょうゆ', 'ケチャップ', 'シロップ', 'スープ', 'ぎゅうにゅう', 'だし'], PASTES = ['しお', 'しおコショウ', 'あぶら', 'みそ', 'カレールウ', 'パンこ', 'こむぎこ', 'いちごジャム', 'ブルーベリージャム'], SHAKERS = ['しお', 'しおコショウ'], BROTHS = ['スープ', 'だし', 'ぎゅうにゅう'], FRUITS = ['いちご', 'バナナ', 'ぶどう', 'りんご'], VEGGIES = ['たまねぎ', 'にんじん', 'じゃがいも', 'ねぎ', 'ピーマン', 'きのこ', 'ブロッコリー', 'とうもろこし'];
const isSolid = x => !LIQUIDS.includes(x) && !PASTES.includes(x), isSpread = x => own(SPREADS, x);
const VERBS = [
  { id: 'nuru', name: 'ぬる', can: isSpread, hint: 'しょくパンと バターや ジャムを えらんでね' }, { id: 'kiru', name: 'きる', can: x => isSolid(x) && !['ごはん', 'めん', 'ひきにく'].includes(x), hint: 'やさいや くだものを えらぶと きれるよ' }, { id: 'nigiru', name: 'にぎる', can: x => ['ごはん', 'ひきにく', 'じゃがいも', 'こむぎこ'].includes(x), hint: 'ごはんや ひきにくを えらぶと にぎれるよ' },
  { id: 'yaku', name: 'やく', can: x => isSolid(x) || x === 'こむぎこ', hint: 'やける ざいりょうを えらんでね' }, { id: 'niru', name: 'にる', can: x => isSolid(x) || x === 'みそ' || x === 'カレールウ', hint: 'にる ざいりょうを えらんでね' }, { id: 'mazeru', name: 'まぜる', can: null, hint: 'ざいりょうを 2つ えらぶと まぜられるよ' }, { id: 'kakeru', name: 'かける', can: x => LIQUIDS.includes(x) || SHAKERS.includes(x), hint: 'しょうゆや シロップを えらぶと かけられるよ' },
];
const VID = Object.fromEntries(VERBS.map(v => [v.id, v]));
/* えらんだ「つくりかた」を、材料に あう 自然な ことばに する */
function verbWord(v, x, vessel) {
  if (v === 'nuru') return ['ぬる', 'ぬろう']; if (v === 'yaku' && ['めん', 'ごはん', 'ピーマン', 'たまねぎ', 'きのこ', 'ブロッコリー'].includes(x)) return ['いためる', 'いためよう']; if (v === 'niru' && ['めん', 'たまご', 'ブロッコリー', 'とうもろこし', 'じゃがいも'].includes(x)) return ['ゆでる', 'ゆでよう']; if (v === 'nigiru' && x !== 'ごはん') return ['まるめる', 'まるめよう']; if (v === 'kakeru' && vessel !== 'plate' && BROTHS.includes(x)) return ['そそぐ', 'そそごう']; if (v === 'kakeru' && SHAKERS.includes(x)) return ['ふる', 'ふろう'];
  return { kiru: ['きる', 'きろう'], nigiru: ['にぎる', 'にぎろう'], yaku: ['やく', 'やこう'], niru: ['にる', 'にこもう'], mazeru: ['まぜる', 'まぜよう'], kakeru: ['かける', 'かけよう'] }[v];
}
/* なべの 中の 色：あとで かける ものは のぞく */
function potColor(c) { const later = c.plan.filter(p => p.v === 'kakeru').map(p => p.x), src = c.ings.filter(x => !later.includes(x) && (BROTHS.includes(x) || ['みそ', 'カレールウ', 'しょうゆ', 'ケチャップ'].includes(x))); return src.length ? mixAll(src.map(x => ING_COLOR[x])) : '#d5e8ee'; }
/* えらばれていない 材料も、どこかの 工程で かならず つかう */
function completePlan(c) {
  const plan = c.plan.map(p => ({ ...p })), explicit = new Set(plan.filter(p => p.x).map(p => p.x)), hasHeat = plan.some(p => p.v === 'yaku' || p.v === 'niru'), hasMix = plan.some(p => p.v === 'mazeru'), early = [], late = [], toppings = [];
  c.ings.filter(x => !explicit.has(x)).forEach(x => {
    if (c.ings.includes('しょくパン') && isSpread(x)) late.push({ v: 'nuru', x }); else if (x === 'しょくパン' && (plan.some(p => p.v === 'nuru') || c.ings.some(isSpread))) { /* ぬる 台に なる */ } else if (SHAKERS.includes(x)) late.push({ v: 'kakeru', x }); else if (x === 'あぶら' && hasHeat) early.push({ v: 'add', x, chip: 'ひく', target: 'pan' }); else if (x === 'のり' && plan.some(p => p.v === 'nigiru' && p.x === 'ごはん')) toppings.push({ v: 'add', x, chip: 'まく' });
    else if (hasMix) { /* まぜる 工程に はいる */ } else if (LIQUIDS.includes(x)) late.push({ v: 'kakeru', x }); else if (['おにく', 'ひきにく', 'たまご'].includes(x)) toppings.push({ v: 'yaku', x }); else toppings.push({ v: 'add', x, chip: isSolid(x) ? 'のせる' : 'いれる' });
  });
  const heatAt = plan.findIndex(p => p.v === 'yaku' || p.v === 'niru'); if (early.length) plan.splice(Math.max(0, heatAt), 0, ...early); const seasonAt = plan.findIndex(p => p.v === 'kakeru'); if (toppings.length) plan.splice(seasonAt < 0 ? plan.length : seasonAt, 0, ...toppings); return plan.concat(late);
}
/* うつわ・材料・つくりかた → いつもの 工程（RECIPES と おなじ 形）。before は、その 工程までに できている もの */
function buildSteps(c) {
  const plan = completePlan(c), liquid = potColor({ ...c, plan });
  const soFar = i => { const before = plan.slice(0, i), later = plan.slice(i).filter(q => q.v === 'kakeru' || q.v === 'add' || q.v === 'nuru').map(q => q.x), ings = c.ings.filter(x => !later.includes(x) || before.some(q => q.x === x)); return { vessel: c.vessel, ings, plan: before.filter(q => !q.x || ings.includes(q.x)) }; };
  const steps = plan.map((p, i) => {
    const part = soFar(i); if (p.v === 'add') return { ...addIngredient(p.x, p.chip, p.target || c.vessel), part }; if (p.v === 'nuru') return { ...spreadStep(p.x, plan.slice(0, i).filter(q => q.v === 'nuru').map(q => q.x)), toasted: plan.slice(0, i).some(q => q.v === 'yaku' && q.x === 'しょくパン') };
    const [chip, verb] = verbWord(p.v, p.x, c.vessel), uses = [p.x], title = p.v === 'mazeru' ? 'ざいりょうを ' + verb : p.x + 'を ' + verb;
    if (p.v === 'kiru' || p.v === 'nigiru') return { t: 'chop', chip, title, tool: p.v === 'nigiru' ? 'hands' : 'knife', n: 6, uses }; if (p.v === 'yaku') return { t: 'heat', chip, title, speed: 26, uses }; if (p.v === 'niru') return { t: 'heat', chip, title, pot: true, liquid, speed: 24, uses };
    if (p.v === 'mazeru') { const reserved = plan.filter((q, j) => ((q.v === 'kakeru' || q.v === 'nuru') && j > i) || (q.v === 'add' && (q.chip === 'ひく' || j > i))).map(q => q.x), names = c.ings.filter(x => !reserved.includes(x)); return { t: 'stir', chip, title, turns: names.length >= 4 ? 3 : 2, uses: names }; }
    if (SHAKERS.includes(p.x)) return { t: 'shake', chip, title, shaker: p.x, uses, part }; return { t: 'pour', chip, title, color: ING_COLOR[p.x], uses, part };
  }).filter(s => s.t !== 'stir' || s.uses.length);
  const covered = new Set(steps.flatMap(s => s.uses || [])); c.ings.filter(x => !covered.has(x)).forEach(x => steps.push({ ...addIngredient(x, 'いれる', c.vessel), part: soFar(plan.length) })); return [{ t: 'select' }].concat(steps);
}
/* なまえ・ねだん */
const NAME_PRE = { kiru: 'ざくざく', nigiru: 'まんまる', yaku: 'こんがり', niru: 'ほかほか', mazeru: 'ふわふわ', kakeru: 'とろーり' };
/* 下書きの 中みから 決まる 乱数（「おまかせ」で ない ときは、おなじ 中みなら おなじ なまえ） */
function hashRand(d) { let h = 2166136261; for (const ch of JSON.stringify([d.vessel, d.ings, d.plan])) h = Math.imul(h ^ ch.charCodeAt(0), 16777619) >>> 0; return () => (h = (Math.imul(h, 1664525) + 1013904223) >>> 0) / 4294967296; }
function autoName(d, R) {
  R = R || hashRand(d); const ings = d.ings, V = d.vessel, of = v => d.plan.filter(p => p.v === v).map(p => p.x), has = v => d.plan.some(p => p.v === v), yak = of('yaku'), nig = of('nigiru'), fruit = ings.some(x => FRUITS.includes(x)), veg = ings.some(x => VEGGIES.includes(x)); let kind, skip = [], no = false;
  if (ings.includes('しょくパン')) { kind = yak.includes('しょくパン') ? 'トースト' : 'パン'; skip = ['しょくパン']; } else if (nig.includes('ごはん')) { kind = 'おにぎり'; skip = ['ごはん', 'のり']; } else if (nig.includes('ひきにく')) { kind = 'ミートボール'; skip = ['ひきにく']; } else if (nig.length) { kind = 'ニョッキ'; skip = ['こむぎこ']; }
  else if (yak.includes('こむぎこ')) { kind = 'パンケーキ'; skip = ['こむぎこ', 'たまご', 'ぎゅうにゅう', 'バター']; } else if (yak.includes('ひきにく')) { kind = 'ハンバーグ'; skip = ['ひきにく', 'たまねぎ', 'パンこ', 'たまご']; } else if (yak.includes('ごはん')) { kind = 'ピラフ'; skip = ['ごはん']; } else if (yak.includes('めん')) { kind = 'パスタ'; skip = ['めん']; } else if (yak.includes('たまご') && !ings.includes('ごはん')) { kind = 'めだまやき'; skip = ['たまご']; }
  else if (V === 'glass') { const milk = ings.includes('ぎゅうにゅう'); kind = has('mazeru') ? (milk ? 'シェイク' : fruit ? 'ジュース' : 'ドリンク') : fruit ? 'パフェ' : milk ? 'ミルク' : 'ドリンク'; skip = ['ぎゅうにゅう']; }
  else if (ings.includes('カレールウ')) { kind = 'カレー'; skip = ['カレールウ', 'ごはん']; } else if (V === 'bowl' && ings.includes('めん')) { kind = ings.includes('スープ') ? 'ラーメン' : 'パスタ'; skip = ['めん', 'スープ']; } else if (V === 'bowl' && ings.includes('みそ')) { kind = 'みそしる'; skip = ['みそ', 'だし']; } else if (V === 'bowl' && (has('niru') || ings.some(x => BROTHS.includes(x)))) { kind = 'スープ'; skip = BROTHS; }
  else if (ings.includes('ごはん')) { kind = 'ライス'; skip = ['ごはん']; } else if (has('niru')) { kind = 'にこみ'; no = true; } else if (has('mazeru')) kind = fruit || veg ? 'サラダ' : 'まぜまぜ'; else if (has('yaku')) kind = 'やき'; else { kind = 'もりあわせ'; no = true; }
  const pool = ings.filter(x => !skip.includes(x) && isSolid(x)).concat(ings.filter(x => !skip.includes(x) && !isSolid(x) && x !== 'あぶら' && (x !== 'しお' || kind === 'おにぎり'))); let words = pool.slice(0, R() < .5 && pool.length > 1 ? 2 : 1); if (R() < .3 && pool.length > 1) words = [pool[Math.floor(R() * pool.length)]];
  const first = d.plan[0], pre = first && R() < .55 ? (first.v === 'kakeru' && SHAKERS.includes(first.x) ? 'ぱらぱら' : NAME_PRE[first.v]) : '', X = window.I18N_T, build = (w, p) => X ? [p].concat(w, [kind]).filter(Boolean).map(s => X(s)).join(' ') : p + w.join('') + (no && w.length ? 'の' : '') + kind;
  for (const [w, p] of [[words, pre], [words, ''], [words.slice(0, 1), ''], [[], '']]) { const s = build(w, p); if (Array.from(s).length <= nameMax()) return s; } return Array.from(build([], '')).slice(0, nameMax()).join('');
}
const cleanName = s => Array.from(String(s == null ? '' : s).replace(/[<>&"'`\\\u0000-\u001f\u007f]/g, '').replace(/\s+/g, ' ').trim()).slice(0, NAME_KEEP).join('').trim();
/* ねだんは 材料と つくりかたの 数で 決まる。メニューに する お金は その 2ばい */
const devPrice = d => clamp(Math.round((60 + 50 * d.ings.length + 80 * d.plan.length) / 50) * 50, 150, 700), devCost = d => devPrice(d) * 2;
const cleanIngs = a => (Array.isArray(a) ? a : []).filter((x, i, arr) => ING_SET.has(x) && arr.indexOf(x) === i).slice(0, ING_MAX);
const cleanPlan = (plan, ings) => (Array.isArray(plan) ? plan : []).filter(p => p && own(VID, p.v) && (p.v === 'mazeru' ? ings.length >= ING_MIN : ings.includes(p.x) && VID[p.v].can(p.x) && (p.v !== 'nuru' || ings.includes('しょくパン')))).slice(0, PLAN_MAX).map(p => ({ v: p.v, x: p.v === 'mazeru' ? null : p.x }));
function cleanCustom(c) { if (!c || typeof c.id !== 'string' || !/^my[0-9a-z]{4,24}$/.test(c.id)) return null; const ings = cleanIngs(c.ings), plan = cleanPlan(c.plan, ings); if (ings.length < ING_MIN || !plan.length) return null; const o = { id: c.id, name: cleanName(c.name) || 'オリジナル', vessel: VESSEL_IDS.includes(c.vessel) ? c.vessel : 'plate', ings, plan, unlock: clamp(Math.floor(+c.unlock) || 1, 1, 99999) }; o.price = devPrice(o); return o; }
function cleanDraft(d) { if (!d || typeof d !== 'object') return null; const ings = cleanIngs(d.ings); return { vessel: VESSEL_IDS.includes(d.vessel) ? d.vessel : 'plate', ings, plan: cleanPlan(d.plan, ings), name: cleanName(d.name), page: clamp(Math.floor(+d.page) || 0, 0, 3), cat: clamp(Math.floor(+d.cat) || 0, 0, CATS.length - 1) }; }
/* 自作メニューを、いつもの メニュー表（RID）に のせる */
const registerCustom = c => (RID[c.id] = { id: c.id, name: c.name, price: c.price, unlock: c.unlock, ings: c.ings, steps: buildSteps(c), custom: { vessel: c.vessel, ings: c.ings, plan: completePlan(c) } });
function syncCustom() { Object.keys(RID).forEach(id => { if (RID[id].custom) delete RID[id]; }); save.custom.forEach(c => { try { registerCustom(c); } catch { } }); }
const customRecipes = () => save.custom.map(c => RID[c.id]).filter(Boolean), allRecipes = () => RECIPES.concat(customRecipes());

/* ===== 料理の 絵を おく。w：はば(px)。st が なければ できあがりの おてほん ===== */
const dishDraw = (r, st) => p => { if (r.custom) composeArt(p, st?.part || r.custom, st || {}); else DISHES[artOf(r)](p, st); };
const dishKey = r => r.custom ? r.id + JSON.stringify([r.custom.vessel, r.custom.ings, r.custom.plan]) : artOf(r), dishQ = (w, q) => Math.max(1, Math.min(3, Math.ceil(w * q / 250 * 2) / 2));
const dishCanvas = (r, w, q) => wide('dish-' + dishKey(r), 260, 236, 130, 138, dishQ(w, q), dishDraw(r), seedOf(artOf(r)));
function drawDish(g, r, x, y, w, q = 2) { g.save(); g.translate(x, y); g.scale(w / 250, w / 250); stamp(g, dishCanvas(r, w, q)); g.restore(); }
/* つくっている とちゅうの お皿。ver が 変わった ときだけ 描きなおす */
function drawPlate(g, r, st, ver, x, y, w, q = 2) { g.save(); g.translate(x, y); g.scale(w / 250, w / 250); stamp(g, live('plate', dishKey(r) + ver, 260, 236, 130, 138, dishQ(w, q), dishDraw(r, st), seedOf(artOf(r)))); g.restore(); }
