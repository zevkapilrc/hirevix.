import os
import re
from pathlib import Path

frontend_dir = Path(r"c:\Users\zevka\OneDrive\Desktop\CareerIQ-v3\frontend")
app_dir = frontend_dir / "app"
src_dir = frontend_dir / "src"

# 1. Discover all actual Next.js App Router pages
pages = {}
for p in app_dir.rglob("page.tsx"):
    rel = p.relative_to(app_dir)
    parts = list(rel.parent.parts)
    route_parts = [part for part in parts if not (part.startswith("(") and part.endswith(")"))]
    route = "/" + "/".join(route_parts) if route_parts else "/"
    pages[route] = {
        "file": str(p),
        "rel": str(rel),
        "route": route,
    }

print(f"Total Next.js App Router routes: {len(pages)}")

# 2. Extract all href links in the entire frontend (TSX/TS files)
all_links = set()
broken_links = {}
empty_links = {}

file_count = 0
for tsx_file in list(app_dir.rglob("*.tsx")) + list(src_dir.rglob("*.tsx")):
    file_count += 1
    with open(tsx_file, "r", encoding="utf-8", errors="ignore") as f:
        content = f.read()
    
    # href="..." or href={'...'} or router.push("...")
    found_hrefs = re.findall(r'href=(?:["\']([^"\']+)["\']|\{["\']([^"\']+)["\']\})', content)
    found_pushes = re.findall(r'router\.push\(["\']([^"\']+)["\']\)', content)
    
    raw_targets = []
    for h1, h2 in found_hrefs:
        raw_targets.append(h1 if h1 else h2)
    raw_targets.extend(found_pushes)
    
    rel_path = str(tsx_file.relative_to(frontend_dir))
    
    for target in raw_targets:
        if not target:
            continue
        all_links.add(target)
        if target in ["#", "", "javascript:void(0)"]:
            empty_links.setdefault(rel_path, []).append(target)
        elif target.startswith("/") and not target.startswith("//"):
            clean = target.split("?")[0].split("#")[0]
            if clean in ["", "/"]:
                continue
            # Static public file check
            if clean.startswith("/api/") or clean.endswith((".svg", ".png", ".jpg", ".ico", ".pdf", ".webp")):
                continue
            # Match against known routes (including dynamic routes like [id], [sessionId], [jobId], [slug])
            matched = False
            for route in pages.keys():
                pattern = "^" + re.sub(r'\[.*?\]', '[^/]+', route) + "$"
                if re.match(pattern, clean):
                    matched = True
                    break
            if not matched:
                broken_links.setdefault(rel_path, []).append(target)

print(f"Scanned {file_count} TSX files.")
print(f"Unique destination links found: {len(all_links)}")
print(f"\n--- POTENTIALLY BROKEN INTERNAL TARGETS ({len(broken_links)} files) ---")
for f, blist in sorted(broken_links.items())[:25]:
    print(f"  {f}: {set(blist)}")

print(f"\n--- EMPTY/HASH LINKS ({len(empty_links)} files) ---")
for f, elist in sorted(empty_links.items())[:15]:
    print(f"  {f}: count={len(elist)}")
