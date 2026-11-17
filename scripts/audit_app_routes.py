import os
import re
from pathlib import Path

app_dir = Path(r"c:\Users\zevka\OneDrive\Desktop\CareerIQ-v3\frontend\app")
src_dir = Path(r"c:\Users\zevka\OneDrive\Desktop\CareerIQ-v3\frontend\src")

# 1. Collect all routes
pages = []
for p in app_dir.rglob("page.tsx"):
    rel = p.relative_to(app_dir)
    # Convert file path to URL route
    parts = list(rel.parent.parts)
    # Filter out route groups like (app), (marketing), (auth)
    route_parts = [part for part in parts if not (part.startswith("(") and part.endswith(")"))]
    route = "/" + "/".join(route_parts) if route_parts else "/"
    pages.append({
        "file": str(p),
        "rel": str(rel),
        "route": route,
    })

print(f"Total pages discovered: {len(pages)}")

# Collect existing routes for broken link checking
valid_routes = set()
for p in pages:
    r = p["route"]
    valid_routes.add(r)
    # Also handle dynamic segments like [id]
    regex_pattern = "^" + re.sub(r'\[.*?\]', '[^/]+', r) + "$"
    # We will check exact match or regex match

# Check each page content
report = []
for p in pages:
    with open(p["file"], "r", encoding="utf-8", errors="ignore") as f:
        content = f.read()

    has_navbar = any(x in content for x in ["GlobalNavbar", "Navbar", "MarketingNavbar", "ProductNavbar", "RoleNavbars", "OrganizationNavbar", "AdminNavbar"])
    has_footer = any(x in content for x in ["GlobalFooter", "Footer"])
    has_breadcrumbs = any(x in content for x in ["Breadcrumb", "breadcrumb", "BackLink", "ArrowLeft", "ChevronRight", "breadcrumbs"])
    has_loading_state = any(x in content for x in ["loading", "isLoading", "Loader", "Skeleton", "spinner"])
    has_error_state = any(x in content for x in ["error", "isError", "Alert", "AlertCircle", "errorMessage"])
    has_empty_state = any(x in content for x in ["empty", "EmptyState", "No data", "No items", "length === 0", "length == 0", "!items"])

    # Find all hrefs
    hrefs = re.findall(r'href=["\']([^"\']+)["\']', content)
    empty_or_hash_hrefs = [h for h in hrefs if h in ["#", "", "javascript:void(0)"]]
    internal_hrefs = [h for h in hrefs if h.startswith("/") and not h.startswith("//")]

    # Check for dead internal links
    dead_internal = []
    for h in internal_hrefs:
        # Strip query params and hashes
        clean_h = h.split("?")[0].split("#")[0]
        if clean_h == "" or clean_h == "/":
            continue
        # Check against valid routes
        matched = False
        for vr in valid_routes:
            pattern = "^" + re.sub(r'\[.*?\]', '[^/]+', vr) + "$"
            if re.match(pattern, clean_h):
                matched = True
                break
        # Also check static public assets
        if clean_h.startswith("/api/") or clean_h.endswith((".svg", ".png", ".jpg", ".ico", ".pdf")):
            matched = True
        if not matched:
            dead_internal.append(h)

    report.append({
        "route": p["route"],
        "file": p["rel"],
        "has_navbar": has_navbar,
        "has_footer": has_footer,
        "has_breadcrumbs": has_breadcrumbs,
        "has_loading": has_loading_state,
        "has_error": has_error_state,
        "has_empty": has_empty_state,
        "empty_href_count": len(empty_or_hash_hrefs),
        "dead_internal_links": dead_internal,
    })

# Summary statistics
no_nav = [r for r in report if not r["has_navbar"]]
no_footer = [r for r in report if not r["has_footer"]]
with_dead_links = [r for r in report if r["dead_internal_links"]]
with_hash_links = [r for r in report if r["empty_href_count"] > 0]

print(f"Pages without explicit navbar: {len(no_nav)}")
for r in no_nav[:15]:
    print(f"  - {r['route']} ({r['file']})")

print(f"\nPages with dead internal links: {len(with_dead_links)}")
for r in with_dead_links[:15]:
    print(f"  - {r['route']}: {r['dead_internal_links']}")

print(f"\nPages with empty/hash links: {len(with_hash_links)}")
for r in with_hash_links[:10]:
    print(f"  - {r['route']}: count={r['empty_href_count']}")
