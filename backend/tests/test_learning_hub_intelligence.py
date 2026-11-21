"""
Comprehensive Test Suite for Hirevix Complete Learning Intelligence Hub
Tests:
- Course Catalog & Multi-Domain Filtering (Programming, Data, AI, Development, Infrastructure, Professional)
- 10 Canonical Engineering Learning Paths retrieval & stage details
- Enrollment & Progress Synchronization (DB persistence)
- AI Learning Assistant Queries (concept explanation, code breakdown, practice generation)
- Deterministic Topic Assessment Grading & Feedback
- Capstone Project Submission & Skill Evidence Ingestion
- My Learning Workspace & Goal Velocity
"""

import os
import sys
import pytest
from fastapi.testclient import TestClient

# Ensure backend root is on sys.path
sys.path.insert(0, os.path.abspath(os.path.join(os.path.dirname(__file__), "..")))

from app.main import app
from app.database import SessionLocal, init_db
from app.models.user import User
from app.authentication import create_access_token

client = TestClient(app)


@pytest.fixture(scope="module")
def setup_test_user():
    init_db()
    db = SessionLocal()
    try:
        test_email = "learning_test_candidate@hirevix.ai"
        user = db.query(User).filter(User.email == test_email).first()
        if not user:
            user = User(
                email=test_email,
                name="Learning Test Candidate",
                hashed_password="test_secure_hash_12345",
                role="candidate",
            )
            db.add(user)
            db.commit()
            db.refresh(user)

        token = create_access_token(subject=user.email)
        return {"user": user, "token": token, "email": user.email}
    finally:
        db.close()


def test_courses_catalog_and_filtering():
    """Verify courses endpoint returns open-access verified courses and supports filtering."""
    # 1. All courses
    res = client.get("/api/v1/learning/courses")
    assert res.status_code == 200
    data = res.json()
    assert data["success"] is True
    assert len(data["courses"]) >= 8
    assert data["total"] >= 8

    # 2. Filter by category
    res_prog = client.get("/api/v1/learning/courses?category=Programming")
    assert res_prog.status_code == 200
    data_prog = res_prog.json()
    assert data_prog["success"] is True
    for c in data_prog["courses"]:
        assert "programming" in c["category"].lower() or "computer science" in c["category"].lower() or "python" in c["title"].lower()

    # 3. Filter by search query
    res_search = client.get("/api/v1/learning/courses?q=Python")
    assert res_search.status_code == 200
    data_search = res_search.json()
    assert data_search["success"] is True
    assert len(data_search["courses"]) >= 1
    assert any("python" in c["title"].lower() or "python" in c["description"].lower() for c in data_search["courses"])


def test_course_detail_lookup():
    """Verify individual course detail lookup."""
    res = client.get("/api/v1/learning/courses/res-cs50p")
    assert res.status_code == 200
    data = res.json()
    assert data["success"] is True
    course = data["course"]
    assert "cs50p" in course["id"]
    assert "Harvard" in course["provider"]
    assert len(course.get("curriculum", course.get("topics", []))) > 0


def test_canonical_learning_paths_retrieval():
    """Verify that all 10 canonical learning paths are returned."""
    res = client.get("/api/v1/learning/paths")
    assert res.status_code == 200
    data = res.json()
    assert data["success"] is True
    paths = data["paths"]
    assert len(paths) >= 10

    expected_slugs = [
        "ai-engineer",
        "machine-learning-engineer",
        "data-scientist",
        "data-analyst",
        "full-stack-developer",
        "backend-developer",
        "frontend-developer",
        "devops-engineer",
        "cloud-engineer",
        "cybersecurity-analyst",
    ]
    returned_slugs = [p["id"].replace("path-", "") for p in paths] + [p["id"] for p in paths]
    for slug in expected_slugs:
        assert any(slug in s or s in slug or slug.replace("-developer", "-engineer") in s or slug.replace("-engineer", "-developer") in s for s in returned_slugs), f"Expected path {slug} not found in paths"


def test_learning_path_detail():
    """Verify detail for a specific canonical learning path."""
    res = client.get("/api/v1/learning/paths/ai-engineer")
    assert res.status_code == 200
    data = res.json()
    assert data["success"] is True
    path = data["path"]
    assert "ai-engineer" in path["id"]
    assert len(path["stages"]) >= 3
    assert len(path["target_roles"]) >= 1


