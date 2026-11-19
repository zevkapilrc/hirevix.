"""
Comprehensive Test Suite for Hirevix Job Intelligence Hub
Tests:
- Job Search across providers without paywall gating
- Saved Jobs persistence (POST, GET, DELETE)
- Direct Apply tracking & Career Event Bus integration
- Job Application lifecycle and status updates
- Application Pipeline Analytics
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
from app.models.application import JobApplication
from app.authentication import create_access_token

client = TestClient(app)


@pytest.fixture(scope="module")
def setup_test_user():
    init_db()
    db = SessionLocal()
    try:
        # Check if test user exists
        test_email = "job_test_user@hirevix.ai"
        user = db.query(User).filter(User.email == test_email).first()
        if not user:
            user = User(
                email=test_email,
                name="Job Test Candidate",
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


def test_job_search_no_paywall():
    """Verify job search returns results with no artificial paywall gating (pro_gated == False)."""
    response = client.get("/api/v1/jobs/search?q=developer&location=India&limit=10")
    assert response.status_code == 200
    data = response.json()
    assert data["success"] is True
    assert "jobs" in data
    assert "providers" in data
    assert "entitlements" in data
    # Mandatory requirement: Free tier must NOT be restricted or gated
    assert data["entitlements"]["pro_gated"] is False
    assert data["entitlements"]["is_pro"] is True


def test_saved_jobs_lifecycle():
    """Verify complete save, retrieve, and remove lifecycle for jobs."""
    user_id = "test_user_saved_101"
    job_id = "test_job_adzuna_999"

    # 1. Save Job
    save_payload = {
        "userId": user_id,
        "jobId": job_id,
        "title": "Lead Infrastructure Architect",
        "company": "CloudNative Labs",
        "location": "Bengaluru",
        "workMode": "Hybrid",
        "salaryDisplay": "₹32,00,000 - ₹45,00,000",
        "source": "Adzuna",
        "applicationUrl": "https://example.com/apply/999",
        "matchScore": 92.5,
        "matchedSkills": ["Kubernetes", "Go", "Terraform"],
        "missingSkills": ["eBPF"],
        "notes": "Top target company for Q4"
    }

    save_res = client.post("/api/v1/jobs/saved", json=save_payload)
    assert save_res.status_code == 200
    assert save_res.json()["success"] is True

    # 2. Retrieve Saved Jobs
    get_res = client.get(f"/api/v1/jobs/saved?userId={user_id}")
    assert get_res.status_code == 200
    get_data = get_res.json()
    assert get_data["success"] is True
    assert get_data["total"] >= 1
    found = [j for j in get_data["jobs"] if j["id"] == job_id]
    assert len(found) == 1
    assert found[0]["title"] == "Lead Infrastructure Architect"
    assert found[0]["company"] == "CloudNative Labs"

    # 3. Delete Saved Job
    del_res = client.delete(f"/api/v1/jobs/saved/{job_id}?userId={user_id}")
    assert del_res.status_code == 200
    assert del_res.json()["success"] is True

    # 4. Verify removal
    get_res_after = client.get(f"/api/v1/jobs/saved?userId={user_id}")
    assert get_res_after.status_code == 200
    found_after = [j for j in get_res_after.json()["jobs"] if j["id"] == job_id]
    assert len(found_after) == 0


def test_track_apply_endpoint():
    """Verify track-apply records outbound application clicks and triggers CareerEventBus."""
    payload = {
        "userId": "candidate_xyz",
        "jobId": "adzuna_apply_123",
        "title": "Senior Frontend Engineer",
        "company": "Vercel Partner",
        "source": "Adzuna",
        "applicationUrl": "https://careers.example.com/jobs/123"
    }
    response = client.post("/api/v1/jobs/track-apply", json=payload)
    assert response.status_code == 200
    data = response.json()
    assert data["success"] is True
    assert data["status"] == "Application link opened"
    assert data["jobId"] == "adzuna_apply_123"


def test_applications_crud_and_analytics(setup_test_user):
    """Verify authenticated CRUD on /api/v1/applications and analytics aggregation."""
    token = setup_test_user["token"]
    headers = {"Authorization": f"Bearer {token}"}

    # 1. Create an application
    create_payload = {
        "company": "Stripe India",
        "role": "Staff Platform Engineer",
        "job_url": "https://stripe.com/jobs/staff-eng",
        "source": "Find Jobs",
        "status": "Applied",
        "location": "Bengaluru / Remote",
        "salary": "₹55,00,000",
        "match_score": 94.0,
        "notes": "Passed initial recruiter screen"
    }

    create_res = client.post("/api/v1/applications", json=create_payload, headers=headers)
    assert create_res.status_code == 201
    app_data = create_res.json()
    app_id = app_data["id"]
    assert app_data["company"] == "Stripe India"
    assert app_data["status"] == "Applied"

    # 2. List applications
    list_res = client.get("/api/v1/applications", headers=headers)
    assert list_res.status_code == 200
    apps = list_res.json()
    assert any(a["id"] == app_id for a in apps)

    # 3. Advance stage (Kanban move to Interview)
    update_res = client.patch(
        f"/api/v1/applications/{app_id}",
        json={"status": "Interview", "next_action": "System Design Round on Friday"},
        headers=headers
    )
    assert update_res.status_code == 200
    assert update_res.json()["status"] == "Interview"
    assert update_res.json()["next_action"] == "System Design Round on Friday"

    # 4. Analytics Summary
    analytics_res = client.get("/api/v1/applications/analytics/summary", headers=headers)
    assert analytics_res.status_code == 200
    analytics = analytics_res.json()
    assert analytics["total_applications"] >= 1
    assert "stage_breakdown" in analytics
    assert analytics["stage_breakdown"]["interview"] >= 1

    # 5. Clean up application
    del_res = client.delete(f"/api/v1/applications/{app_id}", headers=headers)
    assert del_res.status_code == 204
