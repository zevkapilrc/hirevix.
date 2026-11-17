import asyncio
import os
from dotenv import load_dotenv
load_dotenv(".env")
load_dotenv("backend/.env")

from app.services.jobs.adzuna_service import adzuna_service

async def test_state():
    jobs = await adzuna_service.fetch_jobs("Software Engineer", location="Tamil Nadu", page=1, results_per_page=5)
    print(f"Direct Tamil Nadu fetch returned {len(jobs)} jobs:")
    for j in jobs:
        print(f" - {j.title} at {j.company} ({j.location})")

if __name__ == "__main__":
    asyncio.run(test_state())
