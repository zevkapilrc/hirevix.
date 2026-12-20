"""
Unit Tests for HIREVIX Dedicated Admin Authentication & Operations Security
Tests 2FA, rate-limiting lockout, short-lived JWTs, audit log generation, and reason-gated actions.
"""

import sys
import os
sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))

import unittest
from fastapi.testclient import TestClient
from app.main import app
from app.database import SessionLocal, init_db
from app.models.admin_user import AdminUser, AdminAuditLog
from app.core.admin_auth import hash_password, seed_admin_users

class TestAdminAuthSecurity(unittest.TestCase):
    def setUp(self):
        self.client = TestClient(app)
        init_db()
        with SessionLocal() as db:
            seed_admin_users(db)
            # Ensure test admin is in fresh state
            admin = db.query(AdminUser).filter_by(email="admin@hirevix.com").first()
            if admin:
                admin.failed_login_attempts = 0
                admin.locked_until = None
                admin.is_active = True
                db.commit()

    def test_admin_unauthorized_access_blocked(self):
        """Requests without signed admin JWT must be strictly rejected with 401."""
        res = self.client.get("/api/admin/dashboard")
        self.assertEqual(res.status_code, 401)
        self.assertIn("Administrator authentication required", res.json()["detail"])

        res2 = self.client.get("/api/admin/users")
        self.assertEqual(res2.status_code, 401)

    def test_admin_login_rate_limiting_and_lockout(self):
        """Failed password attempts must increment failure counter and lock account at 5."""
        email = "admin@hirevix.com"
        
        # 4 failed attempts
        for i in range(4):
            res = self.client.post("/api/admin/auth/login", json={"email": email, "password": "WrongPassword123!"})
            self.assertEqual(res.status_code, 401)
            self.assertIn("remaining", res.json()["detail"])

        # 5th failed attempt -> 429 Account Locked
        res5 = self.client.post("/api/admin/auth/login", json={"email": email, "password": "WrongPassword123!"})
        self.assertEqual(res5.status_code, 429)
        self.assertIn("Account locked", res5.json()["detail"])

        # Subsequent attempt during lockout window must be blocked with 429
        res6 = self.client.post("/api/admin/auth/login", json={"email": email, "password": "HirevixAdmin@2026!"})
        self.assertEqual(res6.status_code, 429)

        # Verify audit log recorded failures and lockout
        with SessionLocal() as db:
            lockout_log = db.query(AdminAuditLog).filter_by(action="ADMIN_ACCOUNT_LOCKED").first()
            self.assertIsNotNone(lockout_log)

    def test_admin_successful_login_with_2fa_and_protected_access(self):
        """Valid credentials must prompt for mandatory 2FA; 2FA completion issues short-lived JWT."""
        email = "zevkapilrc@gmail.com"
        password = "admin@hirevix.ai"

        # Step 1: Submit email + password
        step1_res = self.client.post("/api/admin/auth/login", json={"email": email, "password": password})
        self.assertEqual(step1_res.status_code, 200)
        step1_data = step1_res.json()
        self.assertEqual(step1_data["status"], "2FA_REQUIRED")
        temp_token = step1_data["temp_token"]
        self.assertTrue(bool(temp_token))

        # Step 2: Submit invalid 2FA code -> 401
        invalid_2fa = self.client.post("/api/admin/auth/verify-2fa", json={
            "email": email,
            "code": "000000",
            "temp_token": temp_token
        })
        self.assertEqual(invalid_2fa.status_code, 401)

        # Step 2: Submit valid dev 2FA code (777888) -> 200 with short-lived access token
        valid_2fa = self.client.post("/api/admin/auth/verify-2fa", json={
            "email": email,
            "code": "777888",
            "temp_token": temp_token
        })
        self.assertEqual(valid_2fa.status_code, 200)
        auth_data = valid_2fa.json()
        self.assertIn("access_token", auth_data)
        self.assertIn("refresh_token", auth_data)
        self.assertEqual(auth_data["expires_in"], 900)  # 15 minutes
        access_token = auth_data["access_token"]

        # Step 3: Access protected Admin API using Bearer token
        headers = {"Authorization": f"Bearer {access_token}"}
        dash_res = self.client.get("/api/admin/dashboard", headers=headers)
        self.assertEqual(dash_res.status_code, 200)
        dash_data = dash_res.json()
        self.assertIn("metrics", dash_data)

        # Step 4: Verify audit log recorded full login
        with SessionLocal() as db:
            success_log = db.query(AdminAuditLog).filter_by(action="ADMIN_LOGIN_SUCCESS", admin_email=email).first()
            self.assertIsNotNone(success_log)

    def test_reason_gated_subscription_extension_and_audit(self):
        """Subscription extension requires mandatory reason and writes before/after diff to audit log."""
        email = "zevkapilrc@gmail.com"
        password = "admin@hirevix.ai"
        
        # Authenticate
        s1 = self.client.post("/api/admin/auth/login", json={"email": email, "password": password})
        s2 = self.client.post("/api/admin/auth/verify-2fa", json={
            "email": email,
            "code": "777888",
            "temp_token": s1.json()["temp_token"]
        })
        token = s2.json()["access_token"]
        headers = {"Authorization": f"Bearer {token}"}

        # Extend subscription
        extend_res = self.client.post(
            "/api/admin/subscriptions/SUB-1001/extend",
            headers=headers,
            json={"days": 45, "reason": "Customer loyalty reward for placement preparation"}
        )
        self.assertEqual(extend_res.status_code, 200)

        # Verify audit log entry contains reason
        with SessionLocal() as db:
            extend_log = db.query(AdminAuditLog).filter_by(action="EXTEND_SUBSCRIPTION").order_by(AdminAuditLog.created_at.desc()).first()
            self.assertIsNotNone(extend_log)
            self.assertIn("Customer loyalty reward", extend_log.details)

if __name__ == "__main__":
    unittest.main()
