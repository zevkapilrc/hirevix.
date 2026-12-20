"""
Hirevix Watermark Entitlement & Tamper-Resistance Test Suite
Verifies server-authoritative Free vs Pro watermark checks across:
- Guest / unauthenticated sessions (fail-closed to Free, watermark ON)
- Free authenticated users (even with spoofed headers/query params/payloads)
- Active Pro users (eligible for removal, default ON)
- Expired Pro subscriptions (automatically downgraded, watermark ON)
- Builder save endpoint refusing show_watermark=False for Free users
"""

import os
import sys
import time
from datetime import datetime, timedelta

import pytest
from fastapi.testclient import TestClient
from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker
from sqlalchemy.pool import StaticPool

sys.path.insert(0, os.path.abspath(os.path.join(os.path.dirname(__file__), "..")))

from app.config import get_settings
from app.core.admin_jwt import encode_jwt
from app.database import Base, get_db
from app.main import app
from app.models.payment import Subscription
from app.models.resume import Resume
from app.models.user import User


engine = create_engine(
    "sqlite:///:memory:",
    connect_args={"check_same_thread": False},
    poolclass=StaticPool,
)
TestingSessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)
Base.metadata.create_all(bind=engine)


@pytest.fixture()
def client():
    def override_get_db():
        db = TestingSessionLocal()
        try:
            yield db
        finally:
            db.close()

    prev_override = app.dependency_overrides.get(get_db)
    app.dependency_overrides[get_db] = override_get_db
    try:
        with TestClient(app) as tc:
            yield tc
    finally:
        if prev_override is not None:
            app.dependency_overrides[get_db] = prev_override
        else:
            app.dependency_overrides.pop(get_db, None)


def _make_user_token(user: User) -> str:
    secret = get_settings().jwt_secret
    return encode_jwt(
        {
            "sub": str(user.id),
            "email": user.email,
            "role": user.role,
            "exp": int(time.time()) + 3600,
        },
        secret,
    )


def _create_user(email: str) -> User:
    db = TestingSessionLocal()
    try:
        existing = db.query(User).filter_by(email=email).first()
        if existing:
            return existing
        user = User(
            name=email.split("@")[0].title(),
            email=email,
            hashed_password="hashed_test_password",
            is_verified=True,
            role="user",
        )
        db.add(user)
        db.commit()
        db.refresh(user)
        return user
    finally:
        db.close()


def test_guest_unauthenticated_fails_closed_with_hirevix_studio_watermark(client: TestClient):
    res = client.get("/api/v1/resume/watermark-entitlement")
    assert res.status_code == 200
    body = res.json()
    assert body["eligible_for_watermark_removal"] is False
    assert body["can_remove_watermark"] is False
    assert body["default_show_watermark"] is True
    assert body["plan_id"] == "FREE"
    assert body["subscription_state"] == "FREE"
    assert body["watermark_text"] == "Hirevix Studio"


def test_free_user_cannot_spoof_pro_entitlement_via_headers_or_query(client: TestClient):
    free_user = _create_user("free_candidate@example.com")
    token = _make_user_token(free_user)

    res = client.get(
        "/api/v1/resume/watermark-entitlement?is_pro=true&plan_id=PRO_99",
        headers={
            "Authorization": f"Bearer {token}",
            "X-User-Plan": "PRO_ACTIVE",
            "X-Is-Pro": "true",
        },
    )
    assert res.status_code == 200
    body = res.json()
    assert body["eligible_for_watermark_removal"] is False
    assert body["can_remove_watermark"] is False
    assert body["plan_id"] == "FREE"
    assert body["subscription_state"] == "FREE"
    assert body["watermark_text"] == "Hirevix Studio"


def test_active_pro_user_receives_removal_eligibility_with_default_on(client: TestClient):
    pro_user = _create_user("pro_candidate@example.com")
    db = TestingSessionLocal()
    try:
        sub = Subscription(
            sub_id="sub_test_pro_active_1",
            user_id=pro_user.id,
            plan_id="PRO_99",
            status="ACTIVE",
            started_at=datetime.utcnow() - timedelta(days=1),
            expires_at=datetime.utcnow() + timedelta(days=29),
        )
        db.add(sub)
        db.commit()
    finally:
        db.close()

    token = _make_user_token(pro_user)
    res = client.get(
        "/api/v1/resume/watermark-entitlement",
        headers={"Authorization": f"Bearer {token}"},
    )
    assert res.status_code == 200
    body = res.json()
    assert body["eligible_for_watermark_removal"] is True
    assert body["can_remove_watermark"] is True
    assert body["default_show_watermark"] is True
    assert body["plan_id"] == "PRO_99"
    assert body["subscription_state"] == "PRO_ACTIVE"
    assert body["watermark_text"] == "Hirevix Studio"


