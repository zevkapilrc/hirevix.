import os
from pathlib import Path

app_dir = Path(r"c:\Users\zevka\OneDrive\Desktop\CareerIQ-v3\frontend\app")

results = []
for p in app_dir.rglob("page.tsx"):
    rel = p.relative_to(app_dir)
    parts = list(rel.parent.parts)
    route_parts = [part for part in parts if not (part.startswith("(") and part.endswith(")"))]
    route = "/" + "/".join(route_parts) if route_parts else "/"
    
    with open(p, "r", encoding="utf-8", errors="ignore") as f:
        content = f.read()
    
    # Check what layout or navbar components are imported or used
    has_nav = any(k in content for k in [
        "GlobalNavbar", "Navbar", "MarketingNavbar", "ProductNavbar",
        "RoleNavbars", "OrganizationNavbar", "AdminNavbar", "PageLayout", "TopApplicationBar"
    ])
    has_footer = any(k in content for k in ["GlobalFooter", "Footer"])
    
    # Check if page delegates to a shell/workspace component
    delegates_to = []
    for line in content.splitlines():
        if "import" in line and ("Workspace" in line or "Shell" in line or "View" in line or "Studio" in line or "Dashboard" in line):
            delegates_to.append(line.strip())
            
    results.append({
        "route": route,
        "file": str(rel),
        "has_nav": has_nav,
        "has_footer": has_footer,
        "delegates": delegates_to
    })

print(f"Total routes: {len(results)}")
print("\nRoutes without direct nav in page.tsx:")
no_direct_nav = [r for r in results if not r["has_nav"]]
print(f"Count: {len(no_direct_nav)}")
for r in no_direct_nav:
    delegation = f" -> delegates: {r['delegates'][0]}" if r['delegates'] else " -> NO DELEGATION"
    print(f"  {r['route']} ({r['file']}){delegation}")
