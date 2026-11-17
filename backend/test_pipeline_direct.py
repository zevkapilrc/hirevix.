import asyncio
from dotenv import load_dotenv

# Ensure backend/.env is loaded before importing services
load_dotenv(".env")

from app.services.jobs.jsearch_service import jsearch_service
from app.services.jobs.adzuna_service import adzuna_service
from app.services.jobs.job_aggregation_service import job_aggregation_service
from app.services.jobs.personalized_job_matcher import personalized_job_matcher

async def test_full_pipeline():
    print("\n=======================================================")
    print("      TESTING FULL LIVE RETRIEVAL & NORMALIZATION     ")
    print("=======================================================")

    print(f"JSearch API Key: '{jsearch_service.api_key[:8]}...' (Configured: {bool(jsearch_service.api_key)})")
    print(f"Adzuna App ID: '{adzuna_service.app_id}', App Key: '{adzuna_service.app_key[:6]}...' (Configured: {bool(adzuna_service.app_id and adzuna_service.app_key)})")

    # 1. Test JSearch
    print("\n--- 1. Testing JSearch Live Fetch ---")
    jsearch_jobs = await jsearch_service.fetch_jobs("Software Engineer", location="Chennai")
    print(f"JSearch result count: {len(jsearch_jobs)}")

    # 2. Test Adzuna
    print("\n--- 2. Testing Adzuna Live Fetch ---")
    adzuna_jobs = await adzuna_service.fetch_jobs("Software Engineer", location="Chennai")
    print(f"Adzuna result count: {len(adzuna_jobs)}")
    if adzuna_jobs:
        sample = adzuna_jobs[0]
        print(f"Adzuna Normalized Sample: '{sample.title}' at '{sample.company}' ({sample.location}) | Salary: {sample.salaryDisplay}")

    # 3. Test Aggregation
    print("\n--- 3. Testing Aggregation & Deduplication ---")
    agg_slice, total_count, sources = await job_aggregation_service.aggregate_jobs("Software Engineer", location="Chennai", page=1, limit=20)
    print(f"Aggregated count: {len(agg_slice)} (Total Available: {total_count}, Active Sources: {sources})")

    # 4. Test Resume Matching
    print("\n--- 4. Testing Personalized Recommendations ---")
    profile = {
        "target_role": "Software Engineer",
        "degree_family": "Engineering",
        "core_skills": ["Python", "JavaScript", "SQL", "React"],
        "career_readiness_score": 85.0
    }
    scored = personalized_job_matcher.rank_and_score_jobs(agg_slice, profile)
    print(f"Scored/Ranked jobs count: {len(scored)}")
    if scored:
        top = scored[0]
        print(f"Top Matched Job: '{top.job.title}' ({top.match.overall}% Match)")
        print(f"Matched Skills: {top.match.matchedSkills}")

if __name__ == "__main__":
    asyncio.run(test_full_pipeline())
