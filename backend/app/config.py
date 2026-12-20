from functools import lru_cache
import os

from pydantic_settings import BaseSettings


from functools import lru_cache
import os
import re
from typing import List, Set

from pydantic import model_validator
from pydantic_settings import BaseSettings

INSECURE_JWT_SECRETS: Set[str] = {
    "changeme-in-production-use-long-random-string",
    "hirevix-secret-key-change-in-production",
    "hirevix-secret-key-dev-only",
    "secret",
    "jwt_secret",
    "password",
    "123456",
    "admin",
    "test",
}

DEV_FALLBACK_JWT_SECRET = "hirevix-dev-only-secret-do-not-use-in-production-min32chars"


class Settings(BaseSettings):
    app_name: str = "CareerIQ API"
    environment: str = os.getenv("ENVIRONMENT", "development")

    # Database â€“ defaults to SQLite for dev; set to postgres:// in production
    database_url: str = os.getenv(
        "DATABASE_URL",
        "sqlite:///./career_iq.db",
    )

    # JWT
    jwt_secret: str = os.getenv("JWT_SECRET", "")
    jwt_algorithm: str = "HS256"
    access_token_expire_minutes: int = int(os.getenv("ACCESS_TOKEN_EXPIRE_MINUTES", "1440"))  # 24 hrs

    # CORS
    cors_origins: str = os.getenv("CORS_ORIGINS", "")

    # Admin allowlist
    admin_emails: str = os.getenv("ADMIN_EMAILS", os.getenv("ADMIN_EMAIL_ALLOWLIST", ""))

    # Firebase Authentication
    firebase_project_id: str = os.getenv(
        "FIREBASE_PROJECT_ID",
        os.getenv("NEXT_PUBLIC_FIREBASE_PROJECT_ID", "careeriq-47be6"),
    )

    # OTP
    otp_expire_minutes: int = 5

    # Cache / Queue (optional)
    redis_url: str = os.getenv("REDIS_URL", "redis://localhost:6379/0")
    rabbitmq_url: str = os.getenv("RABBITMQ_URL", "amqp://guest:guest@localhost//")

    # AI Keys (optional)
    openai_api_key: str | None = os.getenv("OPENAI_API_KEY")
    gemini_api_key: str | None = os.getenv("GEMINI_API_KEY")
    groq_api_key: str | None = os.getenv("GROQ_API_KEY")

    # Cloudinary
    cloudinary_cloud_name: str | None = os.getenv("CLOUDINARY_CLOUD_NAME")
    cloudinary_api_key: str | None = os.getenv("CLOUDINARY_API_KEY")
    cloudinary_api_secret: str | None = os.getenv("CLOUDINARY_API_SECRET")

    # Email OTP & Transactional Resend Configuration
    resend_api_key: str = os.getenv("RESEND_API_KEY", "")
    resend_webhook_secret: str = os.getenv("RESEND_WEBHOOK_SECRET", "")
    email_from: str = os.getenv("EMAIL_FROM", "Hirevix <onboarding@resend.dev>")
    email_reply_to: str = os.getenv("EMAIL_REPLY_TO", "support@hirevix.ai")
    support_email: str = os.getenv("SUPPORT_EMAIL", "hirevixai@gmail.com")
    finance_admin_emails: str = os.getenv(
        "FINANCE_ADMIN_EMAILS",
        "saikakrishnan08@gmail.com,sarikakrishnan08@gmail.com,zevkapilrc@gmail.com",
    )
    app_url: str = os.getenv("APP_URL", os.getenv("NEXT_PUBLIC_APP_URL", "http://localhost:3000"))
    smtp_host: str = os.getenv("SMTP_HOST", "")
    smtp_port: int = int(os.getenv("SMTP_PORT", "587"))
    smtp_user: str = os.getenv("SMTP_USER", "")
    smtp_password: str = os.getenv("SMTP_PASSWORD", "")
    smtp_from: str = os.getenv("SMTP_FROM", "noreply@careeriq.ai")

    # Twilio SMS OTP (optional â€“ prints to console if not set in dev)
    twilio_sid: str = os.getenv("TWILIO_SID", "")
    twilio_token: str = os.getenv("TWILIO_TOKEN", "")
    twilio_from: str = os.getenv("TWILIO_FROM", "")

    class Config:
        env_file = ".env"
        extra = "ignore"

    @model_validator(mode="after")
    def validate_environment_and_security(self) -> "Settings":
        env_clean = (self.environment or "development").strip().lower()
        is_production = env_clean in {"production", "prod"}

        # â”€â”€ 1. JWT SECRET SECURITY VALIDATION (BLK-04) â”€â”€
        secret = (self.jwt_secret or "").strip()
        if is_production:
            if not secret:
                raise RuntimeError(
                    "FATAL CONFIGURATION ERROR: Production environment requires an explicit JWT_SECRET. "
                    "Generate a strong 256-bit secret (e.g. `openssl rand -hex 32`) and set JWT_SECRET."
                )
            if secret.lower() in INSECURE_JWT_SECRETS:
                raise RuntimeError(
                    "FATAL CONFIGURATION ERROR: Insecure JWT_SECRET detected. "
                    "Known default or weak secrets are prohibited in production."
                )
            if len(secret) < 32:
                raise RuntimeError(
                    "FATAL CONFIGURATION ERROR: Production JWT_SECRET is too short. "
                    "Minimum length is 32 characters."
                )
        else:
            if not secret or secret.lower() in INSECURE_JWT_SECRETS:
                self.jwt_secret = DEV_FALLBACK_JWT_SECRET

        # â”€â”€ 2. DATABASE COMPATIBILITY VALIDATION (BLK-07) â”€â”€
        db_url = (self.database_url or "").strip().lower()
        if is_production:
            if db_url.startswith("sqlite") or ":memory:" in db_url:
                raise RuntimeError(
                    "FATAL CONFIGURATION ERROR: Production environment cannot use SQLite. "
                    "Managed PostgreSQL is required for concurrency and persistence. "
                    "Set DATABASE_URL=postgresql://user:pass@host:5432/dbname"
                )

        # â”€â”€ 3. STRICT CORS POLICY VALIDATION (BLK-05) â”€â”€
        if is_production:
            origins = [o.strip() for o in (self.cors_origins or "").split(",") if o.strip()]
            if not origins:
                raise RuntimeError(
                    "FATAL CONFIGURATION ERROR: Production environment requires explicit CORS_ORIGINS. "
                    "Set CORS_ORIGINS to an allowlist of approved domains (e.g. `https://hirevix.com,https://app.hirevix.com`)."
                )
            if "*" in origins:
                raise RuntimeError(
                    "FATAL CONFIGURATION ERROR: Wildcard origin '*' is forbidden in production with credentials. "
                    "Provide explicit origin domains."
                )

        return self


@lru_cache()
def get_settings() -> Settings:
    return Settings()
