"""
Comprehensive Verification Suite for Hirevix Centralized Resend Email Infrastructure.
Covers branded templates, XSS/CRLF sanitization, idempotency, retries, suppression/unsubscribe,
Svix HMAC webhook verification & replay protection, auth/payment/contact/resume/admin flows,
and safe Resend sandbox dispatch verification (`delivered@resend.dev`).
"""

import base64
import hashlib
import hmac
import json
import os
import sys
import time
import uuid
from types import SimpleNamespace
from unittest.mock import MagicMock, patch

import pytest
from fastapi.testclient import TestClient
from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker
from sqlalchemy.pool import StaticPool

BACKEND_DIR = os.path.abspath(os.path.join(os.path.dirname(__file__), ".."))
if BACKEND_DIR not in sys.path:
    sys.path.insert(0, BACKEND_DIR)

from app.database import Base, get_db  # noqa: E402
from app.main import app  # noqa: E402
from app.models.email_log import EmailLog, EmailSuppression, EmailWebhookEvent  # noqa: E402
from app.models.payment import Payment, PaymentConfig  # noqa: E402
from app.models.resume import Resume  # noqa: E402
from app.models.user import User  # noqa: E402
from app.authentication import create_access_token  # noqa: E402
from app.config import get_settings  # noqa: E402
from app.core.admin_auth import AdminRole  # noqa: E402
from app.core.admin_jwt import encode_jwt  # noqa: E402
from app.models.admin_user import AdminUser  # noqa: E402
from app.services.email_service import (  # noqa: E402
    EmailService,
    generate_unsubscribe_token,
    sanitize_header_value,
    verify_resend_webhook_signature,
    verify_unsubscribe_token,
)
from app.services.email_templates import render_email_template  # noqa: E402
from app.services.payment_service import PaymentService  # noqa: E402


TEST_ENGINE = create_engine(
    "sqlite:///:memory:",
    connect_args={"check_same_thread": False},
    poolclass=StaticPool,
)
TestingSessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=TEST_ENGINE)


@pytest.fixture(autouse=True)
def setup_db():
    Base.metadata.create_all(bind=TEST_ENGINE)

    def override_get_db():
        db = TestingSessionLocal()
        try:
            yield db
        finally:
            db.close()

    app.dependency_overrides[get_db] = override_get_db
    yield
    app.dependency_overrides.clear()
    Base.metadata.drop_all(bind=TEST_ENGINE)


def _make_svix_signature(secret: str, svix_id: str, ts: str, body: bytes) -> str:
    raw_secret = secret[6:] if secret.startswith("whsec_") else secret
    secret_bytes = base64.b64decode(raw_secret)
    signed = f"{svix_id}.{ts}.".encode("utf-8") + body
    sig = base64.b64encode(hmac.new(secret_bytes, signed, hashlib.sha256).digest()).decode("ascii")
    return f"v1,{sig}"


def test_templates_render_brand_escape_xss_and_plain_text():
    for tpl in (
        "welcome",
        "verification",
        "password_reset",
        "password_reset_confirmed",
        "payment_received",
        "payment_approved",
        "payment_rejected",
        "payment_action_required",
        "subscription_expiry_reminder",
        "resume_delivery",
        "support_confirmation",
        "admin_pending_payment",
        "admin_support_alert",
        "admin_system_alert",
        "career_update",
    ):
        rendered = render_email_template(
            tpl,
            {
                "name": '<script>alert("xss")</script>Kapil',
                "code": "123456",
                "order_id": "ORD-2026-001",
                "utr": "412345678901",
                "plan": "Hirevix Pro",
                "amount": "99",
                "reason": '<img src=x onerror=alert(1)>UTR mismatch',
                "reference_id": "HVX-CT-001",
                "subject_line": "Billing Help",
                "message": "Please check <script>bad</script>",
                "unsubscribe_url": "https://hirevix.com/api/v1/email/unsubscribe?token=abc",
            },
        )
        assert "#174C3C" in rendered.html
        assert "<script>" not in rendered.html
        assert "&lt;script&gt;" in rendered.html or tpl in ("password_reset", "subscription_expiry_reminder", "payment_action_required", "admin_pending_payment", "admin_support_alert", "admin_system_alert")
        assert len(rendered.text.strip()) > 20
        if tpl == "payment_received":
            assert "PENDING_VERIFICATION" in rendered.html
            assert "does not activate Pro immediately" in rendered.text


