"""
Hirevix Privacy & Cookie Consent Persistence Models

Privacy-by-default schema storing non-PII consent records, policy versions,
admin-configurable category definitions, and immutable governance audit logs.
"""

from datetime import datetime, timezone
from typing import Dict, Any, List
import uuid

from sqlalchemy import Boolean, Column, DateTime, Integer, String, Text, JSON

from ..database import Base


DEFAULT_POLICY_VERSION = "2026.11.1"
DEFAULT_CONSENT_SCHEMA_VERSION = 1
DEFAULT_EXPIRATION_DAYS = 180


def get_default_cookie_categories() -> List[Dict[str, Any]]:
    """
    Canonical category & cookie registry matching Hirevix's actual runtime behavior.
    No unintegrated trackers are fabricated.
    """
    return [
        {
            "id": "necessary",
            "name": "Strictly Necessary Cookies",
            "required": True,
            "default_enabled": True,
            "description": (
                "Essential for platform authentication, Edge route protection, CSRF defense, "
                "security verification, payment checkout session integrity, and saving your privacy choice."
            ),
            "purpose": (
                "Keeps signed-in sessions secure across protected workspaces, authenticates "
                "admin boundaries, and records your anonymised consent status."
            ),
            "providers": [
                {"name": "Hirevix Platform (First-Party)", "role": "Session sync, CSRF defense & consent record"},
                {"name": "Firebase Authentication / NextAuth", "role": "Authenticated user & OAuth session integrity"},
                {"name": "Cashfree Checkout", "role": "Essential transactional order verification when paying"},
            ],
            "cookies": [
                {
                    "name": "hirevix_session",
                    "provider": "Hirevix / Firebase Auth",
                    "purpose": "Edge middleware session token check for protected candidate routes",
                    "duration": "24 hours",
                },
                {
                    "name": "hv_admin_jwt",
                    "provider": "Hirevix Admin Auth",
                    "purpose": "Short-lived administrator RBAC route authorization token",
                    "duration": "15 minutes",
                },
                {
                    "name": "hirevix_cookie_consent",
                    "provider": "Hirevix Privacy Engine",
                    "purpose": "Stores non-PII consent flags, timestamp, and policy version",
                    "duration": "180 days",
                },
                {
                    "name": "next-auth.session-token / next-auth.csrf-token",
                    "provider": "NextAuth",
                    "purpose": "CSRF protection and OAuth callback integrity during Google login",
                    "duration": "Session / 30 days",
                },
            ],
            "duration_summary": "Session to 180 days",
        },
        {
            "id": "functional",
            "name": "Functional Cookies",
            "required": False,
            "default_enabled": False,
            "description": (
                "Remembers optional interface convenience preferences such as workspace layout "
                "presets, filter selections, and non-essential UI prompt choices across sessions."
            ),
            "purpose": (
                "Personalizes non-sensitive workspace ergonomics without impacting authentication "
                "or core resume/ATS functionality."
            ),
            "providers": [
                {"name": "Hirevix UI Preferences (First-Party)", "role": "Optional layout, filter & prompt state"},
            ],
            "cookies": [
                {
                    "name": "_hv_func_prefs",
                    "provider": "Hirevix UI Preferences",
                    "purpose": "Conditional: stores non-sensitive UI filter presets only after Functional opt-in",
                    "duration": "90 days",
                },
            ],
            "duration_summary": "90 days (conditional on consent)",
        },
        {
            "id": "analytics",
            "name": "Analytics Cookies",
            "required": False,
            "default_enabled": False,
            "description": (
                "Measures aggregate platform traffic, feature engagement (such as template filters "
                "or notification interactions), and navigation drop-offs strictly after opt-in."
            ),
            "purpose": (
                "Helps engineers understand how tools are discovered and used using anonymised event telemetry."
            ),
            "providers": [
                {"name": "Hirevix Telemetry (First-Party)", "role": "Consent-gated product usage events"},
                {"name": "Google Analytics 4 (Optional Env-Gated)", "role": "Only loads if explicitly configured and consented"},
            ],
            "cookies": [
                {
                    "name": "_hv_analytics_sid",
                    "provider": "Hirevix Telemetry",
                    "purpose": "Conditional: pseudonymous browser session ID for aggregate usage analytics",
                    "duration": "30 days",
                },
                {
                    "name": "_ga / _ga_*",
                    "provider": "Google Analytics 4 (Optional)",
                    "purpose": "Conditional: only created if GA4 measurement ID is configured and Analytics consent is active",
                    "duration": "Up to 2 years (when active)",
                },
            ],
            "duration_summary": "30 days to 2 years (blocked before consent)",
        },
        {
            "id": "performance",
            "name": "Performance Cookies",
            "required": False,
            "default_enabled": False,
            "description": (
                "Collects optional client-side Web Vitals, route rendering timings, and non-fatal "
                "frontend diagnostics. Server-side request IDs and security rate limiters run without tracking cookies."
            ),
            "purpose": (
                "Identifies frontend bottlenecks, slow page loads, and UI errors across devices."
            ),
            "providers": [
                {"name": "Hirevix Performance Diagnostics (First-Party)", "role": "Consent-gated client timing & error telemetry"},
            ],
            "cookies": [
                {
                    "name": "_hv_perf_metrics",
                    "provider": "Hirevix Performance Diagnostics",
                    "purpose": "Conditional: samples route Web Vitals and client latency after Performance consent",
                    "duration": "7 days",
                },
            ],
            "duration_summary": "7 days (blocked before consent)",
        },
        {
            "id": "marketing",
            "name": "Marketing Cookies",
            "required": False,
            "default_enabled": False,
            "description": (
                "Supports optional referral attribution and campaign performance measurement. "
                "Disabled by default; Hirevix loads zero third-party ad retargeting pixels without explicit opt-in."
            ),
            "purpose": (
                "Attributes campaign referrals and evaluates outreach effectiveness only when explicitly authorized."
            ),
            "providers": [
                {"name": "Hirevix Campaign Attribution (First-Party)", "role": "Optional UTM referral attribution"},
            ],
            "cookies": [
                {
                    "name": "_hv_mkt_attr",
                    "provider": "Hirevix Campaign Attribution",
                    "purpose": "Conditional: stores non-PII campaign UTM source only when Marketing consent is enabled",
                    "duration": "30 days",
                },
            ],
            "duration_summary": "30 days (disabled by default)",
        },
    ]


