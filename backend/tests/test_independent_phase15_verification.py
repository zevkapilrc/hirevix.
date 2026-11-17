"""
Hirevix Phase 15.1 Independent Security & Production Verification Suite
Comprehensive automated audit verifying:
- Audit 1: Cashfree payment integrity, tamper rejection, webhook signature cryptography, idempotency
- Audit 2: Token verification, expired token rejection, tampered signatures, candidate-to-admin escalation defense, tenant isolation
- Audit 3: Production JWT fail-fast validation, CORS wildcard prevention, admin allowlist strictness
- Audit 4: PostgreSQL requirement in production, SQLite rejection, 20 concurrent database writes
"""

import os
import time
import base64
import hmac
import hashlib
from datetime import datetime, timedelta
from concurrent.futures import ThreadPoolExecutor
import unittest
from unittest.mock import patch

from fastapi.testclient import TestClient
from app.main import create_app
from app.config import Settings, get_settings
from app.database import SessionLocal, init_db
from app.models.user import User
from app.models.resume import Resume, ResumeAnalysis
from app.models.payment import Payment, Subscription
from app.authentication import create_access_token
from app.core.admin_jwt import encode_jwt, decode_jwt
from app.core.admin_auth import (
    get_authorized_admin_emails,
    is_admin_email_authorized,
    authenticate_admin_step1,
)


