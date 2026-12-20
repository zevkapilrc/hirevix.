"""
Persistent Login OTP Challenge Model & Production-Secure API (`/api/v1/auth/otp`)
Security guarantees:
- Cryptographically secure 6-digit OTP via `secrets.randbelow(10)`
- ONLY HMAC-SHA256 hash stored in DB (never plaintext code!)
- 5-minute expiry
- Max 5 incorrect attempts per challenge
- 60-second resend cooldown (invalidates previous unused OTPs for that email)
- Single-use (`used_at` set upon verification)
- Never exposes OTP in HTTP responses, URLs, or logs
- Issues `HttpOnly`, `SameSite=Lax` signed session cookie upon verification
- If Resend delivery fails, returns error and does NOT claim OTP was sent
"""

import hashlib
import hmac
import secrets
import uuid
from datetime import datetime, timedelta, timezone
from typing import Optional

from fastapi import APIRouter, Depends, HTTPException, Request, Response, status
from pydantic import BaseModel
from sqlalchemy import Column, DateTime, Integer, String, Index
from sqlalchemy.orm import Session

from app.config import get_settings
from app.database import Base, get_db, engine
from app.services.email_service import EmailService, normalize_valid_email

router = APIRouter(prefix="/api/v1/auth/otp", tags=["Login OTP Verification"])

OTP_EXPIRY_SECONDS = 300       # 5 minutes
OTP_RESEND_COOLDOWN = 60       # 60 seconds
OTP_MAX_ATTEMPTS = 5           # 5 wrong attempts max
OTP_COOKIE_NAME = "hv_otp_verified"


def _utcnow() -> datetime:
    return datetime.now(timezone.utc)


def _otp_secret() -> bytes:
    s = get_settings()
    return (s.jwt_secret or "hirevix-otp-hmac-dev-key").encode("utf-8")


def _hash_otp(challenge_id: str, code: str) -> str:
    msg = f"{challenge_id}:{code.strip()}".encode("utf-8")
    return hmac.new(_otp_secret(), msg, hashlib.sha256).hexdigest()


def _sign_verified_cookie(email: str, challenge_id: str) -> str:
    exp = int((_utcnow() + timedelta(days=1)).timestamp())
    payload = f"{email}|{challenge_id}|{exp}"
    sig = hmac.new(_otp_secret(), payload.encode("utf-8"), hashlib.sha256).hexdigest()
    return f"{payload}|{sig}"


class LoginOtpChallenge(Base):
    __tablename__ = "login_otp_challenges"

    id = Column(String(64), primary_key=True, index=True)
    email = Column(String(255), nullable=False, index=True)
    firebase_uid = Column(String(128), nullable=True, index=True)
    otp_hash = Column(String(128), nullable=False)
    ip_address = Column(String(64), nullable=True)

    attempts = Column(Integer, default=0, nullable=False)
    max_attempts = Column(Integer, default=OTP_MAX_ATTEMPTS, nullable=False)

    created_at = Column(DateTime(timezone=True), default=_utcnow, nullable=False)
    expires_at = Column(DateTime(timezone=True), nullable=False, index=True)
    used_at = Column(DateTime(timezone=True), nullable=True)
    invalidated_at = Column(DateTime(timezone=True), nullable=True)

    __table_args__ = (
        Index("ix_login_otp_email_active", "email", "used_at", "invalidated_at"),
    )


# Ensure table exists safely
try:
    LoginOtpChallenge.__table__.create(bind=engine, checkfirst=True)
except Exception:
    pass


class RequestOtpBody(BaseModel):
    email: str
    firebase_uid: Optional[str] = None
    display_name: Optional[str] = None


class VerifyOtpBody(BaseModel):
    challenge_id: str
    email: str
    code: str


