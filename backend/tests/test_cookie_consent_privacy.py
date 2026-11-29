"""
Backend Privacy & Cookie Consent Governance Test Suite.
Validates:
- Public policy config retrieval & category integrity
- Privacy-by-default strict necessary invariant
- Consent persistence, renewal check (missing/corrupted/expired/policy_changed)
- Cookie security attributes (SameSite=Lax, zero PII)
- Instant optional cookie deletion on reject/withdrawal
- Super Admin RBAC protection on governance endpoints
"""

import json
import sys
from datetime import datetime, timedelta, timezone
from pathlib import Path
from urllib.parse import quote

import pytest
from fastapi.testclient import TestClient

BACKEND_DIR = Path(__file__).resolve().parents[1]
if str(BACKEND_DIR) not in sys.path:
    sys.path.insert(0, str(BACKEND_DIR))

from app.main import app  # noqa: E402
from app.database import init_db  # noqa: E402
from app.core.admin_auth import AdminRole, create_admin_tokens  # noqa: E402

init_db()
client = TestClient(app)


def test_public_privacy_config_returns_canonical_categories():
    res = client.get("/api/v1/privacy/config")
    assert res.status_code == 200
    data = res.json()
    assert data["policy_version"]
    assert data["consent_version"] >= 1
    assert 30 <= data["expiration_days"] <= 365
    cat_ids = {c["id"] for c in data["categories"]}
    assert cat_ids == {"necessary", "functional", "analytics", "performance", "marketing"}
    necessary_cat = next(c for c in data["categories"] if c["id"] == "necessary")
    assert necessary_cat["required"] is True
    assert necessary_cat["default_enabled"] is True


def test_save_consent_enforces_necessary_always_true_and_no_pii():
    res = client.post(
        "/api/v1/privacy/consent",
        json={
            "status": "custom",
            "source": "preference_center",
            "categories": {
                "necessary": False,  # Attempted bypass must be ignored
                "functional": True,
                "analytics": True,
                "performance": False,
                "marketing": False,
            },
        },
    )
    assert res.status_code == 200
    body = res.json()
    assert body["success"] is True
    assert body["categories"]["necessary"] is True
    assert body["categories"]["functional"] is True
    assert body["categories"]["analytics"] is True
    assert body["categories"]["performance"] is False
    assert body["categories"]["marketing"] is False
    assert body["consent_id"].startswith("hvc_")

    set_cookie_headers = res.headers.get_list("set-cookie")
    consent_header = next(h for h in set_cookie_headers if h.startswith("hirevix_cookie_consent="))
    assert "SameSite=lax" in consent_header or "SameSite=Lax" in consent_header
    assert "Path=/" in consent_header
    # Must not leak passwords, emails, or tokens in client cookie
    assert "password" not in consent_header.lower()
    assert "@" not in consent_header


def test_reject_and_withdrawal_delete_optional_cookies():
    res = client.post(
        "/api/v1/privacy/consent",
        json={
            "status": "withdrawn",
            "source": "settings",
            "categories": {
                "necessary": True,
                "functional": True,
                "analytics": True,
                "performance": True,
                "marketing": True,
            },
        },
    )
    assert res.status_code == 200
    body = res.json()
    # Withdrawn status must normalize all optional categories to False
    assert body["categories"] == {
        "necessary": True,
        "functional": False,
        "analytics": False,
        "performance": False,
        "marketing": False,
    }
    headers_joined = "\n".join(res.headers.get_list("set-cookie"))
    for opt_cookie in ["_hv_analytics_sid=", "_hv_perf_metrics=", "_hv_mkt_attr=", "_hv_func_prefs="]:
        assert opt_cookie in headers_joined


