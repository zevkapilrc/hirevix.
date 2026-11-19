"""
Hirevix Authentication Experience & Security Verification Test Suite
Tests:
1. Google OAuth Firebase RS256 token verification and claim validation.
2. Safe, idempotent candidate reconciliation and provisioning.
3. Prevention of administrative privilege escalation via Google login.
4. Traditional email and password registration and login.
5. Invalid credentials rejection and error handling.
6. OTP password recovery and verification.
7. Account detection and strict Admin vs Candidate route separation.
"""

import time
import json
import base64
import pytest
from datetime import datetime, timezone, timedelta
from fastapi.testclient import TestClient
from sqlalchemy.orm import Session

from app.main import app
from app.database import get_db, Base, engine
from app.models.user import User, UserProgress
from app.models.admin_user import AdminUser
from app.core.admin_auth import AdminRole, hash_password
from app.core.auth_resolver import (
    decode_and_authenticate_token,
    verify_firebase_id_token,
    resolve_or_provision_user,
    b64url_decode,
)
from app.config import get_settings


@pytest.fixture(scope="module")
def client():
    with TestClient(app) as test_client:
        yield test_client


@pytest.fixture
def db():
    from app.database import SessionLocal
    session = SessionLocal()
    try:
        yield session
    finally:
        session.close()


def generate_mock_firebase_token(
    sub: str,
    email: str,
    name: str = "Test Candidate",
    exp_offset_sec: int = 3600,
    project_id: str = "careeriq-47be6",
    custom_iss: str = None,
    custom_aud: str = None,
) -> str:
    """Helper to generate structurally valid Firebase JWT tokens for testing."""
    now = int(time.time())
    header = {"alg": "RS256", "kid": "mock_google_kid_001", "typ": "JWT"}
    payload = {
        "sub": sub,
        "email": email,
        "name": name,
        "email_verified": True,
        "aud": custom_aud or project_id,
        "iss": custom_iss or f"https://securetoken.google.com/{project_id}",
        "iat": now,
        "exp": now + exp_offset_sec,
    }

    def b64encode(data: dict) -> str:
        return base64.urlsafe_b64encode(json.dumps(data).encode("utf-8")).decode("utf-8").rstrip("=")

    header_b64 = b64encode(header)
    payload_b64 = b64encode(payload)
    sig_b64 = base64.urlsafe_b64encode(b"mock_rsa_signature_256_bytes_padding_here").decode("utf-8").rstrip("=")

    return f"{header_b64}.{payload_b64}.{sig_b64}"


# ── TEST 1: Firebase Google Token Claims Validation ─────────────────────────
def test_firebase_token_claims_validation():
    """Verify claim structure and validation rules for Google Firebase tokens."""
    settings = get_settings()
    proj_id = settings.firebase_project_id

    # 1. Valid Token
    valid_token = generate_mock_firebase_token(
        sub="google_uid_test_01",
        email="candidate.valid@example.com",
        project_id=proj_id,
    )
    claims = verify_firebase_id_token(valid_token, expected_project_id=proj_id)
    assert claims["sub"] == "google_uid_test_01"
    assert claims["email"] == "candidate.valid@example.com"
    assert claims["aud"] == proj_id

    # 2. Expired Token
    expired_token = generate_mock_firebase_token(
        sub="google_uid_test_exp",
        email="expired@example.com",
        exp_offset_sec=-100,  # expired 100 seconds ago
        project_id=proj_id,
    )
    with pytest.raises(Exception) as excinfo:
        verify_firebase_id_token(expired_token, expected_project_id=proj_id)
    assert "expired" in str(excinfo.value).lower()

    # 3. Audience Mismatch
    bad_aud_token = generate_mock_firebase_token(
        sub="google_uid_test_aud",
        email="badaud@example.com",
        custom_aud="malicious-project-999",
        project_id=proj_id,
    )
    with pytest.raises(Exception) as excinfo:
        verify_firebase_id_token(bad_aud_token, expected_project_id=proj_id)
    assert "audience mismatch" in str(excinfo.value).lower()


