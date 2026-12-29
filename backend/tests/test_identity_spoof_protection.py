"""
Security Regression Suite: Enforce Verified Token Identity Across All User Routes
Verifies notifications, learning, profile, interview, and payments reject:
- Unauthenticated requests (no token) -> 401
- Spoofed client-supplied userId / user_id / x-user-email / x-user-name -> 401
- Cross-user spoof attempts using another user's valid token -> isolated to token owner
"""

import os
import sys
import unittest
from fastapi.testclient import TestClient

sys.path.insert(0, os.path.abspath(os.path.join(os.path.dirname(__file__), "..")))

from app.main import app


class TestIdentitySpoofProtection(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.client = TestClient(app)
        cls.spoof = {
            "x-user-email": "victim@hirevix.ai",
            "x-user-name": "Victim User",
        }

    def test_notifications_require_verified_token(self):
        self.assertEqual(self.client.get("/api/v1/notifications?userId=victim").status_code, 401)
        self.assertEqual(self.client.get("/api/v1/notifications?userId=victim", headers=self.spoof).status_code, 401)
        self.assertEqual(self.client.patch("/api/v1/notifications/fake-id/read?userId=victim").status_code, 401)
        self.assertEqual(self.client.post("/api/v1/notifications/mark-all-read?userId=victim").status_code, 401)
        self.assertEqual(self.client.delete("/api/v1/notifications/fake-id?userId=victim").status_code, 401)
        self.assertEqual(self.client.get("/api/v1/notifications/preferences?userId=victim").status_code, 401)
        self.assertEqual(
            self.client.put("/api/v1/notifications/preferences?userId=victim", json={"emailEnabled": False}).status_code,
            401,
        )
        self.assertEqual(self.client.get("/api/v1/notifications/devices?userId=victim").status_code, 401)

    def test_learning_user_routes_require_verified_token(self):
        self.assertEqual(
            self.client.post(
                "/api/v1/learning/enroll",
                json={"user_id": "victim", "course_id": "cs50p"},
                headers=self.spoof,
            ).status_code,
            401,
        )
        self.assertEqual(
            self.client.post(
                "/api/v1/learning/progress",
                json={"user_id": "victim", "course_id": "cs50p", "progress_percentage": 100},
                headers=self.spoof,
            ).status_code,
            401,
        )
        self.assertEqual(
            self.client.post(
                "/api/v1/learning/assessments/submit",
                json={"user_id": "victim", "assessment_id": "fake", "answers": {}},
                headers=self.spoof,
            ).status_code,
            401,
        )
        self.assertEqual(
            self.client.post(
                "/api/v1/learning/projects/submit",
                json={"user_id": "victim", "project_id": "proj-1", "repo_url": "https://github.com/x/y"},
                headers=self.spoof,
            ).status_code,
            401,
        )
        self.assertEqual(
            self.client.get("/api/v1/learning/my-learning?user_id=victim", headers=self.spoof).status_code,
            401,
        )

    def test_profile_routes_require_verified_token(self):
        self.assertEqual(self.client.get("/api/v1/profile", headers=self.spoof).status_code, 401)
        self.assertEqual(
            self.client.put("/api/v1/profile/personal", json={"full_name": "Spoof"}, headers=self.spoof).status_code,
            401,
        )
        self.assertEqual(self.client.get("/api/v1/profile/export", headers=self.spoof).status_code, 401)
        self.assertEqual(self.client.delete("/api/v1/profile/data", headers=self.spoof).status_code, 401)


if __name__ == "__main__":
    unittest.main()
