import numpy as np
from PIL import Image, ImageEnhance, ImageFilter

path = r'C:\Users\zevka\.gemini\antigravity-ide\brain\07c75e34-7290-427f-9a12-a0baf2f026cd\.user_uploaded\media_1790269507874.png'
img = Image.open(path)
arr = np.array(img)

# Visible bounds
alpha = arr[:, :, 3]
y_idx, x_idx = np.where(alpha > 15)
min_x, max_x = x_idx.min(), x_idx.max()
min_y, max_y = y_idx.min(), y_idx.max()

pad = 6
crop_box = (max(0, min_x - pad), max(0, min_y - pad), min(img.width, max_x + pad + 1), min(img.height, max_y + pad + 1))
cropped = img.crop(crop_box)
print("Cropped logo size:", cropped.size)

# Create a square canvas with balanced 12% padding for modern luxury app icons
max_dim = max(cropped.width, cropped.height)
target_size = int(max_dim * 1.25)
square_logo = Image.new("RGBA", (target_size, target_size), (0, 0, 0, 0))
paste_x = (target_size - cropped.width) // 2
paste_y = (target_size - cropped.height) // 2
square_logo.paste(cropped, (paste_x, paste_y), cropped)

# Enhance clarity: subtle unsharp mask
enhanced_master = square_logo.filter(ImageFilter.UnsharpMask(radius=1.5, percent=120, threshold=3))

# Save enhanced PNGs at all standard sizes
enhanced_master.resize((1024, 1024), Image.Resampling.LANCZOS).save(r'frontend/public/logo-1024.png')
enhanced_master.resize((512, 512), Image.Resampling.LANCZOS).save(r'frontend/public/logo-512.png')
enhanced_master.resize((256, 256), Image.Resampling.LANCZOS).save(r'frontend/public/logo.png')
enhanced_master.resize((192, 192), Image.Resampling.LANCZOS).save(r'frontend/public/logo-192.png')
enhanced_master.resize((180, 180), Image.Resampling.LANCZOS).save(r'frontend/public/apple-touch-icon.png')
enhanced_master.resize((64, 64), Image.Resampling.LANCZOS).save(r'frontend/public/icon.png')
enhanced_master.resize((32, 32), Image.Resampling.LANCZOS).save(r'frontend/public/favicon.ico')
enhanced_master.save(r'frontend/public/hirevix_logo_mark.png')

print("Enhanced PNG icons generated successfully!")

# Now let's trace high-fidelity vector paths from the cropped logo
c_arr = np.array(cropped)
c_alpha = c_arr[:, :, 3]
c_r, c_g, c_b = c_arr[:, :, 0], c_arr[:, :, 1], c_arr[:, :, 2]

# Gold mask
gold_mask = (c_r > 150) & (c_g > 130) & (c_b < 170) & (c_alpha > 50)
gy, gx = np.where(gold_mask)
print(f"Gold bounding box: X=[{gx.min()}, {gx.max()}], Y=[{gy.min()}, {gy.max()}]")

cw, ch = cropped.size
g_x1 = gx.min() / cw * 100
g_x2 = gx.max() / cw * 100
g_y1 = gy.min() / ch * 100
g_y2 = gy.max() / ch * 100

gold_w = g_x2 - g_x1
gold_h = g_y2 - g_y1
print(f"Gold rect in 100x100: x={g_x1:.2f}, y={g_y1:.2f}, w={gold_w:.2f}, h={gold_h:.2f}")

# Blue mask: solid visible pixels not gold
blue_mask = (c_alpha > 60) & (~gold_mask)