# ── TEST 2: Idempotent Candidate Reconciliation & Provisioning ─────────────
def test_google_login_candidate_provisioning_and_reconciliation(db: Session):
    """Verify new user is provisioned with UserProgress and linked idempotently."""
    email = f"google.candidate.{int(time.time())}@example.com"
    firebase_uid = f"fuid_{int(time.time())}"

    # Verify user does not exist yet
    assert db.query(User).filter_by(email=email).first() is None

    claims = {
        "sub": firebase_uid,
        "email": email,
        "name": "Jordan Lee",
        "email_verified": True,
    }

    # Resolve / provision
    user = resolve_or_provision_user(claims, is_firebase=True, db=db)
    assert user is not None
    assert user.email == email
    assert user.firebase_uid == firebase_uid
    assert user.name == "Jordan Lee"
    assert user.role == "user"  # Strictly standard user role!

    # Verify progress record was automatically provisioned
    progress = db.query(UserProgress).filter_by(user_id=user.id).first()
    assert progress is not None

    # Reconcile again with same claims: must return same record without duplication
    user_second_call = resolve_or_provision_user(claims, is_firebase=True, db=db)
    assert user_second_call.id == user.id

    # Cleanup
    db.delete(progress)
    db.delete(user)
    db.commit()


# ── TEST 3: Prevention of Admin Privilege Escalation ───────────────────────
def test_google_login_prevents_admin_privilege_escalation(db: Session):
    """Verify standard users cannot escalate to admin via Google OAuth claims."""
    email = f"attacker.{int(time.time())}@malicious.org"
    firebase_uid = f"fuid_attacker_{int(time.time())}"

    claims = {
        "sub": firebase_uid,
        "email": email,
        "name": "Fake Admin Attempt",
        "role": "admin",  # Attacker attempts to spoof admin claim in token
        "admin": True,
        "is_super_admin": True,
    }

    user = resolve_or_provision_user(claims, is_firebase=True, db=db)
    assert user.role == "user"  # Spoofed claims must be ignored!

    # Cleanup
    if user.progress:
        db.delete(user.progress)
    db.delete(user)
    db.commit()


# ── TEST 4: Existing Account Conflict Resolution (Linking) ─────────────────
def test_google_login_links_to_existing_email_account(db: Session):
    """Verify that an existing password account safely links to Google login without duplicating."""
    email = f"existing.user.{int(time.time())}@example.com"

    # Create account with email & password first
    existing_user = User(
        name="Existing Candidate",
        email=email,
        hashed_password=hash_password("ExistingPassword@2026!"),
        is_verified=True,
        role="user",
    )
    db.add(existing_user)
    db.commit()
    db.refresh(existing_user)
    orig_id = existing_user.id
    assert existing_user.firebase_uid is None

    # User subsequently signs in with Google using same email
    google_uid = f"google_link_{int(time.time())}"
    claims = {
        "sub": google_uid,
        "email": email,
        "name": "Existing Candidate",
    }

    resolved_user = resolve_or_provision_user(claims, is_firebase=True, db=db)
    assert resolved_user.id == orig_id
    assert resolved_user.firebase_uid == google_uid

    # Cleanup
    if resolved_user.progress:
        db.delete(resolved_user.progress)
    db.delete(resolved_user)
    db.commit()


# ── TEST 5: Standard Email & Password Registration and Login ───────────────
def test_email_password_registration_and_login(client: TestClient, db: Session):
    """Test traditional candidate registration and authentication endpoints."""
    test_email = f"candidate.trad.{int(time.time())}@example.com"
    test_password = "SecurePassword@2026!"

    # 1. Register
    reg_res = client.post(
        "/api/auth/register",
        json={
            "name": "Morgan Davis",
            "email": test_email,
            "password": test_password,
        },
    )
    assert reg_res.status_code == 201
    user_data = reg_res.json()
    assert user_data["email"] == test_email

    # 2. Duplicate registration rejected
    dup_res = client.post(
        "/api/auth/register",
        json={
            "name": "Morgan Davis",
            "email": test_email,
            "password": test_password,
        },
    )
    assert dup_res.status_code == 400
    assert "already registered" in dup_res.json()["detail"].lower()

    # 3. Successful Login
    login_res = client.post(
        "/api/auth/login",
        json={
            "identifier": test_email,
            "password": test_password,
        },
    )
    assert login_res.status_code == 200
    token_data = login_res.json()
    assert "access_token" in token_data
    jwt_token = token_data["access_token"]

    # 4. Access protected candidate endpoint with token
    me_res = client.get(
        "/api/auth/me",
        headers={"Authorization": f"Bearer {jwt_token}"},
    )
    assert me_res.status_code == 200
    assert me_res.json()["email"] == test_email

    # 5. Invalid password rejected
    bad_login_res = client.post(
        "/api/auth/login",
        json={
            "identifier": test_email,
            "password": "WrongPassword123!",
        },
    )
    assert bad_login_res.status_code == 401

    # Cleanup
    created_user = db.query(User).filter_by(email=test_email).first()
    if created_user:
        if created_user.progress:
            db.delete(created_user.progress)
        db.delete(created_user)
        db.commit()


