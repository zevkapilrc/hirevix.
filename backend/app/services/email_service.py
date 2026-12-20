"""
Hirevix Centralized Resend Email Infrastructure Service.
Single authoritative gateway for all transactional, operational, and career emails via Resend REST API.
Includes input & header-injection sanitization, idempotency deduplication, suppression/unsubscribe guards,
transient exponential-backoff retries, DB delivery tracking, and Svix HMAC webhook verification.
"""

from __future__ import annotations

import base64
import hashlib
import hmac
import json
import logging
import os
import re
import threading
import time
import uuid
from datetime import datetime
from typing import Any, Dict, List, Optional, Tuple

import httpx
from sqlalchemy.orm import Session

from ..config import get_settings
from ..database import SessionLocal
from ..models.email_log import EmailLog, EmailSuppression, EmailWebhookEvent
from .email_templates import render_email_template

logger = logging.getLogger(__name__)

RESEND_API_ENDPOINT = "https://api.resend.com/emails"
MAX_ATTACHMENT_BYTES = 8 * 1024 * 1024  # 8 MB safe limit under Resend's payload cap

_EMAIL_RE = re.compile(r"^[A-Za-z0-9._%+\-]+@[A-Za-z0-9.\-]+\.[A-Za-z]{2,}$")
_HEADER_UNSAFE_RE = re.compile(r"[\r\n\x00]+")


def sanitize_header_value(value: Optional[str], max_len: int = 240) -> str:
    """Strip CR, LF, and null bytes to prevent SMTP/API email header injection."""
    cleaned = _HEADER_UNSAFE_RE.sub(" ", str(value or "")).strip()
    return cleaned[:max_len]


def normalize_valid_email(value: Optional[str]) -> Optional[str]:
    """Validate and normalize an email address; returns None if malformed."""
    cleaned = sanitize_header_value(value, max_len=255).lower()
    if not cleaned or not _EMAIL_RE.match(cleaned):
        return None
    return cleaned


def _get_runtime_email_config() -> Dict[str, str]:
    """Read server-side email config safely from env/settings without logging secrets."""
    settings = get_settings()
    api_key = (os.getenv("RESEND_API_KEY") or settings.resend_api_key or "").strip()

    from_name = sanitize_header_value(os.getenv("HIREVIX_FROM_NAME") or "Hirevix", max_len=60)
    from_addr = (os.getenv("HIREVIX_FROM_EMAIL") or "").strip()
    if from_addr and "<" not in from_addr:
        email_from = sanitize_header_value(f"{from_name} <{from_addr}>", max_len=160)
    elif from_addr:
        email_from = sanitize_header_value(from_addr, max_len=160)
    else:
        email_from = sanitize_header_value(
            os.getenv("EMAIL_FROM") or settings.email_from or f"{from_name} <onboarding@resend.dev>",
            max_len=160,
        )

    reply_to = sanitize_header_value(
        os.getenv("EMAIL_REPLY_TO") or os.getenv("HIREVIX_SUPPORT_EMAIL") or settings.email_reply_to or "support@hirevix.ai",
        max_len=160,
    )
    app_url = (
        os.getenv("APP_URL")
        or os.getenv("NEXT_PUBLIC_APP_URL")
        or settings.app_url
        or "http://localhost:3000"
    ).strip().rstrip("/")
    support_email = (
        normalize_valid_email(os.getenv("HIREVIX_SUPPORT_EMAIL") or os.getenv("SUPPORT_EMAIL") or settings.support_email)
        or "hirevixai@gmail.com"
    )
    logo_url = (os.getenv("HIREVIX_LOGO_URL") or "").strip()
    webhook_secret = (os.getenv("RESEND_WEBHOOK_SECRET") or settings.resend_webhook_secret or "").strip()
    return {
        "api_key": api_key,
        "email_from": email_from,
        "reply_to": reply_to,
        "app_url": app_url,
        "support_email": support_email,
        "logo_url": logo_url,
        "webhook_secret": webhook_secret,
    }


