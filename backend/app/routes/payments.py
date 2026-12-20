"""
Hirevix Payment System User API Endpoints
Handles payment creation, UPI QR generation, UTR submission, payment history, and proof inspection.
"""

import os
from datetime import datetime, timedelta
from typing import Optional, List, Dict, Any
from fastapi import (
    APIRouter,
    Depends,
    HTTPException,
    status,
    UploadFile,
    File,
    Form,
    Header,
    Query,
    Request,
)
from fastapi.responses import FileResponse
from pydantic import BaseModel, Field
from sqlalchemy import func
from sqlalchemy.orm import Session

from ..database import get_db
from ..models.payment import Payment, PaymentAuditLog, Subscription
from ..models.user import User
from ..authentication import get_optional_user_id, oauth2_scheme
from ..core.admin_auth import is_admin_email_authorized, get_authorized_admin_emails
from ..core.entitlements import (
    get_user_subscription_status,
    check_entitlement,
    SubscriptionState,
)
from ..services.payment_service import PaymentService, PROOFS_UPLOAD_DIR
from ..config import get_settings
from ..core.plans import PLANS


router = APIRouter()


# ── REQUEST / RESPONSE SCHEMAS ──
class CreatePaymentRequest(BaseModel):
    plan_id: str = Field(..., description="Plan identifier, e.g. PRO_99 or PRO_199")
    seats: Optional[int] = Field(1, description="Deprecated seat count parameter (defaults to 1)")


class SubmitPaymentJsonRequest(BaseModel):
    payment_id: str
    transaction_reference: str


from ..core.auth_resolver import get_current_authenticated_user, decode_and_authenticate_token
from ..core.admin_jwt import decode_jwt


# ── AUTHENTICATED USER DEPENDENCY ──
async def get_current_user_or_guest(
    authorization: Optional[str] = Header(None),
    token: Optional[str] = Depends(oauth2_scheme),
    db: Session = Depends(get_db),
) -> User:
    """
    Resolve active user strictly from verified Bearer JWT tokens (HS256 or Firebase RS256).
    Never trusts unauthenticated headers or spoofed identities.
    """
    return await get_current_authenticated_user(
        authorization=authorization,
        token=token,
        db=db,
    )


@router.get("/subscription-status")
async def get_subscription_status(
    user: User = Depends(get_current_user_or_guest),
    db: Session = Depends(get_db),
):
    """
    Returns candidate's authoritative subscription state and daily quota allowances:
    States: FREE | PAYMENT_PENDING | PRO_ACTIVE | PAYMENT_FAILED | PRO_EXPIRED.
    """
    status_info = get_user_subscription_status(db, user)
    resume_quota = check_entitlement(db, user, "resume_scans")
    interview_quota = check_entitlement(db, user, "interview_attempts")
    job_quota = check_entitlement(db, user, "job_match_depth")

    return {
        "status": status_info["state"],
        "state": status_info["state"],
        "is_pro": status_info["is_pro"],
        "plan_id": status_info.get("plan_id", "FREE"),
        "subscription": status_info,
        "quotas": {
            "resume_scans": resume_quota,
            "interview_attempts": interview_quota,
            "job_match_depth": job_quota,
        },
    }


# ── USER PAYMENT ENDPOINTS ──

@router.get("/config")
async def get_public_payment_config(
    db: Session = Depends(get_db),
):
    """
    Public / client endpoint to fetch official payment destination configuration
    (Payee name, UPI ID, active status, instructions, support email, QR asset, and server plan terms).
    """
    config = PaymentService.get_payment_config(db)
    return {
        "payee_name": config.payee_name,
        "upi_id": config.upi_id,
        "is_active": config.is_active,
        "currency": config.currency,
        "instructions": config.instructions,
        "support_email": config.support_email,
        "qr_image_url": config.qr_image_url or "/images/hirevix_upi_qr.png",
        "plans": PLANS,
    }


