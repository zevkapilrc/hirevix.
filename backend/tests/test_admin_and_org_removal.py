"""
Tests verifying Admin System Health telemetry and complete removal of Organizations/Enterprise endpoints.
"""

import os
import sys
import unittest

sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))

from fastapi.testclient import TestClient
from app.main import app
from app.database import SessionLocal, init_db
from app.models.admin_user import AdminUser
from app.core.admin_auth import seed_admin_users


class TestAdminAndOrganizationsRemoval(unittest.TestCase):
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

    def _get_admin_token(self) -> str:
        login_res = self.client.post(
            "/api/admin/auth/login",
            json={"email": "admin@hirevix.com", "password": "HirevixAdmin@2026!"},
        )
        self.assertEqual(login_res.status_code, 200)
        temp_token = login_res.json()["temp_token"]

        verify_res = self.client.post(
            "/api/admin/auth/verify-2fa",
            json={"email": "admin@hirevix.com", "code": "777888", "temp_token": temp_token},
        )
        self.assertEqual(verify_res.status_code, 200)
        token_data = verify_res.json()
        return token_data.get("token") or token_data.get("access_token")

    def test_organization_and_enterprise_endpoints_removed(self):
        """All legacy /enterprise and /admin/organizations endpoints must return 404."""
        for path in (
            "/api/v1/enterprise/overview",
            "/api/v1/enterprise/people",
            "/api/v1/enterprise/teams",
            "/api/v1/enterprise/talent",
            "/api/v1/enterprise/opportunities",
            "/api/enterprise/overview",
            "/enterprise/overview",
        ):
            res = self.client.get(path)
            self.assertEqual(res.status_code, 404, f"Expected 404 for removed path {path}")

        auth_token = self._get_admin_token()
        for admin_path in ("/api/v1/admin/organizations", "/api/admin/organizations"):
            res = self.client.get(admin_path, headers={"Authorization": f"Bearer {auth_token}"})
            self.assertEqual(res.status_code, 404, f"Expected 404 for removed admin org path {admin_path}")

    def test_admin_system_health(self):
        """Admin system-health endpoint returns real-time infrastructure telemetry."""
        auth_token = self._get_admin_token()
        health_res = self.client.get(
            "/api/v1/admin/system-health",
            headers={"Authorization": f"Bearer {auth_token}"},
        )
        self.assertEqual(health_res.status_code, 200)
        health = health_res.json()
        self.assertEqual(health["overall_status"], "Operational")
        self.assertIn("services", health)
        service_names = [s["name"] for s in health["services"]]
        self.assertTrue(any("Database" in n for n in service_names))


if __name__ == "__main__":
    unittest.main()
