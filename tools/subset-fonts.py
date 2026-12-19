#!/usr/bin/env python3
"""index.html で使う文字だけを含む軽量フォントを fonts/ に作り直す。

お題や文言を変えたら実行する(要: pip install fonttools brotli)。
  python3 tools/subset-fonts.py <元のTTFを置いたフォルダ>
元のTTFは Google Fonts の Dela Gothic One と Zen Kaku Gothic New (Medium/Bold/Black)。
"""
import pathlib, subprocess, sys

root = pathlib.Path(__file__).resolve().parent.parent
src = pathlib.Path(sys.argv[1])
text = (root / "index.html").read_text(encoding="utf-8")
# 画面の文字 + ASCII + かな全部 + よく使う記号(名前入力のため)
chars = set(text) | {chr(c) for c in range(0x20, 0x7F)} \
    | {chr(c) for c in range(0x3041, 0x3097)} | {chr(c) for c in range(0x30A1, 0x30FD)} \
    | set("、。・ー〜!?()「」…々〆×−+")
chars = "".join(sorted(c for c in chars if c >= " "))
for name in ["DelaGothicOne-Regular", "ZenKakuGothicNew-Medium", "ZenKakuGothicNew-Bold", "ZenKakuGothicNew-Black"]:
    out = root / "fonts" / f"{name}.woff2"
    subprocess.run(["pyftsubset", str(next(src.rglob(name + ".ttf"))), f"--text={chars}",
                    "--flavor=woff2", "--layout-features=*", f"--output-file={out}"], check=True)
    print(out.name, out.stat().st_size // 1024, "KB")
