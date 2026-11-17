"""
Test Suite: Enterprise Entitlements & Subscription Gating (Area 5)
Verifies:
1. The 5 Subscription States:
   - FREE
   - PAYMENT_PENDING
   - PRO_ACTIVE
   - PAYMENT_FAILED
   - PRO_EXPIRED
2. Resume Analyzer Throttling (3/day for Free; unlimited for Pro)
3. Interview Arena Throttling (1 mock/day for Free; unlimited for Pro)
4. Job Match Gating (Top 5 for Free; full depth for Pro)
5. Server-side Enforcement: Client claims / headers cannot spoof Pro status
"""

import os
import sys
import io
from datetime import datetime, timedelta

# Ensure backend root is on sys.path
sys.path.insert(0, os.path.abspath(os.path.join(os.path.dirname(__file__), "..")))

from fastapi.testclient import TestClient
from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker
from sqlalchemy.pool import StaticPool

from app.database import Base, get_db
from app.main import app
from app.models.payment import Payment, Subscription
from app.models.user import User
from app.core.entitlements import (
    SubscriptionState,
    get_user_subscription_status,
    check_entitlement,
    enforce_entitlement,
    record_entitlement_consumption,
    reset_daily_usage_for_testing,
)
from app.services.payment_service import PaymentService

# Dedicated SQLite in-memory engine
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


def test_five_subscription_states():
    """Verify that all 5 subscription states are accurately computed from server-side DB records."""
    db = TestingSessionLocal()
    
    # 1. New User -> FREE
    user_free = User(id=201, name="Free User", email="free@example.com", hashed_password="pw", role="user")
    db.add(user_free)
    db.commit()

    status_free = get_user_subscription_status(db, user_free)
    assert status_free["state"] == SubscriptionState.FREE.value
    assert status_free["is_pro"] is False

    # 2. Payment Submitted -> PAYMENT_PENDING
    payment_pending = Payment(
        payment_id="HVX-PENDING-001",
        order_id="ORD-PENDING-001",
        user_id=201,
        user_name="Free User",
        user_email="free@example.com",
        plan_id="PRO_99",
        selected_plan="Pro",
        amount=99.0,
        payment_status="submitted",
        verification_status="pending",
    )
    db.add(payment_pending)
    db.commit()

    status_pending = get_user_subscription_status(db, user_free)
    assert status_pending["state"] == SubscriptionState.PAYMENT_PENDING.value
    assert status_pending["is_pro"] is False

    # 3. Payment Rejected -> PAYMENT_FAILED
    payment_pending.payment_status = "rejected"
    payment_pending.verification_status = "rejected"
    payment_pending.admin_note = "Invalid bank UTR"
    db.commit()

    status_failed = get_user_subscription_status(db, user_free)
    assert status_failed["state"] == SubscriptionState.PAYMENT_FAILED.value
    assert status_failed["is_pro"] is False

    # 4. Verified Payment & Active Subscription -> PRO_ACTIVE
    sub_active = Subscription(
        sub_id="SUB-ACTIVE-001",
        user_id=201,
        plan_id="PRO_99",
        payment_id="HVX-PENDING-001",
        status="ACTIVE",
        started_at=datetime.utcnow(),
        expires_at=datetime.utcnow() + timedelta(days=30),
    )
    db.add(sub_active)
    db.commit()

    status_active = get_user_subscription_status(db, user_free)
    assert status_active["state"] == SubscriptionState.PRO_ACTIVE.value
    assert status_active["is_pro"] is True

    # 5. Past Expiration -> PRO_EXPIRED
    sub_active.expires_at = datetime.utcnow() - timedelta(days=1)
    db.commit()

    status_expired = get_user_subscription_status(db, user_free)
    assert status_expired["state"] == SubscriptionState.PRO_EXPIRED.value
    assert status_expired["is_pro"] is False

    db.close()


def test_resume_analyzer_throttling():
    """Verify Free users are capped at 3 scans/day and Pro users have unlimited scans."""
    reset_daily_usage_for_testing()
    db = TestingSessionLocal()

    free_user = User(id=301, name="Scans Free", email="scans_free@example.com", hashed_password="pw", role="user")
    pro_user = User(id=302, name="Scans Pro", email="scans_pro@example.com", hashed_password="pw", role="user")
    db.add_all([free_user, pro_user])
    
    # Give pro_user an active subscription
    sub_pro = Subscription(
        sub_id="SUB-PRO-302",
        user_id=302,
        plan_id="PRO_99",
        status="ACTIVE",
        expires_at=datetime.utcnow() + timedelta(days=30),
    )
    db.add(sub_pro)
    db.commit()

    # Free user: check 3 scans
    for scan_num in range(1, 4):
        ent = check_entitlement(db, free_user, "resume_scans")
        assert ent["allowed"] is True, f"Scan {scan_num} should be allowed for free user"
        assert ent["remaining"] == 4 - scan_num
        record_entitlement_consumption(free_user, "resume_scans")

    # 4th scan must be rejected
    ent_4th = check_entitlement(db, free_user, "resume_scans")
    assert ent_4th["allowed"] is False
    assert ent_4th["remaining"] == 0
    assert ent_4th["upgrade_required"] is True

    # Verify enforce_entitlement raises HTTP 403
    try:
        enforce_entitlement(db, free_user, "resume_scans")
        assert False, "Should have raised HTTPException 403"
    except Exception as ex:
        assert getattr(ex, "status_code", None) == 403
        detail = getattr(ex, "detail", {})
        assert detail.get("error") == "PAYWALL_LIMIT_EXCEEDED"

    # Pro user: can perform > 3 scans without restriction
    for _ in range(10):
        pro_ent = check_entitlement(db, pro_user, "resume_scans")
        assert pro_ent["allowed"] is True
        assert pro_ent["is_pro"] is True
        record_entitlement_consumption(pro_user, "resume_scans")

    db.close()


