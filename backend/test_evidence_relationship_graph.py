"""
Test script validating the complete Hirevix Evidence Relationship Graph & Multi-Direction Flow:
Mechanical Engineering student with Python + SQL + Power BI + ML project.
Verifies detection of:
1. Primary: Mechanical / Manufacturing
2. Transition: Data Analytics
3. Emerging: Industrial AI / Manufacturing Analytics
Then tests switching to Data Analyst and inspecting the freshly generated Evidence Graph.
"""

from fastapi.testclient import TestClient
from app.main import create_app

app = create_app()
client = TestClient(app)

# 1. Synthesize baseline Career DNA for a Mechanical Engineering student with Data skills
mech_candidate_profile = {
    "candidate": {"currentRole": "Mechanical Engineering Student"},
    "domain": {"stream": "mechanical", "primaryDomain": "Mechanical Engineering"},
    "education": {"degree": "B.Tech Mechanical Engineering", "specialization": "Design & Manufacturing"},
    "skills": {
        "technical": ["Python", "SQL", "Power BI", "Machine Learning", "SolidWorks", "AutoCAD", "Pandas"],
        "core": ["Data Analysis", "Thermodynamics", "CAD Design"]
    },
    "projects": [
        {
            "title": "Predictive Maintenance Analysis for Industrial Bearings",
            "technologies": ["Python", "SQL", "Pandas", "Scikit-Learn"],
            "evidence": "Extracted vibration sensor telemetry using SQL, trained Random Forest classifier to detect bearing fatigue 48h before failure.",
            "confidence": 0.94
        },
        {
            "title": "Inventory Operations KPI Dashboard",
            "technologies": ["Power BI", "SQL", "Excel"],
            "evidence": "Built real-time supply chain inventory monitoring dashboard tracking 15+ KPIs across 4 manufacturing plants.",
            "confidence": 0.91
        }
    ]
}

# Synthesize Career DNA
syn_resp = client.post("/api/v1/career-dna/synthesize", json=mech_candidate_profile)
assert syn_resp.status_code == 200, f"Synthesis failed: {syn_resp.text}"
career_dna = syn_resp.json()["data"]
print("[TEST 1 PASSED] Synthesized Career DNA for Mechanical student with Data skills.")

# 2. Query Multi-Direction Intent
dir_resp = client.post("/api/v1/career-dna/flow/directions", json={"career_dna": career_dna})
assert dir_resp.status_code == 200, f"Directions query failed: {dir_resp.text}"
directions = dir_resp.json()["data"]
print(f"[TEST 2 PASSED] Discovered {len(directions)} distinct pathways:")
for d in directions:
    print(f"  • [{d['category'].upper()}] {d['title']} (Match: {d['matchScore']}%) - {d['tag']}")

assert any(d["category"] == "primary" for d in directions), "Missing primary direction"
assert any(d["category"] == "transition" and "Data" in d["title"] for d in directions), "Missing Data Analytics transition"
assert any(d["category"] == "emerging" and "Industrial AI" in d["title"] for d in directions), "Missing Industrial AI emerging direction"

# 3. Request Evidence Relationship Graph for 'Data Analyst / Business Intelligence'
transition_dir = next(d for d in directions if d["category"] == "transition")
graph_resp = client.post("/api/v1/career-dna/flow/evidence-graph", json={
    "career_dna": career_dna,
    "selected_direction_id": transition_dir["id"]
})
assert graph_resp.status_code == 200, f"Evidence graph query failed: {graph_resp.text}"
graph_data = graph_resp.json()["data"]
nodes = graph_data["graph"]["nodes"]
edges = graph_data["graph"]["edges"]
print(f"[TEST 3 PASSED] Evidence Relationship Graph assembled with {len(nodes)} nodes and {len(edges)} edges.")
print("  Top Target Role:", graph_data["selectedDirection"]["title"])
print("  Next Best Action:", graph_data["nextBestAction"]["title"])

# Verify nodes contain Target Role, Verified Skills, Projects, and Downstream Suites
node_types = {n["type"] for n in nodes}
assert "target_role" in node_types, "Missing target_role node"
assert "skill_verified" in node_types, "Missing skill_verified node"
assert "project_evidence" in node_types, "Missing project_evidence node"
assert "operational_suite" in node_types, "Missing operational_suite node"
assert "next_best_action" in node_types, "Missing next_best_action node"

# 4. Switch Direction to Data Analyst & verify state mutation
switch_resp = client.post("/api/v1/career-dna/flow/switch-direction", json={
    "new_direction_id": transition_dir["id"],
    "current_dna": career_dna
})
assert switch_resp.status_code == 200, f"Switch direction failed: {switch_resp.text}"
switch_data = switch_resp.json()["data"]
mutated_dna = switch_data["updatedCareerDNA"]

print(f"[TEST 4 PASSED] Switched direction to: {mutated_dna['careerIntent']['targetRole']}")
print(f"  Immediate Blocker: {mutated_dna['skillGaps']['immediateBlocker']}")
print(f"  Roadmap Skills: {mutated_dna['skillGaps']['roadmapPrioritySkills']}")
print(f"  Next Best Action: {switch_data['nextBestAction']['title']}")

print("\nALL EVIDENCE RELATIONSHIP GRAPH & MULTI-DIRECTION TESTS PASSED SUCCESSFULLY!")
