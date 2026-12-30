#!/usr/bin/env python3
"""src/ を 1つの HTML に まとめる。 python3 tools/build.py
  index.html        … 公開する ページ（ことばの 辞書だけ ../i18n/ から 読む）
  build/trial.html  … お試し用の 1ファイル版（辞書も 中に 入れる。前の絵への リンクは 出さない）
  build/test.html   … テスト用（日づけと はやさを かえられる）"""
import pathlib, re
R = pathlib.Path(__file__).resolve().parent.parent; S = R / 'src'; I = R.parent / 'i18n'; V = '21'
ORDER = ['pen', 'foods', 'folk', 'dish', 'scene', 'icon', 'recipe', 'core', 'stage', 'cook', 'flow', 'menu', 'main']
js = '\n'.join((S / f'{n}.js').read_text('utf-8').strip() for n in ORDER)
css = (S / 'style.css').read_text('utf-8').strip(); page = (S / 'page.html').read_text('utf-8')
assert '</script' not in js.lower() and not re.search(r'https?://(?!www\.w3\.org/2000/svg)', js + css), '外への接続か </script が まざっている'
LINK = f'<script src="../i18n/dict/ryouri-shokudo.js?v={V}"></script><script src="../i18n/i18n.js"></script>'
PWA = '''<meta name="apple-mobile-web-app-capable" content="yes">
<meta name="mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-title" content="おりょうり食堂">
<link rel="manifest" href="manifest.webmanifest">
<link rel="icon" href="icon-192.png" type="image/png">
<link rel="apple-touch-icon" href="icon-192.png">'''
ABOUT = '<meta name="claude:search" content="町の小さな食堂で、ねこの料理長といっしょに料理をつくる、子ども向けの料理ゲーム。お客さんの注文を聞いて、材料をえらぶ、切る、にぎる、焼く、煮る、まぜる、ぬる、かける、盛りつける、の順に進める。ヨーロッパの丘の町にある小さな洋食屋さんを、筆の線の絵本ふうに描いている。レシピ帳、お店の道具、自分で料理を考える新メニューづくりがある。">'
def make(code, trial=False, i18n=LINK, pwa=PWA):
    head = f'"use strict";(()=>{{\nconst TRIAL = {str(trial).lower()}, HAS_CLASSIC = {str(not trial).lower()};\n'
    p = page.replace('<title>おりょうり食堂</title>', '<title>おりょうり食堂 お試し版</title>\n' + ABOUT).replace(',viewport-fit=cover', '') if trial else page   # お試しは Claude の アプリの 中で ひらくので、上の バーに かくれない ように する
    return p.replace('<!--I18N-->', i18n).replace('<!--PWA-->', pwa).replace('/*CSS*/', css).replace('/*JS*/', head + code + '\n})();')
(R / 'index.html').write_text(make(js), 'utf-8'); B = R / 'build'; B.mkdir(exist_ok=True)
words = ''.join('<script>' + re.sub(r'^/\*.*?\*/', '', p.read_text('utf-8').strip(), count=1, flags=re.S).strip() + '</script>' for p in (I / 'dict/ryouri-shokudo.js', I / 'i18n.js')); assert words.lower().count('</script') == 2
(B / 'trial.html').write_text(make(js, True, words, ''), 'utf-8')
# テスト用だけ：日づけと はやさを かえられるようにする
def swap(s, a, b): assert s.count(a) == 1, (s.count(a), a); return s.replace(a, b)
t = swap(js, 'const today = () => { const d = new Date();', 'const today = () => { const d = window.__date ? new Date(window.__date) : new Date();')
t = swap(t, 'clamp((n - prev) / 1000 || 0, 0, .05)', 'clamp((n - prev) / 1000 || 0, 0, .05) * (window.__speed || 1)')
t = swap(t, 'timers.delete(t); f(); }, ms)', 'timers.delete(t); f(); }, ms / (window.__speed || 1))')
t = swap(t, "navigator.serviceWorker.register('sw.js')", "Promise.resolve()")
hook = "\nwindow.__r={get S(){return S},get save(){return save},set save(v){save=v;syncCustom()},get scene(){return scene},get wiping(){return wiping},get modal(){return modal},get W(){return W},get H(){return H},get D(){return D},RECIPES,RID,ING_ALL,ART,BIT,DISHES,GUEST,FOLK,VERBS,CATS,VESSELS,practiceOf,beginOrders,startDay,nextCustomer,runStep,finishStep,title,book,shop,dev,settings,help,pause,trial,mine,expand,endDay,buildSteps,completePlan,autoName,cleanCustom,cleanDraft,registerCustom,customLimit,purchaseCustomSlot,normalizeCustomSlots,composeArt,dishPic,dishDraw,fresh,load,store,cache,backs,lives,spreadCells,coverSpread};"
rel = LINK.replace('../i18n', '../../i18n')
(B / 'test.html').write_text(make(t + hook, False, rel, ''), 'utf-8')
print('index.html', (R / 'index.html').stat().st_size, 'bytes / trial', (B / 'trial.html').stat().st_size)
