"""
Test Suite: Universal Apply URL Resolver & Direct Application System
Validates all 8 scenarios:
1. Direct company application resolution
2. Greenhouse ATS detection
3. Lever ATS detection
4. Workday ATS detection
5. Aggregator fallback
6. Broken redirect / timeout resilience
7. Job Deduplication priority preservation
8. SSRF & Security Defense
"""

import sys
import os

# Add backend directory to sys.path
sys.path.insert(0, os.path.abspath(os.path.join(os.path.dirname(__file__), ".")))

from app.services.jobs.apply_url_resolver import apply_url_resolver, ApplyUrlResolver
from app.services.jobs.models import NormalizedJob
from app.services.jobs.job_deduplication_engine import job_deduplication_engine


def test_direct_company_job():
    print("--- Test 1: Direct Company Job ---")
    url = "https://careers.google.com/jobs/results/123456?utm_source=adzuna&utm_medium=jobsearch"
    res = apply_url_resolver.resolve_apply_url(
        raw_url=url,
        company="Google",
        source="adzuna",
        follow_redirects=False
    )
    assert res["applicationType"] == "direct_employer", f"Expected direct_employer, got {res['applicationType']}"
    assert res["isDirectApply"] is True, "Expected isDirectApply=True"
    assert "utm_source" not in res["applyUrl"], "Tracking param utm_source should be stripped"
    print("[PASS] Test 1 Passed: Direct company job resolved with cleaned URL")


def test_greenhouse_ats():
    print("--- Test 2: Greenhouse ATS Detection ---")
    url = "https://boards.greenhouse.io/stripe/jobs/456789?gh_src=adzuna"
    res = apply_url_resolver.resolve_apply_url(
        raw_url=url,
        company="Stripe",
        source="adzuna",
        follow_redirects=False
    )
    assert res["applicationType"] == "ats", f"Expected ats, got {res['applicationType']}"
    assert res["atsProvider"] == "greenhouse", f"Expected greenhouse, got {res['atsProvider']}"
    assert res["isDirectApply"] is True, "Expected isDirectApply=True"
    assert res["atsJobId"] == "456789", f"Expected job id 456789, got {res['atsJobId']}"
    print("[PASS] Test 2 Passed: Greenhouse ATS detected with correct job ID")


def test_lever_ats():
    print("--- Test 3: Lever ATS Detection ---")
    url = "https://jobs.lever.co/figma/789012"
    res = apply_url_resolver.resolve_apply_url(
        raw_url=url,
        company="Figma",
        source="adzuna",
        follow_redirects=False
    )
    assert res["applicationType"] == "ats", f"Expected ats, got {res['applicationType']}"
    assert res["atsProvider"] == "lever", f"Expected lever, got {res['atsProvider']}"
    assert res["isDirectApply"] is True, "Expected isDirectApply=True"
    print("[PASS] Test 3 Passed: Lever ATS detected accurately")


def test_workday_ats():
    print("--- Test 4: Workday ATS Detection ---")
    url = "https://nvidia.wd5.myworkdayjobs.com/NVIDIAExternalCareerSite/job/Bengaluru/Software-Engineer_JR19876"
    res = apply_url_resolver.resolve_apply_url(
        raw_url=url,
        company="NVIDIA",
        source="adzuna",
        follow_redirects=False
    )
    assert res["applicationType"] == "ats", f"Expected ats, got {res['applicationType']}"
    assert res["atsProvider"] == "workday", f"Expected workday, got {res['atsProvider']}"
    assert res["isDirectApply"] is True, "Expected isDirectApply=True"
    print("[PASS] Test 4 Passed: Workday ATS detected accurately")


def test_aggregator_fallback():
    print("--- Test 5: Aggregator Fallback ---")
    url = "https://www.adzuna.in/land/ad/123456789?se=abcd&v=1"
    res = apply_url_resolver.resolve_apply_url(
        raw_url=url,
        company="Unknown Small Business",
        source="adzuna",
        follow_redirects=False
    )
    assert res["applicationType"] == "aggregator", f"Expected aggregator, got {res['applicationType']}"
    assert res["isDirectApply"] is False, "Expected isDirectApply=False"
    assert res["directApplyUrl"] is None, "Expected directApplyUrl=None for aggregator"
    print("[PASS] Test 5 Passed: Aggregator fallback correctly categorized without guessing URLs")


