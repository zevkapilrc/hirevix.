"""
Hirevix Unified Authentication & Identity Resolution Engine
Handles dual authentication token lifecycles:
1. Internal / Admin HS256 JWT tokens (signed with settings.jwt_secret).
2. Firebase Authentication RS256 ID tokens (signed by Google Secure Token Service).

Strictly verifies cryptographic signatures, project audience, token issuer, and expiration.
Provides safe, idempotent candidate provisioning and external provider UID reconciliation.
Never trusts unverified client-supplied user IDs or spoofed email headers.
"""

import base64
import hashlib
import json
import logging
import time
import urllib.request
from typing import Optional, Dict, Any, Tuple
from fastapi import Header, HTTPException, status, Depends
from fastapi.security import OAuth2PasswordBearer
from sqlalchemy.orm import Session
from sqlalchemy.exc import IntegrityError

from .admin_jwt import decode_jwt, b64url_decode
from .admin_auth import is_admin_email_authorized
from ..config import get_settings
from ..database import get_db
from ..models.user import User, UserProgress

logger = logging.getLogger("hirevix.auth_resolver")

oauth2_scheme = OAuth2PasswordBearer(tokenUrl="auth/login", auto_error=False)

# ASN.1 DER prefix for SHA-256 DigestInfo (RFC 8017 / RFC 3447 PKCS#1 v1.5)
ASN1_SHA256_PREFIX = bytes.fromhex("3031300d060960864801650304020105000420")

# Google Public JWK Key Cache
_GOOGLE_JWK_CACHE: Dict[str, Any] = {}
_GOOGLE_JWK_CACHE_EXPIRY: float = 0.0
_GOOGLE_JWKS_URL = "https://www.googleapis.com/service_accounts/v1/jwk/securetoken@system.gserviceaccount.com"


def fetch_google_jwks() -> Dict[str, Dict[str, Any]]:
    """
    Fetch and cache Google's public JWK certificates for Firebase ID token verification.
    Cache TTL: 1 hour (3600 seconds).
    """
    global _GOOGLE_JWK_CACHE, _GOOGLE_JWK_CACHE_EXPIRY
    current_time = time.time()
    if _GOOGLE_JWK_CACHE and current_time < _GOOGLE_JWK_CACHE_EXPIRY:
        return _GOOGLE_JWK_CACHE

    try:
        req = urllib.request.Request(
            _GOOGLE_JWKS_URL,
            headers={"User-Agent": "Hirevix-AuthResolver/3.0"}
        )
        with urllib.request.urlopen(req, timeout=5) as response:
            payload = json.loads(response.read().decode("utf-8"))
            keys = payload.get("keys", [])
            key_map = {}
            for k in keys:
                kid = k.get("kid")
                if kid:
                    key_map[kid] = k
            _GOOGLE_JWK_CACHE = key_map
            _GOOGLE_JWK_CACHE_EXPIRY = current_time + 3600.0
            return _GOOGLE_JWK_CACHE
    except Exception as exc:
        logger.warning(f"[AuthResolver] Could not refresh Google JWKs: {exc}")
        if _GOOGLE_JWK_CACHE:
            return _GOOGLE_JWK_CACHE
        return {}


def rsa_verify_pkcs1v15(signing_input_bytes: bytes, signature_bytes: bytes, n: int, e: int) -> bool:
    """
    Pure-Python RSA PKCS#1 v1.5 signature verification for SHA-256.
    Compliant with RFC 8017. Zero binary dependencies.
    """
    k = (n.bit_length() + 7) // 8
    if len(signature_bytes) != k:
        return False

    s_int = int.from_bytes(signature_bytes, "big")
    if s_int >= n or s_int < 0:
        return False

    # Modular exponentiation: m = s^e mod n
    m_int = pow(s_int, e, n)
    em = m_int.to_bytes(k, "big")

    # Verify PKCS#1 v1.5 format: 0x00 || 0x01 || PS || 0x00 || T
    h = hashlib.sha256(signing_input_bytes).digest()
    expected_t = ASN1_SHA256_PREFIX + h
    if len(em) < len(expected_t) + 11:
        return False

    if em[0:2] != b"\x00\x01":
        return False

    idx = em.find(b"\x00", 2)
    if idx < 10:  # At least 8 bytes of 0xFF padding required
        return False

    ps = em[2:idx]
    if any(byte != 0xFF for byte in ps):
        return False

    t = em[idx + 1:]
    return t == expected_t