def get_finance_admin_recipients() -> List[str]:
    """Return validated list of authorized Finance Admin notification addresses."""
    settings = get_settings()
    raw = os.getenv("FINANCE_ADMIN_EMAILS") or settings.finance_admin_emails or ""
    emails: List[str] = []
    for part in raw.split(","):
        valid = normalize_valid_email(part)
        if valid and valid not in emails:
            emails.append(valid)
    return emails


def generate_unsubscribe_token(email: str) -> str:
    """Create HMAC-SHA256 signed token authorizing marketing unsubscribe for an email."""
    norm = normalize_valid_email(email)
    if not norm:
        return ""
    settings = get_settings()
    secret = (settings.jwt_secret or "hirevix-email-hmac-secret").encode("utf-8")
    sig = hmac.new(secret, norm.encode("utf-8"), hashlib.sha256).hexdigest()
    payload = f"{norm}|{sig}".encode("utf-8")
    return base64.urlsafe_b64encode(payload).decode("ascii").rstrip("=")


def verify_unsubscribe_token(token: str) -> Optional[str]:
    """Verify HMAC-SHA256 unsubscribe token and return normalized email if valid."""
    try:
        padded = token + "=" * (-len(token) % 4)
        decoded = base64.urlsafe_b64decode(padded.encode("ascii")).decode("utf-8")
        email_part, sig_part = decoded.rsplit("|", 1)
        norm = normalize_valid_email(email_part)
        if not norm:
            return None
        settings = get_settings()
        secret = (settings.jwt_secret or "hirevix-email-hmac-secret").encode("utf-8")
        expected = hmac.new(secret, norm.encode("utf-8"), hashlib.sha256).hexdigest()
        if hmac.compare_digest(sig_part, expected):
            return norm
    except Exception:
        return None
    return None


def verify_resend_webhook_signature(
    payload_bytes: bytes,
    headers: Dict[str, str],
    webhook_secret: Optional[str] = None,
    tolerance_seconds: int = 300,
) -> Tuple[bool, str]:
    """
    Verify Svix/Resend webhook signature using HMAC-SHA256 (`whsec_<base64>` secret).
    Rejects stale timestamps and invalid signatures using constant-time comparison.
    """
    secret = (webhook_secret if webhook_secret is not None else _get_runtime_email_config()["webhook_secret"]).strip()
    if not secret:
        return False, "Webhook secret is not configured."

    lower_headers = {str(k).lower(): str(v) for k, v in headers.items()}
    svix_id = lower_headers.get("svix-id", "").strip()
    svix_ts = lower_headers.get("svix-timestamp", "").strip()
    svix_sig = lower_headers.get("svix-signature", "").strip()

    if not svix_id or not svix_ts or not svix_sig:
        return False, "Missing required Svix signature headers."

    try:
        ts_int = int(svix_ts)
    except ValueError:
        return False, "Invalid webhook timestamp."

    if abs(time.time() - ts_int) > tolerance_seconds:
        return False, "Webhook timestamp outside replay tolerance window."

    raw_secret = secret[6:] if secret.startswith("whsec_") else secret
    try:
        secret_bytes = base64.b64decode(raw_secret)
    except Exception:
        secret_bytes = raw_secret.encode("utf-8")

    signed_content = f"{svix_id}.{svix_ts}.".encode("utf-8") + payload_bytes
    expected_sig = base64.b64encode(
        hmac.new(secret_bytes, signed_content, hashlib.sha256).digest()
    ).decode("ascii")

    for entry in svix_sig.split(" "):
        entry_clean = entry.strip()
        if not entry_clean or "," not in entry_clean:
            continue
        version, sig_val = entry_clean.split(",", 1)
        if version == "v1" and hmac.compare_digest(sig_val, expected_sig):
            return True, "ok"

    return False, "Webhook signature verification failed."


