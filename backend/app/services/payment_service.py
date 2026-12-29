"""
Hirevix Enterprise Payment Operations Service
Core business logic for UPI QR payment lifecycle, duplicate UTR protection,
tamper-proof price enforcement, proof storage, and admin audit verification.
"""

import os
import uuid
import re
from datetime import datetime, timedelta
from typing import Dict, Any, List, Optional, Tuple

from sqlalchemy.orm import Session
from sqlalchemy import func, or_
from fastapi import UploadFile, HTTPException, status

from ..models.payment import Payment, Subscription, PaymentAuditLog, PaymentConfig
from ..models.user import User
from ..core.plans import get_plan, normalize_plan_id, PlanTier
from ..core.admin_auth import is_admin_email_authorized


# ── CONFIGURATION & CONSTANTS ──
_DEFAULT_UPLOAD_ROOT = (
    "/tmp/hirevix_uploads"
    if os.getenv("VERCEL")
    else os.path.abspath(os.path.join(os.path.dirname(__file__), "..", "..", "uploads"))
)
PROOFS_UPLOAD_DIR = os.path.join(_DEFAULT_UPLOAD_ROOT, "payment_proofs")
try:
    os.makedirs(PROOFS_UPLOAD_DIR, exist_ok=True)
except OSError:
    PROOFS_UPLOAD_DIR = os.path.join("/tmp", "hirevix_uploads", "payment_proofs")
    os.makedirs(PROOFS_UPLOAD_DIR, exist_ok=True)

ALLOWED_IMAGE_EXTENSIONS = {".png", ".jpg", ".jpeg", ".webp", ".pdf"}
ALLOWED_MIME_TYPES = {"image/png", "image/jpeg", "image/pjpeg", "image/webp", "application/pdf"}
MAX_PROOF_FILE_SIZE_BYTES = 4 * 1024 * 1024  # 4 MB (safely under Vercel 4.5 MB serverless payload limit)


def validate_proof_magic_bytes(content: bytes, ext: str) -> bool:
    """
    Verify actual file content matches declared file extension using magic bytes.
    Prevents disguised executables, scripts, or HTML polyglots from being uploaded.
    """
    if len(content) < 4:
        return False
    ext = ext.lower()
    if ext == ".png":
        return content.startswith(b"\x89PNG\r\n\x1a\n")
    elif ext in (".jpg", ".jpeg"):
        return content.startswith(b"\xff\xd8\xff")
    elif ext == ".webp":
        return content.startswith(b"RIFF") and len(content) >= 12 and content[8:12] == b"WEBP"
    elif ext == ".pdf":
        return content.startswith(b"%PDF-")
    return False


def dispatch_payment_notification(
    db: Session,
    user_id: int,
    event_type: str,
    title: str,
    message: str,
    action_url: str = "/billing",
    payment_id: Optional[str] = None,
    priority: str = "HIGH",
) -> None:
    """Persists a real in-app notification in the notifications table for the user's verified UID."""
    try:
        from ..models.user import User
        from .notification_service import NotificationService

        user = db.query(User).filter(User.id == user_id).first()
        notif_uid = str(user.firebase_uid or user.id) if user else str(user_id)
        NotificationService.create_and_dispatch(
            db=db,
            user_id=notif_uid,
            category="BILLING",
            event_type=event_type,
            title=title,
            message=message,
            action_url=action_url,
            priority=priority,
            channels=["IN_APP"],
            source_event_id=f"{event_type}:{payment_id}" if payment_id else None,
            related_entity_type="payment",
            related_entity_id=payment_id,
            bypass_quiet_hours=True,
        )
    except Exception as exc:
        logger.warning(f"[PaymentNotification] Failed to persist notification for user_id={user_id}: {exc}")


def dispatch_notification_safe(user_id: int, message: str):
    """Legacy safe notification helper (kept for compatibility)."""
    try:
        import asyncio
        from .notifications import send_notification
        try:
            loop = asyncio.get_event_loop()
            if loop.is_running():
                loop.create_task(send_notification(user_id, message))
            else:
                loop.run_until_complete(send_notification(user_id, message))
        except Exception:
            pass
    except Exception:
        pass


def get_upi_id() -> str:
    """Retrieve merchant UPI ID from environment."""
    return os.getenv("UPI_ID", "zevkapil@axl").strip()


def get_payment_business_name() -> str:
    """Retrieve official business name for UPI string."""
    return os.getenv("PAYMENT_BUSINESS_NAME", "KAPIL DEV C").strip()


