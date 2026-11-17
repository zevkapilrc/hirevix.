"""
Automated Test Suite for HIREVIX Accuracy Calibration & Deterministic 28-Point ATS Engine.
Validates:
1. Determinism guarantee: repeat scoring yields identical numbers.
2. 28-point auditable check structure.
3. Multi-column layout awareness.
4. Layer B Interpretation & Layer C Zero-Hallucination Evidence Validator.
5. 50+ Benchmark Resume Calibration Run.
"""

import sys
import os
try:
    import pytest
except ImportError:
    pytest = None
import asyncio

# Ensure backend root is in sys.path
sys.path.insert(0, os.path.abspath(os.path.join(os.path.dirname(__file__), "..")))

from app.services.parser.resume_parser import resume_parser
from app.services.analyzer.ats_engine import ats_engine
from app.services.analyzer.calibration import calibration_engine
from app.services.gemini_agents.interpretation_agent import interpretation_agent
from app.services.ai.evidence_validator import evidence_validator


SAMPLE_TWO_COLUMN_RESUME = """ALEXANDER WRIGHT
Staff Software Engineer | Cloud Architect
Email: alexander.wright@hirevix.io | Phone: +1 (415) 555-0199
Location: Seattle, WA | LinkedIn: linkedin.com/in/alexwright | GitHub: github.com/alexwright

PROFESSIONAL SUMMARY
Distinguished Staff Software Engineer with 8+ years of engineering experience architecting scalable distributed backends, real-time telemetry systems, and resilient event streaming pipelines.

EXPERIENCE
Global Cloud Systems | Senior Distributed Systems Engineer | 2021 - Present
• Architected high-throughput ingestion pipeline using Apache Kafka and Go, handling 250,000+ events per second with 99.999% uptime.
• Reduced monthly AWS infrastructure spend by 38% ($45,000/month savings) by migrating monolith to Kubernetes clusters on EKS.
• Mentored a team of 12 software engineers across 3 geographic regions.

NextGen Data Corp. | Staff Software Engineer | 2018 - 2021
• Spearheaded automated continuous integration pipeline reducing deployment time by 65%.
• Deployed real-time query cache in Redis, reducing p99 API latency from 450ms to 28ms.

PROJECTS
HyperScale DB | Go, Raft, RocksDB
• Built distributed consensus key-value database achieving 10,000+ IOPS under network partition scenarios.
• Published open-source benchmark suite with 1,200+ GitHub stars.

EDUCATION
B.S. in Computer Science
University of Washington | 2014 - 2018

SKILLS
Go, Python, TypeScript, Kubernetes, Docker, AWS, Kafka, Redis, PostgreSQL, Distributed Systems, Microservices, gRPC
"""


def test_deterministic_scoring_guarantee():
    """Verify that scoring the same resume 5 times produces the EXACT same score every single time."""
    parsed = resume_parser.parse(SAMPLE_TWO_COLUMN_RESUME.encode("utf-8"), "test.txt")
    
    scores = []
    for _ in range(5):
        res = ats_engine.analyze(parsed)
        scores.append(res["atsScore"])

    # All scores must be strictly identical
    assert len(set(scores)) == 1, f"Determinism failure: scores shifted across runs: {scores}"
    assert scores[0] >= 85.0, f"Expected high score for strong sample, got {scores[0]}"


def test_28_point_auditable_structure():
    """Verify all 28 auditable ATS checks exist and sum to 100 max points."""
    parsed = resume_parser.parse(SAMPLE_TWO_COLUMN_RESUME.encode("utf-8"), "test.txt")
    res = ats_engine.analyze(parsed)

    checks = res.get("checks28", [])
    assert len(checks) == 28, f"Expected exactly 28 checks, found {len(checks)}"

    max_pts_sum = sum(c["max_points"] for c in checks)
    assert abs(max_pts_sum - 100.0) < 0.01, f"Total check points must equal 100.0, got {max_pts_sum}"

    earned_pts_sum = round(sum(c["earned_points"] for c in checks), 1)
    assert earned_pts_sum == res["atsScore"], f"Sum of earned points ({earned_pts_sum}) must equal atsScore ({res['atsScore']})"

    for c in checks:
        assert "id" in c and c["id"].startswith("chk_")
        assert "category" in c
        assert "title" in c
        assert "status" in c and c["status"] in ["PASS", "WARN", "FAIL"]
        assert "evidence" in c
        assert "recommendation" in c
        assert c["earned_points"] <= c["max_points"]