@router.get("/qr-image")
async def get_active_qr_image(db: Session = Depends(get_db)):
    """
    Public endpoint to retrieve the current active merchant payment QR image.
    Safely serves the configured merchant QR asset without requiring admin auth.
    """
    config = PaymentService.get_payment_config(db)
    base_dir = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", "..", ".."))

    # Try custom qr_image_url if local path
    if config.qr_image_url:
        clean_path = config.qr_image_url.lstrip("/")
        candidate = os.path.join(base_dir, "frontend", "public", clean_path)
        if os.path.exists(candidate) and os.path.isfile(candidate):
            return FileResponse(candidate, media_type="image/png")
        # Try backend static
        backend_candidate = os.path.join(os.path.dirname(__file__), "..", "static", os.path.basename(clean_path))
        if os.path.exists(backend_candidate) and os.path.isfile(backend_candidate):
            return FileResponse(backend_candidate, media_type="image/png")

    # Default fallbacks
    for fallback in [
        os.path.join(base_dir, "frontend", "public", "images", "hirevix_upi_qr.png"),
        os.path.join(base_dir, "frontend", "public", "images", "payment_qr.png"),
        os.path.join(base_dir, "payment_qr.png"),
    ]:
        if os.path.exists(fallback) and os.path.isfile(fallback):
            return FileResponse(fallback, media_type="image/png")

    raise HTTPException(status_code=404, detail="Active merchant QR image not found.")


@router.post("/create")
async def create_payment(
    payload: CreatePaymentRequest,
    user: User = Depends(get_current_user_or_guest),
    db: Session = Depends(get_db),
):
    """
    Initialize a UPI QR payment order for the requested plan.
    Server calculates the price and seat multiplier; frontend amounts are not trusted.
    """
    try:
        return PaymentService.create_payment_order(
            db=db,
            user=user,
            plan_id=payload.plan_id,
            seats=payload.seats or 1,
        )
    except HTTPException:
        raise
    except ValueError as e:
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail=str(e))
    except Exception as e:
        import traceback
        traceback.print_exc()
        raise HTTPException(status_code=status.HTTP_500_INTERNAL_SERVER_ERROR, detail=f"Error: {e}")


@router.post("/submit")
async def submit_payment(
    payment_id: str = Form(...),
    transaction_reference: str = Form(...),
    proof: Optional[UploadFile] = File(None),
    user: User = Depends(get_current_user_or_guest),
    db: Session = Depends(get_db),
):
    """
    Submit UPI transaction reference (UTR) and mandatory payment screenshot proof.
    Verifies duplicate UTRs, validates file size/magic bytes, and marks payment as submitted (UNDER_REVIEW).
    """
    return await PaymentService.submit_payment_proof(
        db=db,
        user=user,
        payment_id=payment_id,
        transaction_reference=transaction_reference,
        screenshot_file=proof,
    )


@router.post("/requests/{payment_id}/evidence")
async def submit_payment_evidence_by_path(
    payment_id: str,
    transaction_reference: str = Form(...),
    proof: Optional[UploadFile] = File(None),
    user: User = Depends(get_current_user_or_guest),
    db: Session = Depends(get_db),
):
    """
    Alternative endpoint to submit or update proof evidence directly referencing payment_id in URL path.
    Useful for candidates resolving an ACTION_REQUIRED clarification inquiry.
    """
    return await PaymentService.submit_payment_proof(
        db=db,
        user=user,
        payment_id=payment_id,
        transaction_reference=transaction_reference,
        screenshot_file=proof,
    )


@router.post("/submit-json")
async def submit_payment_json(
    payload: SubmitPaymentJsonRequest,
    user: User = Depends(get_current_user_or_guest),
    db: Session = Depends(get_db),
):
    """
    Alternative JSON submission endpoint for clients submitting UTR without a file upload.
    """
    return await PaymentService.submit_payment_proof(
        db=db,
        user=user,
        payment_id=payload.payment_id,
        transaction_reference=payload.transaction_reference,
        screenshot_file=None,
    )


@router.get("/my")
async def get_my_payments(
    user: User = Depends(get_current_user_or_guest),
    db: Session = Depends(get_db),
):
    """
    Retrieve candidate payment history for /dashboard/payments.
    """
    return PaymentService.get_user_payments(db=db, user_id=user.id)


@router.get("/{payment_id}")
async def get_payment_details(
    payment_id: str,
    user: User = Depends(get_current_user_or_guest),
    db: Session = Depends(get_db),
):
    """
    Retrieve single payment details with ownership authorization check.
    """
    payment = PaymentService.get_payment_by_id(db=db, payment_id=payment_id)
    if not payment:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=f"Payment '{payment_id}' not found.",
        )

    # Security check: User must own the payment OR be an admin
    if payment.user_id != user.id and user.role != "admin" and not is_admin_email_authorized(user.email):
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Access forbidden: You cannot view another candidate's payment details.",
        )

    return payment.to_dict()


