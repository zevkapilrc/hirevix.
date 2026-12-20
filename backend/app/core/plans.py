"""
Hirevix Centralized Plan Configuration
Server-side single source of truth for all plan tiers, prices, limits, and entitlements.
NEVER trust client-provided amounts or prices; always lookup here.

Business Strategy:
- FREE (₹0, Permanent, No trial expiry, No PDF watermark)
- PRO_99 (₹99/member/month)
- PRO_950 (₹950/year, 20% discount)
"""

from typing import Dict, Any
from enum import Enum


class PlanTier(str, Enum):
    FREE = "FREE"
    PRO_99 = "PRO_99"
    PRO_950 = "PRO_950"
    PRO_199 = "PRO_199"


FREE_LIMITS: Dict[str, Any] = {
    "active_resumes": 3,
    "pdf_downloads_per_month": 10,
    "resume_analyses_per_month": 5,
    "ai_writing_actions_per_month": 10,
    "cover_letters": 3,
    "interview_sessions_per_month": 5,
    "ai_assistant_messages_per_month": 30,
    "saved_jobs": 25,
    "free_templates_count": 15,
    "all_templates_unlocked": False,
    "pdf_watermark": False,
    "advanced_ats": False,
    "unlimited_editing": True,
    "unlimited_section_items": True,
    "unlimited_learning": True,
    "permanent_free": True,
}

PRO_LIMITS: Dict[str, Any] = {
    "active_resumes": 10,
    "pdf_downloads_per_month": 30,
    "resume_analyses_per_month": 25,
    "ai_writing_actions_per_month": 150,
    "cover_letters": 25,
    "interview_sessions_per_month": 20,
    "ai_assistant_messages_per_month": 500,
    "saved_jobs": 200,
    "free_templates_count": 999,
    "all_templates_unlocked": True,
    "pdf_watermark": False,
    "advanced_ats": True,
    "unlimited_editing": True,
    "unlimited_section_items": True,
    "unlimited_learning": True,
    "permanent_free": False,
}


# Official Plan Definitions
PLANS: Dict[str, Dict[str, Any]] = {
    PlanTier.FREE.value: {
        "id": PlanTier.FREE.value,
        "name": "Free",
        "display_name": "Free (₹0 · Permanent)",
        "price": 0.0,
        "currency": "INR",
        "billing_interval": "forever",
        "is_paid": False,
        "limits": FREE_LIMITS,
        "features": [
            "3 active resumes",
            "Unlimited editing & section items",
            "15+ selected professional resume templates",
            "10 PDF downloads per month (no watermark)",
            "5 AI resume analyses per month",
            "10 AI writing actions per month",
            "3 cover letters",
            "Basic ATS score & feedback",
            "5 interview practice sessions per month",
            "30 AI Career Assistant messages per month",
            "25 saved jobs",
            "Unlimited Learning skills, free resources & progress tracking",
            "Permanent access — no trial expiry",
        ],
    },
    PlanTier.PRO_99.value: {
        "id": PlanTier.PRO_99.value,
        "name": "Pro Monthly",
        "display_name": "Pro Monthly (₹99/member/month)",
        "price": 99.0,
        "currency": "INR",
        "billing_interval": "monthly",
        "duration_days": 30,
        "is_paid": True,
        "limits": PRO_LIMITS,
        "features": [
            "10 active resumes",
            "All professional resume templates",
            "Unlimited resume editing & section items",
            "30 PDF downloads per month (no watermark)",
            "25 AI resume analyses per month",
            "150 AI writing actions per month",
            "25 cover letters",
            "Advanced ATS analysis & recommendations",
            "20 interview practice sessions per month",
            "500 AI Career Assistant messages per month",
            "200 saved jobs",
            "Unlimited Learning skills, free resources & progress tracking",
            "Access to all available premium features",
        ],
    },
    PlanTier.PRO_950.value: {
        "id": PlanTier.PRO_950.value,
        "name": "Pro Annual",
        "display_name": "Pro Annual (₹950 · 20% Off)",
        "price": 950.0,
        "original_price": 1188.0,
        "discount_percent": 20,
        "currency": "INR",
        "billing_interval": "yearly",
        "duration_days": 365,
        "is_paid": True,
        "limits": PRO_LIMITS,
        "features": [
            "All Pro Monthly features included for 365 days",
            "Effective ₹79/month (20% discount off ₹1,188/yr)",
            "10 active resumes & all professional templates",
            "30 PDF downloads/month & 25 AI resume analyses/month",
            "150 AI writing actions/month & 25 cover letters",
            "20 interview sessions/month & 500 AI assistant messages/month",
            "200 saved jobs & unlimited Learning skills",
        ],
    },
    PlanTier.PRO_199.value: {
        "id": PlanTier.PRO_199.value,
        "name": "Pro Annual",
        "display_name": "Pro Annual (₹199)",
        "price": 199.0,
        "currency": "INR",
        "billing_interval": "yearly",
        "duration_days": 365,
        "is_paid": True,
        "limits": PRO_LIMITS,
        "features": [
            "All Pro Features Included for 365 Days",
            "10 active resumes & all professional templates",
            "30 PDF downloads/month & 25 AI resume analyses/month",
            "150 AI writing actions/month & 25 cover letters",
            "200 saved jobs & unlimited Learning skills",
        ],
    },
}

# Aliases for plan IDs
PLAN_ALIASES: Dict[str, str] = {
    "free": PlanTier.FREE.value,
    "pro": PlanTier.PRO_99.value,
    "pro_99": PlanTier.PRO_99.value,
    "pro99": PlanTier.PRO_99.value,
    "monthly": PlanTier.PRO_99.value,
    "pro_monthly": PlanTier.PRO_99.value,
    "pro_plus": PlanTier.PRO_199.value,
    "pro_199": PlanTier.PRO_199.value,
    "pro199": PlanTier.PRO_199.value,
    "pro_advanced": PlanTier.PRO_199.value,
    "advanced": PlanTier.PRO_199.value,
    "annual": PlanTier.PRO_950.value,
    "yearly": PlanTier.PRO_950.value,
    "pro_annual": PlanTier.PRO_950.value,
    "pro_yearly": PlanTier.PRO_950.value,
    "pro_950": PlanTier.PRO_950.value,
    "pro950": PlanTier.PRO_950.value,
}


def normalize_plan_id(plan_id: str) -> str:
    """Resolve plan alias to canonical plan ID."""
    clean = str(plan_id).strip().lower()
    canonical = PLAN_ALIASES.get(clean)
    if canonical:
        return canonical
    upper_clean = str(plan_id).strip().upper()
    if upper_clean in PLANS:
        return upper_clean
    raise ValueError(f"Unknown or unsupported plan: '{plan_id}'. Valid options: {list(PLANS.keys())}")


def get_plan(plan_id: str) -> Dict[str, Any]:
    """Retrieve canonical plan configuration by plan ID or alias."""
    canonical_id = normalize_plan_id(plan_id)
    return PLANS[canonical_id]


def get_plan_limits(plan_id: str) -> Dict[str, Any]:
    """Retrieve structured usage limits for a given plan."""
    return dict(get_plan(plan_id).get("limits", FREE_LIMITS))


def get_plan_price(plan_id: str, seats: int = 1) -> float:
    """Retrieve official server-side price for a given plan (including seat multiplier)."""
    plan = get_plan(plan_id)
    unit_price = float(plan["price"])
    if plan.get("is_per_seat"):
        valid_seats = max(1, int(seats))
        return round(unit_price * valid_seats, 2)
    return round(unit_price, 2)
