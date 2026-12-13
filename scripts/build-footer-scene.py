"""Builds the layers for the footer sunflower scene (components/SunflowerScene.vue)
from the source painting.

    python3 scripts/build-footer-scene.py scripts/footer-scene-source.webp

The footer is a wide strip: the mountains and the middle of the field from the
painting, with the painting's big sunflowers moved up to stand along the front
edge. The component's shader prints it in engraved ink lines and one spot
colour.

Writes to public/assets/images/footer-scene/:
  base.webp       the strip, sky cut away
  flower-N.webp   each front sunflower head, feathered, on transparency
  still.webp      everything composed: shown before the scene loads and when
                  motion is reduced
  wind.png        tileable displacement map: calm over the mountains, strongest
                  at the front (R = x push, G = y push, 128 = none)
  scene.json      sizes plus each flower's place, radius and scale
"""
import json, sys
import cv2
import numpy as np
from PIL import Image, ImageFilter, ImageDraw

SRC = sys.argv[1]
OUT = 'public/assets/images/footer-scene'

# How tall the strip is, in painting pixels below the highest mountain peak.
VIEW_HEIGHT = 430

# Big sunflower heads in the source painting (centre x, centre y, radius) and
# where each stands in the strip (x, y, scale). Heads sit low so the front
# edge crops them, like flowers right in front of you.
FLOWERS = [
    ((190, 680, 165), (150, 418, 0.78)),
    ((1490, 782, 145), (1545, 414, 0.82)),
    ((590, 612, 92), (585, 400, 0.9)),
    ((1020, 672, 92), (1065, 412, 0.95)),
    ((1360, 630, 92), (1300, 388, 0.78)),
    ((860, 722, 82), (835, 384, 0.8)),
    ((1250, 842, 82), (365, 392, 0.74)),
]

src_bgr = cv2.imread(SRC)
im_orig = Image.fromarray(cv2.cvtColor(src_bgr, cv2.COLOR_BGR2RGB))
a = np.asarray(im_orig).astype(int)
R, G, B = a[..., 0], a[..., 1], a[..., 2]
h, w = R.shape

# --- Calm the impasto a little (the component prints the field in ink lines
# and one spot colour, so it needs shapes more than brush texture), but keep
# the petals and flower centres sharp.
soft = cv2.bilateralFilter(src_bgr, 7, 30, 5)
im = Image.fromarray(cv2.cvtColor(soft, cv2.COLOR_BGR2RGB))

# --- Sky: everything above the land (mountains, tree, house) per column,
# found on the original colours.
land = (B >= R - 20) | (G >= R) | (R < 160) | ((G < 140) & (B < 100))
ridge = np.full(w, h)
for x in range(w):
    col = land[:, x]
    for y in range(h - 6):
        if col[y:y + 6].all():
            ridge[x] = y
            break
k = 9
pad = np.pad(ridge, (k, k), mode='edge')
ridge = np.array([int(np.median(pad[i:i + 2 * k + 1])) for i in range(w)])
alpha = np.zeros((h, w), np.uint8)
for x in range(w):
    alpha[ridge[x]:, x] = 255
alpha_img = Image.fromarray(alpha).filter(ImageFilter.GaussianBlur(1.2))
top = int(ridge.min())

def soft_disc(size, radius, feather):
    m = Image.new('L', (size, size), 0)
    ImageDraw.Draw(m).ellipse((size / 2 - radius, size / 2 - radius, size / 2 + radius, size / 2 + radius), fill=255)
    return m.filter(ImageFilter.GaussianBlur(feather))

# --- Base: the strip.
box = (0, top, w, top + VIEW_HEIGHT)
base = im.convert('RGBA')
base.putalpha(alpha_img)
base = base.crop(box)
base.save(f'{OUT}/base.webp', 'WEBP', quality=88, method=6)

# --- Flowers: feathered circular heads, scaled for where they stand.
front = Image.new('RGBA', base.size, (0, 0, 0, 0))
meta = []
for i, ((cx, cy, r), (x, y, scale)) in enumerate(FLOWERS, 1):
    size = int(r * 2.5)
    x0, y0 = cx - size // 2, cy - size // 2
    piece = im.crop((x0, y0, x0 + size, y0 + size)).convert('RGBA')
    piece.putalpha(soft_disc(size, r * 1.04, r * 0.14))
    out_size = int(size * scale)
    piece = piece.resize((out_size, out_size), Image.LANCZOS)
    piece.save(f'{OUT}/flower-{i}.webp', 'WEBP', quality=90, method=6)
    # alpha_composite takes no negative offsets: trim the piece to the strip.
    ox, oy = int(x - out_size / 2), int(y - out_size / 2)
    cut = piece.crop((max(0, -ox), max(0, -oy), min(out_size, w - ox), min(out_size, VIEW_HEIGHT - oy)))
    front.alpha_composite(cut, (max(0, ox), max(0, oy)))
    meta.append({'src': f'flower-{i}.webp', 'x': x, 'y': y, 'r': round(r * scale), 'size': out_size})

