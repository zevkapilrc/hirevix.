"""
Hirevix Production Security & Multi-Tenant Isolation Test Suite
RFC 7519 JWT Validation, Token Tamper Detection, Expired Token Rejection,
Tenant Isolation & Cross-User Boundary Enforcement.
"""

import unittest
from datetime import timedelta
import time

from fastapi.testclient import TestClient
from app.main import create_app
from app.database import SessionLocal, init_db
from app.models.user import User
from app.models.resume import Resume, ResumeAnalysis
from app.core.admin_jwt import encode_jwt, decode_jwt
from app.authentication import create_access_token
from app.config import get_settings


class TestSecurityAndTenantIsolation(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        init_db()
        cls.app = create_app()
        cls.client = TestClient(cls.app)
        cls.settings = get_settings()

        # Seed 2 isolated test users
        with SessionLocal() as db:
            user_a = db.query(User).filter_by(email="tenant_a@hirevix-test.internal").first()
            if not user_a:
                user_a = User(
                    name="Tenant User A",
                    email="tenant_a@hirevix-test.internal",
                    hashed_password="hashed_pw_a",
                    role="user"
                )
                db.add(user_a)
                db.commit()
                db.refresh(user_a)
            cls.user_a_id = user_a.id

            user_b = db.query(User).filter_by(email="tenant_b@hirevix-test.internal").first()
            if not user_b:
                user_b = User(
                    name="Tenant User B",
                    email="tenant_b@hirevix-test.internal",
                    hashed_password="hashed_pw_b",
                    role="user"
                )
                db.add(user_b)
                db.commit()
                db.refresh(user_b)
            cls.user_b_id = user_b.id

            # Seed a resume owned strictly by User A
            resume_a = db.query(Resume).filter_by(user_id=cls.user_a_id).first()
            if not resume_a:
                resume_a = Resume(
                    user_id=cls.user_a_id,
                    filename="user_a_confidential_cv.pdf",
                    original_filename="user_a_confidential_cv.pdf",
                    file_hash="hash_a_1234567890abcdef",
                    file_size=1024,
                    file_type="pdf"
                )
                db.add(resume_a)
                db.commit()
                db.refresh(resume_a)
            cls.resume_a_id = resume_a.id

            # Seed a resume analysis owned by User A
            analysis_a = db.query(ResumeAnalysis).filter_by(resume_id=cls.resume_a_id).first()
            if not analysis_a:
                analysis_a = ResumeAnalysis(
                    resume_id=cls.resume_a_id,
                    user_id=cls.user_a_id,
                    analysis_id="analysis_a_secret_token_123",
                    overall_score=88.0,
                    ats_score=85.0
                )
                db.add(analysis_a)
                db.commit()
                db.refresh(analysis_a)
            cls.analysis_a_id = analysis_a.analysis_id

    def test_positive_jwt_token_creation_and_verification(self):
        """Valid signed JWT token successfully resolves subject and grants authenticated access."""
        token = create_access_token(subject=str(self.user_a_id))
        claims = decode_jwt(token, self.settings.jwt_secret)
        self.assertEqual(claims["sub"], str(self.user_a_id))
        self.assertIn("exp", claims)
        self.assertGreater(claims["exp"], time.time())

    def test_tampered_jwt_signature_rejection(self):
        """Tampered JWT signature must be rejected with ValueError or HTTP 401."""
        valid_token = create_access_token(subject=str(self.user_a_id))
        parts = valid_token.split(".")
        # Tamper payload
        tampered_token = f"{parts[0]}.eyBzdWIiOiAiOTk5OTk5OSIgfQ.{parts[2]}"

        # Attempt to decode directly
        with self.assertRaises(ValueError):
            decode_jwt(tampered_token, self.settings.jwt_secret)

        # Attempt to access protected endpoint with tampered token
        res = self.client.get(
            "/api/payments/my",
            headers={"Authorization": f"Bearer {tampered_token}"}
        )
        self.assertEqual(res.status_code, 401)

    def test_expired_jwt_token_rejection(self):
        """Expired JWT token must be rejected and not permit privileged operations."""
        # Create token expired 1 hour ago
        expired_token = create_access_token(
            subject=str(self.user_a_id),
            expires_delta=timedelta(seconds=-3600)
        )

        with self.assertRaises(ValueError):
            decode_jwt(expired_token, self.settings.jwt_secret)

        res = self.client.get(
            "/api/payments/my",
            headers={"Authorization": f"Bearer {expired_token}"}
        )
        self.assertEqual(res.status_code, 401)

    def test_missing_authorization_header_rejected(self):
        """Requests without Authorization header to protected endpoints must return 401."""
        res = self.client.get("/api/payments/my")
        self.assertEqual(res.status_code, 401)

    def test_tenant_isolation_cross_user_resume_access_blocked(self):
        """User B must be strictly forbidden (403) from accessing User A's resume records."""
        token_b = create_access_token(subject=str(self.user_b_id))
        
        # User B requests User A's resume analysis by analysis_id
        res = self.client.get(
            f"/api/v1/resume/analysis/{self.analysis_a_id}",
            headers={"Authorization": f"Bearer {token_b}"}
        )
        self.assertEqual(res.status_code, 403)

    def test_unauthenticated_access_to_resume_analysis_blocked(self):
        """Unauthenticated requests to existing resume analysis must return 401."""
        res = self.client.get(f"/api/v1/resume/analysis/{self.analysis_a_id}")
        self.assertEqual(res.status_code, 401)

    def test_non_existent_analysis_returns_404(self):
        """Non-existent resume analysis must return 404 Not Found."""
        res = self.client.get("/api/v1/resume/analysis/non_existent_random_id_9999")
        self.assertEqual(res.status_code, 404)


if __name__ == "__main__":
    unittest.main()
