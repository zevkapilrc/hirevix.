"""
Hirevix Privacy & Cookie Consent Public API Routes

Provides canonical policy metadata, validated consent persistence,
re-consent/expiration evaluation, and safe withdrawal cleanup.
"""

import hashlib
import json
import uuid
from datetime import datetime, timedelta, timezone
from typing import Any, Dict, Literal, Optional
from urllib.parse import quote, unquote

from fastapi import APIRouter, Depends, HTTPException, Request, Response
from pydantic import BaseModel, Field
from sqlalchemy.orm import Session

from ..authentication import get_optional_user_id
from ..config import get_settings
from ..database import get_db
from ..models.cookie_consent import (
    CookieConsentRecord,
    CookiePolicyConfig,
    DEFAULT_CONSENT_SCHEMA_VERSION,
    DEFAULT_EXPIRATION_DAYS,
    DEFAULT_POLICY_VERSION,
    get_default_cookie_categories,
)

router = APIRouter()

CONSENT_COOKIE_NAME = "hirevix_cookie_consent"
OPTIONAL_TELEMETRY_COOKIES = (
    "_hv_func_prefs",
    "_hv_analytics_sid",
    "_hv_perf_metrics",
    "_hv_mkt_attr",
    "_ga",
    "_gid",
    "_gat",
)


class CookieCategoriesPayload(BaseModel):
    necessary: bool = True
    functional: bool = False
    analytics: bool = False
    marketing: bool = False
    performance: bool = False


class SaveConsentRequest(BaseModel):
    consent_id: Optional[str] = Field(default=None, max_length=64)
    policy_version: Optional[str] = Field(default=None, max_length=32)
    status: Literal["accepted_all", "rejected_optional", "custom", "withdrawn"] = "custom"
    source: Literal["banner", "preference_center", "settings", "api"] = "banner"
    categories: CookieCategoriesPayload


def _get_or_init_policy(db: Session) -> CookiePolicyConfig:
    cfg = db.query(CookiePolicyConfig).filter_by(key="default").first()
    if not cfg:
        cfg = CookiePolicyConfig(
            key="default",
            policy_version=DEFAULT_POLICY_VERSION,
            consent_version=DEFAULT_CONSENT_SCHEMA_VERSION,
            expiration_days=DEFAULT_EXPIRATION_DAYS,
            categories_config=get_default_cookie_categories(),
            updated_by="system",
        )
        db.add(cfg)
        db.commit()
        db.refresh(cfg)
    return cfg


def _is_secure_request(request: Request) -> bool:
    settings = get_settings()
    env_prod = (settings.environment or "").strip().lower() in {"production", "prod"}
    proto = (request.headers.get("x-forwarded-proto") or request.url.scheme or "").lower()
    return env_prod or proto == "https"


def _clear_revoked_optional_cookies(
    response: Response,
    categories: Dict[str, bool],
    secure: bool,
) -> None:
    revoke_map = {
        "functional": ("_hv_func_prefs",),
        "analytics": ("_hv_analytics_sid", "_ga", "_gid", "_gat"),
        "performance": ("_hv_perf_metrics",),
        "marketing": ("_hv_mkt_attr",),
    }
    for cat, cookie_names in revoke_map.items():
        if not categories.get(cat, False):
            for name in cookie_names:
                response.delete_cookie(
                    key=name,
                    path="/",
                    secure=secure,
                    samesite="lax",
                )


def _hash_subject(user_id: Optional[str]) -> Optional[str]:
    if not user_id:
        return None
    return hashlib.sha256(f"hirevix-consent:{user_id}".encode("utf-8")).hexdigest()[:32]


def _parse_cookie_payload(raw_cookie: Optional[str]) -> Optional[Dict[str, Any]]:
    if not raw_cookie:
        return None
    try:
        decoded = unquote(raw_cookie)
        data = json.loads(decoded)
        if not isinstance(data, dict):
            return None
        if int(data.get("v", 0)) < 1:
            return None
        cats = data.get("cats")
        if not isinstance(cats, dict) or cats.get("necessary") is not True:
            return None
        exp_ms = int(data.get("exp", 0))
        if exp_ms <= int(datetime.now(timezone.utc).timestamp() * 1000):
            return None
        return data
    except Exception:
        return None


@router.get("/config")
def get_privacy_config(db: Session = Depends(get_db)) -> Dict[str, Any]:
    """Return active privacy policy version, schema version, and real category disclosures."""
    cfg = _get_or_init_policy(db)
    return {
        "policy_version": cfg.policy_version,
        "consent_version": cfg.consent_version,
        "expiration_days": cfg.expiration_days,
        "categories": cfg.categories_config or get_default_cookie_categories(),
        "updated_at": cfg.updated_at.isoformat() if cfg.updated_at else datetime.now(timezone.utc).isoformat(),
    }


