from PIL import Image, ImageDraw, ImageFont
import os, sys

HERO = int(sys.argv[1]) if len(sys.argv) > 1 else 336
W, H = 1080, 1300
bg = (255, 248, 242); white = (255, 255, 255)
accent = (234, 88, 12); accent_dark = (154, 52, 18); seal = (185, 56, 44)
ink = (30, 24, 20); muted = (115, 98, 86); line_col = (245, 228, 214)
tag_bg = (255, 244, 234); tag_fg = (175, 64, 16)
FR = "/usr/share/fonts/pickle-hwp/NotoSansCJKkr-Regular.otf"
def F(s): return ImageFont.truetype(FR, s)

img = Image.new("RGB", (W, H), bg); d = ImageDraw.Draw(img)
mx, my = 54, 54; cw, ch = W - 2 * mx, H - 2 * my
d.rounded_rectangle([mx, my, mx + cw, my + ch], radius=36, fill=white, outline=(247, 214, 188), width=3)

hero_h = HERO; c1, c2 = (249, 115, 22), (251, 176, 64)
grad = Image.new("RGB", (cw, hero_h)); gd = ImageDraw.Draw(grad)
for y in range(hero_h):
    for x in range(0, cw, 4):
        t = (x / cw) * 0.55 + (y / hero_h) * 0.45
        gd.rectangle([x, y, x + 3, y], fill=(int(c1[0] + (c2[0] - c1[0]) * t), int(c1[1] + (c2[1] - c1[1]) * t), int(c1[2] + (c2[2] - c1[2]) * t)))
mask = Image.new("L", (cw, hero_h), 0); md = ImageDraw.Draw(mask)
md.rounded_rectangle([0, 0, cw, hero_h], radius=36, fill=255); md.rectangle([0, hero_h - 40, cw, hero_h], fill=255)
img.paste(grad, (mx, my), mask); d = ImageDraw.Draw(img)

LX = mx + 48
mark = Image.open("logo-mark.png").convert("RGBA")
mh = 100; mw = int(mark.width * mh / mark.height)
mark = mark.resize((mw, mh), Image.LANCZOS)
top = my + 34
img.paste(mark, (LX, top), mark); d = ImageDraw.Draw(img)

seal_w, seal_h = 76, 82; f_seal = F(25)
sx = LX + mw + 14; sy = top
d.rounded_rectangle([sx, sy, sx + seal_w, sy + seal_h], radius=9, fill=seal, outline=(255, 225, 215), width=1)
for i, txt in enumerate(["청운", "농장"]):
    tw = d.textlength(txt, font=f_seal)
    d.text((sx + (seal_w - tw) / 2, sy + 9 + i * 38), txt, font=f_seal, fill=white)

f_badge = F(21); badge_txt = "네이버 파워스토어"
bw = int(d.textlength(badge_txt, font=f_badge)) + 40; bh = 40
bx = sx + seal_w + 14; by = top
d.rounded_rectangle([bx, by, bx + bw, by + bh], radius=20, fill=white)
d.text((bx + 20, by + 7), badge_txt, font=f_badge, fill=accent)

sy2 = top + mh + 26
d.text((LX, sy2), "“맛있는 물이 건강을 만듭니다”", font=F(31), fill=white)
d.text((LX, sy2 + 50), "50년 대를 이은 정성 · 직접 세척하고 정직하게 볶은", font=F(22), fill=(255, 245, 235))
d.text((LX, sy2 + 82), "수제 한방차 & 건강약재 전문", font=F(22), fill=(255, 245, 235))

py = my + hero_h + 44
d.text((mx + 48, py), "임종윤", font=F(56), fill=ink)
d.text((mx + 228, py + 18), "대표", font=F(30), fill=accent)
d.text((mx + cw - 265, py + 22), "청운나래 · 청운농장", font=F(24), fill=muted)
dy = py + 92; d.line([(mx + 48, dy), (mx + cw - 48, dy)], fill=line_col, width=2)

tags = ["#작두콩차", "#찰옥수수차", "#둥굴레차", "#쌍화차재료", "#백숙약재", "#쌍화차고명"]
tx, ty = mx + 48, dy + 30
for t in tags:
    tw = d.textlength(t, font=F(23)) + 32
    if tx + tw > mx + cw - 48:
        tx = mx + 48; ty += 56
    d.rounded_rectangle([tx, ty, tx + tw, ty + 44], radius=12, fill=tag_bg, outline=(249, 214, 184), width=1)
    d.text((tx + 16, ty + 8), t, font=F(23), fill=tag_fg); tx += tw + 12

iy = ty + 78
for lbl, val in [("연락처", "010-8556-5061"), ("이메일", "miller95@naver.com"), ("스토어", "smartstore.naver.com/cwherb"), ("가격표", "millerdraft95-sys.github.io/cheongunnarae"), ("블로그", "blog.naver.com/miller95")]:
    d.text((mx + 48, iy + 4), lbl, font=F(24), fill=accent)
    d.text((mx + 180, iy), val, font=F(29), fill=ink); iy += 66

fy = my + ch - 110
d.line([(mx + 48, fy - 20), (mx + cw - 48, fy - 20)], fill=line_col, width=2)
d.rounded_rectangle([mx + 48, fy, mx + cw - 48, fy + 68], radius=16, fill=(255, 241, 226))
d.text((mx + 155, fy + 16), "믿고 드실 수 있는 100% 정직한 원물 · 청운나래", font=F(25), fill=accent_dark)

out = "../../downloads/청운나래-전자명함.png"
img.save(out, "PNG"); print("ok", os.path.getsize(out))
