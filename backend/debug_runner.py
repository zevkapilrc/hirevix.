import asyncio
import os
import json
import httpx
from dotenv import load_dotenv

# Explicitly load backend .env
load_dotenv(".env")
load_dotenv("backend/.env")

print("==================================================")
print("PHASE 1 — VERIFY API CREDENTIALS AT RUNTIME")
print("==================================================")

jsearch_key = os.getenv("RAPIDAPI_KEY") or os.getenv("JSEARCH_API_KEY") or os.getenv("x-rapidapi-key")
adzuna_app_id = os.getenv("ADZUNA_APP_ID") or os.getenv("APPLICATION_ID")
adzuna_key = os.getenv("ADZUNA_APP_KEY") or os.getenv("APPLICATION_KEY") or os.getenv("ADZUNA_KEY")

print(f"JSEARCH_KEY_PRESENT={'true' if bool(jsearch_key) else 'false'}")
print(f"ADZUNA_APP_ID_PRESENT={'true' if bool(adzuna_app_id) else 'false'}")
print(f"ADZUNA_KEY_PRESENT={'true' if bool(adzuna_key) else 'false'}")

print("\n==================================================")
print("PHASE 3 — JSEARCH RAW RESPONSE TEST")
print("==================================================")

async def test_jsearch_raw():
    url = "https://jsearch.p.rapidapi.com/search"
    headers = {
        "x-rapidapi-host": "jsearch.p.rapidapi.com",
        "x-rapidapi-key": jsearch_key or "",
    }
    params = {
        "query": "software in India",
        "page": "1",
        "num_pages": "1",
        "date_posted": "all",
    }
    clean_url = f"{url}?query=software%20in%20India&page=1&num_pages=1&date_posted=all"
    print(f"Request URL: {clean_url}")
    
    async with httpx.AsyncClient(timeout=15.0) as client:
        try:
            res = await client.get(url, headers=headers, params=params)
            print(f"[JSEARCH DEBUG] status={res.status_code}")
            if res.status_code == 200:
                data = res.json()
                raw_jobs = data.get("data", [])
                print(f"[JSEARCH DEBUG] success=true, count={len(raw_jobs)}")
                if raw_jobs:
                    print(f"[JSEARCH DEBUG] firstTitle=\"{raw_jobs[0].get('job_title')}\"")
                    print(f"[JSEARCH DEBUG] firstCompany=\"{raw_jobs[0].get('employer_name')}\"")
                return res.status_code, len(raw_jobs), raw_jobs
            else:
                print(f"[JSEARCH DEBUG] success=false, error={res.text[:200]}")
                return res.status_code, 0, []
        except Exception as e:
            print(f"[JSEARCH DEBUG] exception={e}")
            return 500, 0, []

print("\n==================================================")
print("PHASE 4 — ADZUNA RAW RESPONSE TEST")
print("==================================================")

async def test_adzuna_raw():
    country = "in"
    page = 1
    url = f"https://api.adzuna.com/v1/api/jobs/{country}/search/{page}"
    params = {
        "app_id": adzuna_app_id or "",
        "app_key": adzuna_key or "",
        "results_per_page": 20,
        "what": "software",
        "content-type": "application/json",
    }
    clean_url = f"https://api.adzuna.com/v1/api/jobs/{country}/search/{page}?what=software&results_per_page=20"
    print(f"Request URL: {clean_url}")

    async with httpx.AsyncClient(timeout=15.0) as client:
        try:
            res = await client.get(url, params=params)
            print(f"[ADZUNA DEBUG] status={res.status_code}")
            if res.status_code == 200:
                data = res.json()
                raw_jobs = data.get("results", [])
                total_in_pool = data.get("count", len(raw_jobs))
                print(f"[ADZUNA DEBUG] success=true, count={len(raw_jobs)} (pool total: {total_in_pool})")
                if raw_jobs:
                    print(f"[ADZUNA DEBUG] firstTitle=\"{raw_jobs[0].get('title')}\"")
                    company_name = raw_jobs[0].get("company", {}).get("display_name")
                    print(f"[ADZUNA DEBUG] firstCompany=\"{company_name}\"")
                return res.status_code, len(raw_jobs), raw_jobs
            else:
                print(f"[ADZUNA DEBUG] success=false, error={res.text[:200]}")
                return res.status_code, 0, []
        except Exception as e:
            print(f"[ADZUNA DEBUG] exception={e}")
            return 500, 0, []

async def main():
    j_status, j_count, j_raw = await test_jsearch_raw()
    a_status, a_count, a_raw = await test_adzuna_raw()

if __name__ == "__main__":
    asyncio.run(main())
