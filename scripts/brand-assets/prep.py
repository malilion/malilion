"""Makes the picture treatments the styles need into .art/ (not committed).
Needs Pillow and numpy.  python3 prep.py"""
from pathlib import Path
import numpy as np
from PIL import Image, ImageChops, ImageDraw, ImageEnhance, ImageFilter, ImageOps

here = Path(__file__).resolve().parent
brand = here.parent.parent / 'assets' / 'brand'
out = here / '.art'
out.mkdir(exist_ok=True)

def big(im): return im.resize((im.width * 2, im.height * 2), Image.LANCZOS)

def halftone(im, cell, angle):
    g = np.array(im.convert('L')).astype(float) / 255
    y, x = np.mgrid[:g.shape[0], :g.shape[1]]
    t = np.deg2rad(angle)
    u = (x * np.cos(t) + y * np.sin(t)) * 2 * np.pi / cell
    v = (-x * np.sin(t) + y * np.cos(t)) * 2 * np.pi / cell
    screen = (np.cos(u) + np.cos(v) + 2) / 4
    return Image.fromarray(np.where(g < screen * 0.92 + 0.04, 255, 0).astype('uint8'))

def ink(mask, rgb):
    i = Image.new('RGBA', mask.size, rgb + (0,)); i.putalpha(mask); return i

NAVY, BLACK = (23, 38, 66), (10, 10, 10)

# The mascot without the sticker's white outline: flood the light pixels in from the edge.
L = Image.open(brand / 'lion-sticker.webp').convert('RGBA')
a = np.array(L)
light = (a[..., :3].min(-1) > 150) | (a[..., 3] < 200)
m = ImageOps.expand(Image.fromarray(np.where(light, 255, 0).astype('uint8')), 2, 255)
ImageDraw.floodfill(m, (0, 0), 128)
m = np.array(m)[2:-2, 2:-2]
keep = Image.fromarray(np.where(m == 128, 0, 255).astype('uint8')).filter(ImageFilter.MinFilter(5)).filter(ImageFilter.GaussianBlur(1))
C = L.copy(); C.putalpha(ImageChops.multiply(keep, L.getchannel('A'))); C = C.crop(C.getchannel('A').getbbox())
C.save(out / 'lion.png')

# 84 px wide, 18 colours, one dark outline
w = 84; h = round(C.height * w / C.width); s = C.resize((w, h), Image.BOX)
al = s.getchannel('A').point(lambda v: 255 if v > 120 else 0)
q = ImageEnhance.Color(ImageEnhance.Contrast(s.convert('RGB')).enhance(1.15)).enhance(1.15).quantize(18, dither=0).convert('RGBA'); q.putalpha(al)
o = Image.new('RGBA', (w + 2, h + 2)); o.paste((26, 16, 34, 255), (0, 0), ImageOps.expand(al, 1, 0).filter(ImageFilter.MaxFilter(3))); o.alpha_composite(q, (1, 1))
o.save(out / 'lion-px.png')

flat = Image.new('RGBA', C.size, 'white'); flat.alpha_composite(C)
gl = ImageOps.autocontrast(flat.convert('L'), cutoff=1); A = C.getchannel('A')
solid = big(A).point(lambda v: 255 if v > 128 else 0)
lh = ink(solid, (255, 255, 255)); lh.alpha_composite(ink(ImageChops.multiply(halftone(big(gl), 11, 45), big(A)), BLACK)); lh.save(out / 'lion-ht.png')

# Five-colour woodcut
g = np.array(gl.filter(ImageFilter.MedianFilter(5))).astype(int); al = np.array(A) > 128; rgb = np.array(flat.convert('RGB')).astype(int)
warm = (rgb[..., 0] - rgb[..., 2] > 45) & al; key = (g < 82) & al
red = warm & (g < 150) & ~key; yel = warm & (g >= 150); cream = al & ~key & ~red & ~yel; hood = al & ~warm & (g < 120)
wc = np.zeros(rgb.shape[:2] + (4,), 'uint8')
for mk, c in ((cream, (255, 241, 205)), (yel, (250, 184, 28)), (red, (214, 58, 32)), (key | hood, NAVY)): wc[mk] = c + (255,)
big(Image.fromarray(wc)).filter(ImageFilter.ModeFilter(7)).save(out / 'lion-wood.png')

for f in sorted((brand / 'shots').glob('*.webp')):
    i = Image.open(f).convert('RGB')
    i.resize((160, round(i.height * 160 / i.width)), Image.BOX).quantize(28, dither=0).convert('RGB').save(out / f'px-{f.stem}.png')
    gray = big(ImageOps.autocontrast(i.convert('L'), cutoff=2))
    ink(halftone(gray, 7, 30), NAVY).save(out / f'wood-{f.stem}.png')
    ink(halftone(gray, 9, 45), BLACK).save(out / f'ht-{f.stem}.png')
