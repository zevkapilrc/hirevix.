"""
Hirevix Portable Cryptographic JWT Engine (RFC 7519 compliant)
Pure-Python HMAC-SHA256 JWT encoder and decoder with constant-time signature verification.
Zero binary dependencies, immune to Python 3.14 OpenSSL/cryptography DLL ABI conflicts.
"""

import base64
import hashlib
import hmac
import json
import time
from typing import Dict, Any


def b64url_encode(data: bytes) -> str:
    """Encode bytes using URL-safe base64 without padding."""
    return base64.urlsafe_b64encode(data).decode("utf-8").rstrip("=")


def b64url_decode(s: str) -> bytes:
    """Decode URL-safe base64 with automatic padding restoration."""
    pad = len(s) % 4
    if pad:
        s += "=" * (4 - pad)
    return base64.urlsafe_b64decode(s.encode("utf-8"))


def encode_jwt(payload: Dict[str, Any], secret: str) -> str:
    """Create a signed HS256 JWT token."""
    header = {"alg": "HS256", "typ": "JWT"}
    encoded_header = b64url_encode(json.dumps(header, separators=(",", ":")).encode("utf-8"))
    encoded_payload = b64url_encode(json.dumps(payload, separators=(",", ":")).encode("utf-8"))
    signing_input = f"{encoded_header}.{encoded_payload}".encode("utf-8")
    
    signature = hmac.new(
        secret.encode("utf-8"),
        signing_input,
        hashlib.sha256
    ).digest()
    encoded_signature = b64url_encode(signature)
    
    return f"{encoded_header}.{encoded_payload}.{encoded_signature}"


def decode_jwt(token: str, secret: str) -> Dict[str, Any]:
    """
    Decode and verify an HS256 JWT token.
    Raises ValueError if signature is invalid or token has expired.
    """
    parts = token.strip().split(".")
    if len(parts) != 3:
        raise ValueError("Invalid JWT structure: Expected 3 segments")

    encoded_header, encoded_payload, encoded_signature = parts
    signing_input = f"{encoded_header}.{encoded_payload}".encode("utf-8")
    
    expected_sig = hmac.new(
        secret.encode("utf-8"),
        signing_input,
        hashlib.sha256
    ).digest()
    expected_encoded_sig = b64url_encode(expected_sig)

    # Constant-time comparison to prevent timing attacks
    if not hmac.compare_digest(encoded_signature, expected_encoded_sig):
        raise ValueError("Invalid JWT signature")

    raw_payload = b64url_decode(encoded_payload).decode("utf-8")
    claims = json.loads(raw_payload)

    # Validate expiration
    if "exp" in claims:
        current_time = time.time()
        if current_time > claims["exp"]:
            raise ValueError("JWT token has expired")

    return claims
