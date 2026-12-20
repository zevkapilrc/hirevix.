"""
Hirevix Centralized Entitlements & Usage Gating Engine
Strictly enforces server-side feature access, monthly billing-cycle quotas,
atomic concurrent-safe usage consumption, and subscription lifecycle states.

Generous Permanent Free Tier (₹0, forever, no PDF watermark):
- 3 active resumes, 10 PDF downloads/mo, 5 AI analyses/mo, 10 AI writing/mo,
  3 cover letters, 5 interview sessions/mo, 30 AI assistant messages/mo,
  25 saved jobs, unlimited Learning & progress tracking.

Pro Plan (₹99/member/month):
- 10 active resumes, 30 PDF downloads/mo, 25 AI analyses/mo, 150 AI writing/mo,
  25 cover letters, 20 interview sessions/mo, 500 AI assistant messages/mo,
  200 saved jobs, all templates & advanced ATS.
"""

import threading
from datetime import datetime, date
from enum import Enum
from typing import Dict, Any, Optional
from fastapi import HTTPException, status
from sqlalchemy.orm import Session

from ..models.payment import Payment, Subscription
from ..models.user import User
from .plans import FREE_LIMITS, PRO_LIMITS


class SubscriptionState(str, Enum):
    FREE = "FREE"
    PAYMENT_PENDING = "PAYMENT_PENDING"
    PRO_ACTIVE = "PRO_ACTIVE"
    PAYMENT_FAILED = "PAYMENT_FAILED"
    PRO_EXPIRED = "PRO_EXPIRED"


def _build_entitlement_rule(limits: Dict[str, Any], is_pro: bool) -> Dict[str, Any]:
    return {
        # Exact monthly/capacity limits
        **limits,
        # Backwards-compatible keys used by legacy routes/tests
        "resume_scans_per_day": limits["resume_analyses_per_month"],
        "interview_attempts_per_day": limits["interview_sessions_per_month"],
        "helix_messages_per_day": limits["ai_assistant_messages_per_month"],
        "job_match_depth": 50 if is_pro else 15,
        "pro_features_unlocked": is_pro,
        # No watermark on Free or Pro PDF exports
        "can_export_clean_pdf": True,
        "deep_telemetry": is_pro,
    }


ENTITLEMENT_RULES: Dict[str, Dict[str, Any]] = {
    SubscriptionState.FREE.value: _build_entitlement_rule(FREE_LIMITS, False),
    SubscriptionState.PAYMENT_PENDING.value: _build_entitlement_rule(FREE_LIMITS, False),
    SubscriptionState.PRO_ACTIVE.value: _build_entitlement_rule(PRO_LIMITS, True),
    SubscriptionState.PAYMENT_FAILED.value: _build_entitlement_rule(FREE_LIMITS, False),
    SubscriptionState.PRO_EXPIRED.value: _build_entitlement_rule(FREE_LIMITS, False),
}


# Thread-safe atomic usage stores (prevents concurrent API requests from bypassing limits)
_daily_lock = threading.Lock()
_daily_usage_store: Dict[str, int] = {}
_monthly_usage_store: Dict[str, int] = {}


def _current_billing_period_key(sub_started_at: Optional[datetime] = None) -> str:
    """
    Returns YYYY-MM billing window identifier.
    For active Pro subscriptions with a start date, aligns monthly reset to their cycle day.
    """
    today = date.today()
    if sub_started_at:
        cycle_day = min(sub_started_at.day, 28)
        if today.day < cycle_day:
            # Still inside previous month's billing cycle
            year = today.year if today.month > 1 else today.year - 1
            month = today.month - 1 if today.month > 1 else 12
            return f"{year:04d}-{month:02d}-d{cycle_day:02d}"
        return f"{today.year:04d}-{today.month:02d}-d{cycle_day:02d}"
    return f"{today.year:04d}-{today.month:02d}"


def _get_usage_key(user_identifier: str, feature: str, target_date: Optional[date] = None) -> str:
    d = target_date or date.today()
    return f"{user_identifier}:{d.isoformat()}:{feature}"


def _get_monthly_key(
    user_identifier: str,
    feature: str,
    billing_period: Optional[str] = None,
) -> str:
    period = billing_period or _current_billing_period_key()
    return f"{user_identifier}:{period}:{feature}"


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


def get_monthly_usage(
    user_identifier: str,
    feature: str,
    billing_period: Optional[str] = None,
) -> int:
    """Retrieve number of times a feature was used in the current billing cycle."""
    key = _get_monthly_key(user_identifier, feature, billing_period)
    with _daily_lock:
        return _monthly_usage_store.get(key, 0)


