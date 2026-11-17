import asyncio
import httpx
import urllib.request
import json
import os
from dotenv import load_dotenv

load_dotenv("backend/.env")
load_dotenv(".env")

ADZUNA_APP_ID = os.getenv("ADZUNA_APP_ID") or os.getenv("APPLICATION_ID")
ADZUNA_APP_KEY = os.getenv("ADZUNA_APP_KEY") or os.getenv("APPLICATION_KEY")

async def test_transports():
    print("\n--- Test 1: httpx without extra options ---")
    try:
        async with httpx.AsyncClient(timeout=10.0) as client:
            res = await client.get(f"https://api.adzuna.com/v1/api/jobs/in/search/1?app_id={ADZUNA_APP_ID}&app_key={ADZUNA_APP_KEY}&results_per_page=5&what=software&content-type=application/json")
            print(f"httpx status: {res.status_code}, count={len(res.json().get('results', []))}")
    except Exception as e:
        print(f"httpx failed: {type(e)} - {e}")

    print("\n--- Test 2: urllib.request (Synchronous in thread) ---")
    try:
        url = f"https://api.adzuna.com/v1/api/jobs/in/search/1?app_id={ADZUNA_APP_ID}&app_key={ADZUNA_APP_KEY}&results_per_page=5&what=software&content-type=application/json"
        req = urllib.request.Request(url, headers={"User-Agent": "CareerIQ/1.0"})
        with urllib.request.urlopen(req, timeout=10) as response:
            data = json.loads(response.read().decode())
            print(f"urllib.request status: {response.status}, count={len(data.get('results', []))}")
    except Exception as e:
        print(f"urllib.request failed: {type(e)} - {e}")

    print("\n--- Test 3: asyncio.to_thread with urllib ---")
    try:
        def fetch_sync():
            url = f"https://api.adzuna.com/v1/api/jobs/in/search/1?app_id={ADZUNA_APP_ID}&app_key={ADZUNA_APP_KEY}&results_per_page=5&what=software&content-type=application/json"
            req = urllib.request.Request(url, headers={"User-Agent": "CareerIQ/1.0"})
            with urllib.request.urlopen(req, timeout=10) as resp:
                return json.loads(resp.read().decode())
        
        data = await asyncio.to_thread(fetch_sync)
        print(f"asyncio.to_thread urllib count: {len(data.get('results', []))}")
    except Exception as e:
        print(f"to_thread failed: {type(e)} - {e}")

if __name__ == "__main__":
    asyncio.run(test_transports())