def test_header_injection_sanitized():
    dirty = "Important Notice\r\nBcc: attacker@evil.com\n\x00Extra"
    clean = sanitize_header_value(dirty)
    assert "\r" not in clean
    assert "\n" not in clean
    assert "\x00" not in clean


def test_idempotency_retry_and_suppression_separation(monkeypatch):
    monkeypatch.setenv("RESEND_API_KEY", "re_test_dummy_key_for_unit_tests")
    db = TestingSessionLocal()
    call_count = {"n": 0}

    class MockClient:
        def __init__(self, *args, **kwargs):
            pass

        def __enter__(self):
            return self

        def __exit__(self, *args):
            return False

        def post(self, url, json=None, headers=None):
            call_count["n"] += 1
            if call_count["n"] == 1:
                return SimpleNamespace(status_code=503, content=b'{"message":"temporary"}', json=lambda: {"message": "temporary"}, text="temporary")
            return SimpleNamespace(
                status_code=200,
                content=b'{"id":"re_msg_retry_ok"}',
                json=lambda: {"id": "re_msg_retry_ok"},
                text='{"id":"re_msg_retry_ok"}',
            )

    with patch("app.services.email_service.httpx.Client", MockClient), patch("app.services.email_service.time.sleep", return_value=None):
        res1 = EmailService.send_template_email(
            db,
            to_email="candidate@example.com",
            template_name="welcome",
            context={"name": "Candidate"},
            email_type="WELCOME",
            category="AUTH",
            idempotency_key="welcome:user_99",
        )
        assert res1["success"] is True
        assert res1["provider_message_id"] == "re_msg_retry_ok"
        assert call_count["n"] == 2  # 1 retry after 503

        # Duplicate send with same idempotency_key must NOT call Resend again
        res2 = EmailService.send_template_email(
            db,
            to_email="candidate@example.com",
            template_name="welcome",
            context={"name": "Candidate"},
            email_type="WELCOME",
            category="AUTH",
            idempotency_key="welcome:user_99",
        )
        assert res2["success"] is True
        assert res2.get("deduplicated") is True
        assert call_count["n"] == 2

        # Marketing unsubscribe blocks marketing email but NEVER blocks transactional payment email
        db.add(EmailSuppression(email="candidate@example.com", marketing_unsubscribed=True))
        db.commit()

        mkt_res = EmailService.send_template_email(
            db,
            to_email="candidate@example.com",
            template_name="career_update",
            context={"title": "Weekly Jobs Digest", "message": "5 new matches"},
            email_type="JOB_DIGEST",
            category="MARKETING",
            is_marketing=True,
        )
        assert mkt_res["success"] is False
        assert mkt_res["status"] == "SUPPRESSED"

        tx_res = EmailService.send_template_email(
            db,
            to_email="candidate@example.com",
            template_name="payment_approved",
            context={"plan": "Hirevix Pro", "order_id": "ORD-1"},
            email_type="PAYMENT_APPROVED",
            category="PAYMENT",
        )
        assert tx_res["success"] is True
        assert tx_res["status"] == "SENT"

    db.close()