class CookiePolicyConfig(Base):
    """Singleton governance config controlling active policy version, expiration, and category metadata."""

    __tablename__ = "cookie_policy_config"

    id = Column(Integer, primary_key=True, index=True)
    key = Column(String, unique=True, default="default", nullable=False, index=True)
    policy_version = Column(String, default=DEFAULT_POLICY_VERSION, nullable=False)
    consent_version = Column(Integer, default=DEFAULT_CONSENT_SCHEMA_VERSION, nullable=False)
    expiration_days = Column(Integer, default=DEFAULT_EXPIRATION_DAYS, nullable=False)
    categories_config = Column(JSON, default=get_default_cookie_categories, nullable=False)
    updated_by = Column(String, default="system", nullable=False)
    updated_at = Column(
        DateTime(timezone=True),
        default=lambda: datetime.now(timezone.utc),
        onupdate=lambda: datetime.now(timezone.utc),
        nullable=False,
    )


class CookieConsentRecord(Base):
    """
    Privacy-minimized ledger of consent choices (append-only or keyed by pseudonymous consent_id).
    Never stores raw emails, passwords, tokens, or raw resume content.
    """

    __tablename__ = "cookie_consent_records"

    id = Column(Integer, primary_key=True, index=True)
    consent_id = Column(String, index=True, nullable=False, default=lambda: f"hvc_{uuid.uuid4().hex[:16]}")
    subject_hash = Column(String, index=True, nullable=True)  # Optional SHA-256 hash when user authenticated
    consent_version = Column(Integer, default=DEFAULT_CONSENT_SCHEMA_VERSION, nullable=False)
    policy_version = Column(String, default=DEFAULT_POLICY_VERSION, nullable=False, index=True)
    status = Column(String, nullable=False, index=True)  # "accepted_all" | "rejected_optional" | "custom" | "withdrawn"
    necessary = Column(Boolean, default=True, nullable=False)
    functional = Column(Boolean, default=False, nullable=False)
    analytics = Column(Boolean, default=False, nullable=False)
    marketing = Column(Boolean, default=False, nullable=False)
    performance = Column(Boolean, default=False, nullable=False)
    source = Column(String, default="banner", nullable=False)  # "banner" | "preference_center" | "settings" | "api"
    created_at = Column(DateTime(timezone=True), default=lambda: datetime.now(timezone.utc), nullable=False)
    expires_at = Column(DateTime(timezone=True), nullable=False)


class CookieConfigAuditLog(Base):
    """Immutable audit log of Super Admin updates to cookie policy versions or category disclosures."""

    __tablename__ = "cookie_config_audit_logs"

    id = Column(Integer, primary_key=True, index=True)
    admin_email = Column(String, nullable=False, index=True)
    action = Column(String, nullable=False)
    previous_version = Column(String, nullable=True)
    new_version = Column(String, nullable=False)
    details = Column(Text, nullable=True)
    before_state = Column(JSON, nullable=True)
    after_state = Column(JSON, nullable=True)
    ip_address = Column(String, nullable=True)
    created_at = Column(DateTime(timezone=True), default=lambda: datetime.now(timezone.utc), nullable=False)
