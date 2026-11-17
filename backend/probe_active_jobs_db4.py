import urllib.request
import json

RAPIDAPI_KEY = "d545e552demsh6fa0bcf6ddef2f8p18937cjsnd483c732f962"
HOST = "active-jobs-db.p.rapidapi.com"

def probe_filters():
    test_params = [
        "time_frame=7d&limit=10",
        "time_frame=7d&title=Engineer",
        "time_frame=7d&country=India",
        "time_frame=7d&offset=10"
    ]
    for param in test_params:
        url = f"https://{HOST}/active-ats?{param}"
        headers = {
            "x-rapidapi-key": RAPIDAPI_KEY,
            "x-rapidapi-host": HOST
        }
        print(f"\nTesting: {url}")
        req = urllib.request.Request(url, headers=headers)
        try:
            with urllib.request.urlopen(req, timeout=12) as resp:
                print(f"Status: {resp.status}")
                raw = resp.read().decode("utf-8")
                data = json.loads(raw)
                print(f"Returned {len(data)} items.")
        except urllib.error.HTTPError as e:
            err_body = e.read().decode("utf-8") if e.fp else ""
            print(f"HTTPError {e.code}: {err_body[:300]}")
        except Exception as e:
            print(f"Error: {e}")

if __name__ == "__main__":
    probe_filters()