def test_consent_current_handles_missing_corrupted_expired_and_policy_drift():
    fresh = TestClient(app)
    # 1. Missing cookie
    r1 = fresh.get("/api/v1/privacy/consent/current")
    assert r1.status_code == 200
    assert r1.json()["valid"] is False
    assert r1.json()["needs_renewal"] is True
    assert r1.json()["reason"] == "missing"

    # 2. Corrupted cookie
    r2 = TestClient(app).get(
        "/api/v1/privacy/consent/current",
        cookies={"hirevix_cookie_consent": "not-valid-json{["},
    )
    assert r2.status_code == 200
    assert r2.json()["valid"] is False
    assert r2.json()["needs_renewal"] is True

    # 3. Expired cookie
    expired_payload = quote(
        json.dumps(
            {
                "v": 1,
                "pv": fresh.get("/api/v1/privacy/config").json()["policy_version"],
                "cid": "hvc_testexpired",
                "status": "accepted_all",
                "ts": datetime.now(timezone.utc).isoformat(),
                "exp": int((datetime.now(timezone.utc) - timedelta(days=1)).timestamp() * 1000),
                "cats": {"necessary": True, "functional": True, "analytics": True, "performance": True, "marketing": True},
            }
        )
    )
    r3 = TestClient(app).get(
        "/api/v1/privacy/consent/current",
        cookies={"hirevix_cookie_consent": expired_payload},
    )
    assert r3.status_code == 200
    assert r3.json()["valid"] is False
    assert r3.json()["needs_renewal"] is True

    # 4. Stale policy version triggers policy_version_changed
    stale_payload = quote(
        json.dumps(
            {
                "v": 1,
                "pv": "2020.01.0",
                "cid": "hvc_teststale",
                "status": "accepted_all",
                "ts": datetime.now(timezone.utc).isoformat(),
                "exp": int((datetime.now(timezone.utc) + timedelta(days=60)).timestamp() * 1000),
                "cats": {"necessary": True, "functional": True, "analytics": True, "performance": True, "marketing": True},
            }
        )
    )
    r4 = TestClient(app).get(
        "/api/v1/privacy/consent/current",
        cookies={"hirevix_cookie_consent": stale_payload},
    )
    assert r4.status_code == 200
    assert r4.json()["valid"] is False
    assert r4.json()["needs_renewal"] is True
    assert r4.json()["reason"] == "policy_version_changed"


def test_admin_privacy_governance_requires_super_admin_rbac():
    from app.database import SessionLocal
    from app.models.admin_user import AdminUser
    from app.core.admin_auth import hash_password

    # Ensure canonical Finance Admin & Super Admin records exist in active DB session
    with SessionLocal() as db:
        for email_val, role_val, id_val in [
            ("finance@hirevix.com", AdminRole.FINANCE_ADMIN.value, "adm_fin_test"),
            ("zevkapilrc@gmail.com", AdminRole.SUPER_ADMIN.value, "adm_sup_test"),
        ]:
            existing = db.query(AdminUser).filter_by(email=email_val).first()
            if not existing:
                db.add(
                    AdminUser(
                        id=id_val,
                        email=email_val,
                        name="Test Admin",
                        hashed_password=hash_password("TempPass123!"),
                        role=role_val,
                        is_active=True,
                        totp_secret="JBSWY3DPEHPK3PXP",
                    )
                )
            else:
                existing.role = role_val
                existing.is_active = True
        db.commit()

    fresh = TestClient(app)
    # Unauthenticated blocked
    r_unauth = fresh.get("/api/admin/privacy/overview")
    assert r_unauth.status_code in (401, 403)

    # Finance Admin blocked (missing platform.config.manage)
    fin_tokens = create_admin_tokens("finance@hirevix.com", AdminRole.FINANCE_ADMIN.value)
    r_fin = fresh.get(
        "/api/admin/privacy/overview",
        headers={"Authorization": f"Bearer {fin_tokens['access_token']}"},
    )
    assert r_fin.status_code == 403

    # Super Admin allowed cleanly without PII exposure
    super_tokens = create_admin_tokens("zevkapilrc@gmail.com", AdminRole.SUPER_ADMIN.value)
    r_sup = fresh.get(
        "/api/admin/privacy/overview",
        headers={"Authorization": f"Bearer {super_tokens['access_token']}"},
    )
    assert r_sup.status_code == 200
    overview = r_sup.json()
    assert "statistics" in overview
    assert "opt_in_rates" in overview["statistics"]
    assert "recent_records" in overview
    for rec in overview["recent_records"]:
        assert "email" not in rec
        assert "subject_hash" not in rec

    # Verify Super Admin policy update creates audit entry cleanly
    current_ver = overview["config"]["policy_version"]
    r_upd = fresh.post(
        "/api/admin/privacy/config",
        headers={"Authorization": f"Bearer {super_tokens['access_token']}"},
        json={
            "policy_version": current_ver,
            "expiration_days": overview["config"]["expiration_days"],
            "reason": "Pytest verification audit check",
        },
    )
    assert r_upd.status_code == 200
    assert r_upd.json()["success"] is True