def test_interview_arena_throttling():
    """Verify Free users are capped at 1 mock interview session/day and Pro users have unlimited."""
    reset_daily_usage_for_testing()
    db = TestingSessionLocal()

    free_user = User(id=401, name="Interview Free", email="int_free@example.com", hashed_password="pw", role="user")
    pro_user = User(id=402, name="Interview Pro", email="int_pro@example.com", hashed_password="pw", role="user")
    db.add_all([free_user, pro_user])

    sub_pro = Subscription(
        sub_id="SUB-PRO-402",
        user_id=402,
        plan_id="PRO_199",
        status="ACTIVE",
        expires_at=datetime.utcnow() + timedelta(days=30),
    )
    db.add(sub_pro)
    db.commit()

    # Free user: 1st attempt allowed
    ent_1st = check_entitlement(db, free_user, "interview_attempts")
    assert ent_1st["allowed"] is True
    assert ent_1st["remaining"] == 1
    record_entitlement_consumption(free_user, "interview_attempts")

    # Free user: 2nd attempt blocked
    ent_2nd = check_entitlement(db, free_user, "interview_attempts")
    assert ent_2nd["allowed"] is False
    assert ent_2nd["remaining"] == 0
    assert ent_2nd["upgrade_required"] is True

    # Pro user: can perform multiple attempts
    for _ in range(5):
        pro_ent = check_entitlement(db, pro_user, "interview_attempts")
        assert pro_ent["allowed"] is True
        assert pro_ent["is_pro"] is True
        record_entitlement_consumption(pro_user, "interview_attempts")

    db.close()


def test_job_match_depth_gating():
    """Verify job search returns top 5 for Free tier and full depth for Pro tier."""
    db = TestingSessionLocal()

    free_user = User(id=501, name="Job Free", email="job_free@example.com", hashed_password="pw", role="user")
    pro_user = User(id=502, name="Job Pro", email="job_pro@example.com", hashed_password="pw", role="user")
    db.add_all([free_user, pro_user])

    sub_pro = Subscription(
        sub_id="SUB-PRO-502",
        user_id=502,
        plan_id="PRO_99",
        status="ACTIVE",
        expires_at=datetime.utcnow() + timedelta(days=30),
    )
    db.add(sub_pro)
    db.commit()

    # Free user job search request
    from app.authentication import create_access_token
    token_free = create_access_token(subject=str(free_user.id))
    headers_free = {"Authorization": f"Bearer {token_free}"}
    resp_free = client.get("/api/jobs/search?q=developer", headers=headers_free)
    assert resp_free.status_code == 200
    data_free = resp_free.json()
    assert len(data_free["jobs"]) <= 5
    assert data_free["entitlements"]["is_pro"] is False
    assert data_free["entitlements"]["state"] == "FREE"

    # Pro user job search request
    token_pro = create_access_token(subject=str(pro_user.id))
    headers_pro = {"Authorization": f"Bearer {token_pro}"}
    resp_pro = client.get("/api/jobs/search?q=developer", headers=headers_pro)
    assert resp_pro.status_code == 200
    data_pro = resp_pro.json()
    assert data_pro["entitlements"]["is_pro"] is True
    assert data_pro["entitlements"]["state"] == "PRO_ACTIVE"

    db.close()


def test_client_spoofing_prevention():
    """Verify that client headers cannot trick the backend into granting Pro access."""
    db = TestingSessionLocal()

    free_user = User(id=601, name="Attacker", email="attacker@example.com", hashed_password="pw", role="user")
    db.add(free_user)
    db.commit()

    # Client tries to send fake entitlement headers
    from app.authentication import create_access_token
    token = create_access_token(subject=free_user.email)

    headers_spoof = {
        "Authorization": f"Bearer {token}",
        "x-user-email": "attacker@example.com",
        "x-plan-override": "PRO",
        "x-user-role": "admin",
        "x-is-pro": "true",
    }

    # Verify subscription-status still evaluates to FREE based strictly on database
    resp = client.get("/api/payments/subscription-status", headers=headers_spoof)
    assert resp.status_code == 200
    data = resp.json()
    assert data["status"] == "FREE"
    assert data["is_pro"] is False
    assert data["quotas"]["resume_scans"]["limit"] == 3
    assert data["quotas"]["interview_attempts"]["limit"] == 1
    assert data["quotas"]["job_match_depth"]["limit"] == 5

    db.close()


if __name__ == "__main__":
    print("Running Payments & Server-Side Entitlements Tests (Area 5)...")
    test_five_subscription_states()
    print("  [PASS] 5 Subscription States (FREE, PAYMENT_PENDING, PRO_ACTIVE, PAYMENT_FAILED, PRO_EXPIRED) verified")
    test_resume_analyzer_throttling()
    print("  [PASS] Resume Analyzer Throttling (3 scans/day Free; unlimited Pro) verified")
    test_interview_arena_throttling()
    print("  [PASS] Interview Arena Throttling (1 mock/day Free; unlimited Pro) verified")
    test_job_match_depth_gating()
    print("  [PASS] Job Match Gating (Top 5 Free; Full Depth Pro) verified")
    test_client_spoofing_prevention()
    print("  [PASS] Client-side spoofing prevention (Server-side DB truth enforced) verified")
    print("\nALL AREA 5 PAYMENTS & ENTITLEMENTS TESTS PASSED!")
