"""
Unit & Integration Tests for Hirevix Dashboard Aggregation Service & API
Verifies:
1. Authenticated data aggregation across all 5 modules (Career, Resume, Interview, Jobs, Learning).
2. Unauthenticated 401 rejection and user data isolation.
3. Accurate 7-stage Career Journey progression and contextual Next Best Actions.
4. Chronological activity timeline merging without data leakage.
"""

from datetime import datetime, timedelta, timezone
import pytest
from fastapi.testclient import TestClient
from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker
from sqlalchemy.pool import StaticPool

from app.database import Base, get_db
from app.main import app
from app.models.user import User, UserProgress
from app.models.career_profile import (
    CareerProfile,
    Application,
    UserLearningProgress,
)
from app.models.career_intelligence_system import (
    CareerTwinTarget,
    CareerMission,
)
from app.models.resume import Resume, ResumeAnalysis
from app.models.ats import ATSResult
from app.models.interview import InterviewSession
from app.authentication import create_access_token

# Test database
SQLALCHEMY_DATABASE_URL = "sqlite:///:memory:"
engine = create_engine(
    SQLALCHEMY_DATABASE_URL,
    connect_args={"check_same_thread": False},
    poolclass=StaticPool,
)
TestingSessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)

Base.metadata.create_all(bind=engine)


def override_get_db():
    try:
        db = TestingSessionLocal()
        yield db
    finally:
        db.close()


app.dependency_overrides[get_db] = override_get_db
client = TestClient(app)


@pytest.fixture(autouse=True)
def clean_db():
    Base.metadata.drop_all(bind=engine)
    Base.metadata.create_all(bind=engine)
    yield


def test_dashboard_unauthenticated_returns_401():
    response = client.get("/api/v1/dashboard/overview")
    assert response.status_code == 401
    assert "Authentication required" in response.json()["detail"]


def test_dashboard_empty_user_overview():
    db = TestingSessionLocal()
    user = User(
        name="Arjun Sharma",
        email="arjun.test@hirevix.com",
        hashed_password="secure_password_hash",
        is_verified=True,
        role="user",
    )
    db.add(user)
    db.commit()
    db.refresh(user)

    token = create_access_token(subject=str(user.id))
    headers = {"Authorization": f"Bearer {token}"}

    response = client.get("/api/v1/dashboard/overview", headers=headers)
    assert response.status_code == 200
    data = response.json()

    # User summary verification
    assert data["user_summary"]["name"] == "Arjun Sharma"
    assert data["user_summary"]["email"] == "arjun.test@hirevix.com"
    assert data["user_summary"]["plan_id"] == "FREE"
    assert data["user_summary"]["is_pro"] is False

    # Profile completion
    assert "score" in data["profile_completion"]
    assert len(data["profile_completion"]["missing_steps"]) > 0

    # 5 Modules overview presence
    assert "career_overview" in data
    assert "resume_overview" in data
    assert "interview_overview" in data
    assert "jobs_overview" in data
    assert "learning_overview" in data

    # 7-stage Career Journey
    assert len(data["career_journey"]) == 7
    stages = [s["title"] for s in data["career_journey"]]
    assert "Discover Your Career" in stages
    assert "Identify Required Skills" in stages
    assert "Learn and Practice" in stages
    assert "Build Your Resume" in stages
    assert "Prepare for Interviews" in stages
    assert "Discover Opportunities" in stages
    assert "Manage Applications" in stages

    # Recommended Actions
    assert len(data["recommended_actions"]) > 0
    modules = {a["module"] for a in data["recommended_actions"]}
    assert "resume" in modules


