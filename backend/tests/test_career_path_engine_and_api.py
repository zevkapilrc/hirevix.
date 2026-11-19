"""
Test suite for Career Path Engine, Roles Catalog, Adaptation, and Transparent Readiness API.
"""

import pytest
from fastapi.testclient import TestClient
from backend.app.main import app
from backend.app.services.career_path_adaptation import CareerPathAdaptationEngine

client = TestClient(app)


def test_career_roles_catalog_api():
    """Verify multi-domain career roles catalog search and filtering."""
    response = client.get("/api/v1/career/roles")
    assert response.status_code == 200
    data = response.json()
    assert data["success"] is True
    assert data["data"]["total"] >= 10
    assert "available_domains" in data["data"]
    assert len(data["data"]["items"]) > 0

    # Test domain filter
    res_tech = client.get("/api/v1/career/roles?domain=technology")
    assert res_tech.status_code == 200
    assert res_tech.json()["success"] is True

    # Test search query
    res_search = client.get("/api/v1/career/roles?search=docker")
    assert res_search.status_code == 200
    assert res_search.json()["data"]["total"] >= 1


def test_career_role_details_api():
    """Verify single role profile retrieval."""
    res = client.get("/api/v1/career/roles/ai-systems-engineer")
    assert res.status_code == 200
    role = res.json()["data"]
    assert role["title"] == "AI Systems Engineer"
    assert "responsibilities" in role
    assert "required_skills" in role
    assert "progression" in role


def test_career_roles_comparison_api():
    """Verify multi-role side by side comparison."""
    payload = {
        "role_ids": ["ai-systems-engineer", "backend-infra-engineer"],
        "user_skills": ["Python", "Docker", "FastAPI"]
    }
    res = client.post("/api/v1/career/roles/compare", json=payload)
    assert res.status_code == 200
    data = res.json()["data"]
    assert len(data["roles"]) == 2
    assert "recommended_role" in data
    assert "comparison_timestamp" in data


def test_career_path_generate_and_adapt():
    """Verify personalized path generation and adaptation with progress preservation."""
    # 1. Generate path
    gen_payload = {
        "target_role": "AI Systems Engineer",
        "weekly_hours": 12,
        "current_level": "Junior",
        "current_skills": ["Python"]
    }
    res_gen = client.post("/api/v1/career/path/generate", json=gen_payload)
    assert res_gen.status_code == 200
    path = res_gen.json()["data"]
    assert len(path["stages"]) == 4
    assert path["weekly_learning_hours"] == 12

    # 2. Adapt path preserving completed work
    m1_id = path["stages"][0]["milestones"][0]["id"]
    adapted = CareerPathAdaptationEngine.adapt_career_path(
        existing_path=path,
        completed_milestone_ids=[m1_id],
        weekly_hours=16
    )
    assert adapted["overall_progress_pct"] > 0
    assert adapted["weekly_learning_hours"] == 16
    assert adapted["adaptation_audit"]["preserved_milestone_count"] >= 1
    assert "summary" in adapted["adaptation_audit"]


def test_career_readiness_breakdown_transparent():
    """Verify explainable 6-dimensional readiness calculation with explicit weights."""
    res = client.get("/api/v1/career/readiness/breakdown?target_role=AI%20Systems%20Engineer")
    assert res.status_code == 200
    data = res.json()["data"]
    assert "overall_readiness_score" in data
    assert len(data["dimensions"]) == 6
    assert data["methodology_version"] == "v2.0-transparent-weighted"
    assert sum(d["weight"] for d in data["dimensions"]) == pytest.approx(1.0, 0.01)
    assert len(data["action_recommendations"]) > 0


def test_career_skills_gap_api():
    """Verify skill gap matrix with verification tiers."""
    res = client.get("/api/v1/career/skills/gap?target_role=ai-systems-engineer")
    assert res.status_code == 200
    data = res.json()
    assert data["success"] is True
    assert "gap_matrix" in data
    assert data["total_required"] > 0