def test_broken_redirect_resilience():
    print("--- Test 6: Broken Redirect / Timeout Resilience ---")
    resolver = ApplyUrlResolver(timeout=0.1, max_redirects=1)
    fake_url = "https://httpstat.us/500"
    resolved = resolver.follow_redirects_safely(fake_url)
    assert resolved == fake_url, "Resolver should safely return source URL on server failure"
    print("[PASS] Test 6 Passed: Broken redirect handled safely without crashing")


def test_job_deduplication_priority():
    print("--- Test 7: Job Deduplication Priority (ATS over Aggregator) ---")
    # Duplicate 1 from Adzuna (aggregator)
    job_adzuna = NormalizedJob(
        id="adzuna-101",
        source="adzuna",
        sources=["adzuna"],
        title="Senior Python Engineer",
        company="Razorpay",
        location="Bengaluru, Karnataka",
        description="Build payment gateways in Python.",
        applicationUrl="https://www.adzuna.in/land/ad/razorpay101",
        applicationType="aggregator",
        isDirectApply=False,
    )

    # Duplicate 2 from ActiveJobs (direct Greenhouse ATS)
    job_active = NormalizedJob(
        id="active-202",
        source="active_jobs_db",
        sources=["active_jobs_db"],
        title="Senior Python Engineer",
        company="Razorpay",
        location="Bengaluru, Karnataka",
        description="Build scalable payment infrastructure using Python and AWS.",
        applicationUrl="https://boards.greenhouse.io/razorpay/jobs/998877",
        applyUrl="https://boards.greenhouse.io/razorpay/jobs/998877",
        directApplyUrl="https://boards.greenhouse.io/razorpay/jobs/998877",
        atsProvider="greenhouse",
        applicationType="ats",
        isDirectApply=True,
    )

    # Aggregated in order [job_adzuna, job_active]
    deduped = job_deduplication_engine.deduplicate([job_adzuna, job_active])
    assert len(deduped) == 1, f"Expected 1 merged job, got {len(deduped)}"
    merged = deduped[0]
    assert merged.isDirectApply is True, "Merged job must have isDirectApply=True"
    assert merged.applicationType == "ats", f"Merged job must have applicationType='ats', got {merged.applicationType}"
    assert "greenhouse.io" in merged.applicationUrl, f"Merged apply URL should be Greenhouse, got {merged.applicationUrl}"
    print("[PASS] Test 7 Passed: Duplicate merger successfully upgraded aggregator to direct ATS")


def test_ssrf_security():
    print("--- Test 8: SSRF & Malicious URL Defense ---")
    unsafe_urls = [
        "http://localhost:8000/secret",
        "http://127.0.0.1:3000/api",
        "http://169.254.169.254/latest/meta-data/",
        "http://10.0.0.1/admin",
        "http://192.168.1.1/router",
        "javascript:alert(1)",
        "file:///etc/passwd",
        "ftp://internal-server.local/passwords.txt",
    ]

    for bad_url in unsafe_urls:
        is_safe = apply_url_resolver.is_safe_url(bad_url)
        assert is_safe is False, f"URL should be blocked for security: {bad_url}"

    print("[PASS] Test 8 Passed: All SSRF vectors, localhost, link-local, and bad schemes rejected")


if __name__ == "__main__":
    print("\n=======================================================")
    print("RUNNING UNIVERSAL APPLY URL RESOLVER TEST SUITE")
    print("=======================================================\n")
    
    test_direct_company_job()
    test_greenhouse_ats()
    test_lever_ats()
    test_workday_ats()
    test_aggregator_fallback()
    test_broken_redirect_resilience()
    test_job_deduplication_priority()
    test_ssrf_security()

    print("\n=======================================================")
    print("ALL 8 TESTS PASSED WITH 100% SUCCESS!")
    print("=======================================================\n")