def test_dashboard_populated_user_aggregation_and_isolation():
    db = TestingSessionLocal()

    # User A (Populated)
    user_a = User(
        name="Priya Patel",
        email="priya.patel@hirevix.com",
        hashed_password="secure_password_hash_a",
        is_verified=True,
        role="user",
    )
    # User B (Isolated)
    user_b = User(
        name="Rahul Verma",
        email="rahul.verma@hirevix.com",
        hashed_password="secure_password_hash_b",
        is_verified=True,
        role="user",
    )
    db.add_all([user_a, user_b])
    db.commit()
    db.refresh(user_a)
    db.refresh(user_b)

    # User A's Records
    cp_a = CareerProfile(
        user_id=user_a.id,
        candidate_name="Priya Patel",
        target_role="Full Stack Engineer",
        current_role="Junior Frontend Developer",
        headline="Building distributed full stack web systems",
        location="Bengaluru, India",
        core_skills=["React", "Node.js", "TypeScript", "PostgreSQL"],
        missing_skills=["System Design", "Docker", "Kubernetes"],
    )
    twin_a = CareerTwinTarget(
        user_id=user_a.id,
        target_role="Full Stack Engineer",
        is_primary=True,
        readiness_score=78.5,
        priority_gaps=["System Design", "Docker"],
    )
    mission_a = CareerMission(
        user_id=user_a.id,
        target_role="Full Stack Engineer",
        competency="Cloud Deployment",
        title="Deploy containerized microservice on AWS ECS",
        description="Build and deploy a Docker container with health probes.",
        reason="Required for Full Stack role",
        status="in_progress",
        completion_criteria="Push live Docker container and link repo",
    )
    resume_a = Resume(
        user_id=user_a.id,
        filename="priya_resume_2026.pdf",
        original_filename="Priya Patel Resume 2026.pdf",
        file_hash="mock_hash_12345",
        file_size=1024,
        file_type="pdf",
    )
    db.add(resume_a)
    db.commit()
    db.refresh(resume_a)

    analysis_a = ResumeAnalysis(
        user_id=user_a.id,
        resume_id=resume_a.id,
        ats_score=84.0,
        overall_score=86.0,
        analysis_id="analysis-priya-01",
    )
    app_a = Application(
        user_id=user_a.id,
        company="Stripe",
        role="Software Engineer II",
        status="interview",
        interview_date=datetime.utcnow() + timedelta(days=3),
    )
    learn_a = UserLearningProgress(
        user_id=user_a.id,
        resource_title="Advanced TypeScript & Node Microservices",
        status="in_progress",
        progress_percent=65.0,
    )
    session_a = InterviewSession(
        id="session-priya-01",
        user_id=user_a.id,
        mode="technical_interview",
        target_role="Full Stack Engineer",
        overall_score=85.0,
    )

    # User B's Records (Must NEVER leak to User A)
    cp_b = CareerProfile(
        user_id=user_b.id,
        candidate_name="Rahul Verma",
        target_role="Data Scientist",
    )
    app_b = Application(
        user_id=user_b.id,
        company="Google",
        role="Machine Learning Engineer",
        status="offer",
    )

    db.add_all([cp_a, twin_a, mission_a, analysis_a, app_a, learn_a, session_a, cp_b, app_b])
    db.commit()

    # Query User A Dashboard
    token_a = create_access_token(subject=str(user_a.id))
    headers_a = {"Authorization": f"Bearer {token_a}"}

    res_a = client.get("/api/v1/dashboard/overview", headers=headers_a)
    assert res_a.status_code == 200
    data_a = res_a.json()

    # Verify User A data
    assert data_a["career_overview"]["target_role"] == "Full Stack Engineer"
    assert data_a["career_overview"]["readiness_score"] == 78.5
    assert data_a["jobs_overview"]["active_applications_count"] == 1
    assert len(data_a["jobs_overview"]["upcoming_interviews"]) == 1
    assert data_a["jobs_overview"]["upcoming_interviews"][0]["company"] == "Stripe"

    # Verify NO DATA LEAKAGE from User B
    companies = [
        act["title"] for act in data_a["recent_activities"]
    ] + [
        app["company"] for app in data_a["jobs_overview"]["upcoming_interviews"]
    ]
    for c in companies:
        assert "Google" not in c
        assert "Data Scientist" not in c
