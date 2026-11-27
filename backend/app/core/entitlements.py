"""
Hirevix Centralized Entitlements & Subscription Gating Engine (Area 5)
Strictly enforces server-side feature access, daily throttling quotas,
and subscription lifecycle states. Client-side claims are NEVER trusted.

Subscription States (Area 5):
- FREE: Default state, limited daily quotas (3 resume scans/day, 1 mock session/day, top 5 job matches)
- PAYMENT_PENDING: User submitted payment, awaiting admin verification
- PRO_ACTIVE: Payment verified, active subscription running (unlimited scans/mocks, 50+ job matches)
- PAYMENT_FAILED: Payment was rejected or invalid
- PRO_EXPIRED: Pro subscription expired without renewal
"""

import threading
from datetime import datetime, date
from enum import Enum
from typing import Dict, Any, Optional
from fastapi import HTTPException, status
from sqlalchemy.orm import Session

from ..models.payment import Payment, Subscription
from ..models.user import User


class SubscriptionState(str, Enum):
    FREE = "FREE"
    PAYMENT_PENDING = "PAYMENT_PENDING"
    PRO_ACTIVE = "PRO_ACTIVE"
    PAYMENT_FAILED = "PAYMENT_FAILED"
    PRO_EXPIRED = "PRO_EXPIRED"


# Tier entitlement limits
ENTITLEMENT_RULES: Dict[str, Dict[str, Any]] = {
    SubscriptionState.FREE.value: {
        "resume_scans_per_day": 3,
        "interview_attempts_per_day": 1,
        "helix_messages_per_day": 25,
        "job_match_depth": 5,
        "pro_features_unlocked": False,
        "can_export_clean_pdf": False,
        "deep_telemetry": False,
    },
    SubscriptionState.PAYMENT_PENDING.value: {
        "resume_scans_per_day": 3,
        "interview_attempts_per_day": 1,
        "helix_messages_per_day": 25,
        "job_match_depth": 5,
        "pro_features_unlocked": False,
        "can_export_clean_pdf": False,
        "deep_telemetry": False,
    },
    SubscriptionState.PRO_ACTIVE.value: {
        "resume_scans_per_day": 999999,  # Unlimited
        "interview_attempts_per_day": 999999,  # Unlimited
        "helix_messages_per_day": 999999,  # Unlimited
        "job_match_depth": 50,  # Deep telemetry
        "pro_features_unlocked": True,
        "can_export_clean_pdf": True,
        "deep_telemetry": True,
    },
    SubscriptionState.PAYMENT_FAILED.value: {
        "resume_scans_per_day": 3,
        "interview_attempts_per_day": 1,
        "helix_messages_per_day": 25,
        "job_match_depth": 5,
        "pro_features_unlocked": False,
        "can_export_clean_pdf": False,
        "deep_telemetry": False,
    },
    SubscriptionState.PRO_EXPIRED.value: {
        "resume_scans_per_day": 3,
        "interview_attempts_per_day": 1,
        "helix_messages_per_day": 25,
        "job_match_depth": 5,
        "pro_features_unlocked": False,
        "can_export_clean_pdf": False,
        "deep_telemetry": False,
    },
}


# Thread-safe in-memory daily quota store
_daily_lock = threading.Lock()
_daily_usage_store: Dict[str, int] = {}


def _get_usage_key(user_identifier: str, feature: str, target_date: Optional[date] = None) -> str:
    d = target_date or date.today()
    return f"{user_identifier}:{d.isoformat()}:{feature}"


def get_daily_usage(user_identifier: str, feature: str) -> int:
    """Retrieve number of times a feature was used today by this user."""
    key = _get_usage_key(user_identifier, feature)
    with _daily_lock:
        return _daily_usage_store.get(key, 0)


def increment_daily_usage(user_identifier: str, feature: str) -> int:
    """Increment and return the daily usage counter for this feature."""
    key = _get_usage_key(user_identifier, feature)
    with _daily_lock:
        current = _daily_usage_store.get(key, 0) + 1
        _daily_usage_store[key] = current
        return current


def reset_daily_usage_for_testing():
    """Reset store for deterministic automated tests."""
    with _daily_lock:
        _daily_usage_store.clear()


