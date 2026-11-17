import urllib.request
import json

RAPIDAPI_KEY = "d545e552demsh6fa0bcf6ddef2f8p18937cjsnd483c732f962"
HOST = "active-jobs-db.p.rapidapi.com"

def probe_active_jobs_supported_params():
    url = f"https://{HOST}/active-ats?time_frame=7d&limit=5"
    headers = {
        "x-rapidapi-key": RAPIDAPI_KEY,
        "x-rapidapi-host": HOST
    }
    req = urllib.request.Request(url, headers=headers)
    with urllib.request.urlopen(req, timeout=12) as resp:
        data = json.loads(resp.read().decode("utf-8"))
        print(f"Successfully fetched {len(data)} jobs. First item:")
        print(json.dumps(data[0], indent=2))

if __name__ == "__main__":
    probe_active_jobs_supported_params()
