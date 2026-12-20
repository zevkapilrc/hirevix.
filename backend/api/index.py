"""
Vercel Python Serverless ASGI Entrypoint for Hirevix FastAPI Backend.
Exposes `app` from `app.main` for Vercel Python runtime.
"""

import os
import sys

# Ensure backend root directory is on sys.path so `app.*` imports resolve cleanly
_BACKEND_ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), ".."))
if _BACKEND_ROOT not in sys.path:
    sys.path.insert(0, _BACKEND_ROOT)

from app.main import app  # noqa: E402, F401