# --- Still: the same print the component's shader makes (keep the two in
# step). Printed at twice the size for clean lines, then brought back to
# painting size and a 16-colour palette, which keeps line art small.
INK = np.array([0x33, 0x33, 0x33]) / 255
SPOT = np.array([0xf0, 0xb4, 0x3c]) / 255
PAPER = np.array([1.0, 1.0, 1.0])
SCALE = 2
SPACING = 3.5 * SCALE  # the live lines are 3 CSS px, about 3.5 painting px on a laptop

def smoothstep(e0, e1, x):
    t = np.clip((x - e0) / (e1 - e0), 0, 1)
    return t * t * (3 - 2 * t)

def spot_of(rgb, a):
    mx = rgb.max(-1); mn = rgb.min(-1)
    sat = np.where(mx > 0, (mx - mn) / np.maximum(mx, 1e-6), 0)
    rmax = (rgb[..., 0] >= mx) & (mx > mn)
    hue = np.where(rmax, (rgb[..., 1] - rgb[..., 2]) / np.maximum(mx - mn, 1e-6) * 60, -1)
    return (a > 0) * smoothstep(0.56, 0.6, sat) * smoothstep(0.7, 0.74, mx) \
        * smoothstep(24, 28, hue) * (1 - smoothstep(56, 62, hue))

def print_layer(layer, spot_on):
    big = layer.resize((layer.width * SCALE, layer.height * SCALE), Image.LANCZOS)
    arr = np.asarray(big).astype(float) / 255
    rgb, a = arr[..., :3], arr[..., 3]
    l = rgb @ np.array([0.299, 0.587, 0.114])
    spot = spot_of(rgb, a) * spot_on
    edge = np.abs(np.roll(spot, -SCALE, 1) - np.roll(spot, SCALE, 1)) + np.abs(np.roll(spot, -SCALE, 0) - np.roll(spot, SCALE, 0))
    outline = smoothstep(0.35, 0.9, edge)
    tone = np.clip((0.74 - l) / 0.56, 0, 1) ** 1.35 * np.where(spot > 0, 1 - 0.65 * spot, 1)
    ys, xs = np.mgrid[0:big.height, 0:big.width]
    u = (xs + ys) * 0.70710678 + (l - 0.5) * 2.5 * SCALE
    dist = np.abs(np.mod(u / SPACING, 1) - 0.5) * SPACING
    half = tone * SPACING * 0.5
    ink = (1 - smoothstep(half - 0.7, half + 0.7, dist)) * (tone >= 0.04)
    ink = np.maximum(ink, outline)
    paper_a = smoothstep(0.85, 0.97, a) if spot_on else a
    spot_a, ink_a = spot * a, ink * a
    # Premultiplied stack: paper, then yellow, then ink.
    c = PAPER * paper_a[..., None]; ca = paper_a
    c = SPOT * spot_a[..., None] + c * (1 - spot_a[..., None]); ca = spot_a + ca * (1 - spot_a)
    c = INK * ink_a[..., None] + c * (1 - ink_a[..., None]); ca = ink_a + ca * (1 - ink_a)
    out = np.dstack([c / np.maximum(ca, 1e-6)[..., None], ca])
    return Image.fromarray((out.clip(0, 1) * 255).astype(np.uint8))

still = print_layer(base, 0)
still.alpha_composite(print_layer(front, 1))
still = still.resize(base.size, Image.LANCZOS).quantize(16, method=Image.Quantize.FASTOCTREE).convert('RGBA')
still.save(f'{OUT}/still.webp', 'WEBP', lossless=True, quality=100, method=6)

# --- Wind: tileable in x (whole sine periods), ramped by depth so the
# mountains stay still.
WW, WH = 1024, 256
xs = np.linspace(0, 2 * np.pi, WW, endpoint=False)
ys = np.linspace(0, 1, WH)
rng = np.random.default_rng(7)
def field():
    f = np.zeros((WH, WW))
    for period, amp in [(2, 1.0), (3, 0.6), (5, 0.4), (8, 0.25), (13, 0.15)]:
        phase = rng.uniform(0, 2 * np.pi)
        wobble = rng.uniform(1.5, 4.0)
        f += amp * np.sin(period * xs[None, :] + phase + wobble * ys[:, None] * np.pi)
    return f / np.abs(f).max()
ramp = np.clip((ys - 0.45) / 0.4, 0, 1)[:, None] ** 1.3
rx = 128 + 110 * field() * ramp
gy = 128 + 60 * field() * ramp
wind = np.stack([rx, gy, np.full_like(rx, 128)], -1).clip(0, 255).astype(np.uint8)
Image.fromarray(wind).save(f'{OUT}/wind.png')

json.dump({'width': w, 'height': VIEW_HEIGHT, 'flowers': meta}, open(f'{OUT}/scene.json', 'w'), indent=2)
print('strip', (w, VIEW_HEIGHT), 'top', top, 'flowers', len(meta))
