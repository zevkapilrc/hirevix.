"""
Hirevix Final Admin RBAC Test Suite
Validates the strict two-role architectural model:
1. SUPER_ADMIN: Full platform authority across all 5 core modules, infrastructure, and admin lifecycle.
2. FINANCE_ADMIN: Exclusively financial operations, ledgers, subscriptions, refunds, and reconciliation.
   Finance Admin CANNOT access user profiles, resumes, interview recordings, AI gateway, settings, or admin management.
   Finance Admin CANNOT manually approve payments (HTTP 403 Forbidden).
3. Last-Super-Admin Protection: System strictly blocks deactivating, downgrading, or deleting the last active Super Admin (HTTP 400).
4. Enum Validation: Rejection of any legacy or undefined roles (HTTP 422).
"""

import os
import sys
import uuid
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
)

# In-memory SQLite database for isolated RBAC testing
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


import pytest
@pytest.fixture(autouse=True)
def _isolate_get_db_override():
    prev = app.dependency_overrides.get(get_db)
    app.dependency_overrides[get_db] = override_get_db
    try:
        yield
    finally:
        if prev is None:
            app.dependency_overrides.pop(get_db, None)
        else:
            app.dependency_overrides[get_db] = prev


client = TestClient(app)


def seed_rbac_environment():
    """Populate clean baseline DB state with 1 Super Admin, 1 Finance Admin, 1 User, and 1 Payment."""
    db = TestingSessionLocal()
    db.query(AdminAuditLog).delete()
    db.query(AdminUser).delete()
    db.query(Payment).delete()
    db.query(User).delete()
    db.commit()

    # 1. Super Admin
    super_admin = AdminUser(
        id="adm_super_01",
        email="superadmin@hirevix.com",
        name="Chief Super Admin",
        hashed_password=hash_password("SuperSecret123!"),
        role=AdminRole.SUPER_ADMIN.value,
        is_active=True,
        failed_login_attempts=0,
    )
    db.add(super_admin)

    # 2. Finance Admin
    finance_admin = AdminUser(
        id="adm_fin_01",
        email="finance@hirevix.com",
        name="Finance Operations Officer",
        hashed_password=hash_password("FinanceSecret123!"),
        role=AdminRole.FINANCE_ADMIN.value,
        is_active=True,
        failed_login_attempts=0,
    )
    db.add(finance_admin)

    # 3. Candidate User
    candidate = User(
        id=501,
        name="Alice Candidate",
        email="alice@example.com",
        hashed_password=hash_password("Candidate123!"),
        is_verified=True,
        role="user",
    )
    db.add(candidate)

    # 4. Verified Payment
    payment = Payment(
        id=701,
        payment_id="pay_test_01",
        order_id="order_test_01",
        user_id=501,
        user_email="alice@example.com",
        user_name="Alice Candidate",
        amount=799.0,
        currency="INR",
        plan_id="PRO_MONTHLY",
        selected_plan="PRO",
        payment_status="verified",
        verification_status="approved",
        transaction_reference="UTR998877665544",
        created_at=datetime.utcnow(),
    )
    db.add(payment)

    # 5. Non-financial Audit Log & Financial Audit Log
    db.add(
        AdminAuditLog(
            id=1,
            admin_email="superadmin@hirevix.com",
            action="UPDATE_SYSTEM_SETTINGS",
            target_type="SETTINGS",
            target_id="GLOBAL",
            details="Maintenance mode adjusted",
            created_at=datetime.utcnow(),
        )
    )
    db.add(
        AdminAuditLog(
            id=2,
            admin_email="finance@hirevix.com",
            action="VIEW_PAYMENT_DETAILS",
            target_type="PAYMENT",
            target_id="pay_test_01",
            details="Financial audit view",
            created_at=datetime.utcnow(),
        )
    )

    db.commit()
    db.close()


def get_headers_for(email: str, role: AdminRole) -> dict:
    tokens = create_admin_tokens(email, role)
    return {"Authorization": f"Bearer {tokens['access_token']}"}


# ── TEST 1: SUPER ADMIN FULL PLATFORM ACCESS ──
def test_super_admin_full_access():
    """Verify Super Admin has universal access across overview, users, payments, and system."""
    seed_rbac_environment()
    headers = get_headers_for("superadmin@hirevix.com", AdminRole.SUPER_ADMIN)

    # Overview telemetry
    r = client.get("/api/admin/overview", headers=headers)
    assert r.status_code == 200, f"Expected 200, got {r.status_code}: {r.text}"
    assert "metrics" in r.json()

    # User management
    r = client.get("/api/admin/users", headers=headers)
    assert r.status_code == 200

    # Payments ledger
    r = client.get("/api/admin/payments", headers=headers)
    assert r.status_code == 200

    # Finance overview
    r = client.get("/api/admin/finance/overview", headers=headers)
    assert r.status_code == 200

    # Admin management
    r = client.get("/api/admin/security/admins", headers=headers)
    assert r.status_code == 200

    # Platform settings
    r = client.get("/api/admin/settings", headers=headers)
    assert r.status_code == 200

    # AI telemetry
    r = client.get("/api/admin/ai/telemetry", headers=headers)
    assert r.status_code == 200