@router.get("/{payment_id}/proof")
async def get_payment_proof(
    payment_id: str,
    authorization: Optional[str] = Header(None),
    token_param: Optional[str] = Query(None, alias="token"),
    db: Session = Depends(get_db),
):
    """
    Serve payment screenshot securely.
    Ensures only the payment owner or an authorized administrator can view the proof.
    Supports both Authorization: Bearer header and authenticated token query parameter.
    """
    payment = PaymentService.get_payment_by_id(db=db, payment_id=payment_id)
    if not payment:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=f"Payment '{payment_id}' not found.",
        )

    # Resolve token from Bearer header or query parameter
    raw_token = None
    if authorization and authorization.startswith("Bearer "):
        raw_token = authorization.split(" ")[1].strip()
    elif token_param:
        raw_token = token_param.strip()

    if not raw_token:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Authentication required to view payment proof.",
            headers={"WWW-Authenticate": "Bearer"},
        )

    # ── AUTHORIZATION CHECK: PAYMENT OWNER OR ADMIN ──
    is_authorized = False
    settings = get_settings()

    # 1. Check if token is a valid admin access token
    try:
        admin_claims = decode_jwt(raw_token, settings.jwt_secret)
        admin_type = admin_claims.get("type")
        admin_email = admin_claims.get("email") or admin_claims.get("sub")
        if admin_type == "admin_access" or (admin_email and is_admin_email_authorized(admin_email)):
            is_authorized = True
    except Exception:
        pass

    # 2. Check if token resolves to the candidate owner or admin user
    if not is_authorized:
        try:
            candidate_user = decode_and_authenticate_token(raw_token, db)
            if candidate_user:
                if (
                    candidate_user.id == payment.user_id
                    or candidate_user.role == "admin"
                    or (candidate_user.email and is_admin_email_authorized(candidate_user.email))
                ):
                    is_authorized = True
        except Exception:
            pass

    if not is_authorized:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Access forbidden: You do not have permission to view this payment proof.",
        )

    if not payment.screenshot_path:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="No screenshot proof attached to this payment record.",
        )

    # Stream from PRIVATE Vercel Blob store when stored as an HTTPS blob URL
    if payment.screenshot_path.startswith("https://"):
        from fastapi.responses import Response
        from ..services.blob_storage import fetch_private_blob

        blob_bytes, blob_ct = fetch_private_blob(payment.screenshot_path)
        if not blob_bytes:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail="Payment proof could not be retrieved from private storage.",
            )
        return Response(
            content=blob_bytes,
            media_type=blob_ct or "application/octet-stream",
            headers={"Cache-Control": "private, no-store"},
        )

    if not os.path.exists(payment.screenshot_path):
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="No screenshot proof attached to this payment record.",
        )

    # Determine media type
    ext = os.path.splitext(payment.screenshot_path)[1].lower()
    media_types = {
        ".png": "image/png",
        ".jpg": "image/jpeg",
        ".jpeg": "image/jpeg",
        ".webp": "image/webp",
        ".pdf": "application/pdf",
    }
    media_type = media_types.get(ext, "application/octet-stream")

    return FileResponse(
        path=payment.screenshot_path,
        media_type=media_type,
        filename=f"payment_proof_{payment.payment_id}{ext}",
        headers={
            "Cache-Control": "private, no-cache, no-store, must-revalidate",
            "Pragma": "no-cache",
            "Expires": "0",
        },
    )


# ── CASHFREE SIGNED WEBHOOK INTAKE ENDPOINT (SEC-02, BLK-02) ──
class CashfreeVerifyOrderRequest(BaseModel):
    order_id: str
    payment_id: str
    amount: float
    currency: str = "INR"
    customer_email: Optional[str] = None
    status: str = "SUCCESS"


