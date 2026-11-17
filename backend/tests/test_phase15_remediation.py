"""
Hirevix Phase 15 Production Blocker Remediation Test Suite
Validates:
1. BLK-04: Strict production JWT secret enforcement & rejection of weak/default secrets.
2. BLK-05: Strict production CORS policy enforcement & rejection of wildcards.
3. BLK-07: Production PostgreSQL enforcement & rejection of SQLite in production.
4. BLK-08: Admin identity allowlist enforcement without hardcoded fallback emails.
5. BLK-01 & BLK-02: Server-side Cashfree payment amount verification and entitlement integrity.
"""

import os
import unittest
from datetime import datetime, timedelta
from unittest.mock import patch

from fastapi.testclient import TestClient
from app.main import create_app
from app.config import Settings, get_settings, INSECURE_JWT_SECRETS
from app.database import SessionLocal, init_db
from app.models.user import User
from app.models.payment import Payment, Subscription
from app.core.admin_auth import get_authorized_admin_emails, is_admin_email_authorized


class TestPhase15Remediation(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        init_db()
        cls.app = create_app()
        cls.client = TestClient(cls.app)

        # Seed test candidate
        with SessionLocal() as db:
            user = db.query(User).filter_by(email="phase15_candidate@hirevix.test").first()
            if not user:
                user = User(
                    name="Phase 15 Candidate",
                    email="phase15_candidate@hirevix.test",
                    hashed_password="pw",
                    role="user"
                )
                db.add(user)
                db.commit()
                db.refresh(user)
            cls.test_user_id = user.id

    # ── 1. JWT SECRET SECURITY (BLK-04) ──

    def test_production_missing_jwt_secret_fails(self):
        """Production mode without JWT_SECRET must raise RuntimeError."""
        with patch.dict(os.environ, {
            "ENVIRONMENT": "production",
            "JWT_SECRET": "",
            "DATABASE_URL": "postgresql://usr:pwd@localhost:5432/db",
            "CORS_ORIGINS": "https://hirevix.com"
        }, clear=False):
            with self.assertRaises(RuntimeError) as ctx:
                Settings(
                    environment="production",
                    jwt_secret="",
                    database_url="postgresql://usr:pwd@localhost:5432/db",
                    cors_origins="https://hirevix.com"
                )
            self.assertIn("requires an explicit JWT_SECRET", str(ctx.exception))

    def test_production_insecure_jwt_secret_rejected(self):
        """Production mode with known insecure secret must be rejected."""
        for weak in INSECURE_JWT_SECRETS:
            with patch.dict(os.environ, {
                "ENVIRONMENT": "production",
                "JWT_SECRET": weak,
                "DATABASE_URL": "postgresql://usr:pwd@localhost:5432/db",
                "CORS_ORIGINS": "https://hirevix.com"
            }, clear=False):
                with self.assertRaises(RuntimeError) as ctx:
                    Settings(
                        environment="production",
                        jwt_secret=weak,
                        database_url="postgresql://usr:pwd@localhost:5432/db",
                        cors_origins="https://hirevix.com"
                    )
                self.assertIn("Insecure JWT_SECRET detected", str(ctx.exception))

    def test_production_short_jwt_secret_rejected(self):
        """Production mode with secret under 32 chars must be rejected."""
        short_secret = "short_secret_under_32_chars!"
        with patch.dict(os.environ, {
            "ENVIRONMENT": "production",
            "JWT_SECRET": short_secret,
            "DATABASE_URL": "postgresql://usr:pwd@localhost:5432/db",
            "CORS_ORIGINS": "https://hirevix.com"
        }, clear=False):
            with self.assertRaises(RuntimeError) as ctx:
                Settings(
                    environment="production",
                    jwt_secret=short_secret,
                    database_url="postgresql://usr:pwd@localhost:5432/db",
                    cors_origins="https://hirevix.com"
                )
            self.assertIn("Minimum length is 32 characters", str(ctx.exception))

    def test_production_strong_jwt_secret_accepted(self):
        """Production mode with strong 64-char hex secret must succeed."""
        strong = "a" * 64
        with patch.dict(os.environ, {
            "ENVIRONMENT": "production",
            "JWT_SECRET": strong,
            "DATABASE_URL": "postgresql://usr:pwd@localhost:5432/db",
            "CORS_ORIGINS": "https://hirevix.com"
        }, clear=False):
            s = Settings(
                environment="production",
                jwt_secret=strong,
                database_url="postgresql://usr:pwd@localhost:5432/db",
                cors_origins="https://hirevix.com"
            )
            self.assertEqual(s.jwt_secret, strong)

    # ── 2. CORS RESTRICTIONS (BLK-05) ──

    def test_production_empty_cors_rejected(self):
        """Production mode with empty CORS_ORIGINS must fail."""
        strong = "b" * 64
        with self.assertRaises(RuntimeError) as ctx:
            Settings(
                environment="production",
                jwt_secret=strong,
                database_url="postgresql://usr:pwd@localhost:5432/db",
                cors_origins=""
            )
        self.assertIn("requires explicit CORS_ORIGINS", str(ctx.exception))

    def test_production_wildcard_cors_rejected(self):
        """Production mode with wildcard '*' origin must be prohibited."""
        strong = "c" * 64
        with self.assertRaises(RuntimeError) as ctx:
            Settings(
                environment="production",
                jwt_secret=strong,
                database_url="postgresql://usr:pwd@localhost:5432/db",
                cors_origins="https://hirevix.com,*"
            )
        self.assertIn("Wildcard origin '*' is forbidden in production", str(ctx.exception))

    # ── 3. DATABASE COMPATIBILITY (BLK-07) ──

    def test_production_sqlite_rejected(self):
        """Production mode attempting to use SQLite must raise RuntimeError."""
        strong = "d" * 64
        with self.assertRaises(RuntimeError) as ctx:
            Settings(
                environment="production",
                jwt_secret=strong,
                database_url="sqlite:///./career_iq.db",
                cors_origins="https://hirevix.com"
            )
        self.assertIn("Production environment cannot use SQLite", str(ctx.exception))

    # ── 4. ADMIN IDENTITY ALLOWLIST (BLK-08) ──

    def test_production_admin_email_allowlist_strictness(self):
        """In production, unconfigured allowlist returns empty; no hardcoded fallbacks."""
        strong = "e" * 64
        with patch.dict(os.environ, {
            "ENVIRONMENT": "production",
            "ADMIN_EMAILS": "",
            "JWT_SECRET": strong,
            "DATABASE_URL": "postgresql://usr:pwd@localhost:5432/db",
            "CORS_ORIGINS": "https://hirevix.com"
        }, clear=False):
            get_settings.cache_clear()
            emails = get_authorized_admin_emails()
            self.assertEqual(emails, [])
            self.assertFalse(is_admin_email_authorized("zevkapilrc@gmail.com"))
            self.assertFalse(is_admin_email_authorized("admin@hirevix.com"))
            get_settings.cache_clear()

    def test_production_configured_admin_emails_authorized(self):
        """Configured admin emails in ADMIN_EMAILS must be authorized."""
        strong = "f" * 64
        with patch.dict(os.environ, {
            "ENVIRONMENT": "production",
            "ADMIN_EMAILS": "officer@hirevix.com,director@hirevix.com",
            "JWT_SECRET": strong,
            "DATABASE_URL": "postgresql://usr:pwd@localhost:5432/db",
            "CORS_ORIGINS": "https://hirevix.com"
        }, clear=False):
            get_settings.cache_clear()
            self.assertTrue(is_admin_email_authorized("officer@hirevix.com"))
            self.assertTrue(is_admin_email_authorized("DIRECTOR@hirevix.com"))
            self.assertFalse(is_admin_email_authorized("attacker@evil.com"))
            get_settings.cache_clear()

    # ── 5. CASHFREE PAYMENT INTEGRITY (BLK-01 & BLK-02) ──

    def test_cashfree_tampered_amount_rejected(self):
        """Backend verify endpoint must reject uncanonical amounts (e.g. ₹1.00 for Pro)."""
        res = self.client.post("/api/payments/cashfree/verify-order", json={
            "order_id": "TAMPER_ORDER_001",
            "payment_id": "cf_tamper_001",
            "amount": 1.00,
            "currency": "INR",
            "customer_email": "phase15_candidate@hirevix.test"
        })
        self.assertEqual(res.status_code, 400)
        self.assertIn("Invalid plan amount", res.json()["detail"])

    def test_cashfree_verified_pro99_order_activates_subscription(self):
        """Verified ₹99 Cashfree order must activate 30-day Pro subscription."""
        res = self.client.post("/api/payments/cashfree/verify-order", json={
            "order_id": "CF_VALID_ORDER_099",
            "payment_id": "cf_pay_valid_099",
            "amount": 99.00,
            "currency": "INR",
            "customer_email": "phase15_candidate@hirevix.test"
        })
        self.assertEqual(res.status_code, 200)
        self.assertEqual(res.json()["status"], "CONFIRMED")
        self.assertEqual(res.json()["plan_id"], "PRO_99")

        # Verify DB subscription updated
        with SessionLocal() as db:
            sub = db.query(Subscription).filter_by(user_id=self.test_user_id).first()
            self.assertIsNotNone(sub)
            self.assertEqual(sub.plan_id, "PRO_99")
            self.assertEqual(sub.status, "ACTIVE")
            self.assertGreater(sub.expires_at, datetime.utcnow())

    def test_cashfree_verified_pro199_order_activates_annual(self):
        """Verified ₹199 Cashfree order must activate 365-day Pro Annual subscription."""
        res = self.client.post("/api/payments/cashfree/verify-order", json={
            "order_id": "CF_VALID_ORDER_199",
            "payment_id": "cf_pay_valid_199",
            "amount": 199.00,
            "currency": "INR",
            "customer_email": "phase15_candidate@hirevix.test"
        })
        self.assertEqual(res.status_code, 200)
        self.assertEqual(res.json()["status"], "CONFIRMED")
        self.assertEqual(res.json()["plan_id"], "PRO_199")

        with SessionLocal() as db:
            sub = db.query(Subscription).filter_by(user_id=self.test_user_id).first()
            self.assertEqual(sub.plan_id, "PRO_199")
            self.assertEqual(sub.status, "ACTIVE")
            # End date should be ~365 days from now
            self.assertGreater(sub.expires_at, datetime.utcnow() + timedelta(days=350))


if __name__ == "__main__":
    unittest.main()
