import os
import cv2
import numpy as np
from PIL import Image
from scipy.interpolate import splprep, splev

src_path = r'C:\Users\zevka\.gemini\antigravity-ide\brain\9d024f9a-acf5-45f4-a6fe-7f08b5dcd79c\.user_uploaded\media_1790014036331.png'
img = Image.open(src_path).convert('RGBA')
arr = np.array(img)
alpha = arr[:, :, 3]

_, thresh = cv2.threshold(alpha, 127, 255, cv2.THRESH_BINARY)
contours, _ = cv2.findContours(thresh, cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_NONE)

for c in contours:
    if cv2.contourArea(c) > 2000:
        h_contour = c.reshape(-1, 2)
    else:
        dot_contour = c.reshape(-1, 2)

all_pts = np.vstack([h_contour, dot_contour])
x_min, y_min = all_pts.min(axis=0)
x_max, y_max = all_pts.max(axis=0)

# We want the logo to be nicely proportioned inside viewBox="0 0 100 100"
# Width of logo is 182, height is 159.
# Let's map it so height fills ~80% of 100 (y from 10 to 90), or width fills ~90%
scale = 82.0 / max(x_max - x_min, y_max - y_min)
cx_mid = (x_min + x_max) / 2.0
cy_mid = (y_min + y_max) / 2.0

def norm(x, y):
    nx = 50.0 + (x - cx_mid) * scale
    ny = 50.0 + (y - cy_mid) * scale
    return nx, ny

# Let's smooth the H contour using spline fitting
x_raw = h_contour[:, 0]
y_raw = h_contour[:, 1]
x_sub = np.append(x_raw[::2], x_raw[0])
y_sub = np.append(y_raw[::2], y_raw[0])

tck, u = splprep([x_sub, y_sub], s=1.2, per=True, k=3)
u_fine = np.linspace(0, 1, 280, endpoint=False)
x_smooth, y_smooth = splev(u_fine, tck)

nx_smooth, ny_smooth = norm(x_smooth, y_smooth)

path_d = f"M {nx_smooth[0]:.2f} {ny_smooth[0]:.2f}"
for i in range(1, len(nx_smooth)):
    path_d += f" L {nx_smooth[i]:.2f} {ny_smooth[i]:.2f}"
path_d += " Z"

(dcx, dcy), dr = cv2.minEnclosingCircle(dot_contour)
ndcx, ndcy = norm(dcx, dcy)
ndr = dr * scale

svg = f'''<svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
  <path d="{path_d}" fill="#7A1635" />
  <circle cx="{ndcx:.2f}" cy="{ndcy:.2f}" r="{ndr:.2f}" fill="#7A1635" />
</svg>'''

output_path = r'c:\Users\zevka\OneDrive\Desktop\CareerIQ-v3\frontend\scratch\test_logo_smooth.svg'
with open(output_path, 'w', encoding='utf-8') as f:
    f.write(svg)

print(f"Generated {output_path}")
print(f"Circle: cx={ndcx:.2f}, cy={ndcy:.2f}, r={ndr:.2f}")
print(f"Path d length: {len(path_d)}")
