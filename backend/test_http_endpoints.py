import asyncio
import httpx

async def test_live_http_server():
    print("\n--- Testing Live HTTP Server at http://127.0.0.1:8000 ---")
    async with httpx.AsyncClient(timeout=15.0) as client:
        try:
            res = await client.get("http://127.0.0.1:8000/api/v1/jobs/search?q=software&page=1&limit=20")
            print(f"HTTP Server /search status: {res.status_code}")
            if res.status_code == 200:
                data = res.json()
                print(f"HTTP Server /search returned {len(data.get('jobs', []))} jobs. (Total: {data.get('total')})")
                if data.get("jobs"):
                    print(f"First job: {data['jobs'][0]['title']} at {data['jobs'][0]['company']}")
            else:
                print(f"HTTP Server Error: {res.text}")
        except Exception as e:
            print(f"Could not connect to http://127.0.0.1:8000: {e}")

        # Also test Next.js route at http://localhost:3000/api/jobs
        print("\n--- Testing Next.js Route at http://localhost:3000/api/jobs ---")
        try:
            res = await client.get("http://localhost:3000/api/jobs?role=software&location=India")
            print(f"Next.js /api/jobs status: {res.status_code}")
            if res.status_code == 200:
                data = res.json()
                print(f"Next.js /api/jobs returned {len(data.get('jobs', []))} jobs.")
                if data.get("jobs"):
                    print(f"First job: {data['jobs'][0]['title']} at {data['jobs'][0]['company']}")
            else:
                print(f"Next.js Error: {res.text}")
        except Exception as e:
            print(f"Could not connect to http://localhost:3000: {e}")

if __name__ == "__main__":
    asyncio.run(test_live_http_server())
