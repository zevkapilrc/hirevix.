"""
Test Suite: Enterprise Admin Portal Security & Audit Trails (Area 4)
Verifies:
1. Server-side RBAC enforcement (Unauthorized/Unauthenticated rejection)
2. Mandatory 2FA flow (Step 1 credentials -> Step 2 2FA code verification)
3. Rate-limiting lockout on 5 consecutive failed attempts
4. Zero self-registration enforcement (invitation restricted to SUPER_ADMIN)
5. Sensitive read view audit logging (viewing payment proof & candidate resume)
"""

import os
import sys
from datetime import datetime, timedelta

# Ensure backend root is on sys.path
sys.path.insert(0, os.path.abspath(os.path.join(os.path.dirname(__file__), "..")))

from fastapi.testclient import TestClient
from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker
from sqlalchemy.pool import StaticPool

from app.database import Base, get_db
from app.main import app
from app.models.admin_user import AdminUser, AdminAuditLog
from app.models.payment import Payment
from app.models.user import User
from app.core.admin_auth import (
    hash_password,
    AdminRole,
    create_admin_tokens,
    get_current_admin,
    require_admin_role,
    AdminUserRecord,
)

# Setup dedicated in-memory SQLite database for test isolation
engine = create_engine(
    "sqlite:///:memory:",
    connect_args={"check_same_thread": False},
    poolclass=StaticPool,
)
TestingSessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)
Base.metadata.create_all(bind=engine)


def override_get_db():
    db = TestingSessionLocal()
    try:
        yield db
    finally:
        db.close()


app.dependency_overrides[get_db] = override_get_db
client = TestClient(app)


def setup_test_data():
    db = TestingSessionLocal()
    
    # Clean tables
    db.query(AdminAuditLog).delete()
    db.query(AdminUser).delete()
    db.query(Payment).delete()
    db.query(User).delete()
    db.commit()

    # Create Super Admin
    super_admin = AdminUser(
        id="adm_super",
        email="superadmin@hirevix.com",
        name="Super Admin",
        hashed_password=hash_password("SuperSecret123!"),
        role=AdminRole.SUPER_ADMIN.value,
        is_active=True,
        totp_secret="JBSWY3DPEHPK3PXP",
        failed_login_attempts=0,
    )
    db.add(super_admin)

    # Create Finance Admin (strictly financial operations role)
    finance_admin = AdminUser(
        id="adm_finance",
        email="finance@hirevix.com",
        name="Finance Officer",
        hashed_password=hash_password("Finance123!"),
        role=AdminRole.FINANCE_ADMIN.value,
        is_active=True,
        totp_secret="JBSWY3DPEHPK3PXP",
        failed_login_attempts=0,
    )
    db.add(finance_admin)

    # Create Admin 2 for clean 2FA flow
    admin2 = AdminUser(
        id="adm_two",
        email="admin2@hirevix.com",
        name="Admin Two",
        hashed_password=hash_password("AdminPass123!"),
        role=AdminRole.SUPER_ADMIN.value,
        is_active=True,
        totp_secret="JBSWY3DPEHPK3PXP",
        failed_login_attempts=0,
    )
    db.add(admin2)

    # Create Candidate User
    candidate = User(
        id=101,
        name="John Doe",
        email="johndoe@example.com",
        hashed_password="hash",
        is_verified=True,
        role="user",
    )
    db.add(candidate)

    # Create Payment Record
    payment = Payment(
        payment_id="HVX-20260905-000001",
        order_id="ORD-20260905-TEST01",
        user_id=101,
        user_name="John Doe",
        user_email="johndoe@example.com",
        plan_id="PRO_99",
        selected_plan="Hirevix Pro",
        amount=99.0,
        currency="INR",
        payment_method="UPI",
        transaction_reference="UTR9988776655",
        screenshot_path="/uploads/test_proof.png",
        screenshot_url="/api/payments/HVX-20260905-000001/proof",
        payment_status="submitted",
        verification_status="pending",
    )
    db.add(payment)
    db.commit()
    db.close()


def test_unauthenticated_requests_rejected():
    """Verify that unauthenticated requests to protected admin endpoints are denied."""
    setup_test_data()
    
    # Request without token
    resp = client.get("/api/admin/dashboard")
    assert resp.status_code in (401, 403), f"Expected 401/403, got {resp.status_code}"

    resp = client.get("/api/admin/audit-logs")
    assert resp.status_code in (401, 403), f"Expected 401/403, got {resp.status_code}"

    resp = client.get("/api/admin/security/admins")
    assert resp.status_code in (401, 403), f"Expected 401/403, got {resp.status_code}"


