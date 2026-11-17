import urllib.request
import json

RAPIDAPI_KEY = "d545e552demsh6fa0bcf6ddef2f8p18937cjsnd483c732f962"
HOST = "active-jobs-db.p.rapidapi.com"

def probe_params():
    url = f"https://{HOST}/active-ats"
    headers = {
        "x-rapidapi-key": RAPIDAPI_KEY,
        "x-rapidapi-host": HOST
    }
    req = urllib.request.Request(url, headers=headers)
    try:
        with urllib.request.urlopen(req, timeout=10) as resp:
            print(f"Status: {resp.status}")
            data = json.loads(resp.read().decode("utf-8"))
            print(f"Data type: {type(data)}")
            if isinstance(data, list):
                print(f"Returned {len(data)} items.")
                if data:
                    print("Sample item keys:", list(data[0].keys()))
                    print("Sample item:", json.dumps(data[0], indent=2))
            elif isinstance(data, dict):
                print("Data keys:", list(data.keys()))
                print(json.dumps(data, indent=2)[:500])
    except urllib.error.HTTPError as e:
        err_body = e.read().decode("utf-8") if e.fp else ""
        print(f"HTTPError {e.code}: {err_body}")

if __name__ == "__main__":
    probe_params()
