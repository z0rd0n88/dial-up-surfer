from PIL import Image, ImageDraw, ImageFont
import os, sys
OUT = "/home/claude/w/icon-options"
os.makedirs(OUT, exist_ok=True)
S = 4  # supersample
N = 128 * S

def font(sz, bold=True):
    for p in ["/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf", "/usr/share/fonts/truetype/liberation/LiberationSans-Bold.ttf"]:
        if os.path.exists(p):
            return ImageFont.truetype(p, sz * S)
    return ImageFont.load_default()

def save(im, name):
    big = im.resize((128, 128), Image.LANCZOS)
    big.save(f"{OUT}/{name}-128.png")
    big.resize((48, 48), Image.LANCZOS).save(f"{OUT}/{name}-48.png")
    big.resize((16, 16), Image.LANCZOS).save(f"{OUT}/{name}-16.png")

def r(d, box, fill=None, outline=None, w=1):
    d.rectangle([v * S for v in box], fill=fill, outline=outline, width=w * S)

# A: Windows-95 style window with hourglass
a = Image.new("RGBA", (N, N), (0, 0, 0, 0)); d = ImageDraw.Draw(a)
r(d, (6, 14, 122, 116), fill="#c0c0c0", outline="#000000", w=2)
r(d, (9, 17, 119, 33), fill="#000080")
d.text((14 * S, 17 * S), "90s", font=font(13), fill="white")
for i, x in enumerate((90, 101, 110)):
    r(d, (x, 20, x + 8, 30), fill="#c0c0c0", outline="#ffffff")
r(d, (14, 40, 114, 108), fill="#ffffff", outline="#808080", w=2)
# hourglass
cx = 64
d.polygon([(46 * S, 48 * S), (82 * S, 48 * S), (64 * S, 76 * S)], fill="#ff00cc", outline="#000", width=2 * S)
d.polygon([(46 * S, 104 * S), (82 * S, 104 * S), (64 * S, 76 * S)], fill="#00aaff", outline="#000", width=2 * S)
r(d, (42, 44, 86, 48), fill="#000"); r(d, (42, 104, 86, 108), fill="#000")
save(a, "A-win95-hourglass")

# B: beige modem with LEDs and phone cable
b = Image.new("RGBA", (N, N), (0, 0, 0, 0)); d = ImageDraw.Draw(b)
d.rounded_rectangle([8 * S, 46 * S, 120 * S, 98 * S], radius=8 * S, fill="#d9d2b8", outline="#4a4636", width=3 * S)
r(d, (14, 52, 114, 60), fill="#bdb597")
for i, c in enumerate(["#22dd44", "#22dd44", "#ffcc00", "#ff3322", "#22dd44"]):
    x = 20 + i * 14
    d.ellipse([(x) * S, 72 * S, (x + 8) * S, 80 * S], fill=c, outline="#222", width=S)
d.text((20 * S, 82 * S), "56K", font=font(11), fill="#4a4636")
# cable
d.line([(116 * S, 96 * S), (120 * S, 108 * S), (96 * S, 118 * S), (64 * S, 112 * S)], fill="#333", width=4 * S, joint="curve")
r(d, (56, 108, 66, 118), fill="#eeeeee", outline="#333", w=2)
# signal waves
for i, rad in enumerate((12, 20, 28)):
    d.arc([(64 - rad) * S, (34 - rad) * S, (64 + rad) * S, (34 + rad) * S], 215, 325, fill="#0055cc", width=4 * S)
save(b, "B-modem")

# C: neon sunset wave surfer, 90s memphis
c = Image.new("RGBA", (N, N), (0, 0, 0, 0)); d = ImageDraw.Draw(c)
d.rounded_rectangle([4 * S, 4 * S, 124 * S, 124 * S], radius=22 * S, fill="#2b0f54")
for i in range(16):  # sunset stripes
    t = i / 15
    col = (255, int(60 + 150 * t), int(150 - 100 * t))
    d.ellipse([34 * S, 20 * S, 94 * S, 80 * S], fill=None)
d.ellipse([34 * S, 22 * S, 94 * S, 82 * S], fill="#ff3d9a")
d.ellipse([34 * S, 22 * S, 94 * S, 62 * S], fill="#ffb02e")
for y in (52, 60, 68, 76):
    r(d, (30, y, 98, y + 2 + (y - 52) // 8), fill="#2b0f54")
# wave
pts = [(4, 104), (28, 88), (52, 82), (76, 90), (100, 80), (124, 94), (124, 124), (4, 124)]
d.polygon([(x * S, y * S) for x, y in pts], fill="#00e5ff")
d.line([(x * S, y * S) for x, y in pts[:-2]], fill="#ffffff", width=3 * S, joint="curve")
# squiggle + triangle memphis
d.line([(14 * S, 24 * S), (20 * S, 18 * S), (26 * S, 24 * S), (32 * S, 18 * S)], fill="#ffee00", width=3 * S)
d.polygon([(104 * S, 16 * S), (118 * S, 16 * S), (111 * S, 30 * S)], outline="#00ff9d", width=3 * S)
d.text((46 * S, 94 * S), "90s", font=font(24), fill="#2b0f54")
save(c, "C-neon-wave")
