import os
import numpy as np
from PIL import Image

def rdp(points, epsilon):
    if len(points) <= 2:
        return points
    start = points[0]
    end = points[-1]
    seg = end - start
    seg_len = np.linalg.norm(seg)
    if seg_len < 1e-6:
        dists = np.linalg.norm(points - start, axis=1)
    else:
        # 2D cross product: |dx * (y - y0) - dy * (x - x0)| / seg_len
        dx, dy = seg[0], seg[1]
        diffs = points - start
        dists = np.abs(dx * diffs[:, 1] - dy * diffs[:, 0]) / seg_len
    idx = np.argmax(dists)
    max_dist = dists[idx]
    if max_dist > epsilon:
        left = rdp(points[:idx+1], epsilon)
        right = rdp(points[idx:], epsilon)
        return np.vstack([left[:-1], right])
    else:
        return np.vstack([start, end])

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
                max_steps = 35000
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
                if len(path) > 20: # Filter out tiny noise
                    pts = np.array([[p[1] - 1, p[0] - 1] for p in path], dtype=float)
                    paths.append(pts)
    return paths

def main():
    os.makedirs('scratch/logo_inspect', exist_ok=True)
    
    # 1. MARK TRACE
    mark = Image.open('scratch/logo_inspect/crop_primary_mark.png').convert('RGB')
    arr = np.array(mark)
    bg = np.array([243, 239, 227])
    diff = np.abs(arr.astype(int) - bg).sum(axis=-1)
    fg = diff > 40
    y_idx, x_idx = np.where(fg)
    tight_mark = mark.crop((x_idx.min(), y_idx.min(), x_idx.max() + 1, y_idx.max() + 1))

    scale = 6
    highres_mark = tight_mark.resize((tight_mark.width * scale, tight_mark.height * scale), Image.Resampling.LANCZOS)
    hr_arr = np.array(highres_mark)
    hr_diff = np.abs(hr_arr.astype(int) - bg).sum(axis=-1)
    hr_fg = hr_diff > 45

    # Square canvas with 8% padding so mark is beautifully centered
    mw, mh = highres_mark.width, highres_mark.height
    max_dim = int(max(mw, mh) * 1.16)
    offset_x = (max_dim - mw) / 2
    offset_y = (max_dim - mh) / 2

    # Tracing unified silhouette
    paths_all = trace_boundary(hr_fg)
    paths_all = [p for p in paths_all if len(p) > 40]

    d_all_list = []
    for p in paths_all:
        s = rdp(p, epsilon=1.2)
        nx = ((s[:, 0] + offset_x) / max_dim) * 100
        ny = ((s[:, 1] + offset_y) / max_dim) * 100
        d = f'M {nx[0]:.2f} {ny[0]:.2f} '
        for x, y in zip(nx[1:], ny[1:]):
            d += f'L {x:.2f} {y:.2f} '
        d += 'Z'
        d_all_list.append(d)
    unified_d = ' '.join(d_all_list)

    # Tracing light facets
    hr_light = hr_fg & (hr_arr[:, :, 0] > 105)
    paths_light = [p for p in trace_boundary(hr_light) if len(p) > 40]
    d_light_list = []
    for p in paths_light:
        s = rdp(p, epsilon=1.2)
        nx = ((s[:, 0] + offset_x) / max_dim) * 100
        ny = ((s[:, 1] + offset_y) / max_dim) * 100
        d = f'M {nx[0]:.2f} {ny[0]:.2f} '
        for x, y in zip(nx[1:], ny[1:]):
            d += f'L {x:.2f} {y:.2f} '
        d += 'Z'
        d_light_list.append(d)
    light_d = ' '.join(d_light_list)

    # Tracing dark facets
    hr_dark = hr_fg & (hr_arr[:, :, 0] <= 105)
    paths_dark = [p for p in trace_boundary(hr_dark) if len(p) > 40]
    d_dark_list = []
    for p in paths_dark:
        s = rdp(p, epsilon=1.2)
        nx = ((s[:, 0] + offset_x) / max_dim) * 100
        ny = ((s[:, 1] + offset_y) / max_dim) * 100
        d = f'M {nx[0]:.2f} {ny[0]:.2f} '
        for x, y in zip(nx[1:], ny[1:]):
            d += f'L {x:.2f} {y:.2f} '
        d += 'Z'
        d_dark_list.append(d)
    dark_d = ' '.join(d_dark_list)

    print(f'Paths extracted: unified ({len(paths_all)}), light ({len(paths_light)}), dark ({len(paths_dark)})')

    # 2. WORDMARK TRACE
    wm = Image.open('scratch/logo_inspect/crop_wordmark.png').convert('RGB')
    arr_wm = np.array(wm)
    diff_wm = np.abs(arr_wm.astype(int) - bg).sum(axis=-1)
    fg_wm = diff_wm > 40
    yw, xw = np.where(fg_wm)
    tight_wm = wm.crop((xw.min(), yw.min(), xw.max() + 1, yw.max() + 1))

    highres_wm = tight_wm.resize((tight_wm.width * scale, tight_wm.height * scale), Image.Resampling.LANCZOS)
    hr_wm_arr = np.array(highres_wm)
    hr_wm_fg = np.abs(hr_wm_arr.astype(int) - bg).sum(axis=-1) > 45

    wm_w, wm_h = highres_wm.width, highres_wm.height
    paths_wm = [p for p in trace_boundary(hr_wm_fg) if len(p) > 30]

    # Target viewBox 0 0 520 88 with balanced vertical centering
    view_w, view_h = 520, 88
    d_wm_list = []
    for p in paths_wm:
        s = rdp(p, epsilon=1.1)
        nx = (s[:, 0] / wm_w) * 516 + 2
        ny = (s[:, 1] / wm_h) * 84 + 2
        d = f'M {nx[0]:.2f} {ny[0]:.2f} '
        for x, y in zip(nx[1:], ny[1:]):
            d += f'L {x:.2f} {y:.2f} '
        d += 'Z'
        d_wm_list.append(d)
    wm_d = ' '.join(d_wm_list)

    print(f'Wordmark paths extracted: {len(paths_wm)}')

    # Save SVG strings
    with open('scratch/logo_inspect/svg_paths.py', 'w', encoding='utf-8') as f:
        f.write(f'HIREVIX_UNIFIED_MARK_PATH = """{unified_d}"""\n')
        f.write(f'HIREVIX_DARK_FACET_PATH = """{dark_d}"""\n')
        f.write(f'HIREVIX_LIGHT_FACET_PATH = """{light_d}"""\n')
        f.write(f'HIREVIX_WORDMARK_PATH = """{wm_d}"""\n')

    # Save test SVGs
    with open('scratch/logo_inspect/test_unified_mark.svg', 'w', encoding='utf-8') as f:
        f.write(f'<svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="{unified_d}" fill="#4B0414" fill-rule="evenodd" /></svg>')

    with open('scratch/logo_inspect/test_faceted_mark.svg', 'w', encoding='utf-8') as f:
        f.write(f'''<svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
  <path d="{dark_d}" fill="#4B0414" fill-rule="evenodd" />
  <path d="{light_d}" fill="#7F2738" fill-rule="evenodd" />
</svg>''')

    with open('scratch/logo_inspect/test_wordmark.svg', 'w', encoding='utf-8') as f:
        f.write(f'<svg viewBox="0 0 {view_w} {view_h}" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="{wm_d}" fill="#2E1C19" fill-rule="evenodd" /></svg>')

    # App icon SVG with solid burgundy rounded square
    app_icon_svg = f'''<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
  <rect width="100" height="100" rx="22" fill="#4B0414" />
  <g transform="translate(10, 10) scale(0.8)">
    <path d="{unified_d}" fill="#FFFFFF" fill-rule="evenodd" />
  </g>
</svg>'''
    with open('scratch/logo_inspect/test_icon.svg', 'w', encoding='utf-8') as f:
        f.write(app_icon_svg)

    print('Successfully generated all SVG paths and test files!')

if __name__ == '__main__':
    main()
