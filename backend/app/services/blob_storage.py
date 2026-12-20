"""
Private Vercel Blob Storage Helper for Hirevix Payment Screenshots.
Stores proof uploads in a PRIVATE Vercel Blob store (`BLOB_READ_WRITE_TOKEN`)
so payment screenshots are NEVER publicly accessible.

Only authenticated owners and authorized Finance Admins can stream files
via the backend proxy endpoint.

In local development (when `BLOB_READ_WRITE_TOKEN` is unset), falls back
safely to local filesystem storage.
"""

import logging
import os
from typing import Optional, Tuple

import httpx

logger = logging.getLogger(__name__)

VERCEL_BLOB_API = "https://blob.vercel-storage.com"


def is_vercel_blob_configured() -> bool:
    return bool((os.getenv("BLOB_READ_WRITE_TOKEN") or "").strip())


def upload_private_blob(
    pathname: str,
    content: bytes,
    content_type: str = "application/octet-stream",
) -> Tuple[Optional[str], Optional[str]]:
    """
    Uploads bytes to a PRIVATE Vercel Blob store.
    Returns (blob_url, error_message).
    """
    token = (os.getenv("BLOB_READ_WRITE_TOKEN") or "").strip()
    if not token:
        return None, "BLOB_READ_WRITE_TOKEN is not configured."

    clean_path = pathname.lstrip("/")
    url = f"{VERCEL_BLOB_API}/{clean_path}"
    headers = {
        "Authorization": f"Bearer {token}",
        "x-api-version": "7",
        "x-content-type": content_type,
        "x-access": "private",
        "x-add-random-suffix": "1",
    }

    try:
        with httpx.Client(timeout=20.0) as client:
            resp = client.put(url, content=content, headers=headers)
        if resp.status_code not in (200, 201):
            logger.error("Vercel Blob private upload failed (%s): %s", resp.status_code, resp.text[:200])
            return None, f"Blob upload failed (HTTP {resp.status_code})."
        data = resp.json()
        blob_url = data.get("url")
        if not blob_url:
            return None, "Blob upload succeeded without returning a URL."
        return blob_url, None
    except Exception as exc:
        logger.error("Vercel Blob private upload error: %s", exc)
        return None, str(exc)


def fetch_private_blob(blob_url: str) -> Tuple[Optional[bytes], Optional[str]]:
    """
    Downloads bytes from a PRIVATE Vercel Blob URL using `BLOB_READ_WRITE_TOKEN`.
    Never exposes the bearer token or raw private store URL to the client.
    """
    token = (os.getenv("BLOB_READ_WRITE_TOKEN") or "").strip()
    if not token:
        return None, None
    if not blob_url or not blob_url.startswith("https://"):
        return None, None

    try:
        with httpx.Client(timeout=20.0) as client:
            resp = client.get(
                blob_url,
                headers={"Authorization": f"Bearer {token}"},
            )
        if resp.status_code != 200:
            logger.warning("Vercel Blob private fetch returned %s", resp.status_code)
            return None, None
        return resp.content, resp.headers.get("content-type")
    except Exception as exc:
        logger.error("Vercel Blob private fetch error: %s", exc)
        return None, None
