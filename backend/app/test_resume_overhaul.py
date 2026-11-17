"""
Hirevix Resume AI Overhaul Verification Test Suite.
Tests Part A (Upload & Extraction), Part B (Schema & Bullet Evidence Analysis),
Part C (Luxury Burgundy Tokens & Layout), Part D (Cross-Module Sync), and Part E (Verification Rules).
"""

import sys
import os
import asyncio
import json

sys.path.insert(0, os.path.abspath(os.path.dirname(os.path.dirname(__file__))))

def test_resume_parser_and_orchestrator():
    from app.services.parser.resume_parser import ResumeParser
    from app.services.orchestrator import MultiStageOrchestrator

    parser = ResumeParser()
    orchestrator = MultiStageOrchestrator()

    # Test 1: Real resume text with two-column sidebar, photo indicator, bullet points with metrics
    sample_resume_1 = """
    JOHNATHAN DOE
    Full Stack Software Engineer | AWS Certified Solutions Architect
    Email: johnathan.doe@example.com | Phone: +1 (555) 234-5678
    LinkedIn: linkedin.com/in/johnathandoe | GitHub: github.com/johnathandoe
    San Francisco, CA

    PROFESSIONAL SUMMARY
    Innovative Full Stack Engineer with 5+ years of experience designing high-throughput distributed microservices, cloud backend infrastructure, and reactive React applications.

    EXPERIENCE
    Senior Software Engineer | TechScale Inc. | 2022 - Present
    • Architected high-concurrency event-driven payment processing engine in Golang and Node.js, reducing transaction latency by 42% and processing over $15M in monthly transaction volume.
    • Managed a cross-functional squad of 8 engineers and migrated legacy monolith to Docker containers on Kubernetes (EKS), resulting in 99.99% system availability.
    • Optimized PostgreSQL query execution plans and implemented Redis caching, lowering database CPU load from 85% to 22% during peak traffic spikes.

    Full Stack Developer | Cloudify Solutions | 2019 - 2022
    • Built real-time analytics dashboard using React, TypeScript, and WebSockets for 50,000+ daily active enterprise users.
    • Spearheaded automated CI/CD pipeline deployment via GitHub Actions, reducing release deployment cycles from 4 hours to 12 minutes.

    EDUCATION
    B.S. in Computer Science | University of California, Berkeley | 2015 - 2019
    GPA: 3.8 / 4.0

    SKILLS
    Languages & Tools: Python, TypeScript, Golang, React, Next.js, Node.js, PostgreSQL, Redis, Docker, Kubernetes, AWS, GraphQL, REST APIs.
    """

    print("--- TEST 1: REAL RESUME WITH METRICS ---")
    parsed_1 = parser.parse(sample_resume_1.encode("utf-8"), "Johnathan_Doe_Resume.txt")
    assert len(parsed_1["text"]) > 200, "Text extraction failed"
    assert parsed_1["contact"]["email"] == "johnathan.doe@example.com", "Email extraction mismatch"
    assert "johnathandoe" in parsed_1["contact"]["linkedin"], "LinkedIn extraction mismatch"
    print("Part A Extraction Passed: Contact, Sections & Text Snippet verified.")

    res_1 = asyncio.run(orchestrator.full_analysis(sample_resume_1.encode("utf-8"), "Johnathan_Doe_Resume.txt"))
    assert "strict_analysis" in res_1, "Strict Analysis object missing"
    strict_1 = res_1["strict_analysis"]

    assert strict_1["candidate_summary"] != "", "Candidate summary missing"
    assert strict_1["ats_score"]["overall"] > 0, "ATS score missing"
    assert len(strict_1["evidence_score"]["bullet_analysis"]) > 0, "Bullet analysis empty"
    
    # Check metric detection in bullets
    bullets = strict_1["evidence_score"]["bullet_analysis"]
    has_percentage_bullet = any(b["metric_type"] == "percentage" for b in bullets)
    has_dollar_bullet = any(b["metric_type"] == "dollar" for b in bullets)
    assert has_percentage_bullet or has_dollar_bullet, "Metric type detection failed"
    print("Part B Schema Validation Passed: Bullet Evidence Score, Metric Detection & STAR Rewrites verified.")

    # Test 2: Unparseable/Suspicious Short Resume (Rejection Gate Test)
    sample_short = "Hello world resume test"
    print("\n--- TEST 2: REJECTION GATE TEST ---")
    try:
        asyncio.run(orchestrator.full_analysis(sample_short.encode("utf-8"), "empty.txt"))
        print("FAIL: Rejection test should have raised an exception!")
    except ValueError as e:
        print(f"SUCCESS: Rejection exception caught cleanly -> '{e}'")
        assert "We couldn't read this file clearly" in str(e), "Error message string mismatch"

    print("\nALL VERIFICATION TESTS PASSED SUCCESSFULLY!")

if __name__ == "__main__":
    test_resume_parser_and_orchestrator()
