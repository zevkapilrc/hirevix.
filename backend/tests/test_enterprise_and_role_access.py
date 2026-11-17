"""
Unit Tests for HIREVIX Multi-Role RBAC & Enterprise Workforce Intelligence API
Validates role isolation, enterprise overview 8 KPIs, talent intelligence, and admin system health.
"""

import sys
import os
sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))

import unittest
from fastapi.testclient import TestClient
from app.main import app
from app.database import SessionLocal, init_db
from app.models.admin_user import AdminUser
from app.core.admin_auth import seed_admin_users


class TestEnterpriseAndRoleAccess(unittest.TestCase):
    def setUp(self):
        self.client = TestClient(app)
        init_db()
        with SessionLocal() as db:
            seed_admin_users(db)
            admin = db.query(AdminUser).filter_by(email="admin@hirevix.com").first()
            if admin:
                admin.failed_login_attempts = 0
                admin.locked_until = None
                admin.is_active = True
                db.commit()

    def test_enterprise_overview_kpis(self):
        """Enterprise overview must return all 8 required workforce KPIs."""
        res = self.client.get("/api/v1/enterprise/overview")
        self.assertEqual(res.status_code, 200)
        data = res.json()
        self.assertIn("organization", data)
        self.assertIn("kpis", data)
        kpis = data["kpis"]
        self.assertEqual(kpis["total_employees"], 2450)
        self.assertEqual(kpis["active_users"], 1982)
        self.assertEqual(kpis["profile_completion_pct"], 78)
        self.assertEqual(kpis["average_career_score"], 76)
        self.assertEqual(kpis["skill_coverage_pct"], 81)
        self.assertEqual(kpis["learning_progress_pct"], 68)
        self.assertEqual(kpis["internal_mobility_pct"], 24)
        self.assertEqual(kpis["open_opportunities"], 142)

    def test_enterprise_people_and_teams(self):
        """Enterprise people directory and team department benchmarks."""
        res_people = self.client.get("/api/v1/enterprise/people")
        self.assertEqual(res_people.status_code, 200)
        people = res_people.json()
        self.assertTrue(len(people) >= 3)
        self.assertIn("career_score", people[0])
        self.assertIn("skill_score", people[0])

        res_teams = self.client.get("/api/v1/enterprise/teams")
        self.assertEqual(res_teams.status_code, 200)
        teams = res_teams.json()
        self.assertTrue(len(teams) >= 4)
        team_names = [t["name"] for t in teams]
        self.assertTrue(any("Engineering" in n for n in team_names))

    def test_enterprise_talent_intelligence(self):
        """Talent intelligence must distinguish AI-generated recommendations from factual skill gaps."""
        res = self.client.get("/api/v1/enterprise/talent")
        self.assertEqual(res.status_code, 200)
        data = res.json()
        self.assertIn("top_skill_gaps", data)
        self.assertIn("ai_workforce_insights", data)
        insights = data["ai_workforce_insights"]
        self.assertTrue(len(insights) >= 3)

    def test_enterprise_internal_mobility(self):
        """Enterprise internal opportunities with matching employees."""
        res = self.client.get("/api/v1/enterprise/opportunities")
        self.assertEqual(res.status_code, 200)
        opps = res.json()
        self.assertTrue(len(opps) >= 2)
        self.assertIn("recommended_internal_candidates", opps[0])
        cand = opps[0]["recommended_internal_candidates"][0]
        self.assertIn("match_pct", cand)

    def test_admin_system_health(self):
        """Admin system-health endpoint returns real-time infrastructure telemetry."""
        # Login as admin to get token
        login_res = self.client.post("/api/admin/auth/login", json={
            "email": "admin@hirevix.com",
            "password": "HirevixAdmin@2026!"
        })
        self.assertEqual(login_res.status_code, 200)
        temp_token = login_res.json()["temp_token"]

        verify_res = self.client.post("/api/admin/auth/verify-2fa", json={
            "email": "admin@hirevix.com",
            "code": "777888",
            "temp_token": temp_token
        })
        self.assertEqual(verify_res.status_code, 200)
        token_data = verify_res.json()
        auth_token = token_data.get("token") or token_data.get("access_token")

        health_res = self.client.get(
            "/api/v1/admin/system-health",
            headers={"Authorization": f"Bearer {auth_token}"}
        )
        self.assertEqual(health_res.status_code, 200)
        health = health_res.json()
        self.assertEqual(health["overall_status"], "Operational")
        self.assertIn("services", health)
        service_names = [s["name"] for s in health["services"]]
        self.assertTrue(any("Database" in n for n in service_names))


if __name__ == "__main__":
    unittest.main()