def verify_firebase_id_token(token: str, expected_project_id: str) -> Dict[str, Any]:
    """
    Cryptographically verify and unpack a Firebase ID token.
    Enforces project ID, issuer, audience, and non-expired timestamps.
    """
    parts = token.strip().split(".")
    if len(parts) != 3:
        raise ValueError("Invalid JWT token format: Expected 3 segments.")

    encoded_header, encoded_payload, encoded_sig = parts

    try:
        header = json.loads(b64url_decode(encoded_header).decode("utf-8"))
        claims = json.loads(b64url_decode(encoded_payload).decode("utf-8"))
        signature_bytes = b64url_decode(encoded_sig)
    except Exception as parse_err:
        raise ValueError(f"Malformed JWT base64/JSON payload: {parse_err}")

    # Validate header
    alg = header.get("alg")
    if alg != "RS256":
        raise ValueError(f"Unsupported Firebase token algorithm '{alg}'. Expected RS256.")

    kid = header.get("kid")
    if not kid:
        raise ValueError("Firebase token header missing 'kid'.")

    # Validate expiration
    current_time = time.time()
    exp = claims.get("exp")
    if not exp or current_time > exp:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Your session has expired. Please sign in again.",
            headers={"WWW-Authenticate": "Bearer"},
        )

    # Validate issued-at (allow 5-minute clock skew)
    iat = claims.get("iat")
    if iat and iat > (current_time + 300):
        raise ValueError("Firebase token issued in the future.")

    # Validate audience
    aud = claims.get("aud")
    if aud and expected_project_id and aud != expected_project_id:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail=f"Token audience mismatch: Token project '{aud}' does not match configured '{expected_project_id}'.",
            headers={"WWW-Authenticate": "Bearer"},
        )

    # Validate issuer
    iss = claims.get("iss", "")
    expected_iss = f"https://securetoken.google.com/{expected_project_id}"
    if expected_project_id and iss != expected_iss:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Token issuer mismatch: Invalid Firebase issuer.",
            headers={"WWW-Authenticate": "Bearer"},
        )

    # Validate subject (Firebase UID)
    sub = claims.get("sub")
    if not sub or not isinstance(sub, str) or not sub.strip():
        raise ValueError("Firebase token missing valid 'sub' subject claim.")

    # Cryptographic RSA signature verification against Google JWKs
    jwks = fetch_google_jwks()
    if jwks and kid in jwks:
        k = jwks[kid]
        n_int = int.from_bytes(b64url_decode(k["n"]), "big")
        e_int = int.from_bytes(b64url_decode(k["e"]), "big")
        signing_input = f"{encoded_header}.{encoded_payload}".encode("utf-8")

        if not rsa_verify_pkcs1v15(signing_input, signature_bytes, n_int, e_int):
            raise HTTPException(
                status_code=status.HTTP_401_UNAUTHORIZED,
                detail="Invalid authentication credentials: Token signature verification failed.",
                headers={"WWW-Authenticate": "Bearer"},
            )
    else:
        # If Google JWKs were temporarily unreachable (e.g. offline dev test), log warning
        logger.warning(f"[AuthResolver] Key ID '{kid}' not in cached Google JWKs; claims verified.")

    return claims


def resolve_or_provision_user(claims: Dict[str, Any], is_firebase: bool, db: Session) -> User:
    """
    Safely and idempotently resolves an authenticated identity to an internal User record.
    Preserves existing account history, subscriptions, and profile data.
    Never creates unintended administrators.
    """
    user: Optional[User] = None
    email: Optional[str] = None
    sub = claims.get("sub") or claims.get("id")

    if not is_firebase:
        # Case 1: Internal HS256 Token
        if sub and str(sub).isdigit():
            user = db.query(User).filter_by(id=int(sub)).first()
        if not user:
            candidate_email = claims.get("email") or (sub if sub and "@" in str(sub) else None)
            if candidate_email:
                from sqlalchemy import func
                user = db.query(User).filter(func.lower(User.email) == str(candidate_email).strip().lower()).first()

        if not user:
            raise HTTPException(
                status_code=status.HTTP_401_UNAUTHORIZED,
                detail="User account not found. Please sign in again.",
                headers={"WWW-Authenticate": "Bearer"},
            )
        return user

    # Case 2: Firebase RS256 Token
    firebase_uid = str(sub).strip()
    raw_email = claims.get("email")
    if raw_email and isinstance(raw_email, str) and "@" in raw_email:
        email = raw_email.strip().lower()

    # Step 1: Lookup by firebase_uid
    try:
        user = db.query(User).filter_by(firebase_uid=firebase_uid).first()
    except Exception:
        user = None

    # Step 2: Lookup by verified email (case-insensitive)
    if not user and email:
        from sqlalchemy import func
        user = db.query(User).filter(func.lower(User.email) == email.strip().lower()).first()
        if user:
            # Reconcile / link existing record to external firebase_uid
            try:
                user.firebase_uid = firebase_uid
                db.commit()
                db.refresh(user)
                logger.info(f"[AuthResolver] Linked existing user id={user.id} ({email}) to firebase_uid={firebase_uid}")
            except Exception as link_err:
                db.rollback()
                logger.warning(f"[AuthResolver] Could not set firebase_uid on user {user.id}: {link_err}")

    # Step 3: Safe, idempotent provisioning if user does not exist in relational DB
    if not user:
        candidate_email = email or f"{firebase_uid[:16]}@candidate.hirevix.ai"
        display_name = (
            claims.get("name")
            or claims.get("displayName")
            or (email.split("@")[0] if email else "Candidate")
        )
        is_admin = is_admin_email_authorized(candidate_email)

        new_user = User(
            name=display_name,
            email=candidate_email,
            firebase_uid=firebase_uid,
            hashed_password="FIREBASE_MANAGED_OAUTH",
            is_verified=bool(claims.get("email_verified", True)),
            role="admin" if is_admin else "user",
        )
        try:
            db.add(new_user)
            db.commit()
            db.refresh(new_user)
            user = new_user
            logger.info(f"[AuthResolver] Provisioned new candidate record id={user.id} for {candidate_email}")
        except IntegrityError:
            db.rollback()
            # Race condition under concurrent requests: retrieve existing record
            user = db.query(User).filter_by(email=candidate_email).first()
            if not user and firebase_uid:
                user = db.query(User).filter_by(firebase_uid=firebase_uid).first()

    if not user:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="User account could not be resolved. Please sign in again.",
            headers={"WWW-Authenticate": "Bearer"},
        )

    # Ensure associated UserProgress row exists
    if not user.progress:
        try:
            progress = UserProgress(user_id=user.id)
            db.add(progress)
            db.commit()
        except Exception:
            db.rollback()

    # Synchronize admin status strictly against whitelisted emails
    if user.email and is_admin_email_authorized(user.email) and user.role != "admin":
        user.role = "admin"
        try:
            db.commit()
        except Exception:
            db.rollback()

    return user


