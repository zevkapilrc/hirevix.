"""
Hirevix Enterprise Middleware Stack V1.0.
Provides: Error handling, Request ID tracking, Rate limiting, Security headers.
"""

import time
import uuid
import traceback
from typing import Callable, Dict
from collections import defaultdict

from fastapi import FastAPI, Request, Response
from fastapi.responses import JSONResponse
from starlette.middleware.base import BaseHTTPMiddleware

from .exceptions import HirevixError


# ── 1. Global Exception Handler ─────────────────────────────────────

def register_exception_handlers(app: FastAPI) -> None:
    """Register centralized exception handlers on the FastAPI app."""

    @app.exception_handler(HirevixError)
    async def hirevix_error_handler(request: Request, exc: HirevixError):
        return JSONResponse(
            status_code=exc.status_code,
            content=exc.to_response(),
            headers={"X-Request-ID": getattr(request.state, "request_id", "unknown")},
        )

    @app.exception_handler(Exception)
    async def generic_error_handler(request: Request, exc: Exception):
        # Log the full traceback internally
        print(f"[UNHANDLED ERROR] {request.method} {request.url.path}: {exc}")
        traceback.print_exc()

        return JSONResponse(
            status_code=500,
            content={
                "error": {
                    "code": "INTERNAL_ERROR",
                    "message": "An unexpected error occurred. Please try again.",
                    "status": 500,
                }
            },
            headers={"X-Request-ID": getattr(request.state, "request_id", "unknown")},
        )


# ── 2. Request ID Middleware ─────────────────────────────────────────

class RequestIDMiddleware(BaseHTTPMiddleware):
    """Attaches a unique request ID to every request for tracing."""

    async def dispatch(self, request: Request, call_next: Callable) -> Response:
        request_id = request.headers.get("X-Request-ID", str(uuid.uuid4())[:12])
        request.state.request_id = request_id

        response = await call_next(request)
        response.headers["X-Request-ID"] = request_id
        return response


# ── 3. Response Time Middleware ──────────────────────────────────────

class ResponseTimeMiddleware(BaseHTTPMiddleware):
    """Measures and reports API response latency."""

    async def dispatch(self, request: Request, call_next: Callable) -> Response:
        start = time.perf_counter()
        response = await call_next(request)
        elapsed_ms = round((time.perf_counter() - start) * 1000, 2)
        response.headers["X-Response-Time"] = f"{elapsed_ms}ms"
        return response


# ── 4. Security Headers Middleware ───────────────────────────────────

class SecurityHeadersMiddleware(BaseHTTPMiddleware):
    """Adds security headers to all responses."""

    async def dispatch(self, request: Request, call_next: Callable) -> Response:
        response = await call_next(request)
        response.headers["X-Content-Type-Options"] = "nosniff"
        response.headers["X-Frame-Options"] = "DENY"
        response.headers["X-XSS-Protection"] = "1; mode=block"
        response.headers["Referrer-Policy"] = "strict-origin-when-cross-origin"
        response.headers["Permissions-Policy"] = "camera=(), microphone=(), geolocation=()"
        return response


# ── 5. Simple In-Memory Rate Limiter ─────────────────────────────────

