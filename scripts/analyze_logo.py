import os
from PIL import Image
import numpy as np

img_path = r'C:/Users/zevka/.gemini/antigravity-ide/brain/07c75e34-7290-427f-9a12-a0baf2f026cd/.user_uploaded/media_1790268113928.jpg'
img = Image.open(img_path)
print("Image size:", img.size)

arr = np.array(img)
# Bounding box of non-black
mask = np.any(arr > 30, axis=-1)
rows = np.where(np.any(mask, axis=1))[0]
cols = np.where(np.any(mask, axis=0))[0]

print(f"Y bounds: {rows[0]} to {rows[-1]}, X bounds: {cols[0]} to {cols[-1]}")
# Print color distribution in the logo
logo_pixels = arr[rows[0]:rows[-1]+1, cols[0]:cols[-1]+1]
print("Sub-region shape:", logo_pixels.shape)

# Let's inspect the colors
# We have blue strokes, gold dot, and black inside/outside
print("Writing cropped and transparent versions...")
# Create a transparent PNG where black (or near black) becomes transparent
rgba = np.zeros((arr.shape[0], arr.shape[1], 4), dtype=np.uint8)
# Brightness threshold
brightness = np.max(arr, axis=-1)
alpha = np.clip((brightness.astype(float) - 15) / (80 - 15) * 255, 0, 255).astype(np.uint8)
rgba[:, :, :3] = arr
rgba[:, :, 3] = alpha

# Crop to content with padding
pad = 10
y1 = max(0, rows[0] - pad)
y2 = min(arr.shape[0], rows[-1] + pad + 1)
x1 = max(0, cols[0] - pad)
x2 = min(arr.shape[1], cols[-1] + pad + 1)

cropped_rgba = Image.fromarray(rgba[y1:y2, x1:x2])
cropped_rgba.save(r'frontend/public/hirevix_logo_mark.png')
print("Saved cropped transparent PNG to frontend/public/hirevix_logo_mark.png, size:", cropped_rgba.size)

# Also let's inspect the blue color values
# Find pixels that are clearly blue (B > R, B > G, and brightness > 40)
blue_mask = (arr[:, :, 2].astype(int) > arr[:, :, 0].astype(int) + 15) & (brightness > 40)
blue_pixels = arr[blue_mask]
mean_blue = np.median(blue_pixels, axis=0).astype(int)
print(f"Median blue color: RGB({mean_blue[0]}, {mean_blue[1]}, {mean_blue[2]}) -> #{mean_blue[0]:02x}{mean_blue[1]:02x}{mean_blue[2]:02x}")

# Max intensity blue
sorted_blues = sorted(blue_pixels, key=lambda p: int(p[2]), reverse=True)
top_blues = sorted_blues[:10]
for p in top_blues:
    print(f"Peak blue: RGB({p[0]}, {p[1]}, {p[2]}) -> #{p[0]:02x}{p[1]:02x}{p[2]:02x}")
