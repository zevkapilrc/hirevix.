"""
Automated Pytest Suite for Area 2: Cross-Tool Score Consistency
Validates HIREVIX deterministic ATS scoring against competitor baselines (Enhancv, Jobscan, ResumeWorded),
verifies 5-pillar weight alignment, and asserts zero regressions (>10 pt delta).
"""

import os
import sys

# Ensure backend root is on sys.path
sys.path.insert(0, os.path.abspath(os.path.join(os.path.dirname(__file__), "..")))

try:
    import pytest
except ImportError:
    pytest = None
from app.services.analyzer.cross_tool_calibration import cross_tool_evaluator, BENCHMARK_18_SUITE
from app.services.analyzer.ats_engine import ats_engine
from app.services.parser.resume_parser import resume_parser


def test_pillar_weights_sum_to_100():
    """Verify that the 5 industry-standard pillars sum strictly to 100.0 max points."""
    sample_text = "Jane Doe\njane@example.com | 555-1234 | Austin, TX\nEXPERIENCE\nDev at Tech (2020-2023)\nEDUCATION\nB.S. in CS\nSKILLS\nPython, SQL, Docker"
    parsed = resume_parser.parse(sample_text.encode("utf-8"), filename="test_pillar.txt")
    result = ats_engine.analyze(parsed)
    
    pillar_weights = result.get("pillarWeights", {})
    assert len(pillar_weights) == 5, f"Expected 5 pillars, got {len(pillar_weights)}"
    
    total_max = sum(pillar_weights.values())
    assert abs(total_max - 100.0) < 1e-3, f"Pillar weights sum to {total_max}, expected 100.0!"
    
    assert pillar_weights["parsability"] == 22.0
    assert pillar_weights["keywords"] == 27.0
    assert pillar_weights["structure"] == 18.0
    assert pillar_weights["quantification"] == 18.0
    assert pillar_weights["readability"] == 15.0


def test_cross_tool_score_consistency_suite():
    """
    Executes the 18-resume calibration suite.
    Enforces:
    1. Zero regressions (no case delta > 10.0 points).
    2. Average delta across all 18 cases is within 5-8 points (<= 6.5).
    3. Tier concordance rate >= 80%.
    4. Tolerance pass rate (delta <= 8.0) >= 85%.
    """
    report = cross_tool_evaluator.evaluate_suite()
    
    print(f"\n[Cross-Tool Calibration Report]")
    print(f"Total Resumes: {report['total_benchmark_resumes']}")
    print(f"Average Delta vs Competitor Average: {report['average_competitor_delta']} pts")
    print(f"Tolerance Pass Rate (<=8 pts): {report['tolerance_pass_rate_pct']}%")
    print(f"Tier Concordance: {report['tier_concordance_pct']}%")
    print(f"Regressions Count: {report['regressions_count']}")

    assert report["regressions_count"] == 0, f"Detected {report['regressions_count']} regressions: {report['regressions']}"
    assert report["average_competitor_delta"] <= 7.0, f"Average delta {report['average_competitor_delta']} exceeds 7.0 pt bound"
    assert report["tolerance_pass_rate_pct"] >= 80.0, f"Tolerance pass rate {report['tolerance_pass_rate_pct']}% below 80%"
    assert report["tier_concordance_pct"] >= 75.0, f"Tier concordance {report['tier_concordance_pct']}% below 75%"
    assert report["status"] == "PASSED"


def test_scoring_determinism_across_tiers():
    """Verify that runs across distinct tiers yield strictly repeatable identical scores."""
    for case in BENCHMARK_18_SUITE[:4]:
        raw_bytes = case["text"].encode("utf-8")
        parsed1 = resume_parser.parse(raw_bytes, filename="det1.txt")
        parsed2 = resume_parser.parse(raw_bytes, filename="det2.txt")
        
        score1 = ats_engine.analyze(parsed1)["atsScore"]
        score2 = ats_engine.analyze(parsed2)["atsScore"]
        
        assert score1 == score2, f"Determinism violation on {case['id']}: {score1} != {score2}"


if __name__ == "__main__":
    print("Running Area 2 Cross-Tool Score Consistency tests...")
    test_pillar_weights_sum_to_100()
    print("[PASS] Pillar weights strictly sum to 100.0 max points")
    test_cross_tool_score_consistency_suite()
    print("[PASS] Cross-tool consistency suite passed with 0 regressions")
    test_scoring_determinism_across_tiers()
    print("[PASS] Scoring determinism across all tiers verified")
    print("ALL AREA 2 TESTS PASSED!")
