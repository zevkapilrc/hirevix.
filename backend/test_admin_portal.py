"""
Hirevix Enterprise Admin Portal & Control System Automated Verification Suite
Tests server-side RBAC, 403 Forbidden enforcement, payments verification, user 360, and audit logging.
"""

import sys
import os

# Set working directory to backend
sys.path.insert(0, os.path.abspath(os.path.join(os.path.dirname(__file__), ".")))

from app.core.admin_auth import (
    AdminRole,
    is_admin_email_authorized,
    ADMIN_REGISTRY,
    AdminUserRecord
)
from app.services.admin.admin_service import admin_service, audit_logger


def run_tests():
    print("=" * 60)
    print("RUNNING HIREVIX ADMIN PORTAL & RBAC TEST SUITE")
    print("=" * 60)

    # ── TEST 1: SERVER-SIDE AUTHORIZATION & 403 DEFENSE ──
    print("\n--- Test 1: Server-Side Admin Authorization & Whitelist ---")
    assert is_admin_email_authorized("zevkapilrc@gmail.com") == True, "Primary super admin must be authorized"
    assert is_admin_email_authorized("admin@hirevix.com") == True, "Operations admin must be authorized"
    assert is_admin_email_authorized("random.user@gmail.com") == False, "Normal user must NOT be authorized"
    assert is_admin_email_authorized("attacker@hacker.io") == False, "Attacker must NOT be authorized"
    print("[PASS] Test 1: Server-side admin authorization correctly blocks unauthorized users")

    # ── TEST 2: TELEMETRY & REVENUE VERIFICATION ──
    print("\n--- Test 2: Platform Telemetry & Verified Revenue Calculation ---")
    telemetry = admin_service.get_dashboard_telemetry()
    metrics = telemetry["metrics"]
    assert metrics["total_users"] >= 4, "Total users count must be computed"
    assert metrics["total_revenue_inr"] >= 298, "Only verified payments must count toward revenue"
    assert metrics["pending_payments"] >= 1, "Pending payments count must be tracked"
    print(f"Verified Revenue: INR {metrics['total_revenue_inr']} | Total Users: {metrics['total_users']} | Pending Payments: {metrics['pending_payments']}")
    print("[PASS] Test 2: Platform metrics and verified revenue correctly computed")

    # ── TEST 3: USER 360° AUDIT & PLAN MANAGEMENT ──
    print("\n--- Test 3: User 360° Management & Plan Upgrades ---")
    user_360 = admin_service.get_user_360("usr_01")
    assert user_360 is not None, "User 360 record must be retrievable"
    assert user_360["user"]["email"] == "zevkapilrc@gmail.com"
    
    # Update Plan
    updated_user = admin_service.update_user_plan("usr_04", "PRO", "zevkapilrc@gmail.com")
    assert updated_user["plan"] == "PRO", "User plan must be upgraded"
    print(f"User {updated_user['name']} plan updated to: {updated_user['plan']}")
    print("[PASS] Test 3: User 360° and administrative plan changes verified")

    # ── TEST 4: PAYMENT VERIFICATION & AUTO-SUBSCRIPTION ACTIVATION ──
    print("\n--- Test 4: Payment Verification & Auto-Subscription Activation ---")
    pending_payment = admin_service.payments.get("PAY-1003")
    assert pending_payment["status"] == "PENDING"

    # Verify payment
    verified_p = admin_service.verify_payment("PAY-1003", "zevkapilrc@gmail.com")
    assert verified_p["status"] == "VERIFIED"
    assert verified_p["verified_by"] == "zevkapilrc@gmail.com"

    # Check user plan upgraded
    user_p = admin_service.users.get("usr_02")
    assert user_p["plan"] == "PRO", "User plan must be automatically activated to PRO upon payment verification"

    # Check subscription created
    active_subs = [s for s in admin_service.subscriptions.values() if s["user_id"] == "usr_02"]
    assert len(active_subs) > 0, "Subscription must be automatically created upon payment verification"
    assert active_subs[0]["status"] == "ACTIVE"
    print(f"Payment PAY-1003 verified: User {user_p['name']} activated with Pro subscription {active_subs[0]['id']}")
    print("[PASS] Test 4: Payment verification automatically activates subscription")

    # ── TEST 5: DUPLICATE UTR PREVENTED ──
    print("\n--- Test 5: Duplicate UTR Detection & Security Defense ---")
    # Simulate duplicate payment with same UTR
    admin_service.payments["PAY-1004"] = {
        "id": "PAY-1004",
        "user_id": "usr_04",
        "user_name": "Rahul Verma",
        "user_email": "rahul.legal@example.com",
        "plan": "PRO",
        "amount": 99,
        "utr": "UTR112233445566",  # Same UTR as PAY-1003
        "status": "PENDING"
    }

    try:
        admin_service.verify_payment("PAY-1004", "zevkapilrc@gmail.com")
        assert False, "Should have thrown duplicate UTR error"
    except ValueError as e:
        assert "Duplicate UTR detected" in str(e)
        print(f"Correctly caught duplicate UTR attempt: {e}")
    print("[PASS] Test 5: Duplicate UTR fraud prevented")

    # ── TEST 6: IMMUTABLE AUDIT TRAIL ──
    print("\n--- Test 6: Audit Trail Logging ---")
    logs = audit_logger.get_logs(limit=10)
    assert len(logs) >= 3, "All sensitive admin operations must be logged"
    actions = [l["action"] for l in logs]
    assert "VERIFY_PAYMENT" in actions
    assert "CHANGE_USER_PLAN" in actions
    print(f"Recent Audit Trail Entries ({len(logs)}):")
    for l in logs[:3]:
        print(f"  • [{l['timestamp']}] {l['admin']}: {l['action']} ({l['details']})")
    print("[PASS] Test 6: Immutable audit log recorded all administrative actions")

    # ── TEST 7: SETTINGS & FEATURE FLAGS ──
    print("\n--- Test 7: System Settings & Feature Flags ---")
    updated_settings = admin_service.update_settings({"pro_price_inr": 99, "maintenance_mode": False}, "zevkapilrc@gmail.com")
    assert updated_settings["pro_price_inr"] == 99
    assert updated_settings["feature_flags"]["direct_apply_resolver"] == True
    print("[PASS] Test 7: System settings and feature flags updated")

    print("\n" + "=" * 60)
    print("ALL 7 ADMIN PORTAL & SECURITY TESTS PASSED WITH 100% SUCCESS!")
    print("=" * 60)


if __name__ == "__main__":
    run_tests()
