import numpy as np
from PIL import Image

img = Image.open(r'C:/Users/zevka/.gemini/antigravity-ide/brain/07c75e34-7290-427f-9a12-a0baf2f026cd/.user_uploaded/media_1790268113928.jpg')
arr = np.array(img)

# Upscale logo region
x0, y0, x1, y1 = 124, 126, 208, 209
sub = arr[y0:y1, x0:x1]
w = x1 - x0
h = y1 - y0

# Let's upscale by 8x with lanczos
pil_sub = Image.fromarray(sub).resize((w * 8, h * 8), Image.Resampling.LANCZOS)
up_arr = np.array(pil_sub)
uw, uh = pil_sub.size

# Separate gold dot and blue
gold_mask = (up_arr[:, :, 0] > 140) & (up_arr[:, :, 1] > 120) & (up_arr[:, :, 0] > up_arr[:, :, 2] + 10)
# Clean gold mask (keep only the center cluster)
cy, cx = uh // 2, uw // 2
gy, gx = np.where(gold_mask)
dists = (gx - cx)**2 + (gy - cy)**2
# Keep within 60 px of center
valid_gold = dists < (60**2)
gold_mask = np.zeros((uh, uw), dtype=bool)
gold_mask[gy[valid_gold], gx[valid_gold]] = True

# Blue mask: brightness > 40 and not gold
brightness = np.max(up_arr, axis=-1)
blue_mask = (brightness > 35) & (~gold_mask)

print("uw, uh:", uw, uh)
print("Gold points:", np.sum(gold_mask))
print("Blue points:", np.sum(blue_mask))

# Find contours of binary masks using marching squares or edge detection
# Let's find boundary pixels of blue_mask
def get_contours(mask):
    # Pad mask
    padded = np.pad(mask, 1, mode='constant', constant_values=False)
    # Edge detection: pixel is 1 and at least one 4-neighbor is 0
    eroded = padded[1:-1, 1:-1] & padded[0:-2, 1:-1] & padded[2:, 1:-1] & padded[1:-1, 0:-2] & padded[1:-1, 2:]
    edge = mask & (~eroded)
    return edge

# Let's save a clean SVG using potrace-like or SVG polygon representation, or let's create a beautiful SVG
# Let's inspect gold center and size
gy, gx = np.where(gold_mask)
min_gx, max_gx = gx.min() / uw * 100, gx.max() / uw * 100
min_gy, max_gy = gy.min() / uh * 100, gy.max() / uh * 100
gold_cx = (min_gx + max_gx) / 2
gold_cy = (min_gy + max_gy) / 2
gold_w = max_gx - min_gx
gold_h = max_gy - min_gy
print(f"Gold in 100x100: center=({gold_cx:.2f}, {gold_cy:.2f}), size=({gold_w:.2f}, {gold_h:.2f})")