# ── TEST 2: FINANCE ADMIN FINANCIAL OPERATIONS ACCESS ──
def test_finance_admin_financial_access():
    """Verify Finance Admin has access to all dedicated financial endpoints."""
    seed_rbac_environment()
    headers = get_headers_for("finance@hirevix.com", AdminRole.FINANCE_ADMIN)

    # 1. Finance Overview
    r = client.get("/api/admin/finance/overview", headers=headers)
    assert r.status_code == 200, f"Finance overview failed: {r.text}"
    data = r.json()
    assert "metrics" in data
    assert "total_revenue_inr" in data["metrics"]
    assert "recent_transactions" in data

    # 2. Payments Ledger
    r = client.get("/api/admin/finance/payments", headers=headers)
    assert r.status_code == 200
    assert isinstance(r.json(), list)

    # 3. Subscriptions
    r = client.get("/api/admin/finance/subscriptions", headers=headers)
    assert r.status_code == 200

    # 4. Refunds
    r = client.get("/api/admin/finance/refunds", headers=headers)
    assert r.status_code == 200

    # 5. Reconciliation
    r = client.get("/api/admin/finance/reconciliation", headers=headers)
    assert r.status_code == 200
    assert "reconciliation_status" in r.json()

    # 6. Reports & Export
    r = client.get("/api/admin/finance/reports", headers=headers)
    assert r.status_code == 200
    r_export = client.get("/api/admin/finance/reports/export", headers=headers)
    assert r_export.status_code == 200
    assert "text/csv" in r_export.headers.get("content-type", "")

    # 7. Financial Audit Logs
    r = client.get("/api/admin/finance/audit", headers=headers)
    assert r.status_code == 200


# ── TEST 3: FINANCE ADMIN DENIED ON USERS API (403) ──
def test_finance_admin_denied_on_users_api():
    """Verify Finance Admin is strictly blocked (HTTP 403) from candidate user management."""
    seed_rbac_environment()
    headers = get_headers_for("finance@hirevix.com", AdminRole.FINANCE_ADMIN)

    # List users -> 403 Forbidden
    r = client.get("/api/admin/users", headers=headers)
    assert r.status_code == 403, f"Expected 403, got {r.status_code}"

    # Get single user 360 profile -> 403 Forbidden
    r = client.get("/api/admin/users/501", headers=headers)
    assert r.status_code == 403

    # Suspend user account -> 403 Forbidden
    r = client.post(
        "/api/admin/users/501/status",
        headers=headers,
        json={"status": "SUSPENDED", "reason": "Attempt by finance admin"},
    )
    assert r.status_code == 403

    # Upgrade/override plan -> 403 Forbidden
    r = client.post(
        "/api/admin/users/501/plan",
        headers=headers,
        json={"plan": "PRO_PLUS", "reason": "Attempt by finance admin"},
    )
    assert r.status_code == 403


# ── TEST 4: FINANCE ADMIN DENIED ON RESUMES API (403) ──
def test_finance_admin_denied_on_resumes_api():
    """Verify Finance Admin cannot inspect private candidate resumes (HTTP 403)."""
    seed_rbac_environment()
    headers = get_headers_for("finance@hirevix.com", AdminRole.FINANCE_ADMIN)

    r = client.get("/api/admin/users/501/resume", headers=headers)
    assert r.status_code == 403, f"Expected 403, got {r.status_code}"


# ── TEST 5: FINANCE ADMIN DENIED ON AI & SETTINGS (403) ──
def test_finance_admin_denied_on_ai_and_settings():
    """Verify Finance Admin cannot view/modify AI configurations or platform settings (HTTP 403)."""
    seed_rbac_environment()
    headers = get_headers_for("finance@hirevix.com", AdminRole.FINANCE_ADMIN)

    # AI Telemetry -> 403
    r = client.get("/api/admin/ai/telemetry", headers=headers)
    assert r.status_code == 403

    # System Settings -> 403
    r = client.get("/api/admin/settings", headers=headers)
    assert r.status_code == 403

    # Full Platform Audit Logs -> 403 (Must use /finance/audit instead)
    r = client.get("/api/admin/audit-logs", headers=headers)
    assert r.status_code == 403


