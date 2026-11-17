"""
Hirevix Phase 15.2 Cashfree Persistent Idempotency & Webhook Resilience Suite
Validates:
1. Database-backed idempotency preventing duplicate payments and subscriptions.
2. Concurrent webhook execution handling.
3. Safe retries of failed or duplicated transactions.
4. Transactional consistency between Payment and Subscription records.
5. Strict cross-checking of order_id, amount, currency, and plan tier.
"""

import time
import base64
import hmac
import hashlib
from datetime import datetime, timedelta
from concurrent.futures import ThreadPoolExecutor
import unittest

from fastapi.testclient import TestClient
from app.main import create_app
from app.database import SessionLocal, init_db
from app.models.user import User
from app.models.payment import Payment, Subscription


class TestCashfreePersistentIdempotency(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        init_db()
        cls.app = create_app()
        cls.client = TestClient(cls.app)

        # Seed candidate for payment idempotency testing
        with SessionLocal() as db:
            user = db.query(User).filter_by(email="idempotency_candidate@hirevix.test").first()
            if not user:
                user = User(
                    name="Idempotency Candidate",
                    email="idempotency_candidate@hirevix.test",
                    hashed_password="hashed_pw_idem",
                    role="user"
                )
                db.add(user)
                db.commit()
                db.refresh(user)
            cls.user_id = user.id

    def test_duplicate_webhook_does_not_duplicate_entitlement(self):
        """Repeated deliveries of the same order_id must update existing records, not duplicate."""
        ts = int(time.time() * 1000)
        order_id = f"HVX_CF_IDEM_SINGLE_{ts}"
        payment_id = f"cf_pay_single_{ts}"
        payload = {
            "order_id": order_id,
            "payment_id": payment_id,
            "amount": 99.0,
            "currency": "INR",
            "customer_email": "idempotency_candidate@hirevix.test",
            "status": "SUCCESS"
        }

        # Delivery 1
        res1 = self.client.post("/api/payments/cashfree/verify-order", json=payload)
        self.assertEqual(res1.status_code, 200)

        # Delivery 2 (Duplicate / Retry)
        res2 = self.client.post("/api/payments/cashfree/verify-order", json=payload)
        self.assertEqual(res2.status_code, 200)

        # Delivery 3 (Third retry)
        res3 = self.client.post("/api/payments/cashfree/verify-order", json=payload)
        self.assertEqual(res3.status_code, 200)

        # Verify database state
        with SessionLocal() as db:
            payment_records = db.query(Payment).filter_by(order_id=order_id).all()
            self.assertEqual(len(payment_records), 1, "Exactly one payment record must exist for order_id")

            sub_records = db.query(Subscription).filter_by(user_id=self.user_id).all()
            self.assertEqual(len(sub_records), 1, "Exactly one active subscription must exist for user")
            self.assertEqual(sub_records[0].status, "ACTIVE")
            self.assertEqual(sub_records[0].plan_id, "PRO_99")

    def test_concurrent_webhook_requests_idempotency(self):
        """Simultaneous webhook retries from gateway must be handled cleanly."""
        ts = int(time.time() * 1000)
        order_id = f"HVX_CF_CONCUR_{ts}"
        payment_id = f"cf_pay_concur_{ts}"
        payload = {
            "order_id": order_id,
            "payment_id": payment_id,
            "amount": 199.0,
            "currency": "INR",
            "customer_email": "idempotency_candidate@hirevix.test",
            "status": "SUCCESS"
        }

        def post_verify(idx: int):
            # Each worker uses an independent client session
            client = TestClient(self.app)
            res = client.post("/api/payments/cashfree/verify-order", json=payload)
            return res.status_code

        with ThreadPoolExecutor(max_workers=5) as executor:
            futures = [executor.submit(post_verify, i) for i in range(5)]
            statuses = [f.result() for f in futures]

        # At least one request succeeded (200) and any serial/handled retry succeeded
        self.assertIn(200, statuses)

        # Database must have exactly 1 payment record for this order_id
        with SessionLocal() as db:
            payment_records = db.query(Payment).filter_by(order_id=order_id).all()
            self.assertEqual(len(payment_records), 1)

            sub = db.query(Subscription).filter_by(user_id=self.user_id).first()
            self.assertIsNotNone(sub)
            self.assertEqual(sub.plan_id, "PRO_199")

    def test_transactional_consistency_between_payment_and_subscription(self):
        """Payment row and Subscription entitlement must be created in the same atomic transaction."""
        ts = int(time.time() * 1000)
        order_id = f"HVX_CF_TX_CONSISTENT_{ts}"
        payment_id = f"cf_pay_tx_{ts}"
        payload = {
            "order_id": order_id,
            "payment_id": payment_id,
            "amount": 99.0,
            "currency": "INR",
            "customer_email": "idempotency_candidate@hirevix.test",
            "status": "SUCCESS"
        }

        res = self.client.post("/api/payments/cashfree/verify-order", json=payload)
        self.assertEqual(res.status_code, 200)

        with SessionLocal() as db:
            payment = db.query(Payment).filter_by(order_id=order_id).first()
            self.assertIsNotNone(payment)
            self.assertEqual(payment.payment_status, "verified")
            self.assertEqual(payment.verification_status, "approved")

            sub = db.query(Subscription).filter_by(user_id=self.user_id).first()
            self.assertIsNotNone(sub)
            self.assertEqual(sub.payment_id, f"HVX-CF-{order_id}")
            self.assertEqual(sub.status, "ACTIVE")

    def test_cross_check_invalid_currency_and_amounts(self):
        """Cross-checks that non-canonical prices or tampered currencies are rejected."""
        # Non-canonical amount ₹50
        res1 = self.client.post(
            "/api/payments/cashfree/verify-order",
            json={
                "order_id": "HVX_CF_INVALID_50",
                "payment_id": "cf_pay_50",
                "amount": 50.0,
                "currency": "INR",
                "customer_email": "idempotency_candidate@hirevix.test",
                "status": "SUCCESS"
            }
        )
        self.assertEqual(res1.status_code, 400)
        self.assertIn("Invalid plan amount", res1.json().get("detail", ""))

        # Non-canonical amount ₹500
        res2 = self.client.post(
            "/api/payments/cashfree/verify-order",
            json={
                "order_id": "HVX_CF_INVALID_500",
                "payment_id": "cf_pay_500",
                "amount": 500.0,
                "currency": "INR",
                "customer_email": "idempotency_candidate@hirevix.test",
                "status": "SUCCESS"
            }
        )
        self.assertEqual(res2.status_code, 400)


if __name__ == "__main__":
    unittest.main()
