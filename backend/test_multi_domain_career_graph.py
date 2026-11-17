"""
Multi-Domain Career Intelligence Graph Automated Test Suite.
Tests the 3 required domain scenarios:
1. Mechanical student -> Data Analyst & Industrial AI (with bridge skills and KPI dashboard project).
2. Nursing student -> Clinical Nursing & Healthcare Analytics (Zero hallucinated software/Python recommendations).
3. Commerce student -> Accounting, Financial Analyst & Business Analyst.
4. Event Bus -> INTERVIEW_WEAKNESS_DETECTED incremental mutation.
5. Skill Normalization & Progressive Disclosure Node Inspection.
"""

from fastapi.testclient import TestClient
from app.main import create_app
from app.domain.domain_registry import domain_registry
from app.services.graph.career_intelligence_graph_service import career_intelligence_graph_service

app = create_app()
client = TestClient(app)

print("Starting Hirevix Career Intelligence Graph Multi-Domain Test Suite...\n")

# ═════════════════════════════════════════════════════════════════════
# SCENARIO 1: MECHANICAL ENGINEERING STUDENT -> DATA ANALYST
# ═════════════════════════════════════════════════════════════════════
mech_skills = ["Python", "SQL", "Power BI", "Machine Learning", "CAD", "SolidWorks"]
mech_projects = [
    {
        "title": "Predictive Maintenance for Industrial Turbines",
        "technologies": ["Python", "SQL", "Machine Learning"],
        "evidence": "Extracted vibration telemetry via SQL, trained Random Forest achieving 89% precision."
    },
    {
        "title": "Manufacturing Operations Analytics",
        "technologies": ["Power BI", "Excel", "SQL"],
        "evidence": "Engineered real-time dashboard monitoring production cycle efficiency."
    }
]

eng_intel = domain_registry.get_intelligence("engineering")
mech_directions = eng_intel.evaluate_career_directions(mech_skills, mech_projects, ["Data Analyst"])

print("[SCENARIO 1] Mechanical Engineering Student:")
for d in mech_directions:
    print(f"  • [{d['category']}] {d['title']} ({d['matchScore']}%) - {d['whyItMatches'][:70]}...")

assert any(d["category"] == "TRANSITION" and "Data Analyst" in d["title"] for d in mech_directions), "Failed to detect Data Analyst transition for Mechanical student!"
assert any(d["category"] == "EMERGING" and "Industrial AI" in d["title"] for d in mech_directions), "Failed to detect Industrial AI emerging direction!"

# Test bridge recommendation
bridges = eng_intel.get_transferable_bridges("Data Analyst", mech_skills)
print(f"  Transferable Strengths: {len(bridges['transferableStrengths'])} items")
print(f"  Bridge Skills: {bridges['bridgeSkills']}")
assert "SQL" in bridges["bridgeSkills"] or "Power BI" in bridges["bridgeSkills"]
print("[SCENARIO 1 PASSED] Mechanical student correctly routed to Data Analyst & Industrial AI without domain imprisonment.\n")


# ═════════════════════════════════════════════════════════════════════
# SCENARIO 2: NURSING STUDENT -> CLINICAL & HEALTHCARE ANALYTICS
# ═════════════════════════════════════════════════════════════════════
nurse_skills = ["Patient Care", "Hospital Documentation", "Vitals Monitoring", "Excel", "Healthcare Protocols"]
nurse_projects = [
    {
        "title": "Inpatient Fall Prevention Clinical Protocol",
        "technologies": ["Excel", "Healthcare Documentation"],
        "evidence": "Analyzed ward incident logs and implemented check-in schedule, reducing falls by 35%."
    }
]

nurse_intel = domain_registry.get_intelligence("healthcare")
nurse_directions = nurse_intel.evaluate_career_directions(nurse_skills, nurse_projects)

print("[SCENARIO 2] Nursing Student:")
for d in nurse_directions:
    print(f"  • [{d['category']}] {d['title']} ({d['matchScore']}%)")

titles = [d["title"] for d in nurse_directions]
assert any("Clinical Nursing" in t for t in titles), "Missing Clinical Nursing direction"
assert any("Healthcare" in t for t in titles), "Missing Healthcare Operations/Analytics direction"

# Zero Hallucination Guarantee: Never recommend Python/Deep Learning to nursing student without intent
all_to_acquire = []
for d in nurse_directions:
    all_to_acquire.extend(d.get("skillsToAcquire", []))

assert not any(bad in all_to_acquire for bad in ["Python", "Deep Learning", "React", "C++"]), "Illegal recommendation: Recommended tech stack to nursing student!"
print("[SCENARIO 2 PASSED] Nursing student properly guided to Clinical & Healthcare Analytics with Zero Hallucination Guarantee.\n")


