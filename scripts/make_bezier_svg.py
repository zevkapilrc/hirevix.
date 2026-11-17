import numpy as np

# We can take the paths from test-logo-vector.svg and smooth them using Catmull-Rom to Cubic Bezier
with open(r'frontend/public/test-logo-vector.svg', 'r') as f:
    content = f.read()

# Parse 'd' attribute
import re
match = re.search(r'd="([^"]+)"', content)
if not match:
    raise ValueError("No path d found")

full_d = match.group(1)
subpaths = full_d.split('Z')

def catmull_rom_to_bezier(points):
    # points: list of (x, y)
    pts = np.array(points)
    n = len(pts)
    if n < 3:
        # Just linear
        res = f"M {pts[0,0]:.2f} {pts[0,1]:.2f} "
        for p in pts[1:]:
            res += f"L {p[0]:.2f} {p[1]:.2f} "
        res += "Z"
        return res
    
    # Check if closed
    if np.allclose(pts[0], pts[-1]):
        pts = pts[:-1]
        n = len(pts)
    
    # For closed loop, compute tangents
    res = f"M {pts[0,0]:.2f} {pts[0,1]:.2f} "
    # We can gently smooth
    for i in range(n):
        p0 = pts[(i - 1) % n]
        p1 = pts[i]
        p2 = pts[(i + 1) % n]
        p3 = pts[(i + 2) % n]
        
        # alpha = 0.5 (centripetal) or standard tension
        # Tension factor
        tension = 0.2
        c1 = p1 + (p2 - p0) * tension
        c2 = p2 - (p3 - p1) * tension
        
        res += f"C {c1[0]:.2f} {c1[1]:.2f}, {c2[0]:.2f} {c2[1]:.2f}, {p2[0]:.2f} {p2[1]:.2f} "
    res += "Z"
    return res

smoothed_subpaths = []
for sp in subpaths:
    sp = sp.strip()
    if not sp:
        continue
    # Extract coordinates
    coords = re.findall(r'[-+]?\d*\.\d+|\d+', sp)
    if len(coords) < 4:
        continue
    floats = [float(c) for c in coords]
    points = list(zip(floats[0::2], floats[1::2]))
    if len(points) >= 3:
        smoothed_subpaths.append(catmull_rom_to_bezier(points))

bezier_d = " ".join(smoothed_subpaths)
svg_out = f'''<svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
  <path d="{bezier_d}" fill="#1E264D" fill-rule="evenodd" />
  <rect x="47.62" y="41.27" width="5.65" height="6.33" rx="1.5" fill="#D4AF37" />
</svg>'''

with open(r'frontend/public/test-logo-bezier.svg', 'w') as f:
    f.write(svg_out)

print("Saved test-logo-bezier.svg with length:", len(bezier_d))
