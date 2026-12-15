#!/usr/bin/env python3
"""Gera assets/print.png e assets/demo.gif (820x460) — prelo de jornal."""
import os
from PIL import Image, ImageDraw, ImageFont
RAIZ = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..")
def fonte(tam, negrito=False):
    for p in ["/usr/share/fonts/truetype/dejavu/DejaVuSerif-Bold.ttf" if negrito else "/usr/share/fonts/truetype/dejavu/DejaVuSerif.ttf",
              "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf" if negrito else "/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf"]:
        if os.path.exists(p): return ImageFont.truetype(p, tam)
    return ImageFont.load_default()
MANCHETES = [("FEAT", "modo foco com", "atalho novo"), ("FIX", "rascunho nao se", "perde ao fechar"),
             ("FEAT !", "exportacao v2", "incompativel"), ("PERF", "lista so com", "itens visiveis"),
             ("FIX", "sync sem duplicar", "em rede lenta"), ("DOCS", "guia de atalhos", "atualizado")]
def cena(quadro=0):
    img = Image.new("RGB", (820, 460), (232, 220, 192)); d = ImageDraw.Draw(img)
    d.rectangle([36, 24, 784, 436], fill=(247, 239, 219), outline=(34, 26, 18), width=3)
    d.text((410, 44), "CHANGELOG AUTOMATICO", font=fonte(34, True), fill=(34, 26, 18), anchor="ma")
    d.text((410, 88), "ARA 712  ·  1.4.2 -> 2.0.0 (major)  ·  12 commits", font=fonte(16), fill=(90, 74, 51), anchor="ma")
    d.line([56, 118, 764, 118], fill=(34, 26, 18), width=3)
    # rolo do prelo girando
    for i in range(18):
        x = 56 + ((i * 40 + quadro * 10) % 708)
        d.rectangle([x, 130, x + 20, 158], fill=(58, 44, 28))
    for i, (tipo, l1, l2) in enumerate(MANCHETES):
        cx, cy = 56 + (i % 3) * 240, 182 + (i // 3) * 112
        d.text((cx, cy), tipo, font=fonte(14, True), fill=(176, 32, 32))
        d.text((cx, cy + 24), l1, font=fonte(19, True), fill=(34, 26, 18))
        d.text((cx, cy + 50), l2, font=fonte(19, True), fill=(34, 26, 18))
        if i % 3 < 2: d.line([cx + 228, cy, cx + 228, cy + 92], fill=(184, 166, 127), width=1)
    # carimbo vermelho que desce
    y = 330 + min(quadro, 6) * 8
    d.ellipse([636, y, 756, y + 62], outline=(176, 32, 32), width=4)
    d.text((696, y + 18), "2.0.0", font=fonte(24, True), fill=(176, 32, 32), anchor="ma")
    return img
os.makedirs(os.path.join(RAIZ, "assets"), exist_ok=True)
cena(6).save(os.path.join(RAIZ, "assets", "print.png"))
quadros = [cena(i) for i in range(12)]
quadros[0].save(os.path.join(RAIZ, "assets", "demo.gif"), save_all=True, append_images=quadros[1:], duration=140, loop=0)
print("print.png e demo.gif gerados")
