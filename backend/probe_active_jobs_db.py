import urllib.request
import json
import urllib.parse

RAPIDAPI_KEY = "d545e552demsh6fa0bcf6ddef2f8p18937cjsnd483c732f962"
HOST = "active-jobs-db.p.rapidapi.com"

def test_active_jobs_endpoints():
    endpoints = [
        f"https://{HOST}/active-ats?title_filter=Python&location_filter=India&limit=5",
        f"https://{HOST}/active-ats-7d?title_filter=Python&location_filter=India&limit=5",
        f"https://{HOST}/search?query=Python&location=India&limit=5",
        f"https://{HOST}/active-jobs?title=Python&location=India",
        f"https://{HOST}/?query=Python&location=India"
    ]
    
    headers = {
        "x-rapidapi-key": RAPIDAPI_KEY,
        "x-rapidapi-host": HOST
    }
    
    for url in endpoints:
        print(f"\nProbing: {url}")
        req = urllib.request.Request(url, headers=headers)
        try:
            with urllib.request.urlopen(req, timeout=10) as resp:
                print(f"Status: {resp.status}")
                raw = resp.read().decode("utf-8")
                try:
                    data = json.loads(raw)
                    if isinstance(data, list):
                        print(f"Response is a list with {len(data)} items. Sample: {json.dumps(data[0] if data else {}, indent=2)[:300]}")
                    elif isinstance(data, dict):
                        print(f"Response is dict with keys: {list(data.keys())}")
                        print(f"Sample: {json.dumps(data, indent=2)[:300]}")
                except Exception:
                    print(f"Raw text: {raw[:200]}")
        except urllib.error.HTTPError as e:
            err_body = e.read().decode("utf-8") if e.fp else ""
            print(f"HTTPError {e.code}: {err_body[:200]}")
        except Exception as e:
            print(f"Error: {e}")

if __name__ == "__main__":
    test_active_jobs_endpoints()
