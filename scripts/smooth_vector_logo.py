import numpy as np
from PIL import Image
from scipy.ndimage import gaussian_filter1d

# Load image
img_path = r'C:/Users/zevka/.gemini/antigravity-ide/brain/07c75e34-7290-427f-9a12-a0baf2f026cd/.user_uploaded/media_1790268113928.jpg'
img = Image.open(img_path)
arr = np.array(img)

# Crop
x0, y0, x1, y1 = 124, 126, 208, 209
sub = arr[y0:y1, x0:x1]
w = x1 - x0
h = y1 - y0

# Let's upscale with Lanczos by 6x
scale = 6
pil_sub = Image.fromarray(sub).resize((w * scale, h * scale), Image.Resampling.LANCZOS)
up_arr = np.array(pil_sub)
uw, uh = pil_sub.size

# Gold mask
gold_mask = (up_arr[:, :, 0] > 140) & (up_arr[:, :, 1] > 120) & (up_arr[:, :, 0] > up_arr[:, :, 2] + 10)
cy, cx = uh // 2, uw // 2
gy, gx = np.where(gold_mask)
dists = (gx - cx)**2 + (gy - cy)**2
valid_gold = dists < (40**2)
clean_gold = np.zeros((uh, uw), dtype=bool)
clean_gold[gy[valid_gold], gx[valid_gold]] = True

# Blue mask
brightness = np.max(up_arr, axis=-1)
blue_mask = (brightness > 35) & (~clean_gold)

# Boundary tracing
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
                max_steps = 20000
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
                if len(path) > 30:
                    pts = np.array([[p[1] - 1, p[0] - 1] for p in path], dtype=float)
                    paths.append(pts)
    return paths

blue_paths = trace_boundary(blue_mask)
print(f"Traced {len(blue_paths)} paths")

# Smooth each path with Gaussian filter and periodic boundary condition
def smooth_contour(pts, sigma=2.0, num_samples=None):
    if num_samples is None:
        num_samples = max(20, int(len(pts) / 3))
    # Resample evenly along arc length
    diffs = np.diff(pts, axis=0, prepend=pts[-1:])
    segment_lens = np.hypot(diffs[:, 0], diffs[:, 1])
    total_len = np.sum(segment_lens)
    if total_len == 0:
        return pts
    cum_lens = np.cumsum(segment_lens)
    
    # Target uniform distance
    target_dists = np.linspace(0, total_len, num_samples, endpoint=False)
    sampled_x = np.interp(target_dists, cum_lens, pts[:, 0], period=total_len)
    sampled_y = np.interp(target_dists, cum_lens, pts[:, 1], period=total_len)
    sampled = np.column_stack([sampled_x, sampled_y])
    
    # Smooth with periodic mode
    smooth_x = gaussian_filter1d(sampled[:, 0], sigma=sigma, mode='wrap')
    smooth_y = gaussian_filter1d(sampled[:, 1], sigma=sigma, mode='wrap')
    return np.column_stack([smooth_x, smooth_y])

# Convert points to smooth cubic Bézier SVG path
def points_to_svg_cubic(pts, uw, uh):
    # pts is (N, 2) in image coords
    # Normalize to 100x100
    norm = pts / np.array([uw, uh]) * 100
    N = len(norm)
    if N < 3:
        return ""
    
    # Standard Catmull-Rom to Cubic Bezier conversion for closed loops
    d = f"M {norm[0, 0]:.2f} {norm[0, 1]:.2f} "
    for i in range(N):
        p0 = norm[(i - 1) % N]
        p1 = norm[i]
        p2 = norm[(i + 1) % N]
        p3 = norm[(i + 2) % N]
        
        # Catmull-Rom tangents
        t1 = (p2 - p0) / 6.0
        t2 = (p3 - p1) / 6.0
        
        c1 = p1 + t1
        c2 = p2 - t2
        
        d += f"C {c1[0]:.2f} {c1[1]:.2f}, {c2[0]:.2f} {c2[1]:.2f}, {p2[0]:.2f} {p2[1]:.2f} "
    d += "Z"
    return d

svg_path_strs = []
for pts in blue_paths:
    smoothed = smooth_contour(pts, sigma=2.2, num_samples=int(len(pts) * 0.4))
    path_d = points_to_svg_cubic(smoothed, uw, uh)
    if path_d:
        svg_path_strs.append(path_d)

# Gold dot coordinates
gy, gx = np.where(clean_gold)
g_norm_x = (gx / uw) * 100
g_norm_y = (gy / uh) * 100
min_gx, max_gx = g_norm_x.min(), g_norm_x.max()
min_gy, max_gy = g_norm_y.min(), g_norm_y.max()
gw = max_gx - min_gx
gh = max_gy - min_gy

gold_svg = f'<rect x="{min_gx:.2f}" y="{min_gy:.2f}" width="{gw:.2f}" height="{gh:.2f}" rx="1.5" fill="#D4AF37" />'

full_svg = f'''<svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
  <path d="{" ".join(svg_path_strs)}" fill="#1E264D" fill-rule="evenodd" />
  {gold_svg}
</svg>'''

with open(r'frontend/public/test-logo-vector-smooth.svg', 'w') as f:
    f.write(full_svg)

print("Saved frontend/public/test-logo-vector-smooth.svg successfully!")