def increment_monthly_usage(
    user_identifier: str,
    feature: str,
    billing_period: Optional[str] = None,
) -> int:
    """Increment and return monthly billing-cycle usage atomically."""
    key = _get_monthly_key(user_identifier, feature, billing_period)
    with _daily_lock:
        current = _monthly_usage_store.get(key, 0) + 1
        _monthly_usage_store[key] = current
        return current


def reset_daily_usage_for_testing():
    """Reset both daily and monthly stores for deterministic automated tests."""
    with _daily_lock:
        _daily_usage_store.clear()
        _monthly_usage_store.clear()


_FEATURE_LIMIT_KEYS: Dict[str, str] = {
    "active_resumes": "active_resumes",
    "pdf_downloads": "pdf_downloads_per_month",
    "resume_scans": "resume_analyses_per_month",
    "resume_analyses": "resume_analyses_per_month",
    "ai_writing": "ai_writing_actions_per_month",
    "ai_writing_actions": "ai_writing_actions_per_month",
    "cover_letters": "cover_letters",
    "interview_attempts": "interview_sessions_per_month",
    "interview_sessions": "interview_sessions_per_month",
    "helix_messages": "ai_assistant_messages_per_month",
    "ai_assistant_messages": "ai_assistant_messages_per_month",
    "saved_jobs": "saved_jobs",
    "job_match_depth": "job_match_depth",
}

_FRIENDLY_NAMES: Dict[str, str] = {
    "active_resumes": "active resumes",
    "pdf_downloads": "monthly PDF downloads",
    "resume_scans": "monthly AI resume analyses",
    "resume_analyses": "monthly AI resume analyses",
    "ai_writing": "monthly AI writing actions",
    "ai_writing_actions": "monthly AI writing actions",
    "cover_letters": "cover letters",
    "interview_attempts": "monthly interview practice sessions",
    "interview_sessions": "monthly interview practice sessions",
    "helix_messages": "monthly AI Career Assistant messages",
    "ai_assistant_messages": "monthly AI Career Assistant messages",
    "saved_jobs": "saved jobs",
}


def get_user_subscription_status(db: Session, user: Optional[User]) -> Dict[str, Any]:
    """
    Evaluates current candidate subscription state:
    FREE | PAYMENT_PENDING | PRO_ACTIVE | PAYMENT_FAILED | PRO_EXPIRED.
    Free is permanent and never expires automatically.
    """
    if not user or not user.id:
        return {
            "state": SubscriptionState.FREE.value,
            "is_pro": False,
            "plan_id": "FREE",
            "permanent_free": True,
            "limits": FREE_LIMITS,
            "message": "Permanent Free tier — no expiry.",
        }

    now = datetime.utcnow()

    # 1. Check for Active OR Due Scheduled Subscriptions (timestamp-authoritative)
    active_sub = (
        db.query(Subscription)
        .filter(
            Subscription.user_id == user.id,
            Subscription.status.in_(["ACTIVE", "SCHEDULED"]),
        )
        .order_by(Subscription.started_at.desc(), Subscription.created_at.desc())
        .first()
    )

    if active_sub:
        from ..services.subscription_lifecycle import format_ist

        # Not yet reached next-day 00:00:00 IST activation boundary -> STAY FREE
        if active_sub.status == "SCHEDULED" and active_sub.started_at and now < active_sub.started_at:
            return {
                "state": SubscriptionState.FREE.value,
                "subscription_status": "SCHEDULED",
                "is_pro": False,
                "plan_id": active_sub.plan_id,
                "sub_id": active_sub.sub_id,
                "scheduled_activation_at": active_sub.started_at.isoformat(),
                "scheduled_activation_ist": format_ist(active_sub.started_at),
                "expires_at": active_sub.expires_at.isoformat() if active_sub.expires_at else None,
                "expires_at_ist": format_ist(active_sub.expires_at),
                "limits": FREE_LIMITS,
                "message": f"Payment approved! Pro is scheduled to activate on {format_ist(active_sub.started_at)}.",
            }

        # Reached exclusive expiry timestamp -> transition to EXPIRED & revert to FREE
        if active_sub.expires_at and now >= active_sub.expires_at:
            active_sub.status = "EXPIRED"
            try:
                db.commit()
            except Exception:
                db.rollback()
            return {
                "state": SubscriptionState.PRO_EXPIRED.value,
                "subscription_status": "EXPIRED",
                "is_pro": False,
                "plan_id": active_sub.plan_id,
                "sub_id": active_sub.sub_id,
                "expires_at": active_sub.expires_at.isoformat(),
                "expires_at_ist": format_ist(active_sub.expires_at),
                "limits": FREE_LIMITS,
                "message": "Your Pro plan ended — you're back on the Permanent Free tier with all saved documents preserved.",
            }

        # Promote due SCHEDULED subscription atomically
        if active_sub.status == "SCHEDULED" and active_sub.started_at and now >= active_sub.started_at:
            active_sub.status = "ACTIVE"
            try:
                db.commit()
            except Exception:
                db.rollback()

        return {
            "state": SubscriptionState.PRO_ACTIVE.value,
            "subscription_status": "ACTIVE",
            "is_pro": True,
            "plan_id": active_sub.plan_id,
            "sub_id": active_sub.sub_id,
            "started_at": active_sub.started_at.isoformat() if active_sub.started_at else None,
            "started_at_ist": format_ist(active_sub.started_at),
            "expires_at": active_sub.expires_at.isoformat() if active_sub.expires_at else None,
            "expires_at_ist": format_ist(active_sub.expires_at),
            "billing_period": _current_billing_period_key(active_sub.started_at),
            "limits": PRO_LIMITS,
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
                "limits": FREE_LIMITS,
                "message": "Payment is awaiting verification. Free tier access continues uninterrupted.",
            }
        elif recent_payment.payment_status == "rejected" or recent_payment.verification_status == "rejected":
            return {
                "state": SubscriptionState.PAYMENT_FAILED.value,
                "is_pro": False,
                "plan_id": recent_payment.plan_id,
                "payment_id": recent_payment.payment_id,
                "reason": recent_payment.admin_note or "Transaction could not be verified.",
                "limits": FREE_LIMITS,
                "message": "Payment verification failed. You still have full Permanent Free access.",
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
            "limits": FREE_LIMITS,
            "message": "Previous Pro subscription ended. Permanent Free access remains active with all data preserved.",
        }

    # 4. Default Permanent Free User
    return {
        "state": SubscriptionState.FREE.value,
        "is_pro": False,
        "plan_id": "FREE",
        "permanent_free": True,
        "limits": FREE_LIMITS,
        "message": "Permanent Free tier — ₹0 forever, no trial expiry.",
    }


