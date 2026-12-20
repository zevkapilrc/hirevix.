"""
Hirevix Centralized Plan Configuration
Server-side single source of truth for all plan tiers, prices, and entitlements.
NEVER trust client-provided amounts or prices; always lookup here.
"""

from typing import Dict, Any, Optional
from enum import Enum


class PlanTier(str, Enum):
    FREE = "FREE"
    PRO_99 = "PRO_99"
    PRO_950 = "PRO_950"
    PRO_199 = "PRO_199"


# Official Plan Definitions
PLANS: Dict[str, Dict[str, Any]] = {
    PlanTier.FREE.value: {
        "id": PlanTier.FREE.value,
        "name": "Free",
        "display_name": "Free (₹0)",
        "price": 0.0,
        "currency": "INR",
        "billing_interval": "forever",
        "is_paid": False,
        "features": [
            "Build your first resume",
            "2 ATS analyses every month",
            "Basic career roadmap",
            "2 mock interviews every month",
            "Explore jobs and learning resources",
            "5 AI requests every day"
        ]
    },
    PlanTier.PRO_99.value: {
        "id": PlanTier.PRO_99.value,
        "name": "Pro Monthly",
        "display_name": "Pro Monthly (₹99)",
        "price": 99.0,
        "currency": "INR",
        "billing_interval": "monthly",
        "duration_days": 30,
        "is_paid": True,
        "features": [
            "10 active resumes",
            "30 full ATS analyses every month",
            "30 JD tailorings every month",
            "All premium resume templates",
            "Career Twin and Skill Passport",
            "30 mock interviews every month",
            "Unlimited saved jobs and applications",
            "50 AI requests every day"
        ]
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
        "features": [
            "All Pro Monthly features included for 365 days",
            "Effective ₹79/month (20% discount off ₹1,188/yr)",
            "All 110+ premium resume, cover letter & branding templates",
            "30 ATS analyses & 30 JD tailorings every month",
            "Career Twin sync, Skill Passport & 30 mock interviews/month",
            "Priority verification & 50 AI requests every day"
        ]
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
        "features": [
            "All Pro Features Included for 365 Days",
            "Direct Employer & Recruiter Match Engine",
            "Autonomous Career Copilot & Roadmap",
            "Executive Document Studio & Cover Letters",
            "Dedicated Verified Candidate Badge"
        ]
    }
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


def get_plan_price(plan_id: str, seats: int = 1) -> float:
    """Retrieve official server-side price for a given plan (including seat multiplier)."""
    plan = get_plan(plan_id)
    unit_price = float(plan["price"])
    if plan.get("is_per_seat"):
        valid_seats = max(1, int(seats))
        return round(unit_price * valid_seats, 2)
    return round(unit_price, 2)