def generate_payment_id(db: Session) -> str:
    """
    Generate the single authoritative server-side payment & order identifier.
    Format: HVX-YYYYMMDD-000123
    Used consistently across DB, UPI note, QR, UI, and Admin Console.
    """
    date_str = datetime.utcnow().strftime("%Y%m%d")
    prefix = f"HVX-{date_str}-"

    # Count existing payments created today for a readable sequence number
    today_start = datetime.utcnow().replace(hour=0, minute=0, second=0, microsecond=0)
    count_today = db.query(Payment).filter(Payment.created_at >= today_start).count()
    seq_number = count_today + 1

    candidate = f"{prefix}{seq_number:06d}"

    # Ensure collision-free across both payment_id and order_id
    while db.query(Payment).filter((Payment.payment_id == candidate) | (Payment.order_id == candidate)).first():
        seq_number += 1
        candidate = f"{prefix}{seq_number:06d}"

    return candidate


def build_upi_payment_uri(upi_id: str, business_name: str, amount: float, order_id: str) -> str:
    """
    Generate dynamic UPI standard deep-link URI.
    Format: upi://pay?pa=...&pn=...&mc=0000&mode=02&purpose=00&am=...&cu=INR&tn=...&tr=...
    """
    clean_name = re.sub(r"[^a-zA-Z0-9 ]", "", business_name).replace(" ", "%20")
    formatted_amount = f"{amount:.2f}".rstrip("0").rstrip(".")
    return f"upi://pay?pa={upi_id}&pn={clean_name}&mc=0000&mode=02&purpose=00&am={formatted_amount}&cu=INR&tn={order_id}&tr={order_id}"