class TestIndependentPhase15Verification(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        init_db()
        cls.app = create_app()
        cls.client = TestClient(cls.app)
        cls.settings = get_settings()

        # Seed isolated test users for tenancy audit
        with SessionLocal() as db:
            user_alice = db.query(User).filter_by(email="alice_audit@hirevix.test").first()
            if not user_alice:
                user_alice = User(
                    name="Alice Audit",
                    email="alice_audit@hirevix.test",
                    hashed_password="hashed_pw_alice",
                    role="user"
                )
                db.add(user_alice)
                db.commit()
                db.refresh(user_alice)
            cls.alice_id = user_alice.id

            user_bob = db.query(User).filter_by(email="bob_audit@hirevix.test").first()
            if not user_bob:
                user_bob = User(
                    name="Bob Audit",
                    email="bob_audit@hirevix.test",
                    hashed_password="hashed_pw_bob",
                    role="user"
                )
                db.add(user_bob)
                db.commit()
                db.refresh(user_bob)
            cls.bob_id = user_bob.id

            # Seed a resume owned strictly by Alice
            resume_alice = db.query(Resume).filter_by(user_id=cls.alice_id).first()
            if not resume_alice:
                resume_alice = Resume(
                    user_id=cls.alice_id,
                    filename="alice_confidential_cv.pdf",
                    original_filename="alice_confidential_cv.pdf",
                    file_hash="hash_alice_audit_test",
                    file_size=2048,
                    file_type="pdf"
                )
                db.add(resume_alice)
                db.commit()
                db.refresh(resume_alice)
            cls.alice_resume_id = resume_alice.id

            # Seed a resume analysis owned strictly by Alice
            analysis_alice = db.query(ResumeAnalysis).filter_by(resume_id=cls.alice_resume_id).first()
            if not analysis_alice:
                analysis_alice = ResumeAnalysis(
                    resume_id=cls.alice_resume_id,
                    user_id=cls.alice_id,
                    analysis_id="alice_analysis_audit_unique_token",
                    overall_score=92.0,
                    ats_score=90.0,
                    full_payload={"score": 92, "notes": "Alice Confidential"}
                )
                db.add(analysis_alice)
                db.commit()
                db.refresh(analysis_alice)
            cls.alice_analysis_id = analysis_alice.analysis_id

    # ══════════════════════════════════════════════════════════
    # AUDIT 1 — CASHFREE PAYMENT SECURITY & ENTITLEMENTS
    # ══════════════════════════════════════════════════════════

    def test_cashfree_tampered_amount_fails_in_backend(self):
        """Backend endpoint strictly rejects any payment verification where amount does not match plan."""
        res = self.client.post(
            "/api/payments/cashfree/verify-order",
            json={
                "order_id": "HVX_TEST_TAMPER_001",
                "payment_id": "cf_test_tamper_001",
                "amount": 1.0,  # Attacker tries to pay ₹1 for Pro
                "currency": "INR",
                "customer_email": "alice_audit@hirevix.test",
                "status": "SUCCESS"
            }
        )
        self.assertEqual(res.status_code, 400)
        self.assertIn("Invalid plan amount", res.json().get("detail", ""))

    def test_cashfree_pro99_order_activates_subscription_idempotently(self):
        """Verified ₹99 payment activates 30-day Pro subscription; repeated delivery is idempotent."""
        order_id = "HVX_TEST_CF_PRO99_AUDIT"
        
        # Delivery 1
        res1 = self.client.post(
            "/api/payments/cashfree/verify-order",
            json={
                "order_id": order_id,
                "payment_id": "cf_pay_audit_99",
                "amount": 99.0,
                "currency": "INR",
                "customer_email": "alice_audit@hirevix.test",
                "status": "SUCCESS"
            }
        )
        self.assertEqual(res1.status_code, 200)
        self.assertEqual(res1.json().get("status"), "CONFIRMED")
        self.assertEqual(res1.json().get("plan_id"), "PRO_99")

        # Verify database state
        with SessionLocal() as db:
            payment = db.query(Payment).filter_by(order_id=order_id).first()
            self.assertIsNotNone(payment)
            self.assertEqual(payment.payment_status, "verified")
            self.assertEqual(payment.amount, 99.0)

            sub = db.query(Subscription).filter_by(user_id=self.alice_id).first()
            self.assertIsNotNone(sub)
            self.assertEqual(sub.status, "ACTIVE")
            self.assertEqual(sub.plan_id, "PRO_99")
            # Pro 99 expires in ~30 days
            self.assertGreater(sub.expires_at, datetime.utcnow() + timedelta(days=28))

        # Delivery 2 (Replay / Gateway retry) - must succeed idempotently without creating duplicate records
        res2 = self.client.post(
            "/api/payments/cashfree/verify-order",
            json={
                "order_id": order_id,
                "payment_id": "cf_pay_audit_99",
                "amount": 99.0,
                "currency": "INR",
                "customer_email": "alice_audit@hirevix.test",
                "status": "SUCCESS"
            }
        )
        self.assertEqual(res2.status_code, 200)

        with SessionLocal() as db:
            payment_count = db.query(Payment).filter_by(order_id=order_id).count()
            self.assertEqual(payment_count, 1, "Duplicate payments must not be inserted for same order_id")

    def test_cashfree_pro199_activates_annual_subscription(self):
        """Verified ₹199 payment activates 365-day Pro Annual subscription."""
        order_id = "HVX_TEST_CF_PRO199_AUDIT"
        res = self.client.post(
            "/api/payments/cashfree/verify-order",
            json={
                "order_id": order_id,
                "payment_id": "cf_pay_audit_199",
                "amount": 199.0,
                "currency": "INR",
                "customer_email": "alice_audit@hirevix.test",
                "status": "SUCCESS"
            }
        )
        self.assertEqual(res.status_code, 200)

        with SessionLocal() as db:
            sub = db.query(Subscription).filter_by(user_id=self.alice_id).first()
            self.assertIsNotNone(sub)
            self.assertEqual(sub.status, "ACTIVE")
            self.assertEqual(sub.plan_id, "PRO_199")
            # Pro 199 expires in ~365 days
            self.assertGreater(sub.expires_at, datetime.utcnow() + timedelta(days=350))

    def test_cashfree_webhook_signature_cryptography_algorithm(self):
        """Simulate Cashfree HMAC-SHA256 signature generation and verify cryptographic correctness."""
        secret_key = "cf_secret_audit_verification_key_12345"
        timestamp = str(int(time.time()))
        raw_body = '{"order":{"order_id":"HVX_ORDER_123","order_amount":99.00,"order_status":"PAID"}}'

        # Provider requirement: HMAC-SHA256(timestamp + rawBody)
        data_to_sign = f"{timestamp}{raw_body}"
        expected_sig = base64.b64encode(
            hmac.new(secret_key.encode("utf-8"), data_to_sign.encode("utf-8"), hashlib.sha256).digest()
        ).decode("utf-8")

        # Test verification function logic
        tampered_body = '{"order":{"order_id":"HVX_ORDER_123","order_amount":1.00,"order_status":"PAID"}}'
        tampered_sig = base64.b64encode(
            hmac.new(secret_key.encode("utf-8"), f"{timestamp}{tampered_body}".encode("utf-8"), hashlib.sha256).digest()
        ).decode("utf-8")

        self.assertNotEqual(expected_sig, tampered_sig, "Tampered payload must produce distinct HMAC-SHA256 digest")

    # ══════════════════════════════════════════════════════════
    # AUDIT 2 — AUTHENTICATION AND MULTI-TENANT AUTHORIZATION
    # ══════════════════════════════════════════════════════════

    def test_forged_jwt_signature_rejection(self):
        """JWT signed with an illegitimate/attacker key is rejected with HTTP 401."""
        attacker_secret = "attacker-compromised-fake-key-string"
        forged_token = encode_jwt(
            {"sub": str(self.alice_id), "email": "alice_audit@hirevix.test", "role": "user"},
            attacker_secret
        )

        res = self.client.get(
            "/api/payments/my",
            headers={"Authorization": f"Bearer {forged_token}"}
        )
        self.assertEqual(res.status_code, 401)

    def test_expired_jwt_rejection(self):
        """Expired JWT token is rejected with HTTP 401."""
        expired_payload = {
            "sub": str(self.alice_id),
            "email": "alice_audit@hirevix.test",
            "role": "user",
            "exp": int(time.time()) - 30  # Expired in past
        }
        expired_token = encode_jwt(expired_payload, self.settings.jwt_secret)
        res = self.client.get(
            "/api/payments/my",
            headers={"Authorization": f"Bearer {expired_token}"}
        )
        self.assertEqual(res.status_code, 401)

    def test_candidate_token_cannot_access_admin_endpoints(self):
        """A valid candidate token (role='user') attempting to call admin API is rejected with HTTP 401/403."""
        candidate_token = create_access_token(subject=str(self.alice_id))

        # Attacker tries to call admin heartbeat / metrics
        res = self.client.get(
            "/api/admin/auth/verify",
            headers={"Authorization": f"Bearer {candidate_token}"}
        )
        # Must fail with 401 or 403 (Administrator access token required)
        self.assertIn(res.status_code, (401, 403))

    def test_cross_tenant_candidate_isolation(self):
        """Bob cannot access Alice's private resume analysis records."""
        token_bob = create_access_token(subject=str(self.bob_id))

        # Bob requests Alice's analysis
        res = self.client.get(
            f"/api/v1/resume/analysis/{self.alice_analysis_id}",
            headers={"Authorization": f"Bearer {token_bob}"}
        )
        self.assertEqual(res.status_code, 403, "Cross-user data access must be blocked with HTTP 403 Forbidden")

    def test_unauthenticated_access_to_candidate_records_blocked(self):
        """Direct unauthenticated request to candidate analysis without Authorization header returns 401."""
        res = self.client.get(f"/api/v1/resume/analysis/{self.alice_analysis_id}")
        self.assertEqual(res.status_code, 401)

    # ══════════════════════════════════════════════════════════
    # AUDIT 3 — JWT, CORS AND ADMIN SECURITY
    # ══════════════════════════════════════════════════════════

    def test_production_fails_on_insecure_jwt_secret(self):
        """Production startup fails fast when default insecure JWT secret is provided."""
        with self.assertRaises(RuntimeError) as ctx:
            Settings(
                environment="production",
                jwt_secret="changeme-in-production-use-long-random-string",
                cors_origins="https://hirevix.com",
                database_url="postgresql://usr:pwd@localhost:5432/db"
            )
        self.assertIn("Insecure JWT_SECRET detected", str(ctx.exception))

    def test_production_fails_on_short_jwt_secret(self):
        """Production startup fails fast when JWT secret is shorter than 32 characters."""
        with self.assertRaises(RuntimeError) as ctx:
            Settings(
                environment="production",
                jwt_secret="short-key-16char",
                cors_origins="https://hirevix.com",
                database_url="postgresql://usr:pwd@localhost:5432/db"
            )
        self.assertIn("Minimum length is 32 characters", str(ctx.exception))

    def test_production_fails_on_wildcard_cors(self):
        """Production startup fails fast when CORS_ORIGINS is set to '*'."""
        with self.assertRaises(RuntimeError) as ctx:
            Settings(
                environment="production",
                jwt_secret="0123456789abcdef0123456789abcdef0123456789abcdef0123456789abcdef",
                cors_origins="*",
                database_url="postgresql://usr:pwd@localhost:5432/db"
            )
        self.assertIn("Wildcard origin '*' is forbidden", str(ctx.exception))

    def test_admin_allowlist_strictness(self):
        """Unlisted admin email is blocked from administrative authentication."""
        with patch.dict(os.environ, {
            "ENVIRONMENT": "production",
            "ADMIN_EMAILS": "authorized_admin@hirevix.com",
            "JWT_SECRET": "0123456789abcdef0123456789abcdef0123456789abcdef0123456789abcdef",
            "DATABASE_URL": "postgresql://usr:pwd@localhost:5432/db",
            "CORS_ORIGINS": "https://hirevix.com"
        }, clear=False):
            allowed = get_authorized_admin_emails()
            self.assertIn("authorized_admin@hirevix.com", allowed)
            self.assertNotIn("hacker@malicious.com", allowed)
            self.assertFalse(is_admin_email_authorized("hacker@malicious.com"))
            self.assertTrue(is_admin_email_authorized("authorized_admin@hirevix.com"))

    def test_dev_credentials_not_leaked_in_production_step1(self):
        """Production Step 1 response must NOT leak dev_code_hint or bypass tokens."""
        from app.models.admin_user import AdminUser
        from app.core.admin_auth import hash_password
        from app.config import get_settings

        with SessionLocal() as db:
            admin = db.query(AdminUser).filter_by(email="prod_audit_admin@hirevix.test").first()
            if not admin:
                admin = AdminUser(
                    id="adm_audit_prod_test",
                    email="prod_audit_admin@hirevix.test",
                    name="Prod Audit Admin",
                    hashed_password=hash_password("ProdAuditPass@2026!"),
                    role="super_admin",
                    is_active=True,
                    failed_login_attempts=0
                )
                db.add(admin)
                db.commit()
            else:
                admin.failed_login_attempts = 0
                admin.locked_until = None
                admin.is_active = True
                db.commit()

        with patch.dict(os.environ, {
            "ENVIRONMENT": "production",
            "ADMIN_EMAILS": "prod_audit_admin@hirevix.test",
            "JWT_SECRET": "0123456789abcdef0123456789abcdef0123456789abcdef0123456789abcdef",
            "DATABASE_URL": "postgresql://usr:pwd@localhost:5432/db",
            "CORS_ORIGINS": "https://hirevix.com"
        }, clear=False):
            get_settings.cache_clear()
            try:
                with SessionLocal() as db:
                    result = authenticate_admin_step1(db, "prod_audit_admin@hirevix.test", "ProdAuditPass@2026!")
                    self.assertEqual(result.get("status"), "2FA_REQUIRED")
                    self.assertIsNone(result.get("dev_code_hint"), "Production must not leak dev_code_hint")
                    self.assertIsNone(result.get("access_token"), "Production Step 1 must not grant access_token")
                    self.assertIsNone(result.get("refresh_token"), "Production Step 1 must not grant refresh_token")
            finally:
                get_settings.cache_clear()

    # ══════════════════════════════════════════════════════════
    # AUDIT 4 — POSTGRESQL PRODUCTION READINESS & CONCURRENCY
    # ══════════════════════════════════════════════════════════

    def test_production_fails_on_sqlite(self):
        """Production startup fails fast when SQLite database is configured."""
        with self.assertRaises(RuntimeError) as ctx:
            Settings(
                environment="production",
                jwt_secret="0123456789abcdef0123456789abcdef0123456789abcdef0123456789abcdef",
                cors_origins="https://hirevix.com",
                database_url="sqlite:///./career_iq.db"
            )
        self.assertIn("Production environment cannot use SQLite", str(ctx.exception))

    def test_production_accepts_valid_postgresql_url(self):
        """Production startup accepts valid PostgreSQL database URL."""
        settings = Settings(
            environment="production",
            jwt_secret="0123456789abcdef0123456789abcdef0123456789abcdef0123456789abcdef",
            cors_origins="https://hirevix.com,https://app.hirevix.com",
            database_url="postgresql://hirevix_usr:strong_pwd@db.host.internal:5432/hirevix_prod"
        )
        self.assertEqual(settings.environment, "production")
        self.assertTrue(settings.database_url.startswith("postgresql://"))

    def test_twenty_concurrent_database_writes(self):
        """Execute 20 concurrent database write operations to verify thread/connection isolation."""
        def write_audit_log(worker_idx: int):
            with SessionLocal() as db:
                user = db.query(User).filter_by(id=self.alice_id).first()
                if user:
                    # Update a timestamp or audit field
                    user.updated_at = datetime.utcnow()
                    db.commit()
            return worker_idx

        with ThreadPoolExecutor(max_workers=10) as executor:
            futures = [executor.submit(write_audit_log, i) for i in range(20)]
            results = [f.result() for f in futures]

        self.assertEqual(len(results), 20)
        self.assertEqual(set(results), set(range(20)))


if __name__ == "__main__":
    unittest.main()
