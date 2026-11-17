import os
import numpy as np
from PIL import Image, ImageFilter
from scipy import ndimage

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
                if len(path) > 15:
                    pts = np.array([[p[1] - 1, p[0] - 1] for p in path], dtype=float)
                    paths.append(pts)
    return paths

def main():
    print("=== Generating Master High-Fidelity Hirevix Brand Assets ===")
    
    # ── 1. MARK EXTRACTION & VECTORIZATION ──
    mark_src = Image.open('scratch/logo_inspect/crop_primary_mark.png').convert('RGB')
    arr_mark = np.array(mark_src)
    bg = np.array([243, 239, 227]) # brand board linen background
    diff_mark = np.abs(arr_mark.astype(int) - bg).sum(axis=-1)
    fg_mark = diff_mark > 38
    ym, xm = np.where(fg_mark)
    tight_mark = mark_src.crop((xm.min(), ym.min(), xm.max() + 1, ym.max() + 1))
    
    scale = 8 # 8x upscale for subpixel fidelity
    hi_mark = tight_mark.resize((tight_mark.width * scale, tight_mark.height * scale), Image.Resampling.LANCZOS)
    arr_hi = np.array(hi_mark)
    diff_hi = np.abs(arr_hi.astype(int) - bg).sum(axis=-1)
    fg_hi = diff_hi > 42
    
    # Isolate major components (filter noise)
    lab_hi, num_hi = ndimage.label(fg_hi)
    cleaned_fg = np.zeros_like(fg_hi)
    for i in range(1, num_hi + 1):
        if np.sum(lab_hi == i) > 200 * scale: # Only keep primary shape ribbons
            cleaned_fg |= (lab_hi == i)
            
    # Light vs Dark Facets
    # Light facet is vibrant rose-burgundy #7F2738, dark facet is deep burgundy #4B0414
    hi_light_raw = cleaned_fg & (arr_hi[:, :, 0] > 105)
    hi_dark_raw = cleaned_fg & (arr_hi[:, :, 0] <= 105)
    
    # Clean up facet components
    lab_l, num_l = ndimage.label(hi_light_raw)
    cleaned_light = np.zeros_like(hi_light_raw)
    for i in range(1, num_l + 1):
        if np.sum(lab_l == i) > 50 * scale:
            cleaned_light |= (lab_l == i)
            
    lab_d, num_d = ndimage.label(hi_dark_raw)
    cleaned_dark = np.zeros_like(hi_dark_raw)
    for i in range(1, num_d + 1):
        if np.sum(lab_d == i) > 50 * scale:
            cleaned_dark |= (lab_d == i)

    # Center mark inside a balanced 100x100 viewBox
    mw, mh = hi_mark.width, hi_mark.height
    max_dim = int(max(mw, mh) * 1.15)
    ox = (max_dim - mw) / 2
    oy = (max_dim - mh) / 2
    
    # Unified Silhouette Path
    paths_unified = trace_boundary(cleaned_fg)
    d_unified_list = []
    for p in paths_unified:
        s = rdp(p, epsilon=1.0)
        nx = ((s[:, 0] + ox) / max_dim) * 100
        ny = ((s[:, 1] + oy) / max_dim) * 100
        d = f'M {nx[0]:.2f} {ny[0]:.2f} '
        for x, y in zip(nx[1:], ny[1:]):
            d += f'L {x:.2f} {y:.2f} '
        d += 'Z'
        d_unified_list.append(d)
    unified_mark_path = ' '.join(d_unified_list)
    
    # Dark Facet Path
    paths_dark = trace_boundary(cleaned_dark)
    d_dark_list = []
    for p in paths_dark:
        s = rdp(p, epsilon=1.0)
        nx = ((s[:, 0] + ox) / max_dim) * 100
        ny = ((s[:, 1] + oy) / max_dim) * 100
        d = f'M {nx[0]:.2f} {ny[0]:.2f} '
        for x, y in zip(nx[1:], ny[1:]):
            d += f'L {x:.2f} {y:.2f} '
        d += 'Z'
        d_dark_list.append(d)
    dark_facet_path = ' '.join(d_dark_list)

    # Light Facet Path
    paths_light = trace_boundary(cleaned_light)
    d_light_list = []
    for p in paths_light:
        s = rdp(p, epsilon=1.0)
        nx = ((s[:, 0] + ox) / max_dim) * 100
        ny = ((s[:, 1] + oy) / max_dim) * 100
        d = f'M {nx[0]:.2f} {ny[0]:.2f} '
        for x, y in zip(nx[1:], ny[1:]):
            d += f'L {x:.2f} {y:.2f} '
        d += 'Z'
        d_light_list.append(d)
    light_facet_path = ' '.join(d_light_list)

    print(f"Traced Mark: unified={len(paths_unified)}, dark={len(paths_dark)}, light={len(paths_light)}")

    # ── 2. WORDMARK EXTRACTION & VECTORIZATION ──
    wm_src = Image.open('scratch/logo_inspect/crop_wordmark.png').convert('RGB')
    arr_wm = np.array(wm_src)
    diff_wm = np.abs(arr_wm.astype(int) - bg).sum(axis=-1)
    fg_wm = diff_wm > 38
    ywm, xwm = np.where(fg_wm)
    tight_wm = wm_src.crop((xwm.min(), ywm.min(), xwm.max() + 1, ywm.max() + 1))
    
    hi_wm = tight_wm.resize((tight_wm.width * scale, tight_wm.height * scale), Image.Resampling.LANCZOS)
    arr_hi_wm = np.array(hi_wm)
    fg_hi_wm = np.abs(arr_hi_wm.astype(int) - bg).sum(axis=-1) > 42
    
    # Outer contours of all letters
    paths_wm_outer = trace_boundary(fg_hi_wm)
    
    # Inner hole of 'R'
    # Find holes in the binary mask
    wm_filled = ndimage.binary_fill_holes(fg_hi_wm)
    wm_holes = wm_filled ^ fg_hi_wm
    paths_wm_holes = trace_boundary(wm_holes)
    
    # Combined wordmark paths
    all_wm_paths = paths_wm_outer + paths_wm_holes
    # Filter small noise
    all_wm_paths = [p for p in all_wm_paths if len(p) > 25]
    
    ww, wh = hi_wm.width, hi_wm.height
    view_w, view_h = 520, 88
    d_wm_list = []
    for p in all_wm_paths:
        s = rdp(p, epsilon=0.9)
        nx = (s[:, 0] / ww) * 516 + 2
        ny = (s[:, 1] / wh) * 84 + 2
        d = f'M {nx[0]:.2f} {ny[0]:.2f} '
        for x, y in zip(nx[1:], ny[1:]):
            d += f'L {x:.2f} {y:.2f} '
        d += 'Z'
        d_wm_list.append(d)
    wordmark_path = ' '.join(d_wm_list)
    
    print(f"Traced Wordmark: {len(all_wm_paths)} paths (including 'R' counter hole)")

    # ── 3. SAVE HIGH-FIDELITY VECTOR FILES ──
    # A) Standalone Faceted Logo Mark SVG (Both burgundy facets)
    faceted_logo_svg = f'''<svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
  <path d="{dark_facet_path}" fill="#4B0414" fill-rule="evenodd" />
  <path d="{light_facet_path}" fill="#7F2738" fill-rule="evenodd" />
</svg>'''
    with open('frontend/public/logo.svg', 'w', encoding='utf-8') as f:
        f.write(faceted_logo_svg)

    # B) App Icon SVG (Solid burgundy tile #4C0314 with crisp white mark)
    app_icon_svg = f'''<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
  <rect width="100" height="100" rx="22" fill="#4B0414" />
  <g transform="translate(11, 11) scale(0.78)">
    <path d="{unified_mark_path}" fill="#FFFFFF" fill-rule="evenodd" />
  </g>
</svg>'''
    with open('frontend/public/icon.svg', 'w', encoding='utf-8') as f:
        f.write(app_icon_svg)
    with open('frontend/app/icon.svg', 'w', encoding='utf-8') as f:
        f.write(app_icon_svg)

    # C) Wordmark SVG
    wordmark_svg = f'''<svg viewBox="0 0 {view_w} {view_h}" fill="none" xmlns="http://www.w3.org/2000/svg">
  <path d="{wordmark_path}" fill="#2E1C19" fill-rule="evenodd" />
</svg>'''
    with open('frontend/public/hirevix_wordmark.svg', 'w', encoding='utf-8') as f:
        f.write(wordmark_svg)

    # ── 4. RENDER HIGH-RES PNG ASSETS ──
    # Master App Icon Canvas: 1024x1024 Burgundy Rounded Tile with White Mark
    # Create smooth antialiased 1024x1024 icon
    icon_master = Image.new("RGBA", (1024, 1024), (0, 0, 0, 0))
    # Draw rounded rect mask
    from PIL import ImageDraw
    draw = ImageDraw.Draw(icon_master)
    draw.rounded_rectangle([(0, 0), (1024, 1024)], radius=225, fill=(75, 4, 20, 255)) # #4B0414
    
    # Scale white mark to center (size roughly 580x580)
    white_mark_crop = Image.open('scratch/logo_inspect/true_white_mark.png').convert('L')
    mark_w, mark_h = 580, 580
    scaled_mark_mask = white_mark_crop.resize((mark_w, mark_h), Image.Resampling.LANCZOS)
    
    # White mark overlay
    white_overlay = Image.new("RGBA", (mark_w, mark_h), (255, 255, 255, 255))
    paste_pos = ((1024 - mark_w) // 2, (1024 - mark_h) // 2)
    icon_master.paste(white_overlay, paste_pos, scaled_mark_mask)
    
    # Save standard PNG icon resolutions
    icon_master.save('frontend/public/logo-1024.png', 'PNG')
    icon_master.resize((512, 512), Image.Resampling.LANCZOS).save('frontend/public/logo-512.png', 'PNG')
    icon_master.resize((192, 192), Image.Resampling.LANCZOS).save('frontend/public/logo-192.png', 'PNG')
    icon_master.resize((256, 256), Image.Resampling.LANCZOS).save('frontend/public/logo.png', 'PNG')
    icon_master.resize((64, 64), Image.Resampling.LANCZOS).save('frontend/public/icon.png', 'PNG')
    icon_master.resize((180, 180), Image.Resampling.LANCZOS).save('frontend/public/apple-touch-icon.png', 'PNG')
    
    # Multi-size favicon.ico
    fav_16 = icon_master.resize((16, 16), Image.Resampling.LANCZOS)
    fav_32 = icon_master.resize((32, 32), Image.Resampling.LANCZOS)
    fav_48 = icon_master.resize((48, 48), Image.Resampling.LANCZOS)
    fav_48.save('frontend/public/favicon.ico', format='ICO', sizes=[(16, 16), (32, 32), (48, 48)])

    # Transparent master mark PNG (Faceted)
    # 512x512 transparent PNG
    faceted_png = Image.open('scratch/logo_inspect/clean_transparent_mark.png')
    max_d = max(faceted_png.width, faceted_png.height)
    pad = int(max_d * 1.15)
    square_faceted = Image.new("RGBA", (pad, pad), (0, 0, 0, 0))
    square_faceted.paste(faceted_png, ((pad - faceted_png.width) // 2, (pad - faceted_png.height) // 2), faceted_png)
    square_faceted.resize((512, 512), Image.Resampling.LANCZOS).save('frontend/public/hirevix_logo_mark.png', 'PNG')

    # Wordmark PNGs (Dark, White, Navy)
    wm_clean = Image.open('scratch/logo_inspect/clean_transparent_wordmark.png')
    wm_clean.resize((850, 146), Image.Resampling.LANCZOS).save('frontend/public/hirevix_wordmark_dark.png', 'PNG')
    
    wm_white = Image.open('scratch/logo_inspect/clean_transparent_wordmark_white.png')
    wm_white.resize((850, 146), Image.Resampling.LANCZOS).save('frontend/public/hirevix_wordmark_white.png', 'PNG')

    # Navy / Burgundy Wordmark PNG (#4B0414)
    arr_wm_c = np.array(wm_clean)
    arr_burg = np.zeros_like(arr_wm_c)
    arr_burg[:, :, 0] = 0x4B
    arr_burg[:, :, 1] = 0x04
    arr_burg[:, :, 2] = 0x14
    arr_burg[:, :, 3] = arr_wm_c[:, :, 3]
    Image.fromarray(arr_burg).resize((850, 146), Image.Resampling.LANCZOS).save('frontend/public/hirevix_wordmark_navy.png', 'PNG')

    print("=== Successfully Generated All Vector and Raster Logo Assets! ===")

    # Write paths to TSX export file
    return unified_mark_path, dark_facet_path, light_facet_path, wordmark_path, view_w, view_h

if __name__ == '__main__':
    u_mark, d_facet, l_facet, wm, vw, vh = main()
    
    # Write Python file with the clean path strings for TSX insertion
    with open('scripts/extracted_paths.py', 'w', encoding='utf-8') as f:
        f.write(f'UNIFIED_MARK = """{u_mark}"""\n')
        f.write(f'DARK_FACET = """{d_facet}"""\n')
        f.write(f'LIGHT_FACET = """{l_facet}"""\n')
        f.write(f'WORDMARK = """{wm}"""\n')
        f.write(f'VIEW_W = {vw}\n')
        f.write(f'VIEW_H = {vh}\n')
    print("Wrote scripts/extracted_paths.py successfully!")
