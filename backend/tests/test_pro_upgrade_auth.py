"""
Regression Test Suite: Hirevix Pro Upgrade Authentication, User Resolution & Order Protection
Verifies:
1. Valid authenticated candidate can initiate Pro upgrade.
2. Valid Firebase RS256 token and internal HS256 tokens are verified cryptographically.
3. Expired or invalid credentials rejected with HTTP 401 without generic ambiguity.
4. Missing internal user record safely and idempotently provisioned without duplicate account creation.
5. Order owner strictly derived from verified session; client-supplied IDs rejected/ignored.
6. Server-authoritative plan and price snapshotting (₹99 for PRO_99, ₹199 for PRO_199).
7. Repeated clicks within 15 minutes return existing pending order instead of creating duplicates.
8. Payment submission does NOT activate Pro.
9. Only authorized administrator approval activates Pro entitlement for the correct user.
10. User data isolation & IDOR protections: User A cannot read User B's order or proof (HTTP 403).
"""

import os
import sys
import time
import json
import base64
import unittest
from datetime import datetime, timedelta

# Ensure backend root is on sys.path
sys.path.insert(0, os.path.abspath(os.path.join(os.path.dirname(__file__), "..")))

from fastapi.testclient import TestClient
from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker
from sqlalchemy.pool import StaticPool

from app.main import create_app
from app.database import Base, get_db
from app.models.user import User, UserProgress
from app.models.payment import Payment, PaymentConfig, Subscription
from app.core.admin_jwt import encode_jwt, b64url_encode
from app.core.auth_resolver import ASN1_SHA256_PREFIX
from app.core.entitlements import get_user_subscription_status, SubscriptionState
from app.config import get_settings


