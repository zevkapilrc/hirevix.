"""
Hirevix Automated Subscription Lifecycle Service (Asia/Kolkata / IST)
Authoritative timestamp-based activation, exact calendar-month boundary expiry,
and idempotent expiry reminder processing.

Critical Activation Rule:
- Approval on Dec 20 (any time IST) -> Scheduled activation: Dec 21, 00:00:00 IST.
- Pro is NOT active on Dec 20.
- 1-month expiry (exclusive): Jan 21, 00:00:00 IST.
- Handles 28/29/30/31-day months and leap years accurately.
"""

import calendar
import logging
from datetime import datetime, timedelta, timezone
from typing import Any, Dict, List, Optional

from sqlalchemy.orm import Session

from ..models.payment import Payment, Subscription

logger = logging.getLogger(__name__)

# Fixed IST offset (Asia/Kolkata does not observe DST; safe on Windows & Linux without tzdata)
IST = timezone(timedelta(hours=5, minutes=30))


def _ensure_utc_aware(dt: datetime) -> datetime:
    if dt.tzinfo is None:
        return dt.replace(tzinfo=timezone.utc)
    return dt.astimezone(timezone.utc)


def _to_naive_utc(dt: datetime) -> datetime:
    return _ensure_utc_aware(dt).replace(tzinfo=None)


def format_ist(dt: Optional[datetime], fmt: str = "%b %d, %Y %H:%M IST") -> Optional[str]:
    if not dt:
        return None
    return _ensure_utc_aware(dt).astimezone(IST).strftime(fmt)


def next_day_ist_midnight_utc(approved_at: Optional[datetime] = None) -> datetime:
    """
    Given an approval timestamp (naive UTC or aware), return the next calendar day
    at 00:00:00 Asia/Kolkata (IST), converted back to naive UTC for DB storage.

    Example:
      Approval: 2026-12-20 14:30 IST (09:00 UTC)
      Returns : 2026-12-21 00:00 IST (2026-12-20 18:30 UTC)
    """
    base_utc = _ensure_utc_aware(approved_at or datetime.now(timezone.utc))
    base_ist = base_utc.astimezone(IST)
    next_date = base_ist.date() + timedelta(days=1)
    next_midnight_ist = datetime(
        next_date.year, next_date.month, next_date.day, 0, 0, 0, tzinfo=IST
    )
    return next_midnight_ist.astimezone(timezone.utc).replace(tzinfo=None)