def test_expired_pro_user_loses_watermark_removal_eligibility(client: TestClient):
    exp_user = _create_user("expired_pro@example.com")
    db = TestingSessionLocal()
    try:
        sub = Subscription(
            sub_id="sub_test_pro_expired_1",
            user_id=exp_user.id,
            plan_id="PRO_99",
            status="ACTIVE",
            started_at=datetime.utcnow() - timedelta(days=40),
            expires_at=datetime.utcnow() - timedelta(days=2),
        )
        db.add(sub)
        db.commit()
    finally:
        db.close()

    token = _make_user_token(exp_user)
    res = client.get(
        "/api/v1/resume/watermark-entitlement",
        headers={"Authorization": f"Bearer {token}"},
    )
    assert res.status_code == 200
    body = res.json()
    assert body["eligible_for_watermark_removal"] is False
    assert body["subscription_state"] == "PRO_EXPIRED"
    assert body["watermark_text"] == "Hirevix Studio"


def test_builder_save_enforces_watermark_true_for_free_and_allows_off_for_pro(client: TestClient):
    free_user = _create_user("free_save_check@example.com")
    free_token = _make_user_token(free_user)

    res_free = client.post(
        "/api/v1/resume/builder/save",
        headers={"Authorization": f"Bearer {free_token}"},
        json={
            "title": "Free Resume",
            "template_id": "classic-ats",
            "show_watermark": False,
            "resume_data": {"personalInfo": {"fullName": "Free Candidate"}},
        },
    )
    assert res_free.status_code == 200
    free_resume_id = int(res_free.json()["resume_id"])

    db = TestingSessionLocal()
    try:
        rec = db.query(Resume).filter_by(id=free_resume_id).first()
        assert rec is not None
        assert rec.meta_data["showWatermark"] is True
    finally:
        db.close()

    pro_user = _create_user("pro_save_check@example.com")
    db = TestingSessionLocal()
    try:
        db.add(
            Subscription(
                sub_id="sub_test_pro_save_1",
                user_id=pro_user.id,
                plan_id="PRO_950",
                status="ACTIVE",
                started_at=datetime.utcnow() - timedelta(days=1),
                expires_at=datetime.utcnow() + timedelta(days=364),
            )
        )
        db.commit()
    finally:
        db.close()

    pro_token = _make_user_token(pro_user)
    res_pro = client.post(
        "/api/v1/resume/builder/save",
        headers={"Authorization": f"Bearer {pro_token}"},
        json={
            "title": "Pro Resume",
            "template_id": "classic-ats",
            "show_watermark": False,
            "resume_data": {"personalInfo": {"fullName": "Pro Candidate"}},
        },
    )
    assert res_pro.status_code == 200
    pro_resume_id = int(res_pro.json()["resume_id"])

    db = TestingSessionLocal()
    try:
        rec_pro = db.query(Resume).filter_by(id=pro_resume_id).first()
        assert rec_pro is not None
        assert rec_pro.meta_data["showWatermark"] is False
    finally:
        db.close()


def test_free_user_cannot_access_or_save_pro_background_via_api_manipulation(client: TestClient):
    free_user = _create_user("free_bg_probe@example.com")
    free_token = _make_user_token(free_user)

    # 1. Direct verification endpoint blocks Free users from unlocking Pro background
    res_verify_pro = client.get(
        "/api/v1/resume/background-access/verify?background_id=deep-emerald",
        headers={"Authorization": f"Bearer {free_token}", "X-Is-Pro": "true"},
    )
    assert res_verify_pro.status_code == 403
    assert res_verify_pro.json()["detail"]["error"] == "PRO_BACKGROUND_REQUIRED"

    # 2. Direct verify allows Free curated backgrounds
    res_verify_free = client.get(
        "/api/v1/resume/background-access/verify?background_id=soft-ivory",
        headers={"Authorization": f"Bearer {free_token}"},
    )
    assert res_verify_free.status_code == 200
    assert res_verify_free.json()["allowed"] is True

    # 3. Attempting to save a Pro background via /builder/save on Free plan is blocked (HTTP 403)
    res_save_pro_bg = client.post(
        "/api/v1/resume/builder/save",
        headers={"Authorization": f"Bearer {free_token}"},
        json={
            "title": "Tampered Pro BG Attempt",
            "template_id": "classic-ats",
            "background_pattern": "deep-emerald",
            "resume_data": {"personalInfo": {"fullName": "Free Candidate"}},
        },
    )
    assert res_save_pro_bg.status_code == 403


def test_active_pro_user_can_verify_and_save_pro_background(client: TestClient):
    pro_user = _create_user("pro_bg_user@example.com")
    db = TestingSessionLocal()
    try:
        db.add(
            Subscription(
                sub_id="sub_test_pro_bg_1",
                user_id=pro_user.id,
                plan_id="PRO_99",
                status="ACTIVE",
                started_at=datetime.utcnow() - timedelta(days=1),
                expires_at=datetime.utcnow() + timedelta(days=29),
            )
        )
        db.commit()
    finally:
        db.close()

    pro_token = _make_user_token(pro_user)
    res_verify = client.get(
        "/api/v1/resume/background-access/verify?background_id=deep-emerald",
        headers={"Authorization": f"Bearer {pro_token}"},
    )
    assert res_verify.status_code == 200
    assert res_verify.json()["allowed"] is True

    res_save = client.post(
        "/api/v1/resume/builder/save",
        headers={"Authorization": f"Bearer {pro_token}"},
        json={
            "title": "Pro BG Resume",
            "template_id": "classic-ats",
            "background_pattern": "deep-emerald",
            "resume_data": {"personalInfo": {"fullName": "Pro Candidate"}},
        },
    )
    assert res_save.status_code == 200

