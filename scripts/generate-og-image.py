"""Generate public/og-image.png (1200x630). Run: python scripts/generate-og-image.py
Needs Pillow. Downloads Inter and JetBrains Mono (the site's fonts) from Google Fonts."""
import os, tempfile, urllib.request
from PIL import Image, ImageDraw, ImageFont

W, H = 1200, 630
BG, SURFACE, TEXT, DIM, ACCENT, LINE = '#0b0c0e', '#141517', '#ededed', '#8c8f94', '#5fe3a3', '#242629'
FONTS = {
    'inter': 'https://fonts.gstatic.com/s/inter/v21/UcCO3FwrK3iLTeHuS_nVMrMxCp50SjIw2boKoduKmMEVuGKYMZg.ttf',
    'mono': 'https://fonts.gstatic.com/s/jetbrainsmono/v24/tDbY2o-flEEny0FZhsfKu5WU4zr3E_BX0PnT8RD8-qxjPQ.ttf',
}
tmp = tempfile.mkdtemp()
paths = {}
for k, u in FONTS.items():
    paths[k] = os.path.join(tmp, k + '.ttf')
    urllib.request.urlretrieve(u, paths[k])

def font(key, size, weight):
    f = ImageFont.truetype(paths[key], size)
    try:
        f.set_variation_by_axes([weight])
    except Exception:
        pass
    return f

im = Image.new('RGB', (W, H), BG)
d = ImageDraw.Draw(im)
# subtle grid, matching the "systems console" look
for x in range(0, W, 60):
    d.line([(x, 0), (x, H)], fill='#101113')
for y in range(0, H, 60):
    d.line([(0, y), (W, y)], fill='#101113')
d.rectangle([40, 40, W - 41, H - 41], outline=LINE, width=2)
d.rectangle([40, 40, 46, H - 41], fill=ACCENT)

d.text((96, 110), 'AI SOFTWARE ENGINEER', font=font('mono', 26, 500), fill=ACCENT)
d.text((96, 170), 'Abdulwahab', font=font('inter', 104, 700), fill=TEXT)
d.text((96, 285), 'Yusuf', font=font('inter', 104, 700), fill=TEXT)
d.text((96, 435), 'Full-Stack · Web · Mobile · Applied AI', font=font('mono', 30, 500), fill=DIM)
d.line([(96, 500), (W - 96, 500)], fill=LINE, width=2)
d.text((96, 525), 'abdulwahab.yabvil.com', font=font('mono', 28, 500), fill=TEXT)
d.ellipse([W - 330, 535, W - 314, 551], fill=ACCENT)
d.text((W - 300, 525), 'Lagos, Nigeria', font=font('mono', 28, 500), fill=DIM)

out = os.path.join(os.path.dirname(__file__), '..', 'public', 'og-image.png')
im.save(out, optimize=True)
print('wrote', os.path.abspath(out))
