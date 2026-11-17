import numpy as np
from PIL import Image

img_path = r'C:/Users/zevka/.gemini/antigravity-ide/brain/07c75e34-7290-427f-9a12-a0baf2f026cd/.user_uploaded/media_1790268113928.jpg'
img = Image.open(img_path)
arr = np.array(img)

# Crop logo bounds with small 2px margin
x0, y0, x1, y1 = 124, 126, 208, 209
sub = arr[y0:y1, x0:x1]
w = x1 - x0
h = y1 - y0

# Scale 4x for clean resolution
scale = 4
pil_sub = Image.fromarray(sub).resize((w * scale, h * scale), Image.Resampling.LANCZOS)
up_arr = np.array(pil_sub)
uw, uh = pil_sub.size

# Separate gold dot
gold_mask = (up_arr[:, :, 0] > 140) & (up_arr[:, :, 1] > 120) & (up_arr[:, :, 0] > up_arr[:, :, 2] + 10)
cy, cx = uh // 2, uw // 2
gy, gx = np.where(gold_mask)
dists = (gx - cx)**2 + (gy - cy)**2
valid_gold = dists < (30**2)
clean_gold = np.zeros((uh, uw), dtype=bool)
clean_gold[gy[valid_gold], gx[valid_gold]] = True

# Blue mask
brightness = np.max(up_arr, axis=-1)
blue_mask = (brightness > 35) & (~clean_gold)

# Ramer-Douglas-Peucker algorithm
def rdp(points, epsilon):
    if len(points) < 3:
        return points
    start = points[0]
    end = points[-1]
    # Line distance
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

# Moore-Neighbor Tracing
def trace_boundary(mask):
    padded = np.pad(mask, 1, mode='constant', constant_values=False)
    visited = set()
    paths = []
    
    # Directions: E, SE, S, SW, W, NW, N, NE
    dirs = [(0, 1), (1, 1), (1, 0), (1, -1), (0, -1), (-1, -1), (-1, 0), (-1, 1)]
    
    H, W = padded.shape
    for r in range(1, H - 1):
        for c in range(1, W - 1):
            if padded[r, c] and not padded[r, c - 1] and (r, c) not in visited:
                # Found a boundary pixel
                start_p = (r, c)
                curr_p = start_p
                path = [curr_p]
                backtrack_dir = 4 # Entered from West (W)
                
                max_steps = 10000
                step = 0
                while step < max_steps:
                    step += 1
                    # Start scanning clockwise from backtrack_dir + 1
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
                
                if len(path) > 15: # Filter out tiny noise
                    # Convert to (x, y) coordinates relative to original image
                    pts = np.array([[p[1] - 1, p[0] - 1] for p in path], dtype=float)
                    paths.append(pts)
    return paths

blue_paths = trace_boundary(blue_mask)
print(f"Found {len(blue_paths)} blue boundary contours")

# Simplify and write SVG
viewBox = "0 0 100 100"
svg_paths = []

for idx, pts in enumerate(blue_paths):
    simplified = rdp(pts, epsilon=1.2)
    # Normalize to 100x100
    norm_x = (simplified[:, 0] / uw) * 100
    norm_y = (simplified[:, 1] / uh) * 100
    
    # Build path d
    d = f"M {norm_x[0]:.2f} {norm_y[0]:.2f} "
    for x, y in zip(norm_x[1:], norm_y[1:]):
        d += f"L {x:.2f} {y:.2f} "
    d += "Z"
    svg_paths.append(d)

# Also trace or render gold dot
gy, gx = np.where(clean_gold)
if len(gy) > 0:
    g_norm_x = (gx / uw) * 100
    g_norm_y = (gy / uh) * 100
    cx = (g_norm_x.min() + g_norm_x.max()) / 2
    cy = (g_norm_y.min() + g_norm_y.max()) / 2
    rx = (g_norm_x.max() - g_norm_x.min()) / 2
    ry = (g_norm_y.max() - g_norm_y.min()) / 2
    gold_svg = f'<rect x="{g_norm_x.min():.2f}" y="{g_norm_y.min():.2f}" width="{rx*2:.2f}" height="{ry*2:.2f}" rx="1" fill="#D4AF37" />'
else:
    gold_svg = ""

combined_blue_d = " ".join(svg_paths)

svg_content = f'''<svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
  <path d="{combined_blue_d}" fill="#1E264D" fill-rule="evenodd" />
  {gold_svg}
</svg>'''

with open(r"frontend/public/test-logo-vector.svg", "w") as f:
    f.write(svg_content)

print(f"Wrote frontend/public/test-logo-vector.svg with {len(svg_paths)} paths, d length: {len(combined_blue_d)}")
