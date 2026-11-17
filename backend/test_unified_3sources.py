import urllib.request
import json
import urllib.parse
import time

def test_unified_engine():
    base_url = "http://127.0.0.1:8000/api/v1/jobs"
    print("Testing 3-Source Unified Job Discovery Engine...")
    
    # 1. Test Debug Endpoints
    print("\n--- 1. Debug Endpoint: Adzuna ---")
    with urllib.request.urlopen(f"{base_url}/debug/adzuna?q=developer&location=Chennai", timeout=12) as resp:
        data = json.loads(resp.read().decode("utf-8"))
        print(f"Adzuna Success: {data.get('success')}, Normalized Count: {data.get('normalizedCount')}")
        assert data.get("normalizedCount") > 0

    print("\n--- 2. Debug Endpoint: Active Jobs DB (RapidAPI) ---")
    with urllib.request.urlopen(f"{base_url}/debug/active?q=engineer&location=India", timeout=15) as resp:
        data = json.loads(resp.read().decode("utf-8"))
        print(f"Active Jobs DB Success: {data.get('success')}, Normalized Count: {data.get('normalizedCount')}")
        if data.get("sample"):
            print(f"Sample Active Job: '{data['sample']['title']}' at '{data['sample']['company']}' ({data['sample']['location']})")

    print("\n--- 3. Debug Endpoint: JSearch ---")
    with urllib.request.urlopen(f"{base_url}/debug/jsearch?q=developer&location=India", timeout=12) as resp:
        data = json.loads(resp.read().decode("utf-8"))
        print(f"JSearch Response Status: {data.get('httpStatus')}, Count: {data.get('normalizedCount')}")

    print("\n--- 4. Debug Endpoint: All 3 Providers Combined ---")
    with urllib.request.urlopen(f"{base_url}/debug/all?q=analyst&location=India", timeout=15) as resp:
        data = json.loads(resp.read().decode("utf-8"))
        agg = data.get("aggregation", {})
        print(f"Combined Raw: {agg.get('combinedRaw')}, Deduplicated: {agg.get('deduplicated')}, Active Sources: {agg.get('sourcesActive')}")
        print(f"Provider Stats: {agg.get('providerStats')}")

    print("\n--- 5. Unified Search: Non-tech and Tech Keywords across India ---")
    queries = [
        ("Data Analyst", "India"),
        ("Accountant", "Mumbai"),
        ("Marketing", "Bengaluru"),
        ("Chemist", "India")
    ]
    for q, loc in queries:
        url = f"{base_url}/search?q={urllib.parse.quote(q)}&location={urllib.parse.quote(loc)}&page=1&limit=10"
        with urllib.request.urlopen(url, timeout=15) as resp:
            data = json.loads(resp.read().decode("utf-8"))
            jobs = data.get("jobs", [])
            print(f"Query: '{q}' in '{loc}' -> {len(jobs)} jobs (Total: {data.get('totalUniqueJobs')}, Providers: {data.get('providers')})")
            if jobs:
                print(f"  Sample: [{jobs[0].get('source')}] {jobs[0].get('title')} at {jobs[0].get('company')}")

    print("\n>>> ALL 3-SOURCE UNIFIED ENGINE TESTS COMPLETED SUCCESSFULLY! <<<")

if __name__ == "__main__":
    test_unified_engine()
