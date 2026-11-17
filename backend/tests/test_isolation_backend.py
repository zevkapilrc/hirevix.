"""
Automated Test for Backend Resume Isolation & Zero Leakage
"""
import asyncio
import sys
import os
sys.path.insert(0, os.path.abspath(os.path.join(os.path.dirname(__file__), "..")))
from app.services.orchestrator import MultiStageOrchestrator

RESUME_1 = b"""
Alice Walker
alice.walker@techcorp.io | +1 (555) 234-5678 | San Francisco, CA

SUMMARY
Senior Backend & Machine Learning Engineer with 6+ years experience architecting distributed stream processing pipelines.

EXPERIENCE
Senior Backend Engineer | CloudScale Systems | 2021 - Present
* Architected real-time event ingestion engine using Python, FastAPI, and Kafka processing 50M events daily.
* Reduced database query latency by 45% through Redis caching and PostgreSQL query optimization.

EDUCATION
University of California, Berkeley
Bachelor of Science in Computer Science | 2017 - 2021 | 3.9 GPA

SKILLS
Python, Go, FastAPI, Django, Kafka, Redis, PostgreSQL, Docker, Kubernetes, AWS, PyTorch, Git

PROJECTS
StreamPulse - Distributed Analytics Platform
* Developed real-time streaming analytics engine with sub-50ms windowed aggregations.
"""

RESUME_2 = b"""
Bob Martinez, RN
bob.martinez.rn@healthmail.org | +1 (555) 876-5432 | Chicago, IL

PROFESSIONAL SUMMARY
Dedicated Critical Care Registered Nurse with 5 years experience in ICU patient management, cardiac monitoring, and emergency triage.

CLINICAL EXPERIENCE
Staff Nurse - Intensive Care Unit | Northwestern Memorial Hospital | 2019 - Present
* Administered critical care medications, IV infusions, and titrated vasopressors for 400+ hemodynamically unstable patients.
* Maintained 0% catheter-associated infection rate across 24 consecutive months through strict aseptic protocol adherence.

EDUCATION
Rush University College of Nursing
Bachelor of Science in Nursing (BSN) | 2015 - 2019 | Honors

CERTIFICATIONS & LICENSES
Registered Nurse (Illinois State Board of Nursing)
Advanced Cardiovascular Life Support (ACLS)
Basic Life Support (BLS)
"""

RESUME_3 = b"""
Charlie Davis
charlie.davis@litdept.edu | +1 (555) 345-6789 | Boston, MA

EDUCATION
Boston University
Bachelor of Arts in English Literature | 2022 - 2026 | 3.8 GPA

SKILLS
Content Writing, Creative Writing, Copy Editing, Proofreading, Research, Public Speaking
"""

async def test_backend_isolation():
    print("================================================================")
    print("TESTING BACKEND MULTI-STAGE ORCHESTRATOR ISOLATION")
    print("================================================================\n")
    orchestrator = MultiStageOrchestrator()

    # 1. Analyze Alice
    res1 = await orchestrator.full_analysis(RESUME_1, filename="Alice.txt", resume_id="res_alice_101", request_id="req_1")
    print("[PASS] Analysis 1 Complete:")
    print("   Name:", res1["contact"].get("name"))
    print("   ResumeId:", res1.get("resumeId"))
    print("   TextHash:", res1.get("textHash")[:16])
    print("   Education:", res1.get("education"))
    print("   Projects:", res1.get("structured_projects"))

    assert res1.get("resumeId") == "res_alice_101"
    assert "Alice" in str(res1["contact"].get("name"))
    assert res1.get("textHash") is not None

    # 2. Analyze Bob
    res2 = await orchestrator.full_analysis(RESUME_2, filename="Bob.txt", resume_id="res_bob_202", request_id="req_2")
    print("\n[PASS] Analysis 2 Complete:")
    print("   Name:", res2["contact"].get("name"))
    print("   ResumeId:", res2.get("resumeId"))
    print("   TextHash:", res2.get("textHash")[:16])
    print("   Education:", res2.get("education"))
    print("   Projects:", res2.get("structured_projects"))

    assert res2.get("resumeId") == "res_bob_202"
    assert res2.get("textHash") != res1.get("textHash"), "LEAK: Text hashes must be completely distinct!"
    assert "Alice" not in str(res2), "LEAK: Alice data found in Bob analysis!"
    assert "Dhanalakshmi" not in str(res2), "LEAK: Dhanalakshmi college found in Bob analysis!"
    assert "AgroGuard" not in str(res2), "LEAK: AgroGuard project found in Bob analysis!"
    assert "120k txns/mo" not in str(res2), "LEAK: Hardcoded metric found in recruiter agent!"

    # 3. Analyze Charlie
    res3 = await orchestrator.full_analysis(RESUME_3, filename="Charlie.txt", resume_id="res_charlie_303", request_id="req_3")
    print("\n[PASS] Analysis 3 Complete:")
    print("   Name:", res3["contact"].get("name"))
    print("   ResumeId:", res3.get("resumeId"))
    print("   Structured Experience:", res3.get("structured_experience"))
    print("   Structured Projects:", res3.get("structured_projects"))

    assert res3.get("resumeId") == "res_charlie_303"
    assert len(res3.get("structured_projects", [])) == 0, "LEAK: Charlie received fake projects!"
    assert "Alice" not in str(res3)
    assert "Bob" not in str(res3)
    assert "Dhanalakshmi" not in str(res3)

    print("\n================================================================")
    print("ALL BACKEND ISOLATION TESTS PASSED (100% SUCCESS)!")
    print("================================================================\n")

if __name__ == "__main__":
    asyncio.run(test_backend_isolation())