@router.post("/request")
def request_login_otp(body: RequestOtpBody, request: Request, db: Session = Depends(get_db)):
    """Generate a CSPRNG 6-digit OTP, store only its HMAC hash, and send via Resend."""
    email = normalize_valid_email(body.email)
    if not email:
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="Please enter a valid email address.")

    now = _utcnow()
    client_ip = request.client.host if request.client else "unknown"

    # Enforce 60-second resend cooldown per email
    latest = (
        db.query(LoginOtpChallenge)
        .filter(LoginOtpChallenge.email == email, LoginOtpChallenge.invalidated_at.is_(None))
        .order_by(LoginOtpChallenge.created_at.desc())
        .first()
    )
    if latest:
        created = latest.created_at
        if created.tzinfo is None:
            created = created.replace(tzinfo=timezone.utc)
        elapsed = (now - created).total_seconds()
        if elapsed < OTP_RESEND_COOLDOWN:
            wait = int(OTP_RESEND_COOLDOWN - elapsed) + 1
            raise HTTPException(
                status_code=status.HTTP_429_TOO_MANY_REQUESTS,
                detail=f"Please wait {wait} seconds before requesting another verification code.",
            )

    # Invalidate any prior unused challenges for this email
    db.query(LoginOtpChallenge).filter(
        LoginOtpChallenge.email == email,
        LoginOtpChallenge.used_at.is_(None),
        LoginOtpChallenge.invalidated_at.is_(None),
    ).update({LoginOtpChallenge.invalidated_at: now}, synchronize_session=False)

    # Generate CSPRNG 6-digit code & HMAC hash
    challenge_id = f"otp_{uuid.uuid4().hex}"
    code = "".join(str(secrets.randbelow(10)) for _ in range(6))
    otp_hash = _hash_otp(challenge_id, code)

    # Send branded email via Resend BEFORE marking challenge active
    send_res = EmailService.send_template_email(
        db,
        to_email=email,
        template_name="login_otp",
        context={
            "name": (body.display_name or "").strip() or "there",
            "code": code,
            "expires_in_minutes": 5,
        },
        email_type="LOGIN_OTP",
        category="AUTH",
        related_entity_type="login_otp",
        related_entity_id=challenge_id,
    )

    if not send_res.get("success"):
        db.rollback()
        err_msg = send_res.get("error") or "Email delivery service is temporarily unavailable."
        raise HTTPException(
            status_code=status.HTTP_503_SERVICE_UNAVAILABLE,
            detail=f"Unable to deliver verification code right now. {err_msg}",
        )

    rec = LoginOtpChallenge(
        id=challenge_id,
        email=email,
        firebase_uid=body.firebase_uid,
        otp_hash=otp_hash,
        ip_address=client_ip[:64],
        attempts=0,
        max_attempts=OTP_MAX_ATTEMPTS,
        created_at=now,
        expires_at=now + timedelta(seconds=OTP_EXPIRY_SECONDS),
    )
    db.add(rec)
    db.commit()

    # NEVER return the OTP code!
    return {
        "success": True,
        "challengeId": challenge_id,
        "expiresInSeconds": OTP_EXPIRY_SECONDS,
        "resendCooldownSeconds": OTP_RESEND_COOLDOWN,
        "message": "A 6-digit verification code has been sent to your email address.",
    }


@router.post("/verify")
def verify_login_otp(body: VerifyOtpBody, response: Response, db: Session = Depends(get_db)):
    """Verify submitted 6-digit OTP via constant-time HMAC compare and issue HttpOnly cookie."""
    email = normalize_valid_email(body.email)
    code = (body.code or "").strip()
    if not email or len(code) != 6 or not code.isdigit():
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="Please enter the 6-digit verification code.")

    now = _utcnow()
    rec = (
        db.query(LoginOtpChallenge)
        .filter(LoginOtpChallenge.id == body.challenge_id, LoginOtpChallenge.email == email)
        .first()
    )
    if not rec:
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="Invalid or expired verification code.")

    if rec.used_at is not None or rec.invalidated_at is not None:
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="This verification code has already been used or replaced. Please request a new one.")

    expires = rec.expires_at
    if expires.tzinfo is None:
        expires = expires.replace(tzinfo=timezone.utc)
    if now > expires:
        rec.invalidated_at = now
        db.commit()
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="This verification code has expired. Please request a new one.")

    if rec.attempts >= rec.max_attempts:
        rec.invalidated_at = now
        db.commit()
        raise HTTPException(
            status_code=status.HTTP_429_TOO_MANY_REQUESTS,
            detail="Too many incorrect attempts. Please request a new verification code.",
        )

    expected_hash = _hash_otp(rec.id, code)
    if not hmac.compare_digest(expected_hash, rec.otp_hash):
        rec.attempts += 1
        remaining = max(rec.max_attempts - rec.attempts, 0)
        if remaining == 0:
            rec.invalidated_at = now
        db.commit()
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail=f"Incorrect verification code. {remaining} attempt(s) remaining." if remaining > 0 else "Too many incorrect attempts. Please request a new code.",
        )

    # Mark single-use OTP consumed
    rec.used_at = now
    db.commit()

    settings = get_settings()
    is_prod = (settings.environment or "").strip().lower() in {"production", "prod"}
    cookie_val = _sign_verified_cookie(email, rec.id)
    response.set_cookie(
        key=OTP_COOKIE_NAME,
        value=cookie_val,
        httponly=True,
        samesite="lax",
        secure=is_prod,
        max_age=86400,
        path="/",
    )

    return {
        "success": True,
        "verified": True,
        "email": email,
    }
