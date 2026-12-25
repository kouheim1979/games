#!/usr/bin/env python3
"""src/ の部品をつないで index.html（完成したアプリ）を作る。

使い方:  python3 tools/build.py
追加のインストールは要らない。node があれば、できたスクリプトの文法も確かめる。
"""
import base64
import re
import shutil
import subprocess
import sys
import tempfile
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SRC = ROOT / "src"


def read(name):
    return (SRC / name).read_text(encoding="utf-8")


def script():
    """app.js の「//@@ ファイル名」の行を、そのファイルの中身に置き換える"""
    return re.sub(r"^//@@ (\S+)\n", lambda m: read(m.group(1)), read("app.js"), flags=re.M)


def font_face():
    data = base64.b64encode((SRC / "heading-font.woff2").read_bytes()).decode()
    return (
        '\n<style id="face">/* Noto Serif CJK JP SemiBold（SIL Open Font License 1.1）から見出しに使う文字だけを抜き出したもの */\n'
        '@font-face{font-family:"Soup Mincho";font-weight:600;font-display:swap;'
        f'src:url(data:font/woff2;base64,{data}) format("woff2")}}</style>'
    )


def missing_glyphs(page):
    """見出し用の書体に入っていない文字を返す（その文字だけ端末の明朝体で表示される）"""
    have = set((SRC / "heading-font.txt").read_text(encoding="utf-8"))
    text = re.sub(r"<svg.*?</svg>", "", page, flags=re.S)
    return "".join(sorted(set(re.findall(r"[\u3000-\u30ff\u4e00-\u9fff\uff00-\uffef]", text)) - have))


def main():
    js = script()
    page = read("page.html") + "\n<script>\n" + js + "</script>\n</body>\n</html>\n"
    lost = missing_glyphs(page)
    page = page.replace("\n</body>", font_face() + "\n</body>")
    (ROOT / "index.html").write_text(page, encoding="utf-8")

    # テスト用の写し。中の関数を window.__soup から呼べるようにしてある
    hook = (
        "\nconnect();\nwindow.__soup={BUILT,OFFICIAL,FOOD,sum,verdict,amount,pieces,spoon,perish,"
        "canBook,lines,find,MATE,readPage,guess,qty,item,store,ui,info};\n})();"
    )
    assert page.count("\nconnect();\n})();") == 1, "app.js の最後の connect(); が見つからない"
    (ROOT / "build").mkdir(exist_ok=True)
    (ROOT / "build" / "test.html").write_text(page.replace("\nconnect();\n})();", hook), encoding="utf-8")

    if shutil.which("node"):
        with tempfile.NamedTemporaryFile("w", suffix=".js", encoding="utf-8") as f:
            f.write(js)
            f.flush()
            if subprocess.run(["node", "--check", f.name]).returncode:
                sys.exit("スクリプトに文法の誤りがあります")
    print(f"index.html を作りました（{len(page.encode()) // 1024}KB）")
    if lost:
        print(f"見出し用の書体にない文字: {lost}\n  そろえるときは tools/font.py を使う（README を参照）")


if __name__ == "__main__":
    main()
