import asyncio
import httpx
import json

async def test_debug_routes():
    async with httpx.AsyncClient(timeout=20.0) as client:
        # Test /api/v1/jobs/debug/jsearch
        try:
            res = await client.get("http://127.0.0.1:8000/api/v1/jobs/debug/jsearch?q=software&location=India")
            print("--- /api/v1/jobs/debug/jsearch ---")
            print(json.dumps(res.json(), indent=2))
        except Exception as e:
            print(f"debug/jsearch error: {e}")

        # Test /api/v1/jobs/debug/adzuna
        try:
            res = await client.get("http://127.0.0.1:8000/api/v1/jobs/debug/adzuna?q=software&location=Chennai")
            print("\n--- /api/v1/jobs/debug/adzuna ---")
            print(json.dumps(res.json(), indent=2))
        except Exception as e:
            print(f"debug/adzuna error: {e}")

        # Test /api/v1/jobs/debug/all
        try:
            res = await client.get("http://127.0.0.1:8000/api/v1/jobs/debug/all?q=software&location=Chennai")
            print("\n--- /api/v1/jobs/debug/all ---")
            print(json.dumps(res.json(), indent=2))
        except Exception as e:
            print(f"debug/all error: {e}")

if __name__ == "__main__":
    asyncio.run(test_debug_routes())
