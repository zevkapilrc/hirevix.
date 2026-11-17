import urllib.request
import json

RAPIDAPI_KEY = "d545e552demsh6fa0bcf6ddef2f8p18937cjsnd483c732f962"
HOST = "active-jobs-db.p.rapidapi.com"

def probe_with_timeframe():
    for tf in ["7d", "24h", "6m"]:
        url = f"https://{HOST}/active-ats?time_frame={tf}"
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
                if isinstance(data, list):
                    print(f"Success! Returned {len(data)} jobs.")
                    if data:
                        print("Sample item keys:", list(data[0].keys()))
                        print("Sample Job:", json.dumps(data[0], indent=2)[:600])
                    break
                elif isinstance(data, dict):
                    print("Dict keys:", list(data.keys()))
                    print("Dict sample:", json.dumps(data, indent=2)[:600])
                    break
        except urllib.error.HTTPError as e:
            err_body = e.read().decode("utf-8") if e.fp else ""
            print(f"HTTPError {e.code}: {err_body[:400]}")
        except Exception as e:
            print(f"Error: {e}")

if __name__ == "__main__":
    probe_with_timeframe()