class EmailService:
    """Centralized Hirevix Email Service powered by Resend REST API."""

    @staticmethod
    def _should_suppress(
        db: Session,
        recipient: str,
        category: str,
        is_marketing: bool,
    ) -> Optional[str]:
        supp = db.query(EmailSuppression).filter_by(email=recipient).first()
        if supp:
            if supp.hard_bounced:
                return "suppressed_hard_bounce"
            if supp.complained:
                return "suppressed_spam_complaint"
            if supp.marketing_unsubscribed and (is_marketing or category.upper() == "MARKETING"):
                return "suppressed_marketing_unsubscribed"
        return None

    @staticmethod
    def send_template_email(
        db: Optional[Session],
        *,
        to_email: str,
        template_name: str,
        context: Optional[Dict[str, Any]] = None,
        email_type: Optional[str] = None,
        category: str = "TRANSACTIONAL",
        user_id: Optional[str] = None,
        idempotency_key: Optional[str] = None,
        reply_to: Optional[str] = None,
        related_entity_type: Optional[str] = None,
        related_entity_id: Optional[str] = None,
        is_marketing: bool = False,
        attachments: Optional[List[Dict[str, str]]] = None,
        metadata: Optional[Dict[str, Any]] = None,
    ) -> Dict[str, Any]:
        """
        Render and send a branded Hirevix email via Resend with idempotency,
        suppression verification, retry-on-transient-error, and EmailLog persistence.
        Never leaks API keys or sensitive tokens.
        """
        recipient = normalize_valid_email(to_email)
        if not recipient:
            return {"success": False, "status": "INVALID_RECIPIENT", "error": "Invalid recipient email address."}

        own_session = False
        if db is None:
            db = SessionLocal()
            own_session = True

        try:
            cfg = _get_runtime_email_config()
            resolved_type = sanitize_header_value(email_type or template_name, max_len=64).upper()
            resolved_cat = sanitize_header_value(category, max_len=32).upper()

            # 1. Idempotency deduplication check
            clean_idem = sanitize_header_value(idempotency_key, max_len=160) if idempotency_key else None
            if clean_idem:
                existing = db.query(EmailLog).filter_by(idempotency_key=clean_idem).first()
                if existing and existing.status in ("SENT", "DELIVERED", "DELAYED"):
                    return {
                        "success": True,
                        "deduplicated": True,
                        "log_id": existing.id,
                        "provider_message_id": existing.provider_message_id,
                        "status": existing.status,
                    }

            # 2. Suppression & unsubscribe verification
            suppression_reason = EmailService._should_suppress(db, recipient, resolved_cat, is_marketing)
            ctx = dict(context or {})
            if is_marketing or resolved_cat in ("MARKETING", "CAREER", "CAREER_UPDATE"):
                unsub_tok = generate_unsubscribe_token(recipient)
                if unsub_tok and not ctx.get("unsubscribe_url"):
                    ctx["unsubscribe_url"] = f"{cfg['app_url']}/api/v1/email/unsubscribe?token={unsub_tok}"

            rendered = render_email_template(
                template_name,
                ctx,
                app_url=cfg["app_url"],
                support_email=cfg["support_email"],
            )
            subject = sanitize_header_value(rendered.subject, max_len=240)

            log_id = f"eml_{uuid.uuid4().hex[:14]}"
            log_row = EmailLog(
                id=log_id,
                idempotency_key=clean_idem,
                email_type=resolved_type,
                category=resolved_cat,
                recipient_email=recipient,
                recipient_user_id=str(user_id) if user_id is not None else None,
                subject=subject,
                status="SUPPRESSED" if suppression_reason else "QUEUED",
                provider="resend",
                attempt_count=0,
                failure_reason=suppression_reason,
                related_entity_type=related_entity_type,
                related_entity_id=str(related_entity_id) if related_entity_id is not None else None,
                meta_json=json.dumps(metadata or {}, default=str) if metadata else None,
            )
            db.add(log_row)
            db.commit()
            db.refresh(log_row)

            if suppression_reason:
                logger.info(f"[Email Suppressed] recipient={recipient} type={resolved_type} reason={suppression_reason}")
                return {
                    "success": False,
                    "log_id": log_row.id,
                    "status": "SUPPRESSED",
                    "reason": suppression_reason,
                }

            if not cfg["api_key"]:
                log_row.status = "FAILED"
                log_row.failure_reason = "RESEND_API_KEY is not configured on the backend."
                db.commit()
                logger.warning(f"[Email Not Sent] Missing RESEND_API_KEY for type={resolved_type}")
                return {
                    "success": False,
                    "log_id": log_row.id,
                    "status": "FAILED",
                    "error": log_row.failure_reason,
                }

            clean_reply_to = normalize_valid_email(reply_to) or normalize_valid_email(cfg["reply_to"])

            payload: Dict[str, Any] = {
                "from": cfg["email_from"],
                "to": [recipient],
                "subject": subject,
                "html": rendered.html,
                "text": rendered.text,
            }
            if clean_reply_to:
                payload["reply_to"] = clean_reply_to
            if attachments:
                payload["attachments"] = attachments

            headers = {
                "Authorization": f"Bearer {cfg['api_key']}",
                "Content-Type": "application/json",
                "User-Agent": "HirevixCareerOS/3.0",
            }
            if clean_idem:
                headers["Idempotency-Key"] = clean_idem

            max_attempts = 3
            last_error: Optional[str] = None
            provider_msg_id: Optional[str] = None

            for attempt in range(1, max_attempts + 1):
                log_row.attempt_count = attempt
                try:
                    with httpx.Client(timeout=12.0) as client:
                        resp = client.post(RESEND_API_ENDPOINT, json=payload, headers=headers)

                    if resp.status_code in (200, 201, 202):
                        data = resp.json() if resp.content else {}
                        provider_msg_id = str(data.get("id") or "")
                        log_row.status = "SENT"
                        log_row.provider_message_id = provider_msg_id or None
                        log_row.sent_at = datetime.utcnow()
                        log_row.failure_reason = None
                        db.commit()
                        logger.info(
                            f"[Email Sent] id={log_row.id} provider_id={provider_msg_id} type={resolved_type} to={recipient}"
                        )
                        return {
                            "success": True,
                            "log_id": log_row.id,
                            "provider_message_id": provider_msg_id,
                            "status": "SENT",
                        }

                    # Safe non-secret error capture
                    try:
                        err_body = resp.json()
                        err_msg = str(err_body.get("message") or resp.text)[:400]
                    except Exception:
                        err_msg = (resp.text or f"HTTP {resp.status_code}")[:400]

                    last_error = f"Resend HTTP {resp.status_code}: {err_msg}"

                    # Permanent 4xx failure (except 429 rate limit) -> do not retry
                    if 400 <= resp.status_code < 500 and resp.status_code != 429:
                        break
                except (httpx.TimeoutException, httpx.NetworkError) as net_ex:
                    last_error = f"Network/Timeout error: {type(net_ex).__name__}"
                except Exception as ex:
                    last_error = f"Dispatch exception: {str(ex)[:300]}"
                    break

                if attempt < max_attempts:
                    time.sleep(0.4 * (2 ** (attempt - 1)))

            log_row.status = "FAILED"
            log_row.failure_reason = last_error or "Unknown email dispatch error"
            db.commit()
            logger.warning(f"[Email Failed] id={log_row.id} type={resolved_type} reason={log_row.failure_reason}")
            return {
                "success": False,
                "log_id": log_row.id,
                "status": "FAILED",
                "error": log_row.failure_reason,
            }
        finally:
            if own_session:
                db.close()

    @staticmethod
    def send_template_email_async(**kwargs: Any) -> None:
        """Dispatch email asynchronously in a background daemon thread using a fresh DB session."""
        kwargs_clean = dict(kwargs)
        kwargs_clean.pop("db", None)

        def _worker() -> None:
            try:
                EmailService.send_template_email(None, **kwargs_clean)
            except Exception as exc:
                logger.warning(f"[Background Email Worker Error]: {exc}")

        threading.Thread(target=_worker, daemon=True).start()

    @staticmethod
    def process_resend_webhook(
        db: Session,
        event_payload: Dict[str, Any],
        svix_id: str,
    ) -> Dict[str, Any]:
        """Idempotently process a verified Resend webhook event and update EmailLog/EmailSuppression."""
        event_type = str(event_payload.get("type") or "").strip()
        data = event_payload.get("data") or {}
        message_id = str(data.get("email_id") or data.get("id") or "").strip()

        clean_svix = sanitize_header_value(svix_id, max_len=128)
        if clean_svix:
            already = db.query(EmailWebhookEvent).filter_by(svix_id=clean_svix).first()
            if already:
                return {"processed": False, "idempotent": True, "event_type": event_type}
            db.add(
                EmailWebhookEvent(
                    svix_id=clean_svix,
                    event_type=event_type[:64],
                    provider_message_id=message_id[:128] if message_id else None,
                )
            )

        status_map = {
            "email.sent": "SENT",
            "email.delivered": "DELIVERED",
            "email.delivery_delayed": "DELAYED",
            "email.bounced": "BOUNCED",
            "email.complained": "COMPLAINED",
            "email.failed": "FAILED",
        }
        new_status = status_map.get(event_type)
        updated_log = False

        if message_id and new_status:
            log_row = db.query(EmailLog).filter_by(provider_message_id=message_id).first()
            if log_row:
                log_row.status = new_status
                if new_status == "DELIVERED" and not log_row.delivered_at:
                    log_row.delivered_at = datetime.utcnow()
                if new_status in ("BOUNCED", "COMPLAINED", "FAILED"):
                    reason = (
                        (data.get("bounce") or {}).get("message")
                        or data.get("reason")
                        or f"Resend event: {event_type}"
                    )
                    log_row.failure_reason = str(reason)[:500]
                updated_log = True

        # Suppression enforcement for hard bounces / complaints
        if event_type in ("email.bounced", "email.complained"):
            recipients = data.get("to") or []
            if isinstance(recipients, str):
                recipients = [recipients]
            for raw_r in recipients:
                valid_r = normalize_valid_email(raw_r)
                if not valid_r:
                    continue
                supp = db.query(EmailSuppression).filter_by(email=valid_r).first()
                if not supp:
                    supp = EmailSuppression(email=valid_r)
                    db.add(supp)
                if event_type == "email.bounced":
                    supp.hard_bounced = True
                    supp.reason = "Resend webhook bounce"
                elif event_type == "email.complained":
                    supp.complained = True
                    supp.reason = "Resend spam complaint"

        db.commit()
        return {
            "processed": True,
            "idempotent": False,
            "event_type": event_type,
            "provider_message_id": message_id,
            "updated_log": updated_log,
        }

    @staticmethod
    def retry_failed_log(db: Session, log_id: str) -> Dict[str, Any]:
        """Safely mark a failed non-suppressed EmailLog entry for retry verification."""
        row = db.query(EmailLog).filter_by(id=log_id).first()
        if not row:
            return {"success": False, "error": "Email log entry not found."}
        if row.status in ("DELIVERED", "SUPPRESSED"):
            return {"success": False, "error": f"Cannot retry email in status '{row.status}'."}

        # Replay via generic career_update notice with non-sensitive context only if safe
        res = EmailService.send_template_email(
            db,
            to_email=row.recipient_email,
            template_name="career_update",
            context={
                "title": row.subject.replace("Hirevix â€” ", ""),
                "message": "This is a requested delivery retry of your recent Hirevix notification.",
                "category": row.category,
            },
            email_type=row.email_type,
            category=row.category,
            user_id=row.recipient_user_id,
            related_entity_type=row.related_entity_type,
            related_entity_id=row.related_entity_id,
        )
        return res
