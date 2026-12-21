from dotenv import load_dotenv
load_dotenv()
load_dotenv("frontend/.env.local")

import os
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import RedirectResponse

from .routes import (
    auth,
    analytics,
    interview,
    learning_path,
    gamification,
    admin,
    chatbot,
    notifications,
    progress,
    jobs,
    applications,
    tailoring,
    linkedin,
    cover_letter,
    payments,
    dashboard,
    recommendations,
    contact,
    privacy,
    email,
    guest,
)
from .routes import career_intelligence
from .routes import career_os
from .routes import career_dna
from .routes import career_graph
from .routes import career_decision
from .routes import ai_core
from .routes import profile
from .routes import templates
from .routes.v1 import resume as resume_v1
from .routes.v1 import interviews as interviews_v1
from .database import init_db
from .core.middleware import register_middleware_stack
from .core.feature_flags import get_default_feature_flags


def create_app() -> FastAPI:
    app = FastAPI(
        title="Hirevix AI Career OS API",
        version="3.0.0",
        description="Enterprise AI Career Operating System — Intelligence · Integration · Trust · Action",
        docs_url="/docs",
        redoc_url="/redoc",
    )

    from .config import get_settings
    settings = get_settings()

    # ── CORS Configuration (Strict Production Security: BLK-05) ──
    is_prod = (settings.environment or "").strip().lower() in {"production", "prod"}
    if is_prod:
        # In production, origins are strictly verified by Settings model_validator
        allowed_origins = [o.strip() for o in settings.cors_origins.split(",") if o.strip()]
        allow_creds = True
    else:
        # Development fallback allows local Next.js frontend ports
        if settings.cors_origins:
            allowed_origins = [o.strip() for o in settings.cors_origins.split(",") if o.strip()]
        else:
            allowed_origins = [
                "http://localhost:3000",
                "http://127.0.0.1:3000",
                "http://localhost:3001",
                "http://127.0.0.1:3001",
            ]
        allow_creds = "*" not in allowed_origins

    app.add_middleware(
        CORSMiddleware,
        allow_origins=allowed_origins,
        allow_credentials=allow_creds,
        allow_methods=["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
        allow_headers=["*"],
        expose_headers=["X-Request-ID", "X-Response-Time", "X-RateLimit-Remaining"],
    )

    # ── Enterprise Middleware Stack ──────────────────────────────
    feature_flags = register_middleware_stack(app)

    # ── Startup ─────────────────────────────────────────────────
    @app.on_event("startup")
    async def on_startup():
        init_db()
        print("[Startup] Database tables initialized.")

        try:
            from .database import SessionLocal
            from .core.admin_auth import seed_admin_users
            with SessionLocal() as _db:
                seed_admin_users(_db)
            print("[Startup] Admin accounts verified/seeded.")
        except Exception as e:
            print(f"[Startup Warning] Admin seed: {e}")

        try:
            from .services.huggingface_sync import hf_sync_engine
            hf_sync_engine.start_weekly_cron_scheduler()
            print("[Startup] HuggingFace sync scheduler started.")
        except Exception as e:
            print(f"[Startup Warning] HuggingFace sync scheduler: {e}")

        try:
            from .services.jobs.job_aggregation_service import job_aggregation_service
            job_aggregation_service.start_background_sync()
            print("[Startup] India live jobs background sync scheduler started.")
        except Exception as e:
            print(f"[Startup Warning] Jobs sync scheduler: {e}")

        print("[Startup] Feature flags loaded:", {
            k: v for k, v in feature_flags.flags.items() if v
        })
        print("[Startup] Hirevix AI Career OS API v3.0.0 — Ready.")

    # ── System Endpoints ────────────────────────────────────────
    @app.get("/", tags=["system"])
    async def root():
        return {
            "name": "Hirevix AI Career OS",
            "version": "3.0.0",
            "status": "operational",
            "api_docs": "/docs",
        }

    @app.get("/health", tags=["system"])
    async def health():
        return {"status": "ok", "version": "3.0.0"}

    @app.get("/docs-redirect", include_in_schema=False)
    async def docs_redirect():
        return RedirectResponse(url="/docs")

    @app.get("/api/v1/system/status", tags=["system"])
    async def system_status():
        """System status (hides provider key presence in production)."""
        is_prod = os.getenv("ENVIRONMENT", "development").lower() in ("production", "prod")
        if is_prod:
            return {
                "status": "operational",
                "version": "3.0.0",
            }
        return {
            "status": "operational",
            "version": "3.0.0",
            "features": {k: v for k, v in feature_flags.flags.items()},
            "providers": {
                "gemini": bool(os.getenv("GEMINI_API_KEY")),
                "groq": bool(os.getenv("GROQ_API_KEY")),
                "openrouter": bool(os.getenv("OPENROUTER_API_KEY")),
                "jsearch": bool(os.getenv("RAPIDAPI_KEY")),
                "adzuna": bool(os.getenv("ADZUNA_APP_ID")),
            },
        }

    @app.get("/check-keys", tags=["system"])
    async def check_keys():
        """Check which API keys are configured (disabled in production to avoid metadata exposure)."""
        if os.getenv("ENVIRONMENT", "development").lower() in ("production", "prod"):
            from fastapi import HTTPException
            raise HTTPException(status_code=404, detail="Not found")
        return {
            "OPENAI_KEY": bool(os.getenv("OPENAI_API_KEY")),
            "GEMINI_KEY": bool(os.getenv("GEMINI_API_KEY")),
            "GROQ_KEY": bool(os.getenv("GROQ_API_KEY")),
            "JWT_SECRET": bool(os.getenv("JWT_SECRET")),
            "ADZUNA_APP_ID": bool(os.getenv("ADZUNA_APP_ID")),
            "RAPIDAPI_KEY": bool(os.getenv("RAPIDAPI_KEY")),
        }

    # ═══════════════════════════════════════════════════════════
    # API ROUTE REGISTRY — Standardized /api/v1/ prefixes
    # ═══════════════════════════════════════════════════════════

    # ── Auth (kept at root /auth for backwards compat) ──────────
    app.include_router(auth.router, prefix="/auth", tags=["auth"])
    app.include_router(auth.router, prefix="/api/auth", tags=["auth"])
    app.include_router(auth.router, prefix="/api/v1/auth", tags=["auth"])

    # ── Centralized AI Core 2.0 ─────────────────────────────────
    app.include_router(ai_core.router, prefix="/api/v1/ai", tags=["ai-core"])

    # ── Resume & Tailoring Intelligence ─────────────────────────
    app.include_router(resume_v1.router, prefix="/api/v1/resume", tags=["resume"])
    app.include_router(tailoring.router, prefix="/api/v1/tailor", tags=["job-tailoring"])
    app.include_router(tailoring.router, prefix="/api/tailor", tags=["job-tailoring-legacy"])
    app.include_router(linkedin.router, prefix="/api/v1/linkedin", tags=["linkedin-optimizer"])
    app.include_router(cover_letter.router, prefix="/api/v1/cover-letter", tags=["cover-letter"])
    app.include_router(templates.router, prefix="/api/v1/templates", tags=["templates"])
    app.include_router(templates.router, prefix="/api/templates", tags=["templates-legacy"])

    # ── Master User Profile & Onboarding ────────────────────────
    app.include_router(profile.profile_router, prefix="/api/v1/profile", tags=["profile"])
    app.include_router(profile.profile_router, prefix="/api/profile", tags=["profile-legacy"])
    app.include_router(profile.onboarding_router, prefix="/api/v1/onboarding", tags=["onboarding"])
    app.include_router(profile.onboarding_router, prefix="/api/onboarding", tags=["onboarding-legacy"])

    # ── Career Intelligence ─────────────────────────────────────
    app.include_router(career_intelligence.router, prefix="/api/v1/career", tags=["career"])
    app.include_router(career_os.router, prefix="/api/v1/career-os", tags=["career-os"])
    app.include_router(career_os.router, prefix="/api/career-os", tags=["career-os-legacy"])
    app.include_router(career_dna.router, prefix="/api/v1", tags=["career-dna"])
    app.include_router(career_graph.router, prefix="/api/v1", tags=["career-graph"])
    app.include_router(career_decision.router, prefix="/api/v1", tags=["career-decision"])
    # Legacy aliases (preserved for existing frontend consumers)
    app.include_router(career_intelligence.router, prefix="/api/career-intelligence", tags=["career-legacy"])

    # ── Jobs & Applications ─────────────────────────────────────
    app.include_router(jobs.router, prefix="/api/v1/jobs", tags=["jobs"])
    # Legacy alias
    app.include_router(jobs.router, prefix="/api/jobs", tags=["jobs-legacy"])
    app.include_router(applications.router, prefix="/api/v1/applications", tags=["applications"])
    app.include_router(applications.router, prefix="/applications", tags=["applications-legacy"])

    # ── Interview ───────────────────────────────────────────────
    app.include_router(interview.router, prefix="/api/v1/interview", tags=["interview"])
    # Interview Arena V2 — Session-based adaptive flow
    app.include_router(interviews_v1.router, prefix="/api/v1/interviews", tags=["interview-arena"])
    # Legacy alias
    app.include_router(interview.router, prefix="/interview", tags=["interview-legacy"])

    # ── Learning ────────────────────────────────────────────────
    app.include_router(learning_path.router, prefix="/api/v1/learning", tags=["learning"])
    # Legacy alias
    app.include_router(learning_path.router, prefix="/learning-path", tags=["learning-legacy"])

    # ── Payments ────────────────────────────────────────────────
    app.include_router(payments.router, prefix="/api/v1/payments", tags=["payments"])
    app.include_router(payments.router, prefix="/api/payments", tags=["payments"])
    app.include_router(payments.router, prefix="/payments", tags=["payments-legacy"])

    # ── Admin ───────────────────────────────────────────────────
    app.include_router(admin.router, prefix="/api/v1/admin", tags=["admin"])
    # Legacy aliases
    app.include_router(admin.router, prefix="/admin", tags=["admin-legacy"])
    app.include_router(admin.router, prefix="/api/admin", tags=["admin-legacy"])

    # ── Supporting Routes ───────────────────────────────────────
    from app.routes import ecosystem as ecosystem_routes
    from app.routes import auth_otp as auth_otp_routes
    app.include_router(ecosystem_routes.router)
    app.include_router(auth_otp_routes.router)
    app.include_router(dashboard.router, prefix="/api/v1/dashboard", tags=["dashboard"])
    app.include_router(dashboard.router, prefix="/api/dashboard", tags=["dashboard-legacy"])

    app.include_router(progress.router, prefix="/api/v1/progress", tags=["progress"])
    app.include_router(progress.router, prefix="/progress", tags=["progress-legacy"])

    app.include_router(analytics.router, prefix="/api/v1/analytics", tags=["analytics"])
    app.include_router(analytics.router, prefix="/analytics", tags=["analytics-legacy"])

    app.include_router(gamification.router, prefix="/api/v1/gamification", tags=["gamification"])
    app.include_router(gamification.router, prefix="/gamification", tags=["gamification-legacy"])

    app.include_router(chatbot.router, prefix="/api/v1/chatbot", tags=["chatbot"])
    app.include_router(chatbot.router, prefix="/chatbot", tags=["chatbot-legacy"])

    app.include_router(notifications.router, prefix="/api/v1/notifications", tags=["notifications"])
    app.include_router(notifications.router, prefix="/notifications", tags=["notifications-legacy"])

    # ── Recommendation Intelligence Engine ─────────────────────
    app.include_router(recommendations.router, tags=["recommendations"])
    app.include_router(recommendations.router, prefix="/api/v1", tags=["recommendations"])

    # ── Contact Us System ──────────────────────────────────────
    app.include_router(contact.router, prefix="/api/v1/contact", tags=["contact"])
    app.include_router(contact.router, prefix="/api/contact", tags=["contact-legacy"])

    # ── Privacy & Cookie Consent Governance ────────────────────
    app.include_router(privacy.router, prefix="/api/v1/privacy", tags=["privacy"])
    app.include_router(privacy.router, prefix="/api/privacy", tags=["privacy-legacy"])

    # ── Centralized Resend Email & Webhooks ────────────────────
    app.include_router(email.router, prefix="/api/v1/email", tags=["email"])
    app.include_router(email.router, prefix="/api/email", tags=["email-legacy"])

    # ── Guest Access & Weekly Quota Limiter ────────────────────
    app.include_router(guest.router, prefix="/api/v1/guest", tags=["guest-access"])

    return app


# Create app instance
app = create_app()