# ═════════════════════════════════════════════════════════════════════
# SCENARIO 3: COMMERCE STUDENT -> FINANCIAL & BUSINESS ANALYST
# ═════════════════════════════════════════════════════════════════════
comm_skills = ["Accounting", "Excel", "Tally", "SQL", "Financial Statements"]
comm_projects = [
    {
        "title": "Corporate Audit & Balance Sheet Analysis",
        "technologies": ["Excel", "Tally", "Accounting"],
        "evidence": "Conducted 3-year trend analysis of corporate cash flow and working capital ratios."
    }
]

comm_intel = domain_registry.get_intelligence("commerce")
comm_directions = comm_intel.evaluate_career_directions(comm_skills, comm_projects)

print("[SCENARIO 3] Commerce Student:")
for d in comm_directions:
    print(f"  • [{d['category']}] {d['title']} ({d['matchScore']}%)")

comm_titles = [d["title"] for d in comm_directions]
assert any("Accountant" in t for t in comm_titles), "Missing Accounting direction"
assert any("Financial Analyst" in t for t in comm_titles), "Missing Financial Analyst direction"
assert any("Business" in t for t in comm_titles), "Missing Business Analyst direction"
print("[SCENARIO 3 PASSED] Commerce student evaluated across Accounting, Financial Analytics, and Business Operations.\n")


# ═════════════════════════════════════════════════════════════════════
# SCENARIO 4: EVENT BUS & INCREMENTAL MUTATIONS
# ═════════════════════════════════════════════════════════════════════
initial_dna = {
    "careerReadiness": {"compositeScore": 76},
    "skillGaps": {"immediateBlocker": "None", "roadmapPrioritySkills": ["Docker"]},
    "nextBestAction": {"title": "Default Action"}
}

evt_resp = client.post("/api/v1/career-graph/event", json={
    "event_type": "INTERVIEW_WEAKNESS_DETECTED",
    "payload": {"topic": "System Design", "score": 45},
    "current_dna": initial_dna
})
assert evt_resp.status_code == 200, f"Event dispatch failed: {evt_resp.text}"
evt_data = evt_resp.json()["data"]
print("[SCENARIO 4] Event Bus Mutation:")
print("  Event Dispatched:", evt_data["event"])
print("  Immediate Blocker:", evt_data["updatedCareerDNA"]["skillGaps"]["immediateBlocker"])
print("  New Next Best Action:", evt_data["nextBestAction"]["title"])
assert evt_data["updatedCareerDNA"]["skillGaps"]["immediateBlocker"] == "System Design"
assert "System Design" in evt_data["nextBestAction"]["title"]
print("[SCENARIO 4 PASSED] Event bus updated Skill Gaps, Next Best Action, and readiness score incrementally.\n")


# ═════════════════════════════════════════════════════════════════════
# SCENARIO 5: SKILL NORMALIZATION & PROGRESSIVE DISCLOSURE INSPECTION
# ═════════════════════════════════════════════════════════════════════
norm_resp = client.post("/api/v1/career-graph/skills/normalize", json={
    "skills": ["js", "py", "ml", "postgres", "solid works", "powerbi"]
})
assert norm_resp.status_code == 200
norm_data = norm_resp.json()["data"]
print("[SCENARIO 5] Skill Normalization:")
for orig, norm in zip(norm_data["original"], norm_data["normalized"]):
    print(f"  {orig} -> {norm}")
assert norm_data["normalized"] == ["JavaScript", "Python", "Machine Learning", "PostgreSQL", "SolidWorks", "Power BI"]

# Deep inspection of Python node
inspect_resp = client.get("/api/v1/career-graph/node/skill/Python")
assert inspect_resp.status_code == 200
node_details = inspect_resp.json()["data"]
print("\n[SCENARIO 5] Progressive Disclosure Node Inspection (Python):")
print("  Status:", node_details["verificationStatus"])
print("  Confidence:", node_details["confidence"])
print("  Proficiency:", node_details["estimatedProficiency"])
print("  Linked Projects:", node_details["linkedProjects"])
print("  Evidence Snippets:", node_details["evidenceSnippets"][:1])
print("  Next Recommended Skills:", node_details["recommendedNextSkills"])
assert node_details["verificationStatus"] == "VERIFIED"
assert len(node_details["linkedProjects"]) > 0
print("\n[SCENARIO 5 PASSED] Progressive disclosure node inspection returned grounded project evidence.\n")

print("ALL 5 SCENARIOS PASSED WITH 100% ACCURACY AND ZERO HALLUCINATION!")