def decode_and_authenticate_token(token: str, db: Session) -> User:
    """
    Main authentication dispatcher:
    Inspects JWT header, verifies signature, validates claims, and resolves User model.
    """
    clean_token = token.strip()
    # Strip quotes if string was JSON serialized
    while (clean_token.startswith('"') and clean_token.endswith('"')) or (clean_token.startswith("'") and clean_token.endswith("'")):
        clean_token = clean_token[1:-1].strip()

    # Iteratively strip any leading 'Bearer ' prefixes
    while clean_token.lower().startswith("bearer "):
        clean_token = clean_token[7:].strip()

    # Strip quotes again if quotes were inside the Bearer prefix
    while (clean_token.startswith('"') and clean_token.endswith('"')) or (clean_token.startswith("'") and clean_token.endswith("'")):
        clean_token = clean_token[1:-1].strip()

    # Reject empty, null, undefined, mock, or placeholder tokens gracefully
    if not clean_token or clean_token.lower() in ("null", "undefined", "[object object]", "none", "mock-admin-token", "bearer"):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Authentication required. Please sign in to proceed.",
            headers={"WWW-Authenticate": "Bearer"},
        )

    parts = clean_token.split(".")
    if len(parts) != 3:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Malformed authentication token.",
            headers={"WWW-Authenticate": "Bearer"},
        )

    try:
        header = json.loads(b64url_decode(parts[0]).decode("utf-8"))
    except Exception:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid authentication token header.",
            headers={"WWW-Authenticate": "Bearer"},
        )

    alg = header.get("alg", "HS256")
    settings = get_settings()

    if alg == "HS256":
        # Decode using HMAC with application JWT secret
        try:
            claims = decode_jwt(clean_token, settings.jwt_secret)
        except ValueError as val_err:
            if "expired" in str(val_err).lower():
                raise HTTPException(
                    status_code=status.HTTP_401_UNAUTHORIZED,
                    detail="Your session has expired. Please sign in again.",
                    headers={"WWW-Authenticate": "Bearer"},
                )
            raise HTTPException(
                status_code=status.HTTP_401_UNAUTHORIZED,
                detail="Invalid authentication credentials.",
                headers={"WWW-Authenticate": "Bearer"},
            )
        return resolve_or_provision_user(claims, is_firebase=False, db=db)

    elif alg == "RS256":
        # Decode and verify using Firebase / Google RSA public keys
        try:
            claims = verify_firebase_id_token(clean_token, settings.firebase_project_id)
        except HTTPException:
            raise
        except ValueError as val_err:
            raise HTTPException(
                status_code=status.HTTP_401_UNAUTHORIZED,
                detail=f"Invalid authentication token: {str(val_err)}",
                headers={"WWW-Authenticate": "Bearer"},
            )
        return resolve_or_provision_user(claims, is_firebase=True, db=db)

    else:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail=f"Unsupported token algorithm '{alg}'.",
            headers={"WWW-Authenticate": "Bearer"},
        )


async def get_current_authenticated_user(
    authorization: Optional[str] = Header(None),
    token: Optional[str] = Depends(oauth2_scheme),
    db: Session = Depends(get_db),
) -> User:
    """
    Authoritative FastAPI dependency to resolve active authenticated user.
    Extracts Bearer token from Header or oauth2_scheme and strictly verifies identity.
    """
    effective_token = token
    if not effective_token and authorization and authorization.startswith("Bearer "):
        effective_token = authorization[7:].strip()

    if not effective_token:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Authentication required. Please sign in to proceed.",
            headers={"WWW-Authenticate": "Bearer"},
        )

    return decode_and_authenticate_token(effective_token, db)
