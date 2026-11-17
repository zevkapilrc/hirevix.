import os
import cv2
import numpy as np
from PIL import Image

src_path = r'C:\Users\zevka\.gemini\antigravity-ide\brain\9d024f9a-acf5-45f4-a6fe-7f08b5dcd79c\.user_uploaded\media_1790014036331.png'
frontend_public = r'c:\Users\zevka\OneDrive\Desktop\CareerIQ-v3\frontend\public'

img = Image.open(src_path).convert('RGBA')
arr = np.array(img)

# Exact Burgundy RGB: #7A1635 = (122, 22, 53)
BURGUNDY_RGB = (122, 22, 53)

# 1. Create full-size recolored image (1024x1024)
recolored_full = np.zeros_like(arr)
recolored_full[:, :, 0] = BURGUNDY_RGB[0]
recolored_full[:, :, 1] = BURGUNDY_RGB[1]
recolored_full[:, :, 2] = BURGUNDY_RGB[2]
recolored_full[:, :, 3] = arr[:, :, 3] # preserve alpha

# Find tight bounding box
alpha = arr[:, :, 3]
y_idx, x_idx = np.where(alpha > 5)
min_x, max_x = x_idx.min(), x_idx.max()
min_y, max_y = y_idx.min(), y_idx.max()
w = max_x - min_x + 1
h = max_y - min_y + 1
print(f"Tight bbox: x=[{min_x}, {max_x}] (w={w}), y=[{min_y}, {max_y}] (h={h})")

# Add 5% padding around tight bbox
pad_x = int(w * 0.08)
pad_y = int(h * 0.08)
crop_x1 = max(0, min_x - pad_x)
crop_y1 = max(0, min_y - pad_y)
crop_x2 = min(1024, max_x + pad_x)
crop_y2 = min(1024, max_y + pad_y)

cropped_burgundy = recolored_full[crop_y1:crop_y2, crop_x1:crop_x2]
cropped_pil = Image.fromarray(cropped_burgundy, 'RGBA')

# Save PNGs in frontend/public
cropped_pil.save(os.path.join(frontend_public, 'logo.png'), 'PNG')
cropped_pil.resize((512, 512), Image.Resampling.LANCZOS).save(os.path.join(frontend_public, 'logo-512.png'), 'PNG')
cropped_pil.resize((192, 192), Image.Resampling.LANCZOS).save(os.path.join(frontend_public, 'logo-192.png'), 'PNG')
cropped_pil.resize((64, 64), Image.Resampling.LANCZOS).save(os.path.join(frontend_public, 'icon.png'), 'PNG')
cropped_pil.resize((32, 32), Image.Resampling.LANCZOS).save(os.path.join(frontend_public, 'favicon.ico'), format='ICO')
print("Saved PNG assets successfully.")

# 2. Extract SVG Vector Paths using subpixel contours
# Use alpha mask
_, thresh = cv2.threshold(alpha, 127, 255, cv2.THRESH_BINARY)
contours, _ = cv2.findContours(thresh, cv2.RETR_TREE, cv2.CHAIN_APPROX_NONE)

# Separate H shape and Dot
# Dot has smaller area and is at bottom right
h_contour = None
dot_contour = None

for c in contours:
    area = cv2.contourArea(c)
    bx, by, bw, bh = cv2.boundingRect(c)
    if area < 2000 and bw < 50:
        dot_contour = c
    else:
        h_contour = c

print(f"H contour points: {len(h_contour)}, Dot points: {len(dot_contour)}")

# Let's smooth the H contour using approxPolyDP with a tiny epsilon (e.g. 0.45) for ultra-clean curves
h_approx = cv2.approxPolyDP(h_contour, 0.45, True)
print(f"H approx points: {len(h_approx)}")

# Normalize coordinates relative to (min_x, min_y)
# Let's create an SVG viewBox from 0 0 w h (183 x 161)
# or with slight margin viewBox="0 0 200 180"
view_w = w + 16
view_h = h + 16
offset_x = min_x - 8
offset_y = min_y - 8

# Build SVG path for H
h_pts = h_approx.reshape(-1, 2)
path_d = f"M {h_pts[0][0] - offset_x:.2f} {h_pts[0][1] - offset_y:.2f}"
for pt in h_pts[1:]:
    path_d += f" L {pt[0] - offset_x:.2f} {pt[1] - offset_y:.2f}"
path_d += " Z"

# Dot can be represented as an exact circle
(dot_cx, dot_cy), dot_radius = cv2.minEnclosingCircle(dot_contour)
dot_svg_cx = dot_cx - offset_x
dot_svg_cy = dot_cy - offset_y

svg_content = f'''<svg viewBox="0 0 {view_w} {view_h}" fill="none" xmlns="http://www.w3.org/2000/svg">
  <path d="{path_d}" fill="#7A1635" />
  <circle cx="{dot_svg_cx:.2f}" cy="{dot_svg_cy:.2f}" r="{dot_radius:.2f}" fill="#7A1635" />
</svg>
'''

with open(os.path.join(frontend_public, 'logo.svg'), 'w', encoding='utf-8') as f:
    f.write(svg_content)

with open(os.path.join(frontend_public, 'icon.svg'), 'w', encoding='utf-8') as f:
    f.write(svg_content)

print(f"Saved logo.svg and icon.svg with viewBox='0 0 {view_w} {view_h}'.")