# RDP
def rdp(points, epsilon):
    if len(points) < 3:
        return points
    start = points[0]
    end = points[-1]
    dx = end[0] - start[0]
    dy = end[1] - start[1]
    line_len = np.hypot(dx, dy)
    if line_len == 0:
        dists = np.hypot(points[:, 0] - start[0], points[:, 1] - start[1])
    else:
        dists = np.abs(dy * points[:, 0] - dx * points[:, 1] + end[0] * start[1] - end[1] * start[0]) / line_len
    idx = np.argmax(dists)
    max_dist = dists[idx]
    if max_dist > epsilon:
        left = rdp(points[:idx+1], epsilon)
        right = rdp(points[idx:], epsilon)
        return np.vstack([left[:-1], right])
    else:
        return np.vstack([start, end])

# Moore-Neighbor
def trace_boundary(mask):
    padded = np.pad(mask, 1, mode='constant', constant_values=False)
    visited = set()
    paths = []
    dirs = [(0, 1), (1, 1), (1, 0), (1, -1), (0, -1), (-1, -1), (-1, 0), (-1, 1)]
    H, W = padded.shape
    for r in range(1, H - 1):
        for c in range(1, W - 1):
            if padded[r, c] and not padded[r, c - 1] and (r, c) not in visited:
                start_p = (r, c)
                curr_p = start_p
                path = [curr_p]
                backtrack_dir = 4
                max_steps = 15000
                step = 0
                while step < max_steps:
                    step += 1
                    found_next = False
                    for i in range(8):
                        d_idx = (backtrack_dir + 1 + i) % 8
                        nr = curr_p[0] + dirs[d_idx][0]
                        nc = curr_p[1] + dirs[d_idx][1]
                        if padded[nr, nc]:
                            next_p = (nr, nc)
                            backtrack_dir = (d_idx + 4) % 8
                            found_next = True
                            break
                    if not found_next or next_p == start_p:
                        break
                    path.append(next_p)
                    visited.add(next_p)
                    curr_p = next_p
                if len(path) > 20:
                    pts = np.array([[p[1] - 1, p[0] - 1] for p in path], dtype=float)
                    paths.append(pts)
    return paths

blue_paths = trace_boundary(blue_mask)
print(f"Traced {len(blue_paths)} paths from high-res logo")

# Simplify and write SVG
svg_paths = []
for pts in blue_paths:
    simplified = rdp(pts, epsilon=0.9)
    norm_x = (simplified[:, 0] / cw) * 100
    norm_y = (simplified[:, 1] / ch) * 100
    d = f"M {norm_x[0]:.2f} {norm_y[0]:.2f} "
    for x, y in zip(norm_x[1:], norm_y[1:]):
        d += f"L {x:.2f} {y:.2f} "
    d += "Z"
    svg_paths.append(d)

combined_blue_d = " ".join(svg_paths)
gold_rect = f'<rect x="{g_x1:.2f}" y="{g_y1:.2f}" width="{gold_w:.2f}" height="{gold_h:.2f}" rx="1.2" fill="#D1B892" />'

# Full standalone SVG
vector_svg = f'''<svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
  <path d="{combined_blue_d}" fill="#1C2651" fill-rule="evenodd" />
  {gold_rect}
</svg>'''

with open(r'frontend/public/logo.svg', 'w') as f:
    f.write(vector_svg)

# App icon SVG with solid navy rounded square background
app_icon_svg = f'''<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
  <rect width="100" height="100" rx="22" fill="#1C2651" />
  <g transform="translate(13, 13) scale(0.74)">
    <path d="{combined_blue_d}" fill="#FFFFFF" fill-rule="evenodd" />
    {gold_rect}
  </g>
</svg>'''

with open(r'frontend/public/icon.svg', 'w') as f:
    f.write(app_icon_svg)

with open(r'frontend/app/icon.svg', 'w') as f:
    f.write(app_icon_svg)

print("Saved vector logo.svg, public/icon.svg, and app/icon.svg!")

# Also save the path string for TSX files
with open(r'scripts/new_logo_path.txt', 'w') as f:
    f.write(combined_blue_d)

print("Wrote new_logo_path.txt successfully!")
