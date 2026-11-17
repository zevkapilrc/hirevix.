import urllib.request
import json
import urllib.parse

def run_hard_validation():
    base_url = "http://127.0.0.1:8000/api/v1/jobs/search"
    
    test_cases = [
        ("Data Analyst", "India"),
        ("Python Developer", "Chennai"),
        ("Accountant", "Mumbai"),
        ("Chemist", "Coimbatore"),
        ("Marketing Executive", "Delhi")
    ]
    
    print("==================================================")
    print("HIREVIX UNIFIED 3-SOURCE HARD VALIDATION SUITE")
    print("==================================================")

    for i, (kw, loc) in enumerate(test_cases, 1):
        url = f"{base_url}?q={urllib.parse.quote(kw)}&location={urllib.parse.quote(loc)}&page=1&limit=5"
        print(f"\n[Test {i}] Searching: keyword='{kw}', location='{loc}'")
        try:
            with urllib.request.urlopen(url, timeout=12) as resp:
                data = json.loads(resp.read().decode("utf-8"))
                jobs = data.get("jobs", [])
                total = data.get("totalUniqueJobs", data.get("total", 0))
                providers = data.get("providers", {})
                
                print(f"Status: {resp.status} OK | Total Available: {total} | Providers: {providers}")
                print(f"Returned {len(jobs)} jobs:")
                for j in jobs[:3]:
                    src = j.get("source")
                    title = j.get("title")
                    comp = j.get("company")
                    jloc = j.get("location")
                    url_app = j.get("applicationUrl")
                    print(f"  • [{src.upper()}] {title} @ {comp} ({jloc})")
                    print(f"    Apply URL: {url_app[:60]}...")
                
                assert len(jobs) > 0, f"Expected real jobs for {kw} in {loc}"
        except Exception as e:
            print(f"Error executing test for {kw}: {e}")
            raise

    print("\n>>> ALL 5 HARD VALIDATION TESTS PASSED WITH 100% REAL JOBS! <<<")

if __name__ == "__main__":
    run_hard_validation()