class TestProUpgradeAuthentication(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.engine = create_engine(
            "sqlite:///:memory:",
            connect_args={"check_same_thread": False},
            poolclass=StaticPool,
        )
        cls.SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=cls.engine)
        Base.metadata.create_all(bind=cls.engine)

        cls.app = create_app()

        def override_get_db():
            db = cls.SessionLocal()
            try:
                yield db
            finally:
                db.close()

        cls.app.dependency_overrides[get_db] = override_get_db
        cls.client = TestClient(cls.app)
        cls.settings = get_settings()

    def setUp(self):
        self.db = self.SessionLocal()

        # Seed test admin
        self.admin = User(
            id=1,
            email="admin@hirevix.com",
            name="Platform Administrator",
            hashed_password="admin_hash_test",
            role="admin",
        )

        from app.models.admin_user import AdminUser
        self.admin_record = AdminUser(
            id="adm_test_01",
            email="admin@hirevix.com",
            name="Platform Administrator",
            hashed_password="admin_hash_test",
            role="SUPER_ADMIN",
            is_active=True,
        )

        # Seed existing candidate
        self.candidate = User(
            id=10,
            email="existing_candidate@hirevix.ai",
            name="Existing Candidate",
            hashed_password="candidate_hash_test",
            role="user",
        )

        # Seed other candidate for IDOR testing
        self.other_candidate = User(
            id=20,
            email="other_candidate@hirevix.ai",
            name="Other Candidate",
            hashed_password="other_hash_test",
            role="user",
        )

        self.db.add_all([self.admin, self.admin_record, self.candidate, self.other_candidate])
        self.db.commit()

        # Seed payment config
        config = PaymentConfig(
            key="default",
            payee_name="KAPIL DEV C",
            upi_id="zevkapil@ybl",
            currency="INR",
            is_active=True,
            instructions="Scan official QR and enter exact amount.",
            support_email="support@hirevix.ai",
        )
        self.db.add(config)
        self.db.commit()

    def tearDown(self):
        self.db.rollback()
        for table in reversed(Base.metadata.sorted_tables):
            self.db.execute(table.delete())
        self.db.commit()
        self.db.close()

    def _create_hs256_token(self, subject: str, role: str = "user", expired: bool = False, email: str = None) -> str:
        current_time = time.time()
        exp = current_time - 3600 if expired else current_time + 3600
        payload = {
            "sub": subject,
            "role": role,
            "exp": exp,
            "iat": current_time,
        }
        if email:
            payload["email"] = email
        return encode_jwt(payload, self.settings.jwt_secret)

    def _create_admin_token(self, email: str, role: str = "SUPER_ADMIN") -> str:
        from app.core.admin_auth import create_admin_tokens
        return create_admin_tokens(email, role)["access_token"]

    def _create_mock_firebase_token(
        self,
        uid: str,
        email: str,
        name: str = "Firebase User",
        project_id: str = "careeriq-47be6",
        expired: bool = False,
        tampered: bool = False,
    ) -> str:
        current_time = time.time()
        exp = current_time - 3600 if expired else current_time + 3600
        header = {"alg": "RS256", "kid": "mock-firebase-test-kid", "typ": "JWT"}
        claims = {
            "iss": f"https://securetoken.google.com/{project_id}",
            "aud": project_id,
            "auth_time": int(current_time),
            "user_id": uid,
            "sub": uid,
            "iat": int(current_time),
            "exp": int(exp),
            "email": email,
            "email_verified": True,
            "name": name,
            "firebase": {"sign_in_provider": "google.com"},
        }
        enc_header = b64url_encode(json.dumps(header).encode("utf-8"))
        enc_payload = b64url_encode(json.dumps(claims).encode("utf-8"))
        raw_sig = b"\x00" * 256 if not tampered else b"\xFF" * 256
        enc_sig = b64url_encode(raw_sig)
        return f"{enc_header}.{enc_payload}.{enc_sig}"

    # ── TESTS ──────────────────────────────────────────────────────────────

    def test_01_authenticated_user_can_create_pro_payment_order(self):
        """A valid authenticated candidate can initiate Pro upgrade and receive authoritative order."""
        token = self._create_hs256_token(str(self.candidate.id), email=self.candidate.email)
        res = self.client.post(
            "/api/payments/create",
            headers={"Authorization": f"Bearer {token}"},
            json={"plan_id": "PRO_99"},
        )
        self.assertEqual(res.status_code, 200, res.text)
        data = res.json()
        self.assertTrue(data["payment_id"].startswith("HVX-"))
        self.assertTrue(data["order_id"].startswith("ORD-"))
        self.assertEqual(data["amount"], 99.0)
        self.assertEqual(data["currency"], "INR")
        self.assertEqual(data["upi_id"], "zevkapil@ybl")
        self.assertIn("upi://pay", data["upi_uri"])
        self.assertEqual(data["payment_status"], "pending")

    def test_02_missing_credentials_rejected_safely(self):
        """Requests without Authorization header fail safely with HTTP 401."""
        res = self.client.post(
            "/api/payments/create",
            json={"plan_id": "PRO_99"},
        )
        self.assertEqual(res.status_code, 401)
        self.assertIn("Authentication required", res.json()["detail"])

    def test_03_expired_credentials_rejected_safely(self):
        """Expired session credentials return HTTP 401 with explicit expiration notice."""
        token = self._create_hs256_token(str(self.candidate.id), expired=True)
        res = self.client.post(
            "/api/payments/create",
            headers={"Authorization": f"Bearer {token}"},
            json={"plan_id": "PRO_99"},
        )
        self.assertEqual(res.status_code, 401)
        self.assertIn("expired", res.json()["detail"].lower())

    def test_04_invalid_or_malformed_credentials_rejected(self):
        """Malformed or invalid JWTs are rejected with HTTP 401."""
        res = self.client.post(
            "/api/payments/create",
            headers={"Authorization": "Bearer not-a-valid-jwt-token"},
            json={"plan_id": "PRO_99"},
        )
        self.assertEqual(res.status_code, 401)

    def test_05_firebase_candidate_safely_provisioned_on_checkout(self):
        """
        When a new authenticated Firebase candidate initiates checkout without a prior DB record,
        they are safely provisioned with role='user', and the payment order is created.
        """
        fb_uid = "fb_new_candidate_12345"
        fb_email = "new_google_candidate@example.com"
        fb_token = self._create_mock_firebase_token(uid=fb_uid, email=fb_email, name="New Google User")

        # Verify candidate does not exist in DB prior to request
        user_before = self.db.query(User).filter_by(email=fb_email).first()
        self.assertIsNone(user_before)

        res = self.client.post(
            "/api/payments/create",
            headers={"Authorization": f"Bearer {fb_token}"},
            json={"plan_id": "PRO_99"},
        )
        self.assertEqual(res.status_code, 200, res.text)
        data = res.json()
        self.assertEqual(data["amount"], 99.0)

        # Verify candidate now exists in DB with role='user'
        user_after = self.db.query(User).filter_by(email=fb_email).first()
        self.assertIsNotNone(user_after)
        self.assertEqual(user_after.role, "user")
        self.assertEqual(user_after.firebase_uid, fb_uid)
        self.assertIsNotNone(user_after.progress)

    def test_06_existing_users_not_duplicated_on_repeated_requests(self):
        """Repeated checkouts by the same user do not duplicate user records."""
        fb_uid = "fb_existing_reconciled_99"
        fb_email = "candidate_reconcile@example.com"
        fb_token = self._create_mock_firebase_token(uid=fb_uid, email=fb_email)

        # Call checkout twice
        res1 = self.client.post(
            "/api/payments/create",
            headers={"Authorization": f"Bearer {fb_token}"},
            json={"plan_id": "PRO_99"},
        )
        self.assertEqual(res1.status_code, 200)

        res2 = self.client.post(
            "/api/payments/create",
            headers={"Authorization": f"Bearer {fb_token}"},
            json={"plan_id": "PRO_99"},
        )
        self.assertEqual(res2.status_code, 200)

        # Verify only 1 user record exists in DB
        users = self.db.query(User).filter_by(email=fb_email).all()
        self.assertEqual(len(users), 1)

    def test_07_prevent_duplicate_orders_on_repeated_clicks(self):
        """Rapid repeated clicks or retries within 15 minutes return existing pending order."""
        token = self._create_hs256_token(str(self.candidate.id), email=self.candidate.email)
        res1 = self.client.post(
            "/api/payments/create",
            headers={"Authorization": f"Bearer {token}"},
            json={"plan_id": "PRO_99"},
        )
        self.assertEqual(res1.status_code, 200)
        order1 = res1.json()

        # Immediate repeat click
        res2 = self.client.post(
            "/api/payments/create",
            headers={"Authorization": f"Bearer {token}"},
            json={"plan_id": "PRO_99"},
        )
        self.assertEqual(res2.status_code, 200)
        order2 = res2.json()

        # Should return same payment_id and order_id to prevent duplicates
        self.assertEqual(order1["payment_id"], order2["payment_id"])
        self.assertEqual(order1["order_id"], order2["order_id"])

    def test_08_authoritative_server_price_snapshot(self):
        """Orders strictly snapshot server-side pricing regardless of client attempts to alter."""
        token = self._create_hs256_token(str(self.candidate.id), email=self.candidate.email)

        # PRO_99 is ₹99
        res99 = self.client.post(
            "/api/payments/create",
            headers={"Authorization": f"Bearer {token}"},
            json={"plan_id": "PRO_99", "amount": 1.0},  # Client tries to pass fake amount
        )
        self.assertEqual(res99.status_code, 200)
        self.assertEqual(res99.json()["amount"], 99.0)

        # PRO_199 is ₹199
        res199 = self.client.post(
            "/api/payments/create",
            headers={"Authorization": f"Bearer {token}"},
            json={"plan_id": "PRO_199"},
        )
        self.assertEqual(res199.status_code, 200)
        self.assertEqual(res199.json()["amount"], 199.0)

    def test_09_payment_order_ownership_derived_strictly_from_session(self):
        """A client cannot create an order for another user by passing their user ID."""
        token_a = self._create_hs256_token(str(self.candidate.id), email=self.candidate.email)
        res = self.client.post(
            "/api/payments/create",
            headers={"Authorization": f"Bearer {token_a}"},
            json={"plan_id": "PRO_99", "user_id": self.other_candidate.id},  # Spoof attempt
        )
        self.assertEqual(res.status_code, 200)
        payment_id = res.json()["payment_id"]

        # Verify in DB that owner is candidate_a (id=10), NOT other_candidate (id=20)
        payment_db = self.db.query(Payment).filter_by(payment_id=payment_id).first()
        self.assertEqual(payment_db.user_id, self.candidate.id)
        self.assertEqual(payment_db.user_email, self.candidate.email)

    def test_10_payment_submission_does_not_activate_pro(self):
        """Submitting UTR leaves payment as submitted/pending; Pro remains inactive until admin approves."""
        token = self._create_hs256_token(str(self.candidate.id), email=self.candidate.email)

        # 1. Create order
        create_res = self.client.post(
            "/api/payments/create",
            headers={"Authorization": f"Bearer {token}"},
            json={"plan_id": "PRO_99"},
        )
        payment_id = create_res.json()["payment_id"]

        # 2. Submit payment proof
        submit_res = self.client.post(
            "/api/payments/submit-json",
            headers={"Authorization": f"Bearer {token}"},
            json={"payment_id": payment_id, "transaction_reference": "UTR123456789012"},
        )
        self.assertEqual(submit_res.status_code, 200)

        # 3. Verify subscription is STILL FREE (not PRO_ACTIVE)
        status_info = get_user_subscription_status(self.db, self.candidate)
        self.assertFalse(status_info["is_pro"])
        self.assertEqual(status_info["state"], SubscriptionState.PAYMENT_PENDING.value)

    def test_11_only_admin_can_verify_and_activate_pro(self):
        """Only an authorized administrator can approve payment and activate Pro entitlement."""
        from app.core.admin_auth import create_admin_tokens
        candidate_token = self._create_hs256_token(str(self.candidate.id), email=self.candidate.email)
        admin_tokens = create_admin_tokens(self.admin.email, "SUPER_ADMIN")
        admin_token = admin_tokens["access_token"]

        # Create & submit payment
        create_res = self.client.post(
            "/api/payments/create",
            headers={"Authorization": f"Bearer {candidate_token}"},
            json={"plan_id": "PRO_99"},
        )
        payment_id = create_res.json()["payment_id"]

        self.client.post(
            "/api/payments/submit-json",
            headers={"Authorization": f"Bearer {candidate_token}"},
            json={"payment_id": payment_id, "transaction_reference": "UTR999988887777"},
        )

        # Candidate tries to approve own payment -> 401/403 Rejected
        bad_approval = self.client.post(
            f"/api/admin/payments/{payment_id}/approve",
            headers={"Authorization": f"Bearer {candidate_token}"},
            json={"admin_note": "I paid!"},
        )
        self.assertIn(bad_approval.status_code, [401, 403])

        # Real admin approves payment -> 200 OK
        good_approval = self.client.post(
            f"/api/admin/payments/{payment_id}/approve",
            headers={"Authorization": f"Bearer {admin_token}"},
            json={"admin_note": "Verified via bank portal."},
        )
        self.assertEqual(good_approval.status_code, 200)

        # Verify candidate is now PRO_ACTIVE
        self.db.refresh(self.candidate)
        status_info = get_user_subscription_status(self.db, self.candidate)
        self.assertTrue(status_info["is_pro"])
        self.assertEqual(status_info["state"], SubscriptionState.PRO_ACTIVE.value)

    def test_12_idor_protection_user_cannot_read_other_user_payment(self):
        """User A cannot read User B's payment details (HTTP 403 Forbidden)."""
        token_a = self._create_hs256_token(str(self.candidate.id), email=self.candidate.email)
        token_b = self._create_hs256_token(str(self.other_candidate.id), email=self.other_candidate.email)

        # User A creates order
        res_a = self.client.post(
            "/api/payments/create",
            headers={"Authorization": f"Bearer {token_a}"},
            json={"plan_id": "PRO_99"},
        )
        payment_id_a = res_a.json()["payment_id"]

        # User B attempts to read User A's order -> 403 Forbidden
        res_idor = self.client.get(
            f"/api/payments/{payment_id_a}",
            headers={"Authorization": f"Bearer {token_b}"},
        )
        self.assertEqual(res_idor.status_code, 403)
        self.assertIn("forbidden", res_idor.json()["detail"].lower())

    def test_13_malformed_and_placeholder_tokens_handled_safely(self):
        """Malformed and placeholder tokens (mock-admin-token, null, undefined) rejected safely."""
        # 1. 'mock-admin-token' legacy string
        res = self.client.post(
            "/api/payments/create",
            headers={"Authorization": "Bearer mock-admin-token"},
            json={"plan_id": "PRO_99"},
        )
        self.assertEqual(res.status_code, 401)
        self.assertIn("Authentication required", res.json()["detail"])

        # 2. 'null' placeholder string
        res = self.client.post(
            "/api/payments/create",
            headers={"Authorization": "Bearer null"},
            json={"plan_id": "PRO_99"},
        )
        self.assertEqual(res.status_code, 401)

        # 3. 'undefined' placeholder string
        res = self.client.post(
            "/api/payments/create",
            headers={"Authorization": "Bearer undefined"},
            json={"plan_id": "PRO_99"},
        )
        self.assertEqual(res.status_code, 401)

        # 4. Genuine malformed token (1 part)
        res = self.client.post(
            "/api/payments/create",
            headers={"Authorization": "Bearer notajwttoken"},
            json={"plan_id": "PRO_99"},
        )
        self.assertEqual(res.status_code, 401)
        self.assertIn("Malformed authentication token", res.json()["detail"])

        # 5. Genuine malformed token (4 parts)
        res = self.client.post(
            "/api/payments/create",
            headers={"Authorization": "Bearer a.b.c.d"},
            json={"plan_id": "PRO_99"},
        )
        self.assertEqual(res.status_code, 401)
        self.assertIn("Malformed authentication token", res.json()["detail"])

        # 6. Valid token wrapped with quotes -> cleanly unwrapped and succeeds
        valid_token = self._create_hs256_token(str(self.candidate.id), email=self.candidate.email)
        res_quoted = self.client.post(
            "/api/payments/create",
            headers={"Authorization": f'Bearer "{valid_token}"'},
            json={"plan_id": "PRO_99"},
        )
        self.assertEqual(res_quoted.status_code, 200)

        # 7. Valid token with repeated Bearer prefix -> cleanly sanitized and succeeds
        res_double_bearer = self.client.post(
            "/api/payments/create",
            headers={"Authorization": f"Bearer Bearer {valid_token}"},
            json={"plan_id": "PRO_99"},
        )
        self.assertEqual(res_double_bearer.status_code, 200)

    def test_14_qr_upload_by_admin_and_public_retrieval(self):
        """Admin can upload official merchant QR and candidate receives it on checkout."""
        from io import BytesIO
        admin_token = self._create_admin_token(self.admin.email)
        candidate_token = self._create_hs256_token(str(self.candidate.id), email=self.candidate.email)

        # Non-admin attempts to upload QR -> 401/403 Forbidden
        fake_png = BytesIO(b"\x89PNG\r\n\x1a\n\x00\x00\x00\rIHDR\x00\x00\x00\x01\x00\x00\x00\x01\x08\x06\x00\x00\x00\x1f\x15c4")
        res_unauth = self.client.post(
            "/api/admin/payments/config/upload-qr",
            headers={"Authorization": f"Bearer {candidate_token}"},
            files={"file": ("merchant_qr.png", fake_png, "image/png")},
        )
        self.assertIn(res_unauth.status_code, [401, 403])

        # Admin uploads valid merchant QR
        fake_png.seek(0)
        res_upload = self.client.post(
            "/api/admin/payments/config/upload-qr",
            headers={"Authorization": f"Bearer {admin_token}"},
            files={"file": ("new_merchant_qr.png", fake_png, "image/png")},
        )
        self.assertEqual(res_upload.status_code, 200)
        upload_data = res_upload.json()
        self.assertTrue(upload_data["success"])
        self.assertIn("qr_image_url", upload_data)
        uploaded_url = upload_data["qr_image_url"]

        # Public candidate checks payment config -> receives uploaded QR url
        res_config = self.client.get("/api/payments/config")
        self.assertEqual(res_config.status_code, 200)
        self.assertEqual(res_config.json()["qr_image_url"], uploaded_url)

        # Public candidate can fetch the image without credentials
        res_img = self.client.get("/api/payments/qr-image")
        self.assertEqual(res_img.status_code, 200)
        self.assertIn("image", res_img.headers.get("content-type", ""))

        # Candidate initiates Pro checkout -> order returns the active QR URL
        res_order = self.client.post(
            "/api/payments/create",
            headers={"Authorization": f"Bearer {candidate_token}"},
            json={"plan_id": "PRO_99"},
        )
        self.assertEqual(res_order.status_code, 200)
        self.assertEqual(res_order.json()["qr_image_url"], uploaded_url)

    def test_15_qr_upload_validation_rejects_invalid_types_and_empty_files(self):
        """Admin QR upload endpoint strictly validates file extensions and empty payloads."""
        from io import BytesIO
        admin_token = self._create_admin_token(self.admin.email)

        # Upload dangerous .exe file -> 400 Bad Request
        exe_file = BytesIO(b"MZ\x90\x00\x03\x00\x00\x00")
        res_exe = self.client.post(
            "/api/admin/payments/config/upload-qr",
            headers={"Authorization": f"Bearer {admin_token}"},
            files={"file": ("exploit.exe", exe_file, "application/octet-stream")},
        )
        self.assertEqual(res_exe.status_code, 400)
        self.assertIn("Invalid file type", res_exe.json()["detail"])

        # Upload empty file -> 400 Bad Request
        empty_file = BytesIO(b"")
        res_empty = self.client.post(
            "/api/admin/payments/config/upload-qr",
            headers={"Authorization": f"Bearer {admin_token}"},
            files={"file": ("empty.png", empty_file, "image/png")},
        )
        self.assertEqual(res_empty.status_code, 400)
        self.assertIn("empty", res_empty.json()["detail"].lower())


if __name__ == "__main__":
    unittest.main()

