"""
Hirevix Server-Side Guest Activity Limiter
Enforces a strict maximum of 5 guest activities per ISO calendar week.
Uses SHA-256 hashed (guest_id + client_ip) keys inside a thread-safe store
so page refreshes, cleared cookies, or concurrent API calls cannot easily bypass limits.

Ordinary navigation (homepage, pricing, privacy policy, terms, templates browsing)
NEVER consumes guest credits.
"""

import hashlib
import threading
from datetime import datetime, timezone
from typing import Any, Dict, Optional

from fastapi import HTTPException, status

GUEST_WEEKLY_ACTIVITY_LIMIT = 5

# Activities that consume a weekly guest credit
BILLABLE_GUEST_ACTIVITIES = {
    "resume_analysis",
    "ai_writing",
    "resume_export",
    "template_customize",
    "interview_preview",
}

# Browsing actions that NEVER consume guest credits
FREE_PUBLIC_ACTIVITIES = {
    "home",
    "pricing",
    "about",
    "privacy",
    "terms",
    "cookies",
    "refund",
    "templates_browse",
    "learning_browse",
    "jobs_preview",
}

_lock = threading.Lock()
_weekly_usage: Dict[str, int] = {}


def current_iso_week_key(now: Optional[datetime] = None) -> str:
    dt = now or datetime.now(timezone.utc)
    iso_year, iso_week, _ = dt.isocalendar()
    return f"{iso_year:04d}-W{iso_week:02d}"


def build_guest_fingerprint(guest_id: Optional[str], client_ip: Optional[str]) -> str:
    """Hash anonymous guest identifier + client IP without storing raw PII."""
    clean_ip = (client_ip or "unknown").strip().lower()
    clean_gid = (guest_id or "").strip()
    raw = f"{clean_ip}:{clean_gid}" if clean_gid else clean_ip
    return hashlib.sha256(raw.encode("utf-8")).hexdigest()[:24]


def _bucket_key(fingerprint: str, week_key: Optional[str] = None) -> str:
    wk = week_key or current_iso_week_key()
    return f"guest:{wk}:{fingerprint}"


def get_guest_status(
    guest_id: Optional[str],
    client_ip: Optional[str],
) -> Dict[str, Any]:
    fp = build_guest_fingerprint(guest_id, client_ip)
    wk = current_iso_week_key()
    key = _bucket_key(fp, wk)
    with _lock:
        used = _weekly_usage.get(key, 0)
    remaining = max(0, GUEST_WEEKLY_ACTIVITY_LIMIT - used)
    return {
        "limit": GUEST_WEEKLY_ACTIVITY_LIMIT,
        "used": used,
        "remaining": remaining,
        "week_key": wk,
        "login_required": used >= GUEST_WEEKLY_ACTIVITY_LIMIT,
    }


def consume_guest_activity(
    guest_id: Optional[str],
    client_ip: Optional[str],
    activity: str,
) -> Dict[str, Any]:
    """
    Atomically checks and consumes 1 weekly guest activity credit.
    Raises HTTP 401 with LOGIN_REQUIRED when the 5/week limit is reached.
    """
    normalized = (activity or "").strip().lower()
    if normalized in FREE_PUBLIC_ACTIVITIES:
        return {**get_guest_status(guest_id, client_ip), "consumed": False, "activity": normalized}

    if normalized not in BILLABLE_GUEST_ACTIVITIES:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail=f"Unknown guest activity '{normalized}'.",
        )

    fp = build_guest_fingerprint(guest_id, client_ip)
    wk = current_iso_week_key()
    key = _bucket_key(fp, wk)

    with _lock:
        used = _weekly_usage.get(key, 0)
        if used >= GUEST_WEEKLY_ACTIVITY_LIMIT:
            raise HTTPException(
                status_code=status.HTTP_401_UNAUTHORIZED,
                detail={
                    "error": "LOGIN_REQUIRED",
                    "code": "GUEST_LIMIT_REACHED",
                    "limit": GUEST_WEEKLY_ACTIVITY_LIMIT,
                    "used": used,
                    "remaining": 0,
                    "week_key": wk,
                    "message": "Sign in to continue with Hirevix. You've used all 5 free guest activities this week.",
                },
            )
        new_used = used + 1
        _weekly_usage[key] = new_used

    return {
        "limit": GUEST_WEEKLY_ACTIVITY_LIMIT,
        "used": new_used,
        "remaining": max(0, GUEST_WEEKLY_ACTIVITY_LIMIT - new_used),
        "week_key": wk,
        "login_required": new_used >= GUEST_WEEKLY_ACTIVITY_LIMIT,
        "consumed": True,
        "activity": normalized,
    }


def reset_guest_usage_for_testing() -> None:
    with _lock:
        _weekly_usage.clear()