def check_entitlement(
    db: Session,
    user: Optional[User],
    feature: str,
    user_identifier: Optional[str] = None,
) -> Dict[str, Any]:
    """
    Check whether candidate is authorized to use a feature in their current billing cycle.
    Learning features are always unlimited and never gated.
    """
    if feature in ("learning", "skills", "free_resources", "skill_progress"):
        return {
            "allowed": True,
            "state": SubscriptionState.FREE.value,
            "is_pro": False,
            "feature": feature,
            "used": 0,
            "limit": 999999,
            "remaining": 999999,
            "upgrade_required": False,
            "message": "Learning skills and free resources are unlimited for everyone.",
        }

    status_info = get_user_subscription_status(db, user)
    state = status_info["state"]
    is_pro = status_info["is_pro"]
    billing_period = status_info.get("billing_period") or _current_billing_period_key()

    rules = ENTITLEMENT_RULES.get(state, ENTITLEMENT_RULES[SubscriptionState.FREE.value])
    limit_key = _FEATURE_LIMIT_KEYS.get(feature, f"{feature}_per_month")
    limit = int(rules.get(limit_key, 999999 if is_pro else 0))

    ident = str(user.id) if user and user.id else (user_identifier or "guest")
    used = get_monthly_usage(ident, feature, billing_period)

    allowed = True if limit >= 999999 else used < limit
    remaining = 999999 if limit >= 999999 else max(0, limit - used)

    friendly_name = _FRIENDLY_NAMES.get(feature, feature.replace("_", " "))
    message = (
        f"{remaining} {friendly_name} remaining this billing cycle."
        if allowed and limit < 999999
        else (
            "Full access available."
            if allowed
            else f"You've used all {limit} {friendly_name} on your current plan. Your saved work is safe — upgrade to Pro (₹99/mo) for higher limits."
        )
    )

    return {
        "allowed": allowed,
        "state": state,
        "is_pro": is_pro,
        "feature": feature,
        "used": used,
        "limit": limit,
        "remaining": remaining,
        "billing_period": billing_period,
        "upgrade_required": not allowed and not is_pro,
        "message": message,
    }


