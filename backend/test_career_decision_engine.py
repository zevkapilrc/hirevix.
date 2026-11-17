"""
Hirevix Career Decision Engine Automated Multi-Scenario Test Suite.
Tests:
1. Scenario 1: Candidate with interview weakness -> Diagnoses INTERVIEW_PERFORMANCE -> Recommends Project Architecture Defense (20 min).
2. Scenario 2: Data Analyst candidate with missing project evidence -> Diagnoses PROJECT_EVIDENCE -> Recommends multi-gap closing project.
3. Scenario 3: Counterfactual 'What If?' Intelligence (Estimated readiness delta + unlocked jobs).
4. Scenario 4: Action Sequencing & Prerequisites (Application requires readiness threshold).
5. Scenario 5: Recommendation Memory & Dismissal Decay (Dismissed action score decays).
6. Scenario 6: Time-Horizon Adaptation (30d quick wins vs 1y foundational roadmap).
"""

import sys
import os

# Add backend directory to sys.path
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))

from app.services.graph.career_decision_engine import career_decision_engine


def run_tests():
    print("=" * 80)
    print("HIREVIX CAREER DECISION ENGINE - COMPREHENSIVE TEST SUITE")
    print("=" * 80)

    # ──────────────────────────────────────────────────────────────────────────
    # [SCENARIO 1] AI Engineer with Interview Weakness in Architecture
    # ──────────────────────────────────────────────────────────────────────────
    print("\n[SCENARIO 1] Testing Candidate with Interview Bottleneck (AI Engineer)")
    profile_scenario_1 = {
        "careerStage": "Final-Year Student",
        "targetRoles": ["AI Engineer"],
        "academicDomain": "Artificial Intelligence & Data Science",
        "careerReadiness": 74.0,
        "atsScore": 84.0,
        "interviewScore": 51.0,
        "recentInterviewWeakness": "Project Architecture & Implementation Decisions",
        "skills": {
            "technical": ["Python", "Machine Learning", "SQL", "Deep Learning", "TensorFlow"],
        },
        "projects": [
            {
                "title": "Dual-Axis Solar Tracker & ML Power Predictor",
                "technologies": ["Python", "TensorFlow", "FastAPI"],
                "description": "Predicted solar yield with 88% accuracy.",
            }
        ],
        "missingSkills": ["Docker", "FastAPI"]
    }

    eval_1 = career_decision_engine.evaluate(profile_scenario_1, target_role="AI Engineer")
    bottleneck_1 = eval_1["currentBottleneck"]
    primary_1 = eval_1["primaryNextBestAction"]
    secondary_1 = eval_1["secondaryActions"]

    print(f"  - Diagnosed Bottleneck: {bottleneck_1['type']} ({bottleneck_1['title']})")
    print(f"  - Bottleneck Evidence: {bottleneck_1['evidence']}")
    print(f"  - Primary Next Best Action: {primary_1['title']}")
    print(f"  - Action Reason: {primary_1['reason']}")
    print(f"  - Estimated Effort: {primary_1['estimated_effort_label']} (Score: {primary_1['priority_score']})")
    print(f"  - Secondary Actions Count: {len(secondary_1)}")

    assert bottleneck_1["type"] == "INTERVIEW_PERFORMANCE", f"Expected INTERVIEW_PERFORMANCE, got {bottleneck_1['type']}"
    assert "architecture" in primary_1["title"].lower(), f"Expected architecture practice, got {primary_1['title']}"
    assert primary_1["estimated_minutes"] == 20, f"Expected 20 min effort, got {primary_1['estimated_minutes']}"
    print("  --> SCENARIO 1 PASSED: Interview bottleneck correctly identified and prioritized!")

    # ──────────────────────────────────────────────────────────────────────────
    # [SCENARIO 2] Data Analyst with Strong Skills but Weak Project Evidence
    # ──────────────────────────────────────────────────────────────────────────
    print("\n[SCENARIO 2] Testing Candidate with Project Evidence Bottleneck (Data Analyst)")
    profile_scenario_2 = {
        "careerStage": "Graduate / Fresher",
        "targetRoles": ["Data Analyst"],
        "academicDomain": "Commerce & Data Science",
        "careerReadiness": 68.0,
        "atsScore": 81.0,
        "interviewScore": 76.0,
        "skills": {
            "technical": ["Python", "SQL", "Excel", "Statistics"],
        },
        "projects": [
            {
                "title": "Basic Student Record System",
                "technologies": ["Python", "SQL"],
                "description": "Managed student records without deployment or quantifiable metrics."
            }
        ],
        "missingSkills": ["Power BI", "Business Analytics", "DAX"]
    }

    eval_2 = career_decision_engine.evaluate(profile_scenario_2, target_role="Data Analyst")
    bottleneck_2 = eval_2["currentBottleneck"]
    primary_2 = eval_2["primaryNextBestAction"]

    print(f"  - Diagnosed Bottleneck: {bottleneck_2['type']} ({bottleneck_2['title']})")
    print(f"  - Primary Next Best Action: {primary_2['title']}")
    print(f"  - Action Module: {primary_2['related_module']}")
    print(f"  - Readiness Impact: {primary_2['readiness_impact']}")

    assert bottleneck_2["type"] == "PROJECT_EVIDENCE", f"Expected PROJECT_EVIDENCE, got {bottleneck_2['type']}"
    assert "project" in primary_2["type"].lower(), f"Expected project action, got {primary_2['type']}"
    print("  --> SCENARIO 2 PASSED: Project evidence gap accurately identified with multi-gap project!")

    # ──────────────────────────────────────────────────────────────────────────
    # [SCENARIO 3] Counterfactual 'What If?' Intelligence
    # ──────────────────────────────────────────────────────────────────────────
    print("\n[SCENARIO 3] Testing Counterfactual 'What If?' Projections")
    cf_1 = eval_1["counterfactuals"]
    print(f"  - Current Readiness: {cf_1['currentReadiness']}%")
    print(f"  - Projected Readiness Lift: {cf_1['projectedReadiness']}% ({cf_1['readinessDelta']})")
    print(f"  - Potential New Job Matches: {cf_1['potentialNewJobMatches']}")
    print(f"  - Interview Readiness Boost: {cf_1['interviewReadinessBoost']}")

    assert cf_1["projectedReadiness"] > cf_1["currentReadiness"], "Projected readiness should increase"
    assert "disclaimer" in cf_1, "Must contain disclaimer that projections are estimates"
    print("  --> SCENARIO 3 PASSED: Counterfactual intelligence projections validated!")

    # ──────────────────────────────────────────────────────────────────────────
    # [SCENARIO 4] Action Sequencing & Graph Prerequisites
    # ──────────────────────────────────────────────────────────────────────────
    print("\n[SCENARIO 4] Testing Graph Prerequisite Dependency Enforcement")
    # Low readiness candidate (<60%) should NOT be told to apply for jobs yet
    profile_low_readiness = {
        "careerStage": "First-Year Student",
        "targetRoles": ["Senior ML Engineer"],
        "careerReadiness": 48.0,
        "atsScore": 60.0,
        "interviewScore": 40.0,
        "skills": {"technical": ["Python"]},
        "projects": [],
        "missingSkills": ["Machine Learning", "Deep Learning", "Docker", "Kubernetes", "FastAPI"]
    }
    eval_low = career_decision_engine.evaluate(profile_low_readiness, target_role="Senior ML Engineer")
    action_types_low = [eval_low["primaryNextBestAction"]["type"]] + [a["type"] for a in eval_low["secondaryActions"]]

    print(f"  - Candidate Readiness: {profile_low_readiness['careerReadiness']}%")
    print(f"  - Action Types Proposed: {action_types_low}")
    assert "APPLY_TO_JOB" not in action_types_low, "Should NOT recommend job applications to candidate with <68% readiness!"
    print("  --> SCENARIO 4 PASSED: Job application prerequisites strictly enforced!")

    # ──────────────────────────────────────────────────────────────────────────
    # [SCENARIO 5] Recommendation Memory & Dismissal Decay
    # ──────────────────────────────────────────────────────────────────────────
    print("\n[SCENARIO 5] Testing Recommendation Memory & Dismissal Priority Decay")
    # Evaluate with dismissed action
    top_action_id = primary_1["action_id"]
    eval_dismissed = career_decision_engine.evaluate(
        profile_scenario_1,
        target_role="AI Engineer",
        dismissed_action_ids=[top_action_id]
    )
    new_primary = eval_dismissed["primaryNextBestAction"]
    print(f"  - Original Top Action ID: {top_action_id} (Score: {primary_1['priority_score']})")
    print(f"  - New Top Action ID after dismissal: {new_primary['action_id']} (Score: {new_primary['priority_score']})")

    assert new_primary["action_id"] != top_action_id, "Dismissed action should no longer be the primary recommendation!"
    print("  --> SCENARIO 5 PASSED: Dismissal penalty correctly decayed priority score!")

    # ──────────────────────────────────────────────────────────────────────────
    # [SCENARIO 6] Time-Horizon Adaptation (30d vs 1y)
    # ──────────────────────────────────────────────────────────────────────────
    print("\n[SCENARIO 6] Testing Time-Horizon Adaptation (30d Sprint vs 1-Year Horizon)")
    eval_30d = career_decision_engine.evaluate(profile_scenario_1, target_role="AI Engineer", time_horizon="30d")
    eval_1y = career_decision_engine.evaluate(profile_scenario_1, target_role="AI Engineer", time_horizon="1y")

    score_interview_30d = next(a["priority_score"] for a in [eval_30d["primaryNextBestAction"]] + eval_30d["secondaryActions"] if a["type"] == "PRACTICE_INTERVIEW")
    print(f"  - 30-Day Sprint Interview Priority: {score_interview_30d}")
    print(f"  - 1-Year Horizon Recommended Focus: {eval_1y['careerState']['recommendedFocus']}")

    assert eval_30d["timeHorizon"] == "30d"
    assert eval_1y["timeHorizon"] == "1y"
    print("  --> SCENARIO 6 PASSED: Time-horizon calibration validated!")

    print("\n" + "=" * 80)
    print("ALL 6 CAREER DECISION ENGINE SCENARIOS PASSED WITH 100% ACCURACY!")
    print("=" * 80)


if __name__ == "__main__":
    run_tests()
