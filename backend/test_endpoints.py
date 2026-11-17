import asyncio
import httpx

async def test_backend_routes():
    print("\n=== TESTING FASTAPI BACKEND ROUTES ===")
    base_url = "http://127.0.0.1:8000"

    async with httpx.AsyncClient(timeout=15.0) as client:
        # 1. Test JSearch endpoint
        try:
            res = await client.get(f"{base_url}/api/v1/jobs/test/jsearch?q=Software+Engineer&location=Chennai")
            print(f"1. /api/v1/jobs/test/jsearch: Status={res.status_code}")
            if res.status_code == 200:
                data = res.json()
                print(f"   JSearch Test Result: count={data.get('count')}, configured={data.get('api_key_configured')}")
        except Exception as e:
            print(f"1. /api/v1/jobs/test/jsearch Error: {e}")

        # 2. Test Adzuna endpoint
        try:
            res = await client.get(f"{base_url}/api/v1/jobs/test/adzuna?q=Software+Engineer&location=Chennai")
            print(f"2. /api/v1/jobs/test/adzuna: Status={res.status_code}")
            if res.status_code == 200:
                data = res.json()
                print(f"   Adzuna Test Result: count={data.get('count')}, app_id_configured={data.get('app_id_configured')}")
                if data.get("jobs"):
                    print(f"   Sample Job 1: {data['jobs'][0]['title']} at {data['jobs'][0]['company']} ({data['jobs'][0]['location']})")
        except Exception as e:
            print(f"2. /api/v1/jobs/test/adzuna Error: {e}")

        # 3. Test Aggregate endpoint
        try:
            res = await client.get(f"{base_url}/api/v1/jobs/test/aggregate?q=Software+Engineer&location=Chennai")
            print(f"3. /api/v1/jobs/test/aggregate: Status={res.status_code}")
            if res.status_code == 200:
                data = res.json()
                print(f"   Aggregate Test Result: jsearch={data.get('jsearchCount')}, adzuna={data.get('adzunaCount')}, combined={data.get('combinedCount')}, deduped={data.get('deduplicatedCount')}")
        except Exception as e:
            print(f"3. /api/v1/jobs/test/aggregate Error: {e}")

        # 4. Test Search endpoint
        try:
            res = await client.get(f"{base_url}/api/v1/jobs/search?q=Data+Analyst&location=Chennai")
            print(f"4. /api/v1/jobs/search: Status={res.status_code}")
            if res.status_code == 200:
                data = res.json()
                print(f"   Search Result: jobs_count={len(data.get('jobs', []))}, total={data.get('total')}, sources={data.get('sources')}")
        except Exception as e:
            print(f"4. /api/v1/jobs/search Error: {e}")

        # 5. Test Recommendations endpoint
        try:
            profile_payload = {
                "career_profile": {
                    "target_role": "Data Analyst",
                    "degree_family": "AI & Data Science",
                    "core_skills": ["Python", "SQL", "Excel", "Tableau", "Analytics"],
                    "career_readiness_score": 87.0
                },
                "location": "Chennai"
            }
            res = await client.post(f"{base_url}/api/v1/jobs/recommendations", json=profile_payload)
            print(f"5. /api/v1/jobs/recommendations: Status={res.status_code}")
            if res.status_code == 200:
                data = res.json()
                print(f"   Recommendations Result: recommended={len(data.get('recommendedJobs', []))}, aligned={len(data.get('careerAlignedOpportunities', []))}, allJobs={len(data.get('allJobs', []))}")
                if data.get("recommendedJobs"):
                    top = data["recommendedJobs"][0]
                    print(f"   Top Recommended: {top['job']['title']} ({top['match']['overall']}% Match)")
        except Exception as e:
            print(f"5. /api/v1/jobs/recommendations Error: {e}")

if __name__ == "__main__":
    asyncio.run(test_backend_routes())