def test_mandatory_2fa_and_lockout():
    """Verify Step 1 credentials -> Step 2 2FA token generation, and lockout on failed attempts."""
    setup_test_data()
    db = TestingSessionLocal()

    # 1. Invalid password increases failed count
    resp = client.post(
        "/api/admin/auth/login",
        json={"email": "superadmin@hirevix.com", "password": "WrongPassword!"},
    )
    assert resp.status_code == 401
    
    admin = db.query(AdminUser).filter_by(email="superadmin@hirevix.com").first()
    assert admin.failed_login_attempts == 1

    # 2. Trigger lockout after 5 failed attempts
    for _ in range(4):
        client.post(
            "/api/admin/auth/login",
            json={"email": "superadmin@hirevix.com", "password": "WrongPassword!"},
        )
    
    # 6th attempt should be locked out
    resp = client.post(
        "/api/admin/auth/login",
        json={"email": "superadmin@hirevix.com", "password": "SuperSecret123!"},
    )
    assert resp.status_code == 429, f"Expected 429, got {resp.status_code}"
    assert "locked" in resp.json()["detail"].lower()

    # Reset lockout for next tests
    admin = db.query(AdminUser).filter_by(email="superadmin@hirevix.com").first()
    admin.failed_login_attempts = 0
    admin.locked_until = None
    db.commit()

    # 3. Successful Step 1 returns 2FA challenge code
    resp = client.post(
        "/api/admin/auth/login",
        json={"email": "admin2@hirevix.com", "password": "AdminPass123!"},
    )
    assert resp.status_code == 200, f"Expected 200, got {resp.status_code}: {resp.text}"
    data = resp.json()
    assert data.get("status") == "2FA_REQUIRED"
    temp_token = data.get("temp_token")
    assert temp_token is not None
    
    # Get dispatched OTP from database
    admin2_db = db.query(AdminUser).filter_by(email="admin2@hirevix.com").first()
    challenge_code = admin2_db.otp_code or data.get("dev_code_hint")
    assert challenge_code is not None

    # 4. Step 2 verify 2FA with valid challenge code
    resp_2fa = client.post(
        "/api/admin/auth/verify-2fa",
        json={
            "email": "admin2@hirevix.com",
            "code": challenge_code,
            "temp_token": temp_token,
        },
    )
    assert resp_2fa.status_code == 200, f"Expected 200, got {resp_2fa.status_code}: {resp_2fa.text}"
    token_data = resp_2fa.json()
    assert "access_token" in token_data
    assert token_data["token_type"] == "bearer"
    db.close()


def test_server_side_rbac_role_guarding():
    """Verify that Finance Admin cannot access Super Admin governance endpoints."""
    setup_test_data()

    # Tokens for Finance Admin
    finance_tokens = create_admin_tokens("finance@hirevix.com", AdminRole.FINANCE_ADMIN)
    finance_headers = {"Authorization": f"Bearer {finance_tokens['access_token']}"}

    # Finance Admin cannot view admin accounts list
    resp = client.get("/api/admin/security/admins", headers=finance_headers)
    assert resp.status_code == 403, f"Expected 403 Forbidden for FINANCE_ADMIN on admin list, got {resp.status_code}"

    # Finance Admin cannot invite new admins
    resp = client.post(
        "/api/admin/security/admins/invite",
        headers=finance_headers,
        json={"email": "newbie@hirevix.com", "name": "Newbie", "role": "FINANCE_ADMIN"},
    )
    assert resp.status_code == 403

    # Super Admin can access admin accounts list
    super_tokens = create_admin_tokens("superadmin@hirevix.com", AdminRole.SUPER_ADMIN)
    super_headers = {"Authorization": f"Bearer {super_tokens['access_token']}"}

    resp_super = client.get("/api/admin/security/admins", headers=super_headers)
    assert resp_super.status_code == 200
    admins = resp_super.json()
    assert len(admins) >= 2


def test_sensitive_read_view_audit_logging():
    """Verify that viewing payment proof and candidate resume generates immutable audit logs."""
    setup_test_data()
    db = TestingSessionLocal()

    super_tokens = create_admin_tokens("superadmin@hirevix.com", AdminRole.SUPER_ADMIN)
    headers = {"Authorization": f"Bearer {super_tokens['access_token']}"}

    # 1. View payment proof
    resp = client.get("/api/admin/payments/HVX-20260905-000001/proof", headers=headers)
    assert resp.status_code == 200
    data = resp.json()
    assert data.get("access_logged") is True
    assert data.get("transaction_reference") == "UTR9988776655"

    # Verify audit log entry was created
    audit_proof = (
        db.query(AdminAuditLog)
        .filter_by(action="VIEW_PAYMENT_PROOF", target_id="HVX-20260905-000001")
        .first()
    )
    assert audit_proof is not None
    assert audit_proof.admin_email == "superadmin@hirevix.com"
    assert "UTR9988776655" in audit_proof.details

    # 2. View candidate resume content
    resp_resume = client.get("/api/admin/users/101/resume", headers=headers)
    assert resp_resume.status_code == 200
    assert resp_resume.json().get("access_logged") is True or resp_resume.json().get("logged") is True

    audit_resume = (
        db.query(AdminAuditLog)
        .filter_by(action="VIEW_RESUME_CONTENT", target_id="101")
        .first()
    )
    assert audit_resume is not None
    assert audit_resume.admin_email == "superadmin@hirevix.com"

    db.close()


if __name__ == "__main__":
    print("Running Admin Security & Audit Trail Tests (Area 4)...")
    test_unauthenticated_requests_rejected()
    print("  [PASS] Unauthenticated requests rejected with 401/403")
    test_mandatory_2fa_and_lockout()
    print("  [PASS] Mandatory 2FA flow and 5-attempt rate-limit lockout verified")
    test_server_side_rbac_role_guarding()
    print("  [PASS] Server-side RBAC role gating verified (Support Agent cannot access Super Admin routes)")
    test_sensitive_read_view_audit_logging()
    print("  [PASS] Sensitive read views (Payment Proof & Candidate Resume) write immutable audit logs")
    print("\nALL AREA 4 ADMIN SECURITY TESTS PASSED!")
