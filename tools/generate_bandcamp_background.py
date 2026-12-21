"""Generates a Bandcamp page background: 1280x1440px, brutalist concrete texture,
dark cold-wave gradient, matching the project's visual identity (#0a0a0a base,
grey brutalist towers, minimal noise/grain, subtle horizontal lines like rebar
or a distant waveform)."""

import numpy as np
from PIL import Image, ImageDraw, ImageFilter

W, H = 1280, 1440
rng = np.random.default_rng(7)

# Base vertical gradient: near-black at top/bottom, slightly lighter grey mid,
# echoing the header's dark-to-light-to-dark gradient.
top = np.array([8, 8, 8])
mid = np.array([26, 26, 26])
bottom = np.array([6, 6, 6])

y = np.linspace(0, 1, H)
grad = np.where(
    (y < 0.5)[:, None],
    top + (mid - top) * (y[:, None] / 0.5),
    mid + (bottom - mid) * ((y[:, None] - 0.5) / 0.5),
)  # shape (H, 3)
img_arr = np.tile(grad[:, None, :], (1, W, 1)).astype(np.float32)  # shape (H, W, 3)

# Concrete grain: fine multiplicative noise
noise = rng.normal(0, 6, (H, W, 1))
img_arr += noise

# Coarser blotches for concrete texture (low-frequency noise upsampled)
blotch = rng.normal(0, 1, (H // 16, W // 16))
blotch_img = Image.fromarray(((blotch - blotch.min()) / (blotch.max() - blotch.min()) * 255).astype(np.uint8))
blotch_img = blotch_img.resize((W, H), Image.BICUBIC)
blotch_arr = (np.array(blotch_img).astype(np.float32) - 127) * 0.06
img_arr += blotch_arr[:, :, None]

img_arr = np.clip(img_arr, 0, 255).astype(np.uint8)
img = Image.fromarray(img_arr, mode="RGB")

# Subtle brutalist grid: faint vertical column lines (like concrete pillars / San Borja facade)
draw = ImageDraw.Draw(img, "RGBA")
col_spacing = 128
for x in range(0, W, col_spacing):
    draw.line([(x, 0), (x, H)], fill=(255, 255, 255, 6), width=1)

# Faint horizontal waveform-like line motif, echoing the Bandcamp header SVG
for i in range(6):
    yy = int(H * (0.15 + i * 0.14))
    points = []
    for x in range(0, W, 6):
        wobble = 4 * np.sin(x / 22 + i) + rng.normal(0, 0.6)
        points.append((x, yy + wobble))
    draw.line(points, fill=(255, 255, 255, 8), width=1)

# Slight vignette
vignette = Image.new("L", (W, H), 0)
vdraw = ImageDraw.Draw(vignette)
vdraw.ellipse([-W * 0.3, -H * 0.2, W * 1.3, H * 1.2], fill=80)
vignette = vignette.filter(ImageFilter.GaussianBlur(220))
black = Image.new("RGB", (W, H), (0, 0, 0))
img = Image.composite(img, black, vignette)

img.save("bandcamp-page-background.jpg", quality=92)
print("saved", img.size)
