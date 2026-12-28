"""テキストを正確に1か所だけ置きかえる小道具。 python3 tools/ed.py < edits.txt
   形式：@@ファイル / <<< もと / === / 新 / >>> 。ぜんぶ合っていたときだけ書きこむ"""
import sys,re
t=sys.stdin.read(); cur=None; n=0; F={}
for m in re.finditer(r'^@@([^\n]+)$|^<<<\n(.*?)\n===\n(.*?)\n?>>>$',t,re.S|re.M):
    if m.group(1): cur=m.group(1).strip(); F.setdefault(cur,open(cur,encoding='utf-8').read()); continue
    s=F[cur]; a,b=m.group(2),m.group(3)
    if s.count(a)!=1: sys.exit(f'NG {cur}: {s.count(a)}か所: {a[:110]!r}')
    F[cur]=s.replace(a,b); n+=1
for k,v in F.items(): open(k,'w',encoding='utf-8').write(v)
print(n,'edits')