@router.get("/consent/current")
def validate_current_consent(
    request: Request,
    db: Session = Depends(get_db),
) -> Dict[str, Any]:
    """
    Validate existing consent cookie against current policy version & expiration.
    Safely handles missing or corrupted cookies.
    """
    cfg = _get_or_init_policy(db)
    raw = request.cookies.get(CONSENT_COOKIE_NAME)
    parsed = _parse_cookie_payload(raw)

    if not parsed:
        return {
            "valid": False,
            "needs_renewal": True,
            "reason": "missing_or_corrupted" if raw else "missing",
            "policy_version": cfg.policy_version,
            "consent_version": cfg.consent_version,
            "record": None,
        }

    if str(parsed.get("pv", "")) != str(cfg.policy_version):
        return {
            "valid": False,
            "needs_renewal": True,
            "reason": "policy_version_changed",
            "policy_version": cfg.policy_version,
            "consent_version": cfg.consent_version,
            "record": parsed,
        }

    return {
        "valid": True,
        "needs_renewal": False,
        "reason": None,
        "policy_version": cfg.policy_version,
        "consent_version": cfg.consent_version,
        "record": parsed,
    }


@router.post("/consent")
def save_cookie_consent(
    payload: SaveConsentRequest,
    request: Request,
    response: Response,
    db: Session = Depends(get_db),
    optional_user_id: Optional[str] = Depends(get_optional_user_id),
) -> Dict[str, Any]:
    """
    Validate & store privacy consent preferences.
    - Strictly necessary is always enforced ON.
    - Stores only anonymized consent metadata in `hirevix_cookie_consent` (zero PII).
    - Immediately clears any optional cookies whose category is disabled or withdrawn.
    """
    cfg = _get_or_init_policy(db)
    now = datetime.now(timezone.utc)
    expiration_days = max(30, min(365, int(cfg.expiration_days or DEFAULT_EXPIRATION_DAYS)))
    expires_at = now + timedelta(days=expiration_days)

    # Normalize status & enforce Strictly Necessary invariant
    if payload.status == "accepted_all":
        normalized_cats = {
            "necessary": True,
            "functional": True,
            "analytics": True,
            "performance": True,
            "marketing": True,
        }
    elif payload.status in {"rejected_optional", "withdrawn"}:
        normalized_cats = {
            "necessary": True,
            "functional": False,
            "analytics": False,
            "performance": False,
            "marketing": False,
        }
    else:
        normalized_cats = {
            "necessary": True,
            "functional": bool(payload.categories.functional),
            "analytics": bool(payload.categories.analytics),
            "performance": bool(payload.categories.performance),
            "marketing": bool(payload.categories.marketing),
        }

    consent_id = (payload.consent_id or "").strip()
    if not consent_id or not consent_id.startswith("hvc_") or len(consent_id) > 64:
        consent_id = f"hvc_{uuid.uuid4().hex[:16]}"

    record = CookieConsentRecord(
        consent_id=consent_id,
        subject_hash=_hash_subject(optional_user_id),
        consent_version=int(cfg.consent_version or DEFAULT_CONSENT_SCHEMA_VERSION),
        policy_version=str(cfg.policy_version),
        status=payload.status,
        necessary=True,
        functional=normalized_cats["functional"],
        analytics=normalized_cats["analytics"],
        marketing=normalized_cats["marketing"],
        performance=normalized_cats["performance"],
        source=payload.source,
        created_at=now,
        expires_at=expires_at,
    )
    db.add(record)
    db.commit()
    db.refresh(record)

    client_cookie_payload = {
        "v": int(cfg.consent_version or DEFAULT_CONSENT_SCHEMA_VERSION),
        "pv": str(cfg.policy_version),
        "cid": consent_id,
        "status": payload.status,
        "ts": now.isoformat(),
        "exp": int(expires_at.timestamp() * 1000),
        "cats": normalized_cats,
    }

    secure = _is_secure_request(request)
    cookie_val = quote(json.dumps(client_cookie_payload, separators=(",", ":")), safe="")
    # Note: Consent preference cookie MUST be readable by client JS preference UI & telemetry gate;
    # it stores zero PII, zero tokens, and zero sensitive user data.
    response.set_cookie(
        key=CONSENT_COOKIE_NAME,
        value=cookie_val,
        max_age=expiration_days * 86400,
        path="/",
        httponly=False,
        secure=secure,
        samesite="lax",
    )

    _clear_revoked_optional_cookies(response, normalized_cats, secure)

    return {
        "success": True,
        "consent_id": consent_id,
        "consent_version": client_cookie_payload["v"],
        "policy_version": client_cookie_payload["pv"],
        "status": payload.status,
        "timestamp": client_cookie_payload["ts"],
        "expires_at": expires_at.isoformat(),
        "expires_at_ms": client_cookie_payload["exp"],
        "categories": normalized_cats,
    }
