#!/bin/sh
# ぜんぶの確認。 sh tests/all.sh
cd "$(dirname "$0")/.." && python3 tools/build.py || exit 1
r=0; for t in state day touch keys bad layout sound "monkey.js 900 3" "monkey.js 900 4"; do set -- $t; f=${1%.js}.js; shift; echo "== $f $*"; node tests/$f "$@" > /tmp/t.log 2>&1 && tail -1 /tmp/t.log || { r=1; tail -25 /tmp/t.log; }; done
[ $r = 0 ] && echo "すべて成功" || echo "しっぱいあり"; exit $r
