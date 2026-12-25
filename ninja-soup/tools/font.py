#!/usr/bin/env python3
"""見出し用の書体（src/heading-font.woff2）を、いま使っている文字に合わせて作り直す。

料理名に新しい漢字を足して、build.py に「書体にない文字」と言われたときだけ使う。

準備:    pip install fonttools brotli
         Noto Serif CJK の SemiBold（https://github.com/notofonts/noto-cjk）
使い方:  python3 tools/font.py NotoSerifCJK-SemiBold.ttc
"""
import io
import re
import sys
from pathlib import Path

from fontTools import subset

ROOT = Path(__file__).resolve().parent.parent
SRC = ROOT / "src"

# 自分のレシピの名前にも使えるように、よく使う文字を足しておく
EXTRA = (
    "豚牛鶏魚貝海老蟹鮭鯛鯖鰤鱈野菜根葉豆乳腐味噌汁煮込焼揚炒蒸漬和風洋中華韓国泰印度朝昼夜晩春夏秋冬新玉葱人参大小芋里薩摩"
    "甘辛酸塩胡椒醤油酒粕米粥雑炊麦麺黒白赤青緑黄金茶栗柿桃梨苺柚子蜜柑檸檬林檎葡萄南瓜胡瓜茄子蓮根牛蒡椎茸舞茸榎生姜大蒜"
    "唐辛子山椒梅干昆布鰹節若布海苔卵温冷熱特製簡単濃厚淡具沢手作母娘父家族祝誕生日本格定番我流改良版鍋碗一二三四五六七八九十百千"
    "月火水木金土調整足自分"
)
LATIN = "０１２３４５６７８９（）0123456789:.,/%~-+()ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz℃ "
KANA = [chr(c) for c in [*range(0x3041, 0x3097), *range(0x30A1, 0x30FB), 0x30FC, 0x3001, 0x3002, 0x30FB, 0xFF08, 0xFF09]]


def main(font_path):
    used = set()
    for f in [*SRC.glob("*.js"), SRC / "page.html"]:
        text = re.sub(r"<svg.*?</svg>", "", f.read_text(encoding="utf-8"), flags=re.S)
        used |= set(re.findall(r"[\u3000-\u30ff\u4e00-\u9fff\uff00-\uffef]", text))
    chars = "".join(sorted(used | set(EXTRA) | set(LATIN) | set(KANA)))

    o = subset.Options()
    o.font_number = 0
    o.layout_features = ["vert", "vrt2"]  # 縦書きの「ー」などを縦向きにする
    o.flavor = "woff2"
    o.hinting = False
    o.name_IDs = []
    o.notdef_outline = True
    o.drop_tables += ["BASE"]
    font = subset.load_font(font_path, o)
    s = subset.Subsetter(o)
    s.populate(text=chars)
    s.subset(font)
    out = io.BytesIO()
    font.flavor = "woff2"
    font.save(out)

    (SRC / "heading-font.woff2").write_bytes(out.getvalue())
    (SRC / "heading-font.txt").write_text(chars, encoding="utf-8")
    print(f"{len(chars)}文字、{len(out.getvalue()) // 1024}KB。続けて tools/build.py を実行してください")


if __name__ == "__main__":
    if len(sys.argv) != 2:
        sys.exit(__doc__)
    main(sys.argv[1])