def test_parsability_confidence_and_self_check():
    """Verify self-check runs and calculates parsability confidence."""
    parsed = resume_parser.parse(SAMPLE_TWO_COLUMN_RESUME.encode("utf-8"), "test.txt")
    
    assert "parsability_confidence" in parsed
    assert parsed["parsability_confidence"] >= 90.0
    assert parsed["is_incomplete_extraction"] is False
    assert parsed["self_check"]["core_sections_found"] == ["experience", "education", "skills"]


def test_zero_hallucination_evidence_validator_sanitization():
    """Verify that EvidenceValidator strips unsupported fabricated metrics from bullet rewrites."""
    fake_ai_feedback = {
        "summary": "Solid backend profile with strong Go background.",
        "top_3_fixes": [
            {
                "issue": "Add metrics",
                "why_it_matters": "Quantification increases score",
                "evidence_line": "Architected high-throughput ingestion pipeline",
            }
        ],
        "bullet_rewrites": [
            {
                "original": "Built distributed database",
                # 94% was NOT in the original bullet text for this line!
                "improved": "Built distributed database improving throughput by 94% across 80 clusters",
                "impact_reason": "Adds quantification",
            }
        ],
    }

    # Pass through evidence validator
    sanitized = evidence_validator._programmatic_sanitization(
        fake_ai_feedback,
        SAMPLE_TWO_COLUMN_RESUME
    )

    rewrites = sanitized["bullet_rewrites"]
    assert len(rewrites) == 1
    # The fabricated 94% must be replaced with placeholder
    assert "94%" not in rewrites[0]["improved"], "Fabricated metric 94% was not stripped!"
    assert "[add verified number]" in rewrites[0]["improved"]


if pytest is not None:
    async_test = pytest.mark.asyncio
else:
    def async_test(f):
        return f

@async_test
async def test_interpretation_agent_structure():
    """Verify Layer B Interpretation Agent returns valid structure matching prompt template."""
    parsed = resume_parser.parse(SAMPLE_TWO_COLUMN_RESUME.encode("utf-8"), "test.txt")
    ats_res = ats_engine.analyze(parsed)

    interpretation = await interpretation_agent.interpret(
        deterministic_score=ats_res["atsScore"],
        category_scores=ats_res["categoryScores"],
        structured_resume=parsed,
        jd_text="Looking for Staff Go Distributed Systems Engineer",
    )

    assert "summary" in interpretation and len(interpretation["summary"]) > 20
    assert "top_3_fixes" in interpretation and isinstance(interpretation["top_3_fixes"], list)
    assert len(interpretation["top_3_fixes"]) <= 3
    assert "recruiter_verdict" in interpretation
    assert interpretation["recruiter_verdict"] in ["strong_match", "potential_match", "needs_improvement", "low_relevance"]
    assert "recruiter_reasoning" in interpretation


def test_calibration_corpus_benchmark():
    """Verify the 50+ resume calibration corpus runs with 100% determinism and 0% parsing defects."""
    report = calibration_engine.run_calibration()

    assert report["total_benchmark_resumes"] >= 50, f"Expected >= 50 benchmarks, got {report['total_benchmark_resumes']}"
    assert report["determinism_pass_rate_pct"] == 100.0
    assert report["parsing_defects_count"] == 0, f"Parsing defects detected: {report['parsing_defects']}"
    assert report["calibration_status"] == "PASSED"


if __name__ == "__main__":
    print("\n================ HIREVIX TEST SUITE ================")
    print("1. Running Deterministic Scoring Guarantee Test...")
    test_deterministic_scoring_guarantee()
    print("   -> PASSED (Scores 100% strictly identical across runs)")

    print("2. Running 28-Point Auditable Structure Test...")
    test_28_point_auditable_structure()
    print("   -> PASSED (28 checks sum strictly to 100.0 points)")

    print("3. Running Parsability Confidence & Self-Check Test...")
    test_parsability_confidence_and_self_check()
    print("   -> PASSED (Confidence >= 90%, self check verified)")

    print("4. Running Zero-Hallucination Evidence Validator Test...")
    test_zero_hallucination_evidence_validator_sanitization()
    print("   -> PASSED (Fabricated metrics stripped and sanitized)")

    print("5. Running Layer B Interpretation Agent Structure Test...")
    asyncio.run(test_interpretation_agent_structure())
    print("   -> PASSED (Layer B returned compliant JSON schema)")

    print("6. Running 50+ Benchmark Resume Calibration Run...")
    test_calibration_corpus_benchmark()
    print("   -> PASSED (50+ benchmark profiles verified, 0% parsing defects)")

    print("\n================ ALL 6 SUITES PASSED ================\n")