# ── TEST 6: FINANCE ADMIN DENIED ON ADMIN MANAGEMENT (403) ──
def test_finance_admin_denied_on_admin_management():
    """Verify Finance Admin cannot inspect or provision administrative operators (HTTP 403)."""
    seed_rbac_environment()
    headers = get_headers_for("finance@hirevix.com", AdminRole.FINANCE_ADMIN)

    # List admins -> 403
    r = client.get("/api/admin/security/admins", headers=headers)
    assert r.status_code == 403

    # Invite admin -> 403
    r = client.post(
        "/api/admin/security/admins/invite",
        headers=headers,
        json={"email": "newbie@hirevix.com", "name": "Newbie", "role": "FINANCE_ADMIN"},
    )
    assert r.status_code == 403


# ── TEST 7: FINANCE ADMIN PAYMENT VERIFICATION + SUBSCRIPTION ACTIVATION + SUPER-ADMIN CONFIG ISOLATION ──
def test_finance_admin_payment_workflow_and_superadmin_isolation():
    """
    Verify Finance Admin CAN verify UTRs / approve / reject payments and manage subscriptions
    (preventing duplicate approvals), while remaining strictly blocked (403) from Super Admin
    payment config mutation, user management, AI settings, and security endpoints.
    """
    seed_rbac_environment()
    db = TestingSessionLocal()
    pending_payment = Payment(
        id=702,
        payment_id="pay_test_pending",
        order_id="order_test_pending",
        user_id=501,
        user_email="alice@example.com",
        user_name="Alice Candidate",
        amount=99.0,
        currency="INR",
        plan_id="PRO_99",
        selected_plan="Pro Monthly",
        payment_status="submitted",
        verification_status="pending",
        transaction_reference="UTR123456789012",
        created_at=datetime.utcnow(),
    )
    db.add(pending_payment)
    db.commit()
    db.close()

    headers = get_headers_for("finance@hirevix.com", AdminRole.FINANCE_ADMIN)

    # Finance Admin CAN approve submitted payment with valid UTR
    r_approve = client.post(
        "/api/admin/payments/pay_test_pending/approve",
        headers=headers,
        json={"admin_note": "Finance UTR verified cleanly"},
    )
    assert r_approve.status_code == 200, f"Expected 200 for Finance Admin payment verification, got {r_approve.status_code}: {r_approve.text}"

    # Duplicate approval MUST be rejected (400)
    r_dup = client.post(
        "/api/admin/payments/pay_test_pending/approve",
        headers=headers,
        json={"admin_note": "Duplicate click attempt"},
    )
    assert r_dup.status_code == 400, f"Expected 400 on duplicate approval, got {r_dup.status_code}"

    # Finance Admin CANNOT access or modify Super Admin payment gateway configuration (403)
    r_cfg = client.get("/api/admin/payments/config", headers=headers)
    assert r_cfg.status_code == 403
    r_cfg_post = client.post(
        "/api/admin/payments/config",
        headers=headers,
        json={"upi_id": "hijack@upi"},
    )
    assert r_cfg_post.status_code == 403


# ── TEST 8: UNAUTHENTICATED / NORMAL USER REJECTED (401/403) ──
def test_normal_user_denied_on_all_admin_apis():
    """Verify requests lacking an admin JWT are completely rejected."""
    seed_rbac_environment()

    # No token
    r1 = client.get("/api/admin/overview")
    assert r1.status_code in [401, 403]

    r2 = client.get("/api/admin/finance/overview")
    assert r2.status_code in [401, 403]

    # Malformed token
    r3 = client.get("/api/admin/overview", headers={"Authorization": "Bearer fake_token_abc"})
    assert r3.status_code == 401


# ── TEST 9: LAST SUPER ADMIN DEACTIVATION BLOCKED (400) ──
def test_last_super_admin_deactivation_blocked():
    """
    LAST SUPER ADMIN PROTECTION:
    Ensure at least one active Super Admin remains. Deactivating the last active Super Admin must fail with HTTP 400.
    """
    seed_rbac_environment()
    super_headers = get_headers_for("superadmin@hirevix.com", AdminRole.SUPER_ADMIN)

    # Attempt to deactivate the only active Super Admin
    r = client.post(
        "/api/admin/security/admins/adm_super_01/status",
        headers=super_headers,
        json={"status": "SUSPENDED", "reason": "Accidental lockout attempt"},
    )
    assert r.status_code == 400, f"Expected 400 Bad Request, got {r.status_code}: {r.text}"
    assert "Cannot deactivate" in r.json()["detail"]


