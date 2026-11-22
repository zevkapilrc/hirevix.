import urllib.request
import time

routes = [
    "/",
    "/jobs",
    "/learning",
    "/resume",
    "/interview",
    "/career",
    "/templates",
    "/contact",
    "/pricing",
]

print("=" * 60)
print("TESTING FRONTEND ROUTES ON NEXT.JS 14 (PORT 3000)")
print("=" * 60)

for r in routes:
    url = f"http://127.0.0.1:3000{r}"
    t0 = time.perf_counter()
    try:
        req = urllib.request.Request(url, headers={"User-Agent": "TestNavigator/1.0"})
        with urllib.request.urlopen(req, timeout=30) as resp:
            status = resp.status
            elapsed_ms = (time.perf_counter() - t0) * 1000
            print(f"[{status}] {r:15} -> {elapsed_ms:7.2f} ms")
    except Exception as e:
        print(f"[FAIL] {r:15} -> {e}")

print("=" * 60)
