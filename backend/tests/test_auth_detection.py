"""
Unit Tests for HIREVIX Intelligent Authentication & Role Detection
Validates unified progressive identity routing for USER, ADMIN, and ENTERPRISE.
"""

import unittest
from fastapi.testclient import TestClient
from app.main import app

class TestAuthDetection(unittest.TestCase):
    def setUp(self):
        self.client = TestClient(app)

    def test_detect_normal_user(self):
        """Verify consumer emails route to personal career workspace without SSO."""
        response = self.client.post("/api/v1/auth/detect", json={"email": "sarah.connor@gmail.com"})
        self.assertEqual(response.status_code, 200)
        data = response.json()
        self.assertEqual(data["account_type"], "USER")
        self.assertFalse(data["is_admin"])
        self.assertFalse(data["sso_required"])
        self.assertEqual(data["redirect_route"], "/resume/analyze")

    def test_detect_admin_whitelisted(self):
        """Verify administrator identity is detected and routes to /admin."""
        # Test primary owner admin
        response = self.client.post("/api/v1/auth/detect", json={"email": "zevkapilrc@gmail.com"})
        self.assertEqual(response.status_code, 200)
        data = response.json()
        self.assertEqual(data["account_type"], "ADMIN")
        self.assertTrue(data["is_admin"])
        self.assertEqual(data["redirect_route"], "/admin")

        # Test company admin
        response2 = self.client.post("/api/v1/auth/detect", json={"email": "admin@hirevix.com"})
        self.assertEqual(response2.status_code, 200)
        data2 = response2.json()
        self.assertEqual(data2["account_type"], "ADMIN")
        self.assertTrue(data2["is_admin"])
        self.assertEqual(data2["redirect_route"], "/admin")

    def test_detect_enterprise_academic_domain(self):
        """Verify educational & enterprise domains require SSO and route to institution/enterprise."""
        response = self.client.post("/api/v1/auth/detect", json={"email": "student@mit.edu"})
        self.assertEqual(response.status_code, 200)
        data = response.json()
        self.assertEqual(data["account_type"], "ENTERPRISE")
        self.assertTrue(data["sso_required"])
        self.assertIsNotNone(data["organization"])
        self.assertEqual(data["redirect_route"], "/institution")

        response_india = self.client.post("/api/v1/auth/detect", json={"email": "researcher@iitd.ac.in"})
        self.assertEqual(response_india.status_code, 200)
        data_india = response_india.json()
        self.assertEqual(data_india["account_type"], "ENTERPRISE")
        self.assertTrue(data_india["sso_required"])

    def test_detect_invalid_format_graceful_handling(self):
        """Malformed emails should gracefully return default USER tier without throwing 500."""
        response = self.client.post("/api/v1/auth/detect", json={"email": "not-an-email"})
        self.assertEqual(response.status_code, 200)
        data = response.json()
        self.assertEqual(data["account_type"], "USER")
        self.assertEqual(data["redirect_route"], "/resume/analyze")

if __name__ == "__main__":
    unittest.main()