def test_webhook_signature_validation_delivery_bounce_and_idempotent_replay(monkeypatch):
    secret_raw = base64.b64encode(b"supersecretwebhookkey32bytes!!").decode("ascii")
    webhook_secret = f"whsec_{secret_raw}"
    monkeypatch.setenv("RESEND_WEBHOOK_SECRET", webhook_secret)

    db = TestingSessionLocal()
    db.add(
        EmailLog(
            id="eml_wh_1",
            email_type="WELCOME",
            category="AUTH",
            recipient_email="bounce_test@example.com",
            subject="Welcome",
            status="SENT",
            provider_message_id="re_msg_wh_123",
        )
    )
    db.commit()
    db.close()

    client = TestClient(app)

    # 1. Invalid signature must be rejected 401
    bad_resp = client.post(
        "/api/v1/email/webhooks/resend",
        json={"type": "email.delivered", "data": {"email_id": "re_msg_wh_123"}},
        headers={"svix-id": "msg_bad", "svix-timestamp": str(int(time.time())), "svix-signature": "v1,invalidsig"},
    )
    assert bad_resp.status_code == 401

    # 2. Valid signature updates EmailLog to DELIVERED and deduplicates replay
    payload = {"type": "email.delivered", "data": {"email_id": "re_msg_wh_123", "to": ["bounce_test@example.com"]}}
    raw_bytes = json.dumps(payload).encode("utf-8")
    ts = str(int(time.time()))
    svix_id = f"msg_{uuid.uuid4().hex[:8]}"
    sig = _make_svix_signature(webhook_secret, svix_id, ts, raw_bytes)

    ok_resp = client.post(
        "/api/v1/email/webhooks/resend",
        content=raw_bytes,
        headers={"content-type": "application/json", "svix-id": svix_id, "svix-timestamp": ts, "svix-signature": sig},
    )
    assert ok_resp.status_code == 200
    assert ok_resp.json()["updated_log"] is True

    replay_resp = client.post(
        "/api/v1/email/webhooks/resend",
        content=raw_bytes,
        headers={"content-type": "application/json", "svix-id": svix_id, "svix-timestamp": ts, "svix-signature": sig},
    )
    assert replay_resp.status_code == 200
    assert replay_resp.json()["idempotent"] is True

    # 3. Bounce event suppresses recipient automatically
    bounce_payload = {"type": "email.bounced", "data": {"email_id": "re_msg_wh_123", "to": ["bounce_test@example.com"]}}
    bounce_bytes = json.dumps(bounce_payload).encode("utf-8")
    svix_id_2 = f"msg_{uuid.uuid4().hex[:8]}"
    sig_2 = _make_svix_signature(webhook_secret, svix_id_2, ts, bounce_bytes)
    bounce_resp = client.post(
        "/api/v1/email/webhooks/resend",
        content=bounce_bytes,
        headers={"content-type": "application/json", "svix-id": svix_id_2, "svix-timestamp": ts, "svix-signature": sig_2},
    )
    assert bounce_resp.status_code == 200

    db = TestingSessionLocal()
    log = db.query(EmailLog).filter_by(id="eml_wh_1").first()
    supp = db.query(EmailSuppression).filter_by(email="bounce_test@example.com").first()
    assert log.status == "BOUNCED"
    assert supp is not None and supp.hard_bounced is True
    db.close()


def test_signed_unsubscribe_anti_enumeration_resume_ownership_and_admin_logs():
    client = TestClient(app)

    # Signed unsubscribe round-trip
    tok = generate_unsubscribe_token("optout_user@example.com")
    assert verify_unsubscribe_token(tok) == "optout_user@example.com"
    assert client.get("/api/v1/email/unsubscribe?token=tamperedtokenvalue").status_code == 400
    ok_unsub = client.get(f"/api/v1/email/unsubscribe?token={tok}")
    assert ok_unsub.status_code == 200
    assert "optout_user@example.com" in ok_unsub.text

    # Anti-enumeration password reset notice returns same response for existing & non-existing emails
    r_missing = client.post("/api/v1/email/auth/password-reset-notice", json={"email": "doesnotexist@example.com"})
    assert r_missing.status_code == 200
    assert r_missing.json()["success"] is True

    # Setup 2 users & a resume belonging to user_b to test ownership isolation
    db = TestingSessionLocal()
    u_a = User(name="Alice", email="alice@example.com", hashed_password="x")
    u_b = User(name="Bob", email="bob@example.com", hashed_password="x")
    db.add_all([u_a, u_b])
    db.commit()
    db.refresh(u_a)
    db.refresh(u_b)
    bob_resume = Resume(
        user_id=u_b.id,
        filename="bob_resume.pdf",
        original_filename="bob_resume.pdf",
        file_hash="abc123",
        file_size=1024,
        file_type="pdf",
    )
    db.add(bob_resume)
    db.add(
        EmailLog(
            id="eml_adm_check",
            email_type="PAYMENT_RECEIVED",
            category="PAYMENT",
            recipient_email="alice@example.com",
            subject="Payment Submission Received",
            status="SENT",
            provider_message_id="re_msg_999",
        )
    )
    db.add_all([
        AdminUser(
            id="adm_super_01",
            email="zevkapilrc@gmail.com",
            name="Super Admin",
            role=AdminRole.SUPER_ADMIN.value,
            hashed_password="x",
            is_active=True,
        ),
        AdminUser(
            id="adm_fin_02",
            email="sarikakrishnan08@gmail.com",
            name="Finance Admin",
            role=AdminRole.FINANCE_ADMIN.value,
            hashed_password="x",
            is_active=True,
        ),
    ])
    db.commit()
    db.refresh(bob_resume)
    bob_res_id = str(bob_resume.id)
    alice_id = u_a.id
    db.close()

    alice_token = create_access_token(subject=str(alice_id))
    forbidden_res = client.post(
        "/api/v1/email/send-resume",
        json={"resume_id": bob_res_id, "document_title": "Steal"},
        headers={"Authorization": f"Bearer {alice_token}"},
    )
    assert forbidden_res.status_code == 403

    # Admin email logs requires Super Admin (rejects unauth & Finance Admin)
    assert client.get("/api/v1/admin/email-logs").status_code in (401, 403)
    secret = get_settings().jwt_secret
    fin_token = encode_jwt({"sub": "adm_fin_02", "email": "sarikakrishnan08@gmail.com", "role": AdminRole.FINANCE_ADMIN.value, "type": "admin_access"}, secret)
    assert client.get("/api/v1/admin/email-logs", headers={"Authorization": f"Bearer {fin_token}"}).status_code == 403

    super_token = encode_jwt({"sub": "adm_super_01", "email": "zevkapilrc@gmail.com", "role": AdminRole.SUPER_ADMIN.value, "type": "admin_access"}, secret)
    admin_res = client.get("/api/v1/admin/email-logs", headers={"Authorization": f"Bearer {super_token}"})
    assert admin_res.status_code == 200
    body = admin_res.json()
    assert len(body["logs"]) >= 1
    assert "api_key" not in json.dumps(body).lower()
    assert "re_eh9j" not in json.dumps(body)


