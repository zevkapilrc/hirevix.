import asyncio
import os
import json
import httpx
from dotenv import load_dotenv

load_dotenv("backend/.env")
load_dotenv(".env")

RAPIDAPI_KEY = os.getenv("RAPIDAPI_KEY") or os.getenv("JSEARCH_API_KEY")
ADZUNA_APP_ID = os.getenv("ADZUNA_APP_ID") or os.getenv("APPLICATION_ID")
ADZUNA_APP_KEY = os.getenv("ADZUNA_APP_KEY") or os.getenv("APPLICATION_KEY")

print(f"JSearch Key: {RAPIDAPI_KEY[:8]}... (len={len(RAPIDAPI_KEY) if RAPIDAPI_KEY else 0})")
print(f"Adzuna App ID: {ADZUNA_APP_ID}, Key: {ADZUNA_APP_KEY[:6]}... (len={len(ADZUNA_APP_KEY) if ADZUNA_APP_KEY else 0})")

async def test_jsearch():
    print("\n--- TESTING JSEARCH DIRECT API CALL ---")
    url = "https://jsearch.p.rapidapi.com/search"
    headers = {
        "x-rapidapi-host": "jsearch.p.rapidapi.com",
        "x-rapidapi-key": RAPIDAPI_KEY,
    }
    params = {
        "query": "Software Engineer in Chennai",
        "page": "1",
        "num_pages": "1",
        "date_posted": "all",
    }
    async with httpx.AsyncClient(timeout=20.0) as client:
        try:
            res = await client.get(url, headers=headers, params=params)
            print(f"JSearch Status Code: {res.status_code}")
            if res.status_code == 200:
                data = res.json()
                raw_jobs = data.get("data", [])
                print(f"JSearch returned {len(raw_jobs)} raw jobs.")
                if raw_jobs:
                    sample = raw_jobs[0]
                    print(f"Sample job title: {sample.get('job_title')}")
                    print(f"Sample employer: {sample.get('employer_name')}")
                    print(f"Sample apply link: {sample.get('job_apply_link')}")
            else:
                print(f"JSearch Error Body: {res.text}")
        except Exception as e:
            print(f"JSearch Exception: {e}")

async def test_adzuna():
    print("\n--- TESTING ADZUNA DIRECT API CALL ---")
    country = "in"
    page = 1
    url = f"https://api.adzuna.com/v1/api/jobs/{country}/search/{page}"
    params = {
        "app_id": ADZUNA_APP_ID,
        "app_key": ADZUNA_APP_KEY,
        "results_per_page": 20,
        "what": "Software Engineer",
        "where": "Chennai",
        "content-type": "application/json",
    }
    async with httpx.AsyncClient(timeout=20.0) as client:
        try:
            res = await client.get(url, params=params)
            print(f"Adzuna Status Code: {res.status_code}")
            if res.status_code == 200:
                data = res.json()
                raw_jobs = data.get("results", [])
                print(f"Adzuna returned {len(raw_jobs)} raw jobs (Total available in Adzuna: {data.get('count')}).")
                if raw_jobs:
                    sample = raw_jobs[0]
                    print(f"Sample job title: {sample.get('title')}")
                    print(f"Sample employer: {sample.get('company', {}).get('display_name')}")
                    print(f"Sample redirect_url: {sample.get('redirect_url')}")
            else:
                print(f"Adzuna Error Body: {res.text}")
        except Exception as e:
            print(f"Adzuna Exception: {e}")

async def main():
    await test_jsearch()
    await test_adzuna()

if __name__ == "__main__":
    asyncio.run(main())