@router.post("/cashfree/verify-order")
async def verify_cashfree_order(
    payload: CashfreeVerifyOrderRequest,
    request: Request,
    db: Session = Depends(get_db),
):
    """
    Intake verified Cashfree payment confirmation from signed internal webhook only.
    Requires matching x-internal-secret header (CASHFREE_SECRET_KEY / INTERNAL_WEBHOOK_SECRET).
    Idempotently activates user Pro subscription in the database.
    """
    import hmac
    expected_secret = (
        os.getenv("CASHFREE_SECRET_KEY")
        or os.getenv("INTERNAL_WEBHOOK_SECRET")
        or ""
    ).strip()
    provided_secret = (request.headers.get("x-internal-secret") or "").strip()
    if not expected_secret or not provided_secret or not hmac.compare_digest(provided_secret, expected_secret):
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Forbidden: invalid internal webhook signature.",
        )

    clean_email = (payload.customer_email or "").strip().lower()
    if not clean_email:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Customer email is required to verify and activate subscription.",
        )
    user = db.query(User).filter(func.lower(User.email) == clean_email).first()
    if not user:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="No matching user account found for this payment email.",
        )

    amount_int = int(round(payload.amount))
    if amount_int == 99:
        plan_id = "PRO_99"
        duration_days = 30
    elif amount_int == 950:
        plan_id = "PRO_950"
        duration_days = 365
    elif amount_int == 199:
        plan_id = "PRO_199"
        duration_days = 365
    else:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail=f"Invalid plan amount ₹{payload.amount}. Expected ₹99, ₹950, or ₹199.",
        )

    now = datetime.utcnow()
    existing_payment = db.query(Payment).filter(
        (Payment.order_id == payload.order_id) |
        ((Payment.transaction_reference == payload.payment_id) & (Payment.transaction_reference.isnot(None)))
    ).first()
    # True idempotency: never re-process or reset subscription dates on replay
    if existing_payment and (
        existing_payment.payment_status in ("verified", "approved")
        or existing_payment.verification_status == "approved"
    ):
        return {
            "status": "ALREADY_CONFIRMED",
            "order_id": payload.order_id,
            "plan_id": existing_payment.plan_id or plan_id,
            "amount": existing_payment.amount,
        }

    if not existing_payment:
        payment_record = Payment(
            payment_id=f"HVX-CF-{payload.order_id}",
            order_id=payload.order_id,
            user_id=user.id,
            user_email=clean_email,
            user_name=user.name,
            amount=payload.amount,
            currency=payload.currency,
            selected_plan=plan_id,
            plan_id=plan_id,
            payment_method="CASHFREE_PG",
            transaction_reference=payload.payment_id,
            payment_status="verified",
            verification_status="approved",
            verified_by="CASHFREE_WEBHOOK_HMAC",
            verified_at=now,
        )
        db.add(payment_record)
    else:
        existing_payment.payment_status = "verified"
        existing_payment.verification_status = "approved"
        existing_payment.verified_by = "CASHFREE_WEBHOOK_HMAC"
        existing_payment.verified_at = now

    sub = db.query(Subscription).filter_by(user_id=user.id).first()
    if not sub:
        sub = Subscription(
            sub_id=f"SUB-{user.id}-{int(now.timestamp())}",
            user_id=user.id,
            plan_id=plan_id,
            payment_id=f"HVX-CF-{payload.order_id}",
            status="ACTIVE",
            started_at=now,
            expires_at=now + timedelta(days=duration_days),
        )
        db.add(sub)
    else:
        sub.plan_id = plan_id
        sub.payment_id = f"HVX-CF-{payload.order_id}"
        sub.status = "ACTIVE"
        sub.started_at = now
        sub.expires_at = now + timedelta(days=duration_days)

    try:
        db.commit()
    except Exception:
        db.rollback()
        existing = db.query(Payment).filter(
            (Payment.order_id == payload.order_id) |
            ((Payment.transaction_reference == payload.payment_id) & (Payment.transaction_reference.isnot(None)))
        ).first()
        if existing:
            return {
                "status": "CONFIRMED",
                "order_id": payload.order_id,
                "plan_id": plan_id,
                "amount": payload.amount,
            }
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail="Payment confirmation failed due to a database error.",
        )

    return {
        "status": "CONFIRMED",
        "order_id": payload.order_id,
        "plan_id": plan_id,
        "amount": payload.amount,
    }


@router.post("/lifecycle/reconcile")
@router.get("/lifecycle/reconcile")
async def reconcile_subscriptions_cron(
    x_internal_secret: Optional[str] = Header(None),
    authorization: Optional[str] = Header(None),
    db: Session = Depends(get_db),
):
    """
    Secret-protected serverless lifecycle reconciliation endpoint for Vercel Cron.
    Idempotently activates due SCHEDULED subscriptions (00:00 IST), expires past-due
    ACTIVE subscriptions, and triggers idempotent 7d/3d/1d expiry reminders.
    """
    import hmac
    from ..services.subscription_lifecycle import reconcile_subscription_lifecycle

    configured_secret = (
        os.getenv("CRON_SECRET")
        or os.getenv("INTERNAL_API_SECRET")
        or ""
    ).strip()
    if not configured_secret:
        raise HTTPException(
            status_code=status.HTTP_503_SERVICE_UNAVAILABLE,
            detail="CRON_SECRET / INTERNAL_API_SECRET is not configured.",
        )

    provided = (x_internal_secret or "").strip()
    if not provided and authorization and authorization.startswith("Bearer "):
        provided = authorization.replace("Bearer ", "", 1).strip()

    if not provided or not hmac.compare_digest(provided, configured_secret):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid or missing cron secret.",
        )

    result = reconcile_subscription_lifecycle(db, dispatch_emails=True)
    return {"success": True, **result}