class RateLimitMiddleware(BaseHTTPMiddleware):
    """
    Simple sliding-window rate limiter.
    Tracks requests per IP per minute. Configurable via max_requests_per_minute.
    Uses in-memory storage — suitable for single-instance deployments.
    For multi-instance, replace with Redis-backed limiter.
    """

    def __init__(self, app: FastAPI, max_requests_per_minute: int = 120):
        super().__init__(app)
        self.max_rpm = max_requests_per_minute
        self.requests: Dict[str, list] = defaultdict(list)

    def _get_client_ip(self, request: Request) -> str:
        forwarded = request.headers.get("X-Forwarded-For")
        if forwarded:
            return forwarded.split(",")[0].strip()
        return request.client.host if request.client else "unknown"

    def _cleanup_old_entries(self, ip: str, now: float) -> None:
        cutoff = now - 60.0
        self.requests[ip] = [t for t in self.requests[ip] if t > cutoff]

    async def dispatch(self, request: Request, call_next: Callable) -> Response:
        # Skip rate limiting for health checks, docs, and read-only analysis job status polling
        if (
            request.url.path in ("/health", "/docs", "/openapi.json", "/")
            or (
                request.method == "GET"
                and (
                    (request.url.path.startswith("/api/v1/resume/jobs/") and request.url.path.endswith("/status"))
                    or (request.url.path.startswith("/api/v1/resume/analysis/") and request.url.path.endswith("/status"))
                )
            )
        ):
            return await call_next(request)

        ip = self._get_client_ip(request)
        now = time.time()
        self._cleanup_old_entries(ip, now)

        if len(self.requests[ip]) >= self.max_rpm:
            return JSONResponse(
                status_code=429,
                content={
                    "error": {
                        "code": "RATE_LIMIT_EXCEEDED",
                        "message": f"Rate limit exceeded. Maximum {self.max_rpm} requests per minute.",
                        "status": 429,
                    }
                },
            )

        self.requests[ip].append(now)
        response = await call_next(request)
        response.headers["X-RateLimit-Limit"] = str(self.max_rpm)
        response.headers["X-RateLimit-Remaining"] = str(self.max_rpm - len(self.requests[ip]))
        return response


# ── 6. Feature Flag Middleware ───────────────────────────────────────

class FeatureFlagMiddleware(BaseHTTPMiddleware):
    """
    Checks feature flags before allowing access to protected routes.
    Feature flags are stored in-memory (later: database or config service).
    """

    # Default feature flags — all enabled
    DEFAULT_FLAGS = {
        "ai_agents": True,
        "career_twin": False,         # Phase 10 — not yet built
        "voice_interview": False,     # Experimental
        "project_forge": False,       # Phase 6 — not yet built
        "career_simulator": False,    # Phase 2 — not yet built
        "application_tracker": True,
        "learning_os": True,
        "job_intelligence": True,
        "resume_forge_v2": True,
    }

    # Route prefix → required feature flag
    ROUTE_FLAGS: Dict[str, str] = {
        "/api/v1/career-twin": "career_twin",
        "/api/v1/projects/forge": "project_forge",
        "/api/v1/career/simulate": "career_simulator",
    }

    def __init__(self, app: FastAPI, flags: Dict[str, bool] | None = None):
        super().__init__(app)
        self.flags = {**self.DEFAULT_FLAGS, **(flags or {})}

    def is_enabled(self, flag_name: str) -> bool:
        return self.flags.get(flag_name, False)

    def set_flag(self, flag_name: str, enabled: bool) -> None:
        self.flags[flag_name] = enabled

    async def dispatch(self, request: Request, call_next: Callable) -> Response:
        path = request.url.path
        for route_prefix, flag_name in self.ROUTE_FLAGS.items():
            if path.startswith(route_prefix) and not self.is_enabled(flag_name):
                return JSONResponse(
                    status_code=403,
                    content={
                        "error": {
                            "code": "FEATURE_DISABLED",
                            "message": f"Feature '{flag_name}' is currently disabled.",
                            "status": 403,
                        }
                    },
                )

        # Attach flags to request state for downstream use
        request.state.feature_flags = self.flags
        return await call_next(request)


def register_middleware_stack(app: FastAPI) -> FeatureFlagMiddleware:
    """
    Register the complete middleware stack in correct order.
    Returns the FeatureFlagMiddleware instance for runtime flag updates.
    Order matters: outermost middleware runs first.
    """
    # Exception handlers (not middleware, but registered here for cohesion)
    register_exception_handlers(app)

    # Middleware stack (registered in reverse execution order — last added runs first)
    feature_flags = FeatureFlagMiddleware(app)
    app.add_middleware(SecurityHeadersMiddleware)
    app.add_middleware(ResponseTimeMiddleware)
    app.add_middleware(RequestIDMiddleware)
    # Rate limiting: 120 req/min per IP (generous for dev, tighten for prod)
    app.add_middleware(RateLimitMiddleware, max_requests_per_minute=120)

    return feature_flags
