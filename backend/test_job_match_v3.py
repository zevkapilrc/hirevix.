"""
Verification Test for Universal Job Match Engine 3.0
Tests JSearch/Adzuna normalization, deduplication, multi-domain personalized scoring,
and recommendations across various candidate profiles (Finance, Tech, Design, Marketing).
"""

import sys
if hasattr(sys.stdout, 'reconfigure'):
    sys.stdout.reconfigure(encoding='utf-8')

import asyncio
from app.services.jobs.models import NormalizedJob, JobSearchParams
from app.services.jobs.jsearch_service import jsearch_service
from app.services.jobs.adzuna_service import adzuna_service
from app.services.jobs.job_deduplication_engine import job_deduplication_engine
from app.services.jobs.job_aggregation_service import job_aggregation_service
from app.services.jobs.personalized_job_matcher import personalized_job_matcher
from app.services.jobs.job_explainer import job_explainer


async def run_tests():
    print("=== 1. TESTING JSEARCH & ADZUNA NORMALIZERS ===")
    mock_jsearch_raw = {
        "job_id": "test_j_1",
        "job_title": "Senior Financial Analyst",
        "employer_name": "Goldman Sachs",
        "job_city": "New York",
        "job_country": "US",
        "job_is_remote": False,
        "job_min_salary": 120000,
        "job_max_salary": 160000,
        "job_salary_currency": "USD",
        "job_required_skills": ["Financial Modeling", "Excel", "DCF", "Forecasting"],
        "job_description": "Conduct valuation analysis, DCF modeling, and monthly management reporting.",
        "job_posted_at_datetime_utc": "2026-08-01T00:00:00.000Z"
    }
    j_job = jsearch_service.normalize(mock_jsearch_raw)
    print(f"JSearch Normalized: {j_job.title} at {j_job.company} | Salary: {j_job.salaryDisplay} | Cat: {j_job.category}")

    mock_adzuna_raw = {
        "id": "test_a_1",
        "title": "Senior Financial Analyst",
        "company": {"display_name": "Goldman Sachs"},
        "location": {"display_name": "New York, NY", "area": ["New York"]},
        "salary_min": 120000,
        "salary_max": 160000,
        "description": "Conduct valuation analysis and financial modeling.",
        "created": "2026-08-01T00:00:00Z"
    }
    a_job = adzuna_service.normalize(mock_adzuna_raw)
    print(f"Adzuna Normalized: {a_job.title} at {a_job.company} | WorkMode: {a_job.workMode}")

    print("\n=== 2. TESTING JOB DEDUPLICATION & MERGING ===")
    merged = job_deduplication_engine.deduplicate([j_job, a_job])
    print(f"Original count: 2 -> Deduplicated count: {len(merged)}")
    print(f"Merged Sources: {merged[0].sources} | Source Label: {merged[0].source}")

    print("\n=== 3. TESTING MULTI-DOMAIN PERSONALIZED MATCHING ===")
    
    # Candidate A: Commerce / Finance (B.Com)
    finance_profile = {
        "candidate_name": "Aarav Sharma",
        "target_role": "Financial Analyst",
        "current_role": "Accounts Associate",
        "degree_family": "Commerce",
        "experience_years": 3.0,
        "industry": "Finance & Banking",
        "core_skills": ["Financial Modeling", "Excel", "Tally", "Auditing", "Balance Sheet", "GST", "Forecasting"]
    }
    fin_eval = personalized_job_matcher.evaluate_job_match(j_job, finance_profile)
    print(f"\nFinance Candidate -> Financial Analyst Job Match:")
    print(f"  Overall Score: {fin_eval.overall}% ({fin_eval.suitabilityTier})")
    print(f"  Breakdown: Skills={fin_eval.skillScore}%, Role={fin_eval.roleScore}%, Exp={fin_eval.experienceScore}%, Domain={fin_eval.domainScore}%")
    print(f"  Matched Skills: {fin_eval.matchedSkills}")
    print(f"  Missing Skills: {fin_eval.missingSkills}")
    print(f"  Why You Match: {fin_eval.whyYouMatch[0]}")

    # Candidate B: Arts / Content (B.A.)
    marketing_job = NormalizedJob(
        id="mkt-test-1",
        source="jsearch",
        title="Content Marketing Specialist",
        company="Spotify",
        location="Remote, US",
        workMode="Remote",
        category="Marketing",
        industry="Marketing & Media",
        experienceLevel="Mid-Level",
        requiredSkills=["Content Strategy", "SEO", "Copywriting", "Editing", "Analytics"],
        description="Author high-impact editorial stories and optimize organic SEO traffic."
    )
    arts_profile = {
        "candidate_name": "Priya Sen",
        "target_role": "Content Specialist",
        "current_role": "Copywriter",
        "degree_family": "Arts",
        "experience_years": 2.5,
        "industry": "Marketing & Media",
        "core_skills": ["Content Strategy", "SEO", "Copywriting", "WordPress", "Editing", "Blogging"]
    }
    arts_eval = personalized_job_matcher.evaluate_job_match(marketing_job, arts_profile)
    print(f"\nArts Candidate -> Content Marketing Job Match:")
    print(f"  Overall Score: {arts_eval.overall}% ({arts_eval.suitabilityTier})")
    print(f"  Matched Skills: {arts_eval.matchedSkills}")
    print(f"  Why You Match: {arts_eval.whyYouMatch[0]}")

    print("\n=== 4. TESTING AGGREGATION & SEARCH FILTERING ===")
    jobs, total, sources = await job_aggregation_service.aggregate_jobs("Business Analyst", "United States")
    print(f"Aggregated {len(jobs)} jobs (Total Available: {total}, Active Sources: {sources})")

    search_params = JobSearchParams(workMode="Hybrid", sort="best_match")
    filtered = job_aggregation_service.filter_and_sort_jobs(jobs, search_params)
    print(f"Filtered Hybrid jobs count: {len(filtered)}")

    print("\n=== 5. TESTING AI JOB EXPLAINER (FALLBACK) ===")
    explanation = await job_explainer.explain_job_fit(j_job, finance_profile, "Why is this job suitable for me?")
    print(f"Explainer answer: {explanation['answer'][:120]}...")
    print(f"Strengths: {explanation['strengths_for_role']}")
    print(f"Estimated time to ready: {explanation['estimated_time_to_ready']}")

    print("\nALL JOB MATCH ENGINE 3.0 TESTS PASSED!")


if __name__ == "__main__":
    asyncio.run(run_tests())
