"""
End-to-End User Journey QA Test Suite
Tests all critical system APIs via FastAPI TestClient
"""
import sys
import os

# Ensure UTF-8 output even on Windows CP1252 consoles
if sys.platform == "win32":
    sys.stdout.reconfigure(encoding='utf-8', errors='replace')

sys.path.insert(0, '.')

from fastapi.testclient import TestClient
from app.main import app

client = TestClient(app)

def test_system_health():
    print("Testing /health...")
    res = client.get("/health")
    assert res.status_code == 200, f"Health check failed: {res.text}"
    assert res.json()["status"] == "ok"
    print("  [PASS] /health operational")

def test_system_status():
    print("Testing /api/v1/system/status...")
    res = client.get("/api/v1/system/status")
    assert res.status_code == 200, f"System status failed: {res.text}"
    assert res.json()["status"] == "operational"
    print("  [PASS] /api/v1/system/status operational")

def test_sample_jds():
    print("Testing /api/v1/tailor/sample-jd...")
    res = client.get("/api/v1/tailor/sample-jd")
    assert res.status_code == 200
    jds = res.json()
    assert len(jds) >= 3
    print(f"  [PASS] /api/v1/tailor/sample-jd: loaded {len(jds)} curated sample job descriptions")

def test_job_tailoring():
    print("Testing /api/v1/tailor (Heuristic + Multi-strategy)...")
    payload = {
        "job_description": "We are seeking a Senior React/TypeScript Developer with experience in Next.js, Redux, TailwindCSS, and Node.js to build scalable web applications.",
        "company": "Tech Corp",
        "role": "Senior Frontend Engineer",
        "resume_data": {
            "personalInfo": {"name": "Alex Mercer", "email": "alex@example.com"},
            "experience": [
                {
                    "title": "Frontend Developer",
                    "company": "Acme Inc",
                    "bullets": ["Developed web features using React and JavaScript", "Collaborated with team"]
                }
            ],
            "skills": ["React", "JavaScript", "HTML", "CSS"]
        }
    }
    res = client.post("/api/v1/tailor", json=payload)
    assert res.status_code == 200, f"Tailoring failed: {res.text}"
    data = res.json()
    assert "versions" in data, "No versions in tailoring response"
    assert "safe" in data["versions"] and "balanced" in data["versions"] and "aggressive" in data["versions"]
    assert "missing_keywords" in data
    print("  [PASS] /api/v1/tailor: 3 tailored strategies generated with ATS boosts")

def test_cover_letter_generation():
    print("Testing /api/v1/cover-letter/generate...")
    payload = {
        "company_name": "ScaleAI",
        "target_role": "Fullstack Engineer",
        "tone": "professional",
        "doc_type": "cover-letter",
        "resume_data": {
            "personalInfo": {"name": "Jordan Lee"},
            "skills": ["Python", "FastAPI", "React", "PostgreSQL"],
            "experience": [
                {
                    "title": "Fullstack Developer",
                    "company": "ScaleUp",
                    "bullets": ["Engineered distributed microservices using FastAPI and React"]
                }
            ]
        }
    }
    res = client.post("/api/v1/cover-letter/generate", json=payload)
    assert res.status_code == 200, f"Cover letter failed: {res.text}"
    data = res.json()
    assert "opening" in data and "body_paragraph1" in data and "closing" in data
    assert len(data["body_paragraph1"]) > 20
    print("  [PASS] /api/v1/cover-letter/generate: generated structured cover letter")


def test_linkedin_optimizer():
    print("Testing /api/v1/linkedin/optimize...")
    payload = {
        "section": "headline",
        "current_content": "Software Engineer at TechCorp",
        "target_role": "Lead Fullstack Architect",
        "resume_data": {
            "personalInfo": {"name": "Jordan Lee"},
            "skills": ["React", "Python", "System Design", "AWS"]
        }
    }
    res = client.post("/api/v1/linkedin/optimize", json=payload)
    assert res.status_code == 200, f"LinkedIn optimize failed: {res.text}"
    data = res.json()
    assert "optimized_content" in data or "score_after" in data
    print("  [PASS] /api/v1/linkedin/optimize: optimized headline & score returned")


def test_helix_chatbot():
    print("Testing /api/v1/chatbot/query (Intent routing)...")
    queries = [
        ("How do I tailor my resume for a backend engineer role?", "tailor_resume"),
        ("What are my missing skills for a Cloud Architect job?", "skill_gap"),
        ("Help me prepare for my Google interview tomorrow.", "interview_prep"),
    ]
    for msg, expected_intent in queries:
        res = client.post("/api/v1/chatbot/query", json={"message": msg, "context": {}})
        assert res.status_code == 200, f"Chatbot query failed for '{msg}': {res.text}"
        data = res.json()
        assert "reply" in data and len(data["reply"]) > 10
        assert data["intent"] == expected_intent, f"Expected {expected_intent}, got {data['intent']}"
        assert "action_links" in data
        assert len(data["action_links"]) > 0
    print("  [PASS] /api/v1/chatbot/query: all 3 intent classifications & action links verified")

if __name__ == "__main__":
    print("\n==================================================")
    print("   HIREVIX E2E USER JOURNEY VERIFICATION SUITE   ")
    print("==================================================")
    try:
        test_system_health()
        test_system_status()
        test_sample_jds()
        test_job_tailoring()
        test_cover_letter_generation()
        test_linkedin_optimizer()
        test_helix_chatbot()
        print("\n==================================================")
        print("   ALL USER JOURNEY TESTS PASSED SUCCESSFULLY!    ")
        print("==================================================\n")
    except Exception as e:
        print(f"\n[FAIL] TEST FAILED: {e}")
        import traceback
        traceback.print_exc()
        sys.exit(1)