class PaymentService:
    @staticmethod
    def get_payment_config(db: Session) -> PaymentConfig:
        """
        Retrieve authoritative merchant payment configuration from DB or bootstrap defaults.
        Guarantees that official merchant UPI destination is dynamically configurable and persistent.
        """
        config = db.query(PaymentConfig).filter_by(key="default").first()
        default_qr = os.getenv("PAYMENT_QR_IMAGE_URL", "/images/hirevix_upi_qr.png").strip()
        default_upi = os.getenv("UPI_ID", "zevkapil@axl").strip()
        default_payee = os.getenv("PAYMENT_BUSINESS_NAME", "KAPIL DEV C").strip()
        if not config:
            config = PaymentConfig(
                key="default",
                payee_name=default_payee,
                upi_id=default_upi,
                currency="INR",
                is_active=True,
                qr_image_url=default_qr,
                instructions="Scan the official UPI QR code with any UPI app (Google Pay, PhonePe, Paytm, BHIM) and enter the exact amount. Copy and paste the 12-digit UTR transaction reference number and upload the screenshot receipt below.",
                support_email="support@hirevix.ai",
            )
            db.add(config)
            db.commit()
            db.refresh(config)
        elif not config.qr_image_url:
            config.qr_image_url = default_qr
            db.commit()
            db.refresh(config)
        return config

    @staticmethod
    def update_payment_config(
        db: Session,
        admin_email: str,
        payee_name: Optional[str] = None,
        upi_id: Optional[str] = None,
        is_active: Optional[bool] = None,
        instructions: Optional[str] = None,
        support_email: Optional[str] = None,
        qr_image_url: Optional[str] = None,
    ) -> PaymentConfig:
        """
        Update official merchant payment configuration.
        Restricted to verified administrators; logged to audit stream.
        """
        config = PaymentService.get_payment_config(db)
        before_state = config.to_dict()

        if payee_name is not None and payee_name.strip():
            config.payee_name = payee_name.strip()
        if upi_id is not None and upi_id.strip():
            config.upi_id = upi_id.strip()
        if is_active is not None:
            config.is_active = is_active
        if instructions is not None:
            config.instructions = instructions.strip()
        if support_email is not None and support_email.strip():
            config.support_email = support_email.strip()
        if qr_image_url is not None:
            config.qr_image_url = qr_image_url.strip()

        config.updated_at = datetime.utcnow()
        config.updated_by = admin_email
        db.commit()
        db.refresh(config)

        # Audit Log
        audit = PaymentAuditLog(
            log_id=f"log_{uuid.uuid4().hex[:8]}",
            admin_id=admin_email,
            action="UPDATE_PAYMENT_CONFIG",
            target_type="CONFIG",
            target_id="PAYMENT_CONFIG",
            details=f"Admin {admin_email} updated official payment destination configuration.",
            metadata_json={"before": before_state, "after": config.to_dict()}
        )
        db.add(audit)
        db.commit()

        return config

    @staticmethod
    def create_payment_order(
        db: Session,
        user: User,
        plan_id: str,
        seats: int = 1,
    ) -> Dict[str, Any]:
        """
        Step 1: Initialize payment record and generate dynamic UPI QR parameters.
        Server calculates plan price and seat multiplier; frontend amounts are not trusted.
        """
        config = PaymentService.get_payment_config(db)
        if not config.is_active:
            raise HTTPException(
                status_code=status.HTTP_503_SERVICE_UNAVAILABLE,
                detail="Manual UPI payment gateway is temporarily paused for maintenance. Please try again shortly."
            )
        if not config.upi_id or not config.upi_id.strip():
            raise HTTPException(
                status_code=status.HTTP_503_SERVICE_UNAVAILABLE,
                detail="Official merchant payment configuration is not yet set. Please contact support."
            )

        canonical_plan_id = normalize_plan_id(plan_id)
        plan_details = get_plan(canonical_plan_id)

        if not plan_details.get("is_paid"):
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail="Selected plan is free and does not require a payment transaction."
            )

        validated_seats = max(1, int(seats or 1)) if plan_details.get("is_per_seat") else 1
        unit_price = float(plan_details["price"])
        amount = round(unit_price * validated_seats, 2)
        currency = plan_details.get("currency", "INR")
        selected_plan = plan_details.get("name", canonical_plan_id)
        now = datetime.utcnow()
        expiry_at = now + timedelta(hours=2)

        # Reuse any unexpired pending/initiated order for the same user, plan & seats
        existing_order = (
            db.query(Payment)
            .filter(
                Payment.user_id == user.id,
                Payment.plan_id == canonical_plan_id,
                Payment.payment_status.in_(["initiated", "pending"]),
                Payment.transaction_reference.is_(None),
                Payment.seats == validated_seats,
            )
            .order_by(Payment.created_at.desc())
            .first()
        )
        if existing_order and (not existing_order.expiry_at or existing_order.expiry_at > now):
            canonical_order_id = existing_order.payment_id
            if existing_order.order_id != canonical_order_id:
                existing_order.order_id = canonical_order_id
                db.commit()
            upi_uri = build_upi_payment_uri(
                upi_id=config.upi_id,
                business_name=config.payee_name,
                amount=float(existing_order.amount),
                order_id=canonical_order_id,
            )
            is_annual = (
                "950" in str(existing_order.plan_id)
                or "199" in str(existing_order.plan_id)
                or "annual" in str(existing_order.plan_id).lower()
                or "yearly" in str(existing_order.plan_id).lower()
            )
            return {
                "payment_id": existing_order.payment_id,
                "order_id": canonical_order_id,
                "plan_id": existing_order.plan_id,
                "plan_name": existing_order.selected_plan,
                "billing_interval": "yearly" if is_annual else "monthly",
                "duration_days": 365 if is_annual else 30,
                "amount": float(existing_order.amount),
                "seats": existing_order.seats or 1,
                "currency": existing_order.currency,
                "upi_id": config.upi_id,
                "business_name": config.payee_name,
                "upi_uri": upi_uri,
                "qr_image_url": config.qr_image_url or "/images/hirevix_upi_qr.png",
                "instructions": config.instructions,
                "payment_status": existing_order.payment_status,
                "verification_status": existing_order.verification_status,
                "expiry_at": existing_order.expiry_at.isoformat() if existing_order.expiry_at else (existing_order.created_at + timedelta(hours=2)).isoformat(),
                "created_at": existing_order.created_at.isoformat() if existing_order.created_at else now.isoformat(),
            }

        # Generate ONE authoritative server-side ID for both payment_id and order_id
        payment_id = generate_payment_id(db)
        order_id = payment_id
        merchant_upi_id = config.upi_id
        business_name = config.payee_name

        # Build dynamic UPI URI
        upi_uri = build_upi_payment_uri(
            upi_id=merchant_upi_id,
            business_name=business_name,
            amount=amount,
            order_id=order_id,
        )

        # Create database record strictly in 'initiated' status (NOT in Admin approval queue until proof is submitted)
        payment = Payment(
            payment_id=payment_id,
            order_id=order_id,
            user_id=user.id,
            user_name=user.name or user.email.split("@")[0],
            user_email=user.email.lower(),
            plan_id=canonical_plan_id,
            selected_plan=selected_plan,
            amount=amount,
            seats=validated_seats,
            expiry_at=expiry_at,
            currency=currency,
            payment_method="UPI",
            upi_id=merchant_upi_id,
            payment_status="initiated",
            verification_status="not_submitted",
        )
        db.add(payment)
        db.commit()
        db.refresh(payment)

        # Log audit trail
        audit = PaymentAuditLog(
            log_id=f"log_{uuid.uuid4().hex[:8]}",
            admin_id=user.email,
            action="PAYMENT_CREATED",
            target_type="PAYMENT",
            target_id=payment_id,
            details=f"Order created for {user.email} - Plan {selected_plan} ({validated_seats} seats, ₹{amount})",
            metadata_json={
                "order_id": order_id,
                "amount": amount,
                "seats": validated_seats,
                "plan_id": canonical_plan_id,
                "expiry_at": expiry_at.isoformat(),
            }
        )
        db.add(audit)
        db.commit()

        return {
            "payment_id": payment_id,
            "order_id": order_id,
            "plan_id": canonical_plan_id,
            "plan_name": selected_plan,
            "billing_interval": plan_details.get("billing_interval", "monthly"),
            "duration_days": plan_details.get("duration_days", 30),
            "amount": amount,
            "seats": validated_seats,
            "currency": currency,
            "upi_id": merchant_upi_id,
            "business_name": business_name,
            "upi_uri": upi_uri,
            "qr_image_url": config.qr_image_url or "/images/phonepe_qr_card.png",
            "instructions": config.instructions,
            "payment_status": payment.payment_status,
            "verification_status": payment.verification_status,
            "expiry_at": expiry_at.isoformat(),
            "created_at": payment.created_at.isoformat(),
        }

    @staticmethod
    async def submit_payment_proof(
        db: Session,
        user: User,
        payment_id: str,
        transaction_reference: str,
        screenshot_file: Optional[UploadFile] = None,
    ) -> Dict[str, Any]:
        """
        Step 2: User submits UTR and optional screenshot/receipt proof.
        Validates UTR, checks duplicate UTRs, verifies screenshot file content with magic bytes,
        and transitions payment to 'submitted' / 'pending'.
        """
        # Row-level lock on PostgreSQL (no-op on SQLite) to prevent concurrent double-approval races
        clean_payment_id = str(payment_id or "").strip()
        payment = (
            db.query(Payment)
            .filter_by(payment_id=clean_payment_id)
            .with_for_update()
            .first()
        )
        if not payment:
            # Fallback to search by order_id
            payment = db.query(Payment).filter_by(order_id=clean_payment_id).first()

        if not payment:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail=f"Payment order '{clean_payment_id}' not found."
            )

        # Ensure user owns this payment or is admin
        if payment.user_id != user.id and user.role != "admin" and not (user.email and is_admin_email_authorized(user.email)):
            raise HTTPException(
                status_code=status.HTTP_403_FORBIDDEN,
                detail="You are not authorized to modify this payment record."
            )

        if payment.payment_status in ("verified", "approved"):
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail="This payment has already been verified and approved."
            )

        # Check order expiry
        now = datetime.utcnow()
        if payment.expiry_at and now > payment.expiry_at:
            payment.payment_status = "expired"
            db.commit()
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail="This payment order has expired. Please initiate a fresh order from pricing."
            )

        clean_utr = re.sub(r"\s+", "", str(transaction_reference or ""))
        if not re.fullmatch(r"\d{12}", clean_utr):
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail="Please enter a valid 12-digit numeric UPI Transaction / UTR reference number."
            )

        # Idempotent retry: if this exact order was already submitted with the same UTR and no new file, return success
        has_new_screenshot = screenshot_file is not None and bool(screenshot_file.filename)
        if (
            payment.payment_status == "submitted"
            and payment.transaction_reference == clean_utr
            and not has_new_screenshot
        ):
            return {
                "payment_id": payment.payment_id,
                "order_id": payment.payment_id,
                "transaction_reference": payment.transaction_reference,
                "payment_status": payment.payment_status,
                "verification_status": payment.verification_status,
                "screenshot_url": payment.screenshot_url,
                "message": "Your payment proof has already been submitted and is awaiting verification.",
            }

        # Enforce mandatory transaction screenshot receipt
        if not has_new_screenshot and not payment.screenshot_path:
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail="Transaction screenshot / payment receipt is strictly required for manual UPI verification."
            )

        # ── DUPLICATE PAYMENT PROTECTION ──
        existing_utr = (
            db.query(Payment)
            .filter(
                func.lower(Payment.transaction_reference) == clean_utr.lower(),
                Payment.payment_id != payment.payment_id,
            )
            .first()
        )
        if existing_utr:
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail="This transaction reference has already been submitted for another order."
            )

        # ── PAYMENT SCREENSHOT STORAGE & VALIDATION ──
        screenshot_path = payment.screenshot_path
        screenshot_url = payment.screenshot_url

        if has_new_screenshot:
            file_ext = os.path.splitext(screenshot_file.filename)[1].lower()
            if file_ext not in ALLOWED_IMAGE_EXTENSIONS:
                raise HTTPException(
                    status_code=status.HTTP_400_BAD_REQUEST,
                    detail=f"Invalid file format '{file_ext}'. Allowed formats: PNG, JPG, JPEG, WEBP, PDF."
                )

            # Read and validate size
            content = await screenshot_file.read()
            if len(content) > MAX_PROOF_FILE_SIZE_BYTES:
                raise HTTPException(
                    status_code=status.HTTP_400_BAD_REQUEST,
                    detail=f"File size exceeds maximum limit of 5MB ({len(content) / (1024 * 1024):.1f}MB uploaded)."
                )

            # Enforce magic bytes verification on file content
            if not validate_proof_magic_bytes(content, file_ext):
                raise HTTPException(
                    status_code=status.HTTP_400_BAD_REQUEST,
                    detail="File content does not match its file extension. Please upload a genuine image or PDF receipt."
                )

            # Safe random server-side filename (prevents directory traversal)
            safe_filename = f"{payment.payment_id}_{uuid.uuid4().hex[:8]}{file_ext}"
            from .blob_storage import is_vercel_blob_configured, upload_private_blob

            if is_vercel_blob_configured():
                mime_map = {
                    ".png": "image/png",
                    ".jpg": "image/jpeg",
                    ".jpeg": "image/jpeg",
                    ".webp": "image/webp",
                    ".pdf": "application/pdf",
                }
                blob_url, blob_err = upload_private_blob(
                    pathname=f"payment_proofs/{safe_filename}",
                    content=content,
                    content_type=mime_map.get(file_ext.lower(), "application/octet-stream"),
                )
                if not blob_url:
                    raise HTTPException(
                        status_code=status.HTTP_502_BAD_GATEWAY,
                        detail=f"Failed to store payment proof securely: {blob_err}",
                    )
                screenshot_path = blob_url
            else:
                saved_path = os.path.join(PROOFS_UPLOAD_DIR, safe_filename)
                with open(saved_path, "wb") as f:
                    f.write(content)
                screenshot_path = saved_path

            screenshot_url = f"/api/payments/{payment.payment_id}/proof"

        # Update Payment record
        payment.transaction_reference = clean_utr
        payment.screenshot_path = screenshot_path
        payment.screenshot_url = screenshot_url
        payment.action_required_note = None  # Clear any clarification notice upon resubmission
        payment.payment_status = "submitted"
        payment.verification_status = "pending"
        payment.updated_at = now

        db.commit()
        db.refresh(payment)

        # Audit Log
        audit = PaymentAuditLog(
            log_id=f"log_{uuid.uuid4().hex[:8]}",
            admin_id=user.email,
            action="PAYMENT_SUBMITTED",
            target_type="PAYMENT",
            target_id=payment.payment_id,
            details=f"Payment submitted with UTR: {clean_utr}. Proof attached: {bool(screenshot_path)}",
            metadata_json={"utr": clean_utr, "has_screenshot": bool(screenshot_path)}
        )
        db.add(audit)
        db.commit()

        # Send in-app notification
        dispatch_notification_safe(
            user.id,
            "Payment proof submitted successfully. Your request is now queued for administrator verification."
        )

        # Send Resend confirmation to candidate + Finance Admin verification alert
        try:
            from .email_service import EmailService, get_finance_admin_recipients

            ts_str = now.strftime("%d %b %Y, %H:%M UTC")
            if payment.user_email:
                EmailService.send_template_email_async(
                    to_email=payment.user_email,
                    template_name="payment_received",
                    context={
                        "name": user.name or payment.user_email.split("@")[0],
                        "order_id": payment.order_id,
                        "plan": payment.selected_plan,
                        "amount": f"{payment.amount:.0f}",
                        "utr": clean_utr,
                    },
                    email_type="PAYMENT_RECEIVED",
                    category="PAYMENT",
                    user_id=str(payment.user_id),
                    idempotency_key=f"payment_received:{payment.payment_id}:{clean_utr}",
                    related_entity_type="payment",
                    related_entity_id=payment.payment_id,
                )

            for fin_admin in get_finance_admin_recipients():
                EmailService.send_template_email_async(
                    to_email=fin_admin,
                    template_name="admin_pending_payment",
                    context={
                        "user_name": user.name or payment.user_email,
                        "user_email": payment.user_email,
                        "order_id": payment.order_id,
                        "plan": payment.selected_plan,
                        "amount": f"{payment.amount:.0f}",
                        "utr": clean_utr,
                        "timestamp": ts_str,
                    },
                    email_type="ADMIN_PENDING_PAYMENT",
                    category="ADMIN",
                    idempotency_key=f"admin_pending:{payment.payment_id}:{clean_utr}:{fin_admin}",
                    related_entity_type="payment",
                    related_entity_id=payment.payment_id,
                )
        except Exception:
            pass

        return {
            "success": True,
            "message": "Payment submitted successfully.",
            "sub_message": "Your payment is under verification. Pro access will be activated after admin verification.",
            "payment": payment.to_dict(),
        }

    @staticmethod
    def request_more_information(
        db: Session,
        payment_id: str,
        admin_email: str,
        note: str,
    ) -> Dict[str, Any]:
        """
        Operator action: Request clarification or updated screenshot proof from candidate.
        Transitions payment to 'action_required' state and dispatches in-app notification.
        """
        payment = PaymentService.get_payment_by_id(db, payment_id)
        if not payment:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail=f"Payment record '{payment_id}' not found."
            )

        clean_note = (note or "").strip()
        if not clean_note:
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail="A clarification note explaining what is required from the candidate is required."
            )

        now = datetime.utcnow()
        payment.payment_status = "action_required"
        payment.verification_status = "action_required"
        payment.action_required_note = clean_note
        payment.updated_at = now

        audit = PaymentAuditLog(
            log_id=f"log_{uuid.uuid4().hex[:8]}",
            admin_id=admin_email,
            action="PAYMENT_ACTION_REQUIRED",
            target_type="PAYMENT",
            target_id=payment.payment_id,
            details=f"Admin {admin_email} requested clarification: {clean_note}",
            metadata_json={"note": clean_note, "utr": payment.transaction_reference}
        )
        db.add(audit)
        db.commit()
        db.refresh(payment)

        dispatch_notification_safe(
            payment.user_id,
            f"Payment Clarification Required: On order {payment.order_id}, the finance team requested: \"{clean_note}\". Please update your submission from your billing page."
        )

        try:
            from .email_service import EmailService
            if payment.user_email:
                EmailService.send_template_email_async(
                    to_email=payment.user_email,
                    template_name="payment_action_required",
                    context={
                        "name": payment.user_email.split("@")[0],
                        "order_id": payment.order_id,
                        "note": clean_note,
                    },
                    email_type="PAYMENT_ACTION_REQUIRED",
                    category="PAYMENT",
                    user_id=str(payment.user_id),
                    related_entity_type="payment",
                    related_entity_id=payment.payment_id,
                )
        except Exception:
            pass

        return {
            "success": True,
            "message": "Clarification request dispatched to candidate.",
            "payment": payment.to_dict(),
        }

    @staticmethod
    def verify_and_approve_payment(
        db: Session,
        payment_id: str,
        admin_email: str,
        admin_note: str = "Payment verified against trusted merchant records.",
    ) -> Dict[str, Any]:
        """
        Step 3 (Admin): Approve payment.
        Transitions status to verified/approved, creates active Subscription record,
        handles subscription extensions without losing active days,
        dispatches user notification, and logs to immutable audit stream.
        """
        # Row-level lock on PostgreSQL (no-op on SQLite) to prevent concurrent double-approval races
        payment = (
            db.query(Payment)
            .filter_by(payment_id=payment_id)
            .with_for_update()
            .first()
        )
        if not payment:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail=f"Payment record '{payment_id}' not found."
            )

        if payment.payment_status in ("verified", "approved"):
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail="Payment is already verified and approved."
            )

        if not payment.transaction_reference or not payment.transaction_reference.strip():
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail="Cannot approve payment without a verified transaction reference / UTR."
            )

        # ── PREVENT SELF-APPROVAL ──
        if (
            admin_email
            and payment.user_email
            and admin_email.strip().lower() == payment.user_email.strip().lower()
            and os.getenv("ALLOW_SELF_APPROVAL", "false").lower() != "true"
        ):
            raise HTTPException(
                status_code=status.HTTP_403_FORBIDDEN,
                detail="Administrators cannot approve their own payment orders."
            )

        # ── DUPLICATE APPROVED UTR PROTECTION ──
        clean_utr = payment.transaction_reference.strip()
        duplicate_approved = (
            db.query(Payment)
            .filter(
                func.lower(Payment.transaction_reference) == clean_utr.lower(),
                Payment.payment_status.in_(["verified", "approved"]),
                Payment.payment_id != payment.payment_id,
            )
            .first()
        )
        if duplicate_approved:
            raise HTTPException(
                status_code=status.HTTP_409_CONFLICT,
                detail=f"This transaction reference (UTR: {clean_utr}) has already been approved for order '{duplicate_approved.order_id}'."
            )

        now = datetime.utcnow()
        payment.payment_status = "verified"
        payment.verification_status = "approved"
        payment.verified_at = now
        payment.verified_by = admin_email
        payment.admin_note = admin_note
        payment.updated_at = now

        from .subscription_lifecycle import (
            compute_subscription_window_for_plan,
            format_ist,
        )

        # Immediate Activation / Non-Destructive Extension Policy:
        # - Fresh approval activates Pro immediately as ACTIVE so paying users never wait until midnight.
        # - Existing active/scheduled subscription is extended from its expires_at with zero lost days.
        existing_sub = (
            db.query(Subscription)
            .filter(
                Subscription.user_id == payment.user_id,
                Subscription.status.in_(["ACTIVE", "SCHEDULED"]),
                Subscription.expires_at > now,
            )
            .order_by(Subscription.expires_at.desc())
            .first()
        )

        sub_id = f"SUB-{uuid.uuid4().hex[:8].upper()}"
        plan_conf = get_plan(payment.plan_id)
        duration_days = int(plan_conf.get("duration_days", 365 if ("199" in str(payment.plan_id) or "950" in str(payment.plan_id)) else 30))
        if existing_sub and existing_sub.expires_at:
            started_at = existing_sub.started_at or now
            expires_at = existing_sub.expires_at + timedelta(days=duration_days)
            existing_sub.status = "EXTENDED"
        else:
            started_at = now
            expires_at = now + timedelta(days=duration_days)
        sub_status = "ACTIVE"

        subscription = Subscription(
            sub_id=sub_id,
            user_id=payment.user_id,
            plan_id=payment.plan_id,
            payment_id=payment.payment_id,
            status=sub_status,
            seats=payment.seats or 1,
            started_at=started_at,
            expires_at=expires_at,
        )
        db.add(subscription)

        scheduled_ist_label = format_ist(started_at)
        expiry_ist_label = format_ist(expires_at)

        # Audit Log
        audit = PaymentAuditLog(
            log_id=f"log_{uuid.uuid4().hex[:8]}",
            admin_id=admin_email,
            action="PAYMENT_APPROVED",
            target_type="PAYMENT",
            target_id=payment.payment_id,
            details=(
                f"Admin {admin_email} approved payment of ₹{payment.amount} ({payment.seats or 1} seats) "
                f"for {payment.user_email}. Subscription {sub_id} ACTIVE immediately "
                f"(expires {expiry_ist_label})."
            ),
            metadata_json={
                "admin_note": admin_note,
                "amount": payment.amount,
                "seats": payment.seats or 1,
                "sub_id": sub_id,
                "utr": payment.transaction_reference,
                "status": sub_status,
                "started_at": started_at.isoformat(),
                "expires_at": expires_at.isoformat(),
                "expires_at_ist": expiry_ist_label,
            }
        )
        db.add(audit)

        db.commit()
        db.refresh(payment)
        db.refresh(subscription)

        # Persist real in-app notification to candidate (visible immediately in Bell / Notifications)
        dispatch_payment_notification(
            db=db,
            user_id=payment.user_id,
            event_type="PAYMENT_APPROVED",
            title=f"Pro Activated: {payment.selected_plan}",
            message=(
                f"Your payment (Order: {payment.order_id}) has been approved! "
                f"All Pro features are now unlocked until {expiry_ist_label}."
            ),
            action_url="/billing",
            payment_id=payment.payment_id,
            priority="HIGH",
        )

        # Dispatch verified Pro activation email via Resend
        try:
            from .email_service import EmailService
            if payment.user_email:
                EmailService.send_template_email_async(
                    to_email=payment.user_email,
                    template_name="payment_approved",
                    context={
                        "name": payment.user_name or payment.user_email.split("@")[0],
                        "order_id": payment.order_id,
                        "plan": payment.selected_plan,
                        "amount": f"{payment.amount:.0f}",
                        "utr": payment.transaction_reference or "",
                        "expires_at": expires_at.strftime("%b %d, %Y"),
                    },
                    email_type="PAYMENT_APPROVED",
                    category="PAYMENT",
                    user_id=str(payment.user_id),
                    idempotency_key=f"payment_approved:{payment.payment_id}",
                    related_entity_type="payment",
                    related_entity_id=payment.payment_id,
                )
        except Exception:
            pass

        return {
            "success": True,
            "message": "Payment verified successfully.",
            "payment": payment.to_dict(),
            "subscription": subscription.to_dict(),
        }

    @staticmethod
    def reject_payment(
        db: Session,
        payment_id: str,
        admin_email: str,
        admin_note: str = "Transaction reference could not be verified.",
    ) -> Dict[str, Any]:
        """
        Step 3 (Admin): Reject payment with mandatory explanation note.
        Updates order status, records immutable audit log, and notifies candidate.
        """
        # Row-level lock on PostgreSQL (no-op on SQLite) to prevent concurrent double-approval races
        payment = (
            db.query(Payment)
            .filter_by(payment_id=payment_id)
            .with_for_update()
            .first()
        )
        if not payment:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail=f"Payment record '{payment_id}' not found."
            )

        if payment.payment_status in ("verified", "approved"):
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail="Cannot reject a payment that has already been verified and approved."
            )

        clean_reason = admin_note.strip() if admin_note else ""
        if not clean_reason:
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail="A clear rejection reason is required."
            )

        now = datetime.utcnow()
        payment.payment_status = "rejected"
        payment.verification_status = "rejected"
        payment.verified_at = now
        payment.verified_by = admin_email
        payment.admin_note = clean_reason
        payment.updated_at = now

        # Audit Log
        audit = PaymentAuditLog(
            log_id=f"log_{uuid.uuid4().hex[:8]}",
            admin_id=admin_email,
            action="PAYMENT_REJECTED",
            target_type="PAYMENT",
            target_id=payment.payment_id,
            details=f"Admin {admin_email} rejected payment: {clean_reason}",
            metadata_json={"admin_note": clean_reason, "utr": payment.transaction_reference}
        )
        db.add(audit)

        db.commit()
        db.refresh(payment)

        # Dispatch real in-app notification to candidate
        dispatch_notification_safe(
            payment.user_id,
            f"Payment Verification Update: Your submission for order {payment.order_id} could not be verified ({clean_reason}). You may submit a corrected transaction reference from your payment history."
        )

        try:
            from .email_service import EmailService
            if payment.user_email:
                EmailService.send_template_email_async(
                    to_email=payment.user_email,
                    template_name="payment_rejected",
                    context={
                        "name": payment.user_email.split("@")[0],
                        "order_id": payment.order_id,
                        "plan": payment.selected_plan,
                        "utr": payment.transaction_reference or "",
                        "reason": clean_reason,
                    },
                    email_type="PAYMENT_REJECTED",
                    category="PAYMENT",
                    user_id=str(payment.user_id),
                    idempotency_key=f"payment_rejected:{payment.payment_id}:{now.strftime('%Y%m%d%H%M')}",
                    related_entity_type="payment",
                    related_entity_id=payment.payment_id,
                )
        except Exception:
            pass

        return {
            "success": True,
            "message": "Payment rejected.",
            "payment": payment.to_dict(),
        }

    @staticmethod
    def get_user_payments(db: Session, user_id: int) -> List[Dict[str, Any]]:
        """Retrieve all payment records for a user."""
        records = (
            db.query(Payment)
            .filter_by(user_id=user_id)
            .order_by(Payment.created_at.desc())
            .all()
        )
        return [p.to_dict() for p in records]

    @staticmethod
    def get_payment_by_id(db: Session, payment_id: str) -> Optional[Payment]:
        """Lookup payment by payment_id or internal id."""
        if payment_id.isdigit():
            p = db.query(Payment).filter_by(id=int(payment_id)).first()
            if p:
                return p
        return db.query(Payment).filter(
            or_(Payment.payment_id == payment_id, Payment.order_id == payment_id)
        ).first()

    @staticmethod
    def get_admin_payment_telemetry(db: Session) -> Dict[str, Any]:
        """
        Aggregate real platform metrics:
        Total Users, Total Payments, Pending Payments, Approved Payments,
        Rejected Payments, and Total Revenue.
        """
        total_users = db.query(User).count()
        total_payments = db.query(Payment).count()
        pending_payments = db.query(Payment).filter(
            or_(Payment.payment_status == "submitted", Payment.payment_status == "pending")
        ).count()
        approved_payments = db.query(Payment).filter(
            Payment.payment_status == "verified"
        ).count()
        rejected_payments = db.query(Payment).filter(
            Payment.payment_status == "rejected"
        ).count()

        # Revenue: sum of amount for verified payments
        revenue_sum = (
            db.query(func.sum(Payment.amount))
            .filter(Payment.payment_status == "verified")
            .scalar()
        )
        total_revenue = float(revenue_sum or 0.0)

        # Today's revenue
        today_start = datetime.utcnow().replace(hour=0, minute=0, second=0, microsecond=0)
        today_revenue_sum = (
            db.query(func.sum(Payment.amount))
            .filter(Payment.payment_status == "verified", Payment.verified_at >= today_start)
            .scalar()
        )
        today_revenue = float(today_revenue_sum or 0.0)

        return {
            "total_users": total_users,
            "total_payments": total_payments,
            "pending_payments": pending_payments,
            "approved_payments": approved_payments,
            "rejected_payments": rejected_payments,
            "total_revenue": total_revenue,
            "today_revenue": today_revenue,
            "currency": "INR",
        }