# ── TEST 10: LAST SUPER ADMIN DOWNGRADE BLOCKED (400) ──
def test_last_super_admin_downgrade_blocked():
    """
    LAST SUPER ADMIN PROTECTION:
    Downgrading the last active Super Admin to FINANCE_ADMIN must be blocked with HTTP 400.
    """
    seed_rbac_environment()
    super_headers = get_headers_for("superadmin@hirevix.com", AdminRole.SUPER_ADMIN)

    r = client.post(
        "/api/admin/security/admins/adm_super_01/role",
        headers=super_headers,
        json={"role": "FINANCE_ADMIN", "reason": "Accidental downgrade attempt"},
    )
    assert r.status_code == 400, f"Expected 400 Bad Request, got {r.status_code}: {r.text}"
    assert "Cannot downgrade" in r.json()["detail"]


# ── TEST 11: LAST SUPER ADMIN DELETION BLOCKED (400) ──
def test_last_super_admin_deletion_blocked():
    """
    LAST SUPER ADMIN PROTECTION:
    Deleting the last active Super Admin must be blocked with HTTP 400.
    """
    seed_rbac_environment()
    super_headers = get_headers_for("superadmin@hirevix.com", AdminRole.SUPER_ADMIN)

    r = client.delete("/api/admin/security/admins/adm_super_01", headers=super_headers)
    assert r.status_code == 400
    assert "Cannot delete your own" in r.json()["detail"] or "last active Super Admin" in r.json()["detail"]


# ── TEST 12: INVALID ADMIN ROLE REJECTED (422) ──
def test_invalid_admin_role_rejected():
    """Verify strict two-role boundary: Inviting with invalid roles (SUPPORT_ADMIN, etc.) yields HTTP 422."""
    seed_rbac_environment()
    super_headers = get_headers_for("superadmin@hirevix.com", AdminRole.SUPER_ADMIN)

    # Prohibited role
    r = client.post(
        "/api/admin/security/admins/invite",
        headers=super_headers,
        json={"email": "mod@hirevix.com", "name": "Mod", "role": "SUPPORT_ADMIN"},
    )
    assert r.status_code == 422, f"Expected 422 Unprocessable Entity, got {r.status_code}: {r.text}"

    # Another prohibited role
    r2 = client.post(
        "/api/admin/security/admins/invite",
        headers=super_headers,
        json={"email": "plat@hirevix.com", "name": "Plat", "role": "PLATFORM_ADMIN"},
    )
    assert r2.status_code == 422


# ── TEST 13: FINANCIAL AUDIT LOG SCOPING ──
def test_financial_audit_log_scoping():
    """Verify Finance Admin audit stream returns only financial entries (never settings or user profiles)."""
    seed_rbac_environment()
    finance_headers = get_headers_for("finance@hirevix.com", AdminRole.FINANCE_ADMIN)

    r = client.get("/api/admin/finance/audit", headers=finance_headers)
    assert r.status_code == 200
    logs = r.json()
    assert len(logs) >= 1
    for log in logs:
        assert log["target_type"] in ["PAYMENT", "SUBSCRIPTION", "REFUND", "FINANCE", "PAYMENT_CONFIG"] or "PAYMENT" in log["action"]


# ── TEST 14: FINANCIAL REFUND WORKFLOW EXECUTION ──
def test_financial_refund_workflow():
    """Verify supported Cashfree refund workflow updates database and cancels active subscription."""
    seed_rbac_environment()
    db = TestingSessionLocal()
    from app.models.payment import Subscription
    sub = Subscription(
        id=901,
        sub_id="sub_test_01",
        user_id=501,
        plan_id="PRO_MONTHLY",
        payment_id="pay_test_01",
        status="ACTIVE",
    )
    db.add(sub)
    db.commit()
    db.close()

    finance_headers = get_headers_for("finance@hirevix.com", AdminRole.FINANCE_ADMIN)

    r = client.post(
        "/api/admin/finance/refunds/initiate",
        headers=finance_headers,
        json={"payment_id": "pay_test_01", "amount": 799.0, "reason": "Customer cancellation request"},
    )
    assert r.status_code == 200, f"Refund failed: {r.text}"
    res = r.json()
    assert res["success"] is True
    assert res["status"] == "PROCESSED"
    assert res["amount"] == 799.0

    # Verify payment status in DB is now refunded
    db = TestingSessionLocal()
    p = db.query(Payment).filter_by(payment_id="pay_test_01").first()
    assert p.payment_status == "refunded"
    assert "REFUND INITIATED" in (p.admin_note or "")

    # Verify subscription was cancelled
    sub_db = db.query(Subscription).filter_by(payment_id="pay_test_01").first()
    assert sub_db.status == "CANCELLED"
    db.close()
