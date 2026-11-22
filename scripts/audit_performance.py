import time
import json
import urllib.request
import sqlite3
import os

print("=" * 60)
print("HIREVIX ACCURATE PERFORMANCE BENCHMARK - BACKEND & DATABASE")
print("=" * 60)

# Accurate API Endpoints
endpoints = [
    ("Health Check", "http://127.0.0.1:8000/health"),
    ("System Status", "http://127.0.0.1:8000/api/v1/system/status"),
    ("Jobs Categories", "http://127.0.0.1:8000/api/v1/jobs/categories"),
    ("Jobs Search (remote)", "http://127.0.0.1:8000/api/v1/jobs/search?q=developer&remote=true&limit=10"),
    ("Learning Categories", "http://127.0.0.1:8000/api/v1/learning/categories"),
    ("Learning Courses", "http://127.0.0.1:8000/api/v1/learning/courses?limit=10"),
    ("Interview Questions", "http://127.0.0.1:8000/api/v1/interview/questions?limit=10"),
    ("Interview Taxonomy", "http://127.0.0.1:8000/api/v1/interview/questions/taxonomy"),
    ("Payment Config", "http://127.0.0.1:8000/api/v1/payments/config"),
]

results = []
for name, url in endpoints:
    latencies = []
    status_code = None
    server_time = "N/A"
    for i in range(5):
        t0 = time.perf_counter()
        try:
            req = urllib.request.Request(url, headers={"User-Agent": "HirevixAudit/1.0"})
            with urllib.request.urlopen(req, timeout=15) as resp:
                status_code = resp.status
                headers = {k.lower(): v for k, v in resp.headers.items()}
                server_time = headers.get("x-response-time", "N/A")
                t1 = time.perf_counter()
                latencies.append((t1 - t0) * 1000)
        except Exception as e:
            latencies.append(-1)
            status_code = str(e)
            break
        time.sleep(0.05)
    
    valid = [l for l in latencies if l > 0]
    if valid:
        avg_l = sum(valid) / len(valid)
        min_l = min(valid)
        max_l = max(valid)
        p95_l = sorted(valid)[int(len(valid) * 0.95)] if len(valid) > 1 else max_l
        results.append({
            "name": name,
            "url": url,
            "status": status_code,
            "avg_ms": round(avg_l, 2),
            "min_ms": round(min_l, 2),
            "max_ms": round(max_l, 2),
            "p95_ms": round(p95_l, 2),
            "server_time": server_time,
        })
        print(f"[{status_code}] {name:24} | Avg: {avg_l:7.2f}ms | Min: {min_l:7.2f}ms | Max: {max_l:7.2f}ms | Server: {server_time}")
    else:
        print(f"[FAIL] {name:24} | Error: {status_code}")

with open("scripts/audit_benchmark_accurate.json", "w") as f:
    json.dump(results, f, indent=2)

print("\nBenchmark saved to scripts/audit_benchmark_accurate.json")