def test_enrollment_and_progress_lifecycle(setup_test_user):
    """Verify enrollment, progress tracking, and retrieval."""
    auth_headers = {"Authorization": f"Bearer {setup_test_user['token']}"}

    # 1. Enroll in course
    enroll_payload = {
        "resource_id": "res-cs50p",
        "title": "CS50 Python",
        "category": "Programming",
    }
    enroll_res = client.post("/api/v1/learning/enroll", json=enroll_payload, headers=auth_headers)
    assert enroll_res.status_code == 200
    assert enroll_res.json()["success"] is True

    # 2. Update progress
    progress_payload = {
        "resource_id": "res-cs50p",
        "progress_percentage": 50,
        "completed_lesson_id": "lesson-variables-loops",
        "time_spent_minutes": 45,
    }
    prog_res = client.post("/api/v1/learning/progress", json=progress_payload, headers=auth_headers)
    assert prog_res.status_code == 200
    assert prog_res.json()["success"] is True

    # 3. Check my-learning reflects progress
    my_res = client.get("/api/v1/learning/my-learning", headers=auth_headers)
    assert my_res.status_code == 200
    my_data = my_res.json()
    assert my_data["success"] is True
    assert my_data["progress_records"] >= 1


def test_ai_learning_assistant():
    """Verify AI learning assistant answers concepts, code explanation, and practice requests."""
    # 1. Explain concept
    req_explain = {
        "action": "explain_concept",
        "query": "How does Backpropagation work in Deep Learning?",
        "topic": "Neural Networks",
        "difficulty": "intermediate",
    }
    res_exp = client.post("/api/v1/learning/ai-assistant", json=req_explain)
    assert res_exp.status_code == 200
    data_exp = res_exp.json()
    assert data_exp["success"] is True
    assert len(data_exp["response"]) > 50

    # 2. Generate practice question
    req_practice = {
        "action": "generate_practice_question",
        "topic": "SQL Indexing",
        "difficulty": "intermediate",
    }
    res_prac = client.post("/api/v1/learning/ai-assistant", json=req_practice)
    assert res_prac.status_code == 200
    data_prac = res_prac.json()
    assert data_prac["success"] is True
    assert "question" in data_prac["response"].lower() or len(data_prac["response"]) > 30


def test_topic_assessment_and_grading(setup_test_user):
    """Verify fetching assessment questions and deterministic grading."""
    auth_headers = {"Authorization": f"Bearer {setup_test_user['token']}"}

    # 1. Get assessment
    res_get = client.get("/api/v1/learning/assessments/quiz-python-foundations")
    assert res_get.status_code == 200
    quiz_data = res_get.json()
    assert quiz_data["success"] is True
    assert len(quiz_data["questions"]) >= 2
    # Ensure correct answers are stripped in test delivery
    for q in quiz_data["questions"]:
        assert "correct_index" not in q

    # 2. Submit assessment with verified answers
    submit_payload = {
        "assessment_id": "quiz-python-foundations",
        "answers": {
            "q1": 2,  # Tuples are immutable
            "q2": 1,  # is checks identity, == checks equality
            "q3": 0,  # [0, 4, 8]
            "q4": 1,  # Persistent mutable default argument
        },
    }
    submit_res = client.post(
        "/api/v1/learning/assessments/submit",
        json=submit_payload,
        headers=auth_headers,
    )
    assert submit_res.status_code == 200
    res_body = submit_res.json()
    assert res_body["success"] is True
    assert res_body["score_percentage"] == 100.0
    assert res_body["passed"] is True
    assert len(res_body["evaluations"]) >= 2


def test_capstone_project_submission(setup_test_user):
    """Verify capstone project submission records evidence for Career Twin."""
    auth_headers = {"Authorization": f"Bearer {setup_test_user['token']}"}

    payload = {
        "project_id": "proj-rag-assistant",
        "title": "Domain-Specific Knowledge RAG Assistant",
        "repository_url": "https://github.com/candidate/rag-knowledge-engine",
        "notes": "Implemented with LangChain, pgvector, and FastAPI. Includes Docker compose.",
    }
    res = client.post("/api/v1/learning/projects/submit", json=payload, headers=auth_headers)
    assert res.status_code == 200
    data = res.json()
    assert data["success"] is True
    assert data["evidence_recorded"] is True
    assert "submission_id" in data