def test_payment_email_triggers_and_safe_state_machine():
    db = TestingSessionLocal()
    payer = User(name="Payer", email="payer@example.com", hashed_password="x")
    db.add(payer)
    db.commit()
    db.refresh(payer)

    db.add(PaymentConfig(key="default", payee_name="HIREVIX", upi_id="hirevix@ybl", currency="INR", is_active=True))
    pay = Payment(
        payment_id="HVX-TEST-01",
        order_id="ORD-TEST-01",
        user_id=payer.id,
        user_name="Payer",
        user_email=payer.email,
        plan_id="PRO_99",
        selected_plan="Hirevix Pro",
        amount=99.0,
        currency="INR",
        upi_id="hirevix@ybl",
        transaction_reference="123456789012",
        payment_status="submitted",
        verification_status="pending",
    )
    db.add(pay)
    db.commit()

    calls = []
    with patch("app.services.email_service.EmailService.send_template_email_async", side_effect=lambda **kw: calls.append(kw)):
        approved = PaymentService.verify_and_approve_payment(db, "HVX-TEST-01", "sarikakrishnan08@gmail.com", "Matched UTR")
        assert approved["success"] is True
        assert any(c["template_name"] == "payment_approved" and c["to_email"] == "payer@example.com" for c in calls)

        pay2 = Payment(
            payment_id="HVX-TEST-02",
            order_id="ORD-TEST-02",
            user_id=payer.id,
            user_name="Payer",
            user_email=payer.email,
            plan_id="PRO_99",
            selected_plan="Hirevix Pro",
            amount=99.0,
            currency="INR",
            upi_id="hirevix@ybl",
            transaction_reference="998877665544",
            payment_status="submitted",
            verification_status="pending",
        )
        db.add(pay2)
        db.commit()

        rejected = PaymentService.reject_payment(db, "HVX-TEST-02", "sarikakrishnan08@gmail.com", "UTR not visible in statement")
        assert rejected["success"] is True
        assert any(
            c["template_name"] == "payment_rejected"
            and c["context"]["reason"] == "UTR not visible in statement"
            for c in calls
        )
    db.close()


def test_live_resend_sandbox_delivery():
    """
    Executes a genuine Resend API test using Resend's official sink address (`delivered@resend.dev`)
    if RESEND_API_KEY is present in backend or frontend/.env.local. Never sends to real users.
    """
    from dotenv import load_dotenv
    load_dotenv(os.path.join(BACKEND_DIR, ".env"))
    load_dotenv(os.path.join(BACKEND_DIR, "..", "frontend", ".env.local"))
    api_key = os.getenv("RESEND_API_KEY", "").strip()
    if not api_key:
        pytest.skip("RESEND_API_KEY not configured for live sandbox test")

    db = TestingSessionLocal()
    res = EmailService.send_template_email(
        db,
        to_email="delivered@resend.dev",
        template_name="welcome",
        context={"name": "Hirevix Sandbox QA"},
        email_type="WELCOME_SANDBOX_QA",
        category="AUTH",
    )
    assert res["success"] is True
    assert res["status"] == "SENT"
    assert res.get("provider_message_id")
    row = db.query(EmailLog).filter_by(id=res["log_id"]).first()
    assert row is not None and row.provider_message_id == res["provider_message_id"]
    db.close()