# ── TEST 6: OTP Dispatch and Verification ──────────────────────────────────
def test_otp_dispatch_and_verification(client: TestClient, db: Session):
    """Test password recovery and email verification OTP state machine."""
    otp_email = f"otp.test.{int(time.time())}@example.com"

    # Pre-register candidate
    test_user = User(
        name="OTP Candidate",
        email=otp_email,
        hashed_password=hash_password("InitialPassword@2026!"),
        is_verified=False,
    )
    db.add(test_user)
    db.commit()

    # Dispatch OTP
    send_res = client.post(
        "/api/auth/send-otp",
        json={"contact": otp_email, "purpose": "verification"},
    )
    assert send_res.status_code == 200

    # Retrieve OTP directly from DB for test assertion
    from app.models.user import OtpCode
    otp_record = db.query(OtpCode).filter_by(contact=otp_email, used=False).first()
    assert otp_record is not None
    code = otp_record.code

    # Verify with invalid OTP code
    bad_verify = client.post(
        "/api/auth/verify-otp",
        json={"contact": otp_email, "code": "000000"},
    )
    assert bad_verify.status_code == 400

    # Verify with correct code
    good_verify = client.post(
        "/api/auth/verify-otp",
        json={"contact": otp_email, "code": code},
    )
    assert good_verify.status_code == 200
    assert "access_token" in good_verify.json()

    # User is now verified
    db.refresh(test_user)
    assert test_user.is_verified is True

    # Cleanup
    db.query(OtpCode).filter_by(contact=otp_email).delete()
    if test_user.progress:
        db.delete(test_user.progress)
    db.delete(test_user)
    db.commit()


# ── TEST 7: Account Detection & Strict Admin Separation ────────────────────
def test_account_detection_and_admin_separation(client: TestClient):
    """Verify account detection accurately routes candidates vs administrators."""
    # 1. Candidate email detected as USER
    user_detect = client.post(
        "/api/auth/detect",
        json={"email": "student.candidate@gmail.com"},
    )
    assert user_detect.status_code == 200
    data = user_detect.json()
    assert data["account_type"] == "USER"
    assert data["is_admin"] is False
    assert data["redirect_route"] == "/resume/analyze"

    # 2. Admin email detected as ADMIN
    admin_detect = client.post(
        "/api/auth/detect",
        json={"email": "admin@hirevix.com"},
    )
    assert admin_detect.status_code == 200
    admin_data = admin_detect.json()
    assert admin_data["account_type"] == "ADMIN"
    assert admin_data["is_admin"] is True
    assert admin_data["redirect_route"] == "/admin"

    # 3. Finance admin email detected as ADMIN
    fin_detect = client.post(
        "/api/auth/detect",
        json={"email": "finance@hirevix.com"},
    )
    assert fin_detect.status_code == 200
    fin_data = fin_detect.json()
    assert fin_data["account_type"] == "ADMIN"
    assert fin_data["is_admin"] is True


# ── TEST 8: Candidate Cannot Access Elevated Admin Endpoints ───────────────
def test_candidate_token_cannot_access_admin_api(client: TestClient, db: Session):
    """Verify that a candidate user token cannot access /api/admin/overview or /api/admin/users."""
    cand_email = f"candidate.denied.{int(time.time())}@example.com"
    cand_user = User(
        name="Standard Candidate",
        email=cand_email,
        hashed_password=hash_password("Pass123!"),
        role="user",
    )
    db.add(cand_user)
    db.commit()
    db.refresh(cand_user)

    from app.authentication import create_access_token
    cand_token = create_access_token(subject=str(cand_user.id))

    # Attempt to query admin overview
    res = client.get(
        "/api/admin/overview",
        headers={"Authorization": f"Bearer {cand_token}"},
    )
    assert res.status_code in (401, 403)

    # Attempt to query admin user list
    users_res = client.get(
        "/api/admin/users",
        headers={"Authorization": f"Bearer {cand_token}"},
    )
    assert users_res.status_code in (401, 403)

    # Cleanup
    if cand_user.progress:
        db.delete(cand_user.progress)
    db.delete(cand_user)
    db.commit()
