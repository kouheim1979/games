#!/usr/bin/env python3
"""src/ を1つのHTMLにまとめる。 python3 tools/build.py → index.html と build/test.html（テスト用の入り口つき）"""
import pathlib, re
R = pathlib.Path(__file__).resolve().parent.parent; S = R / 'src'
ORDER = ['art', 'data', 'home', 'scene', 'core', 'cloud', 'icon', 'stage', 'cook', 'flow', 'menu', 'main']
js = '\n'.join((S / f'{n}.js').read_text('utf-8').strip() for n in ORDER)
css = (S / 'style.css').read_text('utf-8').strip(); page = (S / 'page.html').read_text('utf-8')
def make(code): return page.replace('/*CSS*/', css).replace('/*JS*/', '"use strict";(()=>{\n' + code + '\n})();')
assert '</script' not in js.lower() and not re.search(r'https?://(?!www\.w3\.org/2000/svg)', js + css), '外への接続か </script が まざっている'
(R / 'index.html').write_text(make(js), 'utf-8'); (R / 'build').mkdir(exist_ok=True)
# テスト用だけ：日づけと はやさを かえられるようにする
def swap(s, a, b): assert s.count(a) == 1, a; return s.replace(a, b)
tjs = swap(js, 'const d = new Date(); return', 'const d = window.__date ? new Date(window.__date) : new Date(); return')
tjs = swap(tjs, 'clamp((n - prev) / 1000 || 0, 0, .05)', 'clamp((n - prev) / 1000 || 0, 0, .05) * (window.__speed || 1)')
tjs = swap(tjs, 'timers.delete(t); f(); }, ms)', 'timers.delete(t); f(); }, ms / (window.__speed || 1))')
tjs = swap(tjs, 'return {\n    init, unlock()', 'return {\n    __use(a) { ac = a; nb = null; buf.clear(); wire(); }, __tick: () => tick(), __stop: () => clearInterval(timer), init, unlock()')
(R / 'build' / 'test.html').write_text(make(tjs + "\nwindow.__n={Snd,put,itemSprite,uiIcon,ICON,guestSprite,ninjaSprite,foodSprite,get S(){return S},set S(v){S=v},get G(){return G},get scene(){return scene},get wiping(){return wiping},get modal(){return modal},get fx(){return fx},get W(){return W},get H(){return H},DISH,DID,FOLK,FOOD,MODE,HOME,STAMP,RANK,TOOL,DECO,ART,TOPS,LIST,HEART,clean,fresh,toWords,fromWords,makeIdea,save,title,begin,go,order,serve,dayEnd,rankUp,story,needs,backs,cache,later,timers,inSeason,openDish,newDay};"), 'utf-8')
print('index.html', (R / 'index.html').stat().st_size, 'bytes')