def add_calendar_months_ist(start_utc: datetime, months: int) -> datetime:
    """
    Adds exact calendar months in Asia/Kolkata preserving 00:00:00 IST boundary.
    Clamps day to the last valid day of the target month (handles Feb 28/29 & 30-day months).

    Example:
      Start  : 2026-12-21 00:00 IST + 1 month  -> 2027-01-21 00:00 IST (exclusive)
      Start  : 2024-01-31 00:00 IST + 1 month  -> 2024-02-29 00:00 IST (leap year)
      Start  : 2025-01-31 00:00 IST + 1 month  -> 2025-02-28 00:00 IST (non-leap year)
    """
    start_ist = _ensure_utc_aware(start_utc).astimezone(IST)
    total_months = (start_ist.month - 1) + months
    target_year = start_ist.year + (total_months // 12)
    target_month = (total_months % 12) + 1
    max_day = calendar.monthrange(target_year, target_month)[1]
    target_day = min(start_ist.day, max_day)
    target_ist = datetime(
        target_year,
        target_month,
        target_day,
        start_ist.hour,
        start_ist.minute,
        start_ist.second,
        tzinfo=IST,
    )
    return target_ist.astimezone(timezone.utc).replace(tzinfo=None)


def compute_subscription_window_for_plan(
    approved_at: datetime,
    plan_id: str,
    existing_expires_at: Optional[datetime] = None,
) -> Dict[str, Any]:
    """
    Computes (started_at, expires_at, initial_status) for a verified payment approval.
    - If user has a currently active/future subscription, extend from existing_expires_at.
    - Otherwise schedule activation for next calendar day at 00:00:00 IST (status=SCHEDULED).
    """
    norm = str(plan_id or "").upper()
    is_annual = "950" in norm or "199" in norm or "ANNUAL" in norm or "YEARLY" in norm
    months = 12 if is_annual else 1
    now_naive = _to_naive_utc(approved_at)

    if existing_expires_at and _to_naive_utc(existing_expires_at) > now_naive:
        start_utc = _to_naive_utc(existing_expires_at)
        expires_utc = add_calendar_months_ist(start_utc, months)
        return {
            "started_at": start_utc,
            "expires_at": expires_utc,
            "initial_status": "SCHEDULED",
            "months": months,
            "is_extension": True,
        }

    start_utc = next_day_ist_midnight_utc(now_naive)
    expires_utc = add_calendar_months_ist(start_utc, months)
    return {
        "started_at": start_utc,
        "expires_at": expires_utc,
        "initial_status": "SCHEDULED",
        "months": months,
        "is_extension": False,
    }


def reconcile_subscription_lifecycle(
    db: Session,
    now_utc: Optional[datetime] = None,
    dispatch_emails: bool = True,
) -> Dict[str, Any]:
    """
    Idempotent subscription lifecycle pass (safe to run repeatedly via cron/scheduler):
    1. Activates SCHEDULED subscriptions where started_at <= now_utc < expires_at.
    2. Expires ACTIVE or SCHEDULED subscriptions where expires_at <= now_utc.
    3. Sends idempotent 7-day, 3-day, and 1-day expiry reminders.
    """
    now = _to_naive_utc(now_utc or datetime.now(timezone.utc))
    activated_ids: List[str] = []
    expired_ids: List[str] = []
    reminder_keys: List[str] = []

    # 1. Activate due SCHEDULED subscriptions
    due_scheduled = (
        db.query(Subscription)
        .filter(
            Subscription.status == "SCHEDULED",
            Subscription.started_at <= now,
        )
        .all()
    )
    for sub in due_scheduled:
        if sub.expires_at and sub.expires_at <= now:
            sub.status = "EXPIRED"
            expired_ids.append(sub.sub_id)
        else:
            sub.status = "ACTIVE"
            activated_ids.append(sub.sub_id)
            if dispatch_emails:
                _notify_subscription_event(db, sub, "activated")

    # 2. Expire ACTIVE subscriptions whose exclusive expiry boundary has passed
    due_expired = (
        db.query(Subscription)
        .filter(
            Subscription.status == "ACTIVE",
            Subscription.expires_at.isnot(None),
            Subscription.expires_at <= now,
        )
        .all()
    )
    for sub in due_expired:
        sub.status = "EXPIRED"
        expired_ids.append(sub.sub_id)
        if dispatch_emails:
            _notify_subscription_event(db, sub, "expired")

    if activated_ids or expired_ids:
        db.commit()

    # 3. Check expiry reminders (7, 3, 1 days before expiry)
    if dispatch_emails:
        active_subs = (
            db.query(Subscription)
            .filter(
                Subscription.status == "ACTIVE",
                Subscription.expires_at.isnot(None),
                Subscription.expires_at > now,
            )
            .all()
        )
        for sub in active_subs:
            delta_days = (sub.expires_at - now).total_seconds() / 86400.0
            for milestone in (7, 3, 1):
                if milestone - 1 < delta_days <= milestone:
                    key = f"sub_expiry_{milestone}d:{sub.sub_id}"
                    reminder_keys.append(key)
                    _notify_subscription_event(db, sub, f"expiry_{milestone}d", key)

    return {
        "checked_at_utc": now.isoformat(),
        "checked_at_ist": format_ist(now),
        "activated_count": len(activated_ids),
        "activated_ids": activated_ids,
        "expired_count": len(expired_ids),
        "expired_ids": expired_ids,
        "reminders_checked": reminder_keys,
    }


def _notify_subscription_event(
    db: Session,
    sub: Subscription,
    event: str,
    custom_key: Optional[str] = None,
) -> None:
    """Dispatches idempotent email & in-app notifications without blocking lifecycle state."""
    try:
        payment = db.query(Payment).filter_by(payment_id=sub.payment_id).first() if sub.payment_id else None
        email = payment.user_email if payment else None
        from .payment_service import dispatch_notification_safe
        from .email_service import EmailService

        start_label = format_ist(sub.started_at, "%b %d, %Y") or ""
        end_label = format_ist(sub.expires_at, "%b %d, %Y") or ""

        if event == "activated":
            dispatch_notification_safe(
                sub.user_id,
                f"Welcome to Hirevix Pro! Your Pro access is now active until {end_label}.",
            )
            if email:
                EmailService.send_template_email_async(
                    to_email=email,
                    template_name="payment_approved",
                    context={
                        "name": email.split("@")[0],
                        "order_id": payment.order_id if payment else sub.sub_id,
                        "plan": "Hirevix Pro",
                        "amount": f"{payment.amount:.0f}" if payment else "99",
                        "utr": payment.transaction_reference or "" if payment else "",
                        "expires_at": end_label,
                        "activated_at": start_label,
                    },
                    email_type="PRO_ACTIVATED",
                    category="SUBSCRIPTION",
                    user_id=str(sub.user_id),
                    idempotency_key=custom_key or f"sub_activated:{sub.sub_id}",
                    related_entity_type="subscription",
                    related_entity_id=sub.sub_id,
                )
        elif event == "expired":
            dispatch_notification_safe(
                sub.user_id,
                f"Your Hirevix Pro subscription expired on {end_label}. Your account has reverted to Permanent Free with all saved data safe.",
            )
        elif event.startswith("expiry_"):
            days = event.replace("expiry_", "").replace("d", "")
            dispatch_notification_safe(
                sub.user_id,
                f"Reminder: Your Hirevix Pro subscription expires in {days} day(s) on {end_label}.",
            )
    except Exception as exc:
        logger.warning("Subscription lifecycle notification skipped (%s/%s): %s", sub.sub_id, event, exc)