def get_user_subscription_status(db: Session, user: Optional[User]) -> Dict[str, Any]:
    """
    Evaluates current candidate subscription state:
    FREE | PAYMENT_PENDING | PRO_ACTIVE | PAYMENT_FAILED | PRO_EXPIRED.
    Ensures server-side integrity; frontend flags are ignored.
    """
    if not user or not user.id:
        return {
            "state": SubscriptionState.FREE.value,
            "is_pro": False,
            "plan_id": "FREE",
            "message": "Guest / Unauthenticated Candidate",
        }

    now = datetime.utcnow()

    # 1. Check for Active Subscriptions
    active_sub = (
        db.query(Subscription)
        .filter(Subscription.user_id == user.id, Subscription.status == "ACTIVE")
        .order_by(Subscription.created_at.desc())
        .first()
    )

    if active_sub:
        if active_sub.expires_at and now > active_sub.expires_at:
            # Transition to expired state
            active_sub.status = "EXPIRED"
            try:
                db.commit()
            except Exception:
                db.rollback()
            return {
                "state": SubscriptionState.PRO_EXPIRED.value,
                "is_pro": False,
                "plan_id": active_sub.plan_id,
                "sub_id": active_sub.sub_id,
                "expires_at": active_sub.expires_at.isoformat(),
                "message": "Pro subscription has expired. Renew to restore full access.",
            }

        return {
            "state": SubscriptionState.PRO_ACTIVE.value,
            "is_pro": True,
            "plan_id": active_sub.plan_id,
            "sub_id": active_sub.sub_id,
            "started_at": active_sub.started_at.isoformat() if active_sub.started_at else None,
            "expires_at": active_sub.expires_at.isoformat() if active_sub.expires_at else None,
            "message": "Pro plan active with full feature access.",
        }

    # 2. Check for Recent Payments (Pending or Failed)
    recent_payment = (
        db.query(Payment)
        .filter(Payment.user_id == user.id)
        .order_by(Payment.created_at.desc())
        .first()
    )

    if recent_payment:
        if recent_payment.payment_status in ("pending", "submitted") or recent_payment.verification_status == "pending":
            return {
                "state": SubscriptionState.PAYMENT_PENDING.value,
                "is_pro": False,
                "plan_id": recent_payment.plan_id,
                "payment_id": recent_payment.payment_id,
                "order_id": recent_payment.order_id,
                "amount": recent_payment.amount,
                "submitted_at": recent_payment.created_at.isoformat() if recent_payment.created_at else None,
                "message": "Payment is awaiting administrator verification.",
            }
        elif recent_payment.payment_status == "rejected" or recent_payment.verification_status == "rejected":
            return {
                "state": SubscriptionState.PAYMENT_FAILED.value,
                "is_pro": False,
                "plan_id": recent_payment.plan_id,
                "payment_id": recent_payment.payment_id,
                "reason": recent_payment.admin_note or "Transaction could not be verified.",
                "message": "Payment verification failed. Please try again with valid UTR.",
            }

    # 3. Check for Past Expired Subscription
    past_sub = (
        db.query(Subscription)
        .filter(Subscription.user_id == user.id)
        .order_by(Subscription.created_at.desc())
        .first()
    )
    if past_sub:
        return {
            "state": SubscriptionState.PRO_EXPIRED.value,
            "is_pro": False,
            "plan_id": past_sub.plan_id,
            "sub_id": past_sub.sub_id,
            "message": "Previous Pro subscription has expired.",
        }

    # 4. Default Free User
    return {
        "state": SubscriptionState.FREE.value,
        "is_pro": False,
        "plan_id": "FREE",
        "message": "Free candidate tier.",
    }


def check_entitlement(
    db: Session,
    user: Optional[User],
    feature: str,
    user_identifier: Optional[str] = None
) -> Dict[str, Any]:
    """
    Check if candidate is authorized to use a gated feature today.
    Returns quota details, remaining allowances, and upgrade guidance.
    """
    status_info = get_user_subscription_status(db, user)
    state = status_info["state"]
    is_pro = status_info["is_pro"]

    rules = ENTITLEMENT_RULES.get(state, ENTITLEMENT_RULES[SubscriptionState.FREE.value])
    
    # Map feature name to rule limit key
    feature_limit_keys = {
        "resume_scans": "resume_scans_per_day",
        "interview_attempts": "interview_attempts_per_day",
        "helix_messages": "helix_messages_per_day",
        "job_match_depth": "job_match_depth",
    }
    limit_key = feature_limit_keys.get(feature, f"{feature}_per_day")
    limit = rules.get(limit_key, 999999 if is_pro else 0)

    ident = str(user.id) if user and user.id else (user_identifier or "guest")
    used = get_daily_usage(ident, feature)
    
    if limit >= 999999:
        allowed = True
        remaining = 999999
    else:
        allowed = used < limit
        remaining = max(0, limit - used)

    friendly_names = {
        "resume_scans": "resume analyses",
        "interview_attempts": "mock interview attempts",
        "helix_messages": "Helix AI copilot messages",
        "job_match_depth": "job search match depth",
    }
    f_name = friendly_names.get(feature, feature)

    message = (
        f"You have {remaining} {f_name} remaining today."
        if allowed
        else f"Daily limit of {limit} {f_name} reached for {state} tier. Upgrade to Hirevix Pro for unlimited access."
    )

    return {
        "allowed": allowed,
        "state": state,
        "is_pro": is_pro,
        "feature": feature,
        "limit": limit,
        "used": used,
        "remaining": remaining,
        "upgrade_required": not allowed and not is_pro,
        "message": message,
    }


def enforce_entitlement(
    db: Session,
    user: Optional[User],
    feature: str,
    user_identifier: Optional[str] = None
) -> Dict[str, Any]:
    """
    FastAPI dependency / helper that strictly raises HTTP 403 Forbidden
    with structured paywall details if quota is exceeded.
    """
    result = check_entitlement(db, user, feature, user_identifier)
    if not result["allowed"]:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail={
                "error": "PAYWALL_LIMIT_EXCEEDED",
                "feature": feature,
                "state": result["state"],
                "limit": result["limit"],
                "used": result["used"],
                "upgrade_required": True,
                "message": result["message"],
            }
        )
    return result


def record_entitlement_consumption(
    user: Optional[User],
    feature: str,
    user_identifier: Optional[str] = None
) -> int:
    """Record an entitlement usage event for today."""
    ident = str(user.id) if user and user.id else (user_identifier or "guest")
    return increment_daily_usage(ident, feature)


def resolve_user_from_request(
    db: Session,
    authorization: Optional[str] = None,
    x_user_email: Optional[str] = None,
    user_id: Optional[str] = None,
) -> Optional[User]:
    """
    Securely resolves User model from authenticated bearer JWT ONLY (HS256 or Firebase RS256).
    Never trusts unauthenticated x-user-email headers or unverified user_id parameters.
    """
    if authorization and isinstance(authorization, str) and authorization.startswith("Bearer "):
        token = authorization[7:].strip()
        try:
            from .auth_resolver import decode_and_authenticate_token
            return decode_and_authenticate_token(token, db)
        except Exception:
            return None

    return None