def check_and_consume_entitlement(
    db: Session,
    user: Optional[User],
    feature: str,
    user_identifier: Optional[str] = None,
) -> Dict[str, Any]:
    """
    Atomically checks AND increments monthly usage inside a single lock,
    preventing concurrent API requests from bypassing quota limits.
    """
    if feature in ("learning", "skills", "free_resources", "skill_progress"):
        return check_entitlement(db, user, feature, user_identifier)

    status_info = get_user_subscription_status(db, user)
    state = status_info["state"]
    is_pro = status_info["is_pro"]
    billing_period = status_info.get("billing_period") or _current_billing_period_key()

    rules = ENTITLEMENT_RULES.get(state, ENTITLEMENT_RULES[SubscriptionState.FREE.value])
    limit_key = _FEATURE_LIMIT_KEYS.get(feature, f"{feature}_per_month")
    limit = int(rules.get(limit_key, 999999 if is_pro else 0))

    ident = str(user.id) if user and user.id else (user_identifier or "guest")
    key = _get_monthly_key(ident, feature, billing_period)
    friendly_name = _FRIENDLY_NAMES.get(feature, feature.replace("_", " "))

    with _daily_lock:
        used = _monthly_usage_store.get(key, 0)
        if limit < 999999 and used >= limit:
            raise HTTPException(
                status_code=status.HTTP_402_PAYMENT_REQUIRED,
                detail={
                    "error": "QUOTA_EXCEEDED",
                    "feature": feature,
                    "state": state,
                    "used": used,
                    "limit": limit,
                    "remaining": 0,
                    "billing_period": billing_period,
                    "upgrade_required": not is_pro,
                    "message": (
                        f"You've used all {limit} {friendly_name} for this billing cycle. "
                        "Your saved documents remain completely safe. Upgrade to Pro (₹99/month) to unlock higher limits."
                    ),
                },
            )
        new_used = used + 1
        _monthly_usage_store[key] = new_used

    return {
        "allowed": True,
        "state": state,
        "is_pro": is_pro,
        "feature": feature,
        "used": new_used,
        "limit": limit,
        "remaining": 999999 if limit >= 999999 else max(0, limit - new_used),
        "billing_period": billing_period,
        "upgrade_required": False,
        "message": "Usage recorded.",
    }


def require_entitlement(
    db: Session,
    user: Optional[User],
    feature: str,
    user_identifier: Optional[str] = None,
) -> Dict[str, Any]:
    """
    FastAPI enforcement helper. Raises HTTP 402 Payment Required when quota is exhausted.
    """
    res = check_entitlement(db, user, feature, user_identifier)
    if not res["allowed"]:
        raise HTTPException(
            status_code=status.HTTP_402_PAYMENT_REQUIRED,
            detail={
                "error": "QUOTA_EXCEEDED",
                "feature": feature,
                "state": res["state"],
                "used": res["used"],
                "limit": res["limit"],
                "remaining": 0,
                "message": res["message"],
                "upgrade_required": res["upgrade_required"],
            },
        )
    return res


def enforce_entitlement(
    db: Session,
    user: Optional[User],
    feature: str,
    user_identifier: Optional[str] = None,
) -> Dict[str, Any]:
    """Backwards-compatible alias for require_entitlement used by existing routes."""
    return require_entitlement(db, user, feature, user_identifier)


def record_entitlement_consumption(
    user: Optional[User],
    feature: str,
    user_identifier: Optional[str] = None,
    billing_period: Optional[str] = None,
) -> int:
    """Record consumption of a monthly quota feature atomically for existing routes."""
    ident = str(user.id) if user and user.id else (user_identifier or "guest")
    return increment_monthly_usage(ident, feature, billing_period)


def get_full_usage_snapshot(
    db: Session,
    user: Optional[User],
    user_identifier: Optional[str] = None,
) -> Dict[str, Any]:
    """Returns full monthly usage breakdown so frontend can show exact remaining allowances."""
    features = [
        "pdf_downloads",
        "resume_analyses",
        "ai_writing_actions",
        "interview_sessions",
        "ai_assistant_messages",
        "active_resumes",
        "cover_letters",
        "saved_jobs",
    ]
    sub = get_user_subscription_status(db, user)
    usage = {f: check_entitlement(db, user, f, user_identifier) for f in features}
    return {
        "subscription": sub,
        "usage": usage,
        "learning_unlimited": True,
        "pdf_watermark": False,
    }


def resolve_user_from_request(
    db: Session,
    authorization: Optional[str] = None,
    firebase_uid: Optional[str] = None,
) -> Optional[User]:
    """
    Resolve authenticated User entity strictly from Bearer JWT/Firebase token.
    NEVER resolves users from client-supplied firebase_uid/query params.
    """
    if not authorization or not authorization.startswith("Bearer "):
        return None
    token = authorization.replace("Bearer ", "").strip()
    if not token:
        return None
    from ..authentication import verify_token_string
    uid = verify_token_string(token)
    if not uid:
        return None
    user = db.query(User).filter(User.firebase_uid == uid).first()
    if user:
        return user
    try:
        uid_int = int(uid)
        return db.query(User).filter(User.id == uid_int).first()
    except (ValueError, TypeError):
        return None
