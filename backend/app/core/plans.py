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
    PRO_199 = "PRO_199"


# Official Plan Definitions
PLANS: Dict[str, Dict[str, Any]] = {
    PlanTier.FREE.value: {
        "id": PlanTier.FREE.value,
        "name": "Free",
        "display_name": "Free",
        "price": 0.0,
        "currency": "INR",
        "billing_interval": "forever",
        "is_paid": False,
        "features": [
            "1 Master Resume Profile",
            "Basic ATS Keyword Match",
            "Standard Interview Preparation",
            "Public Job Listings"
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
            "Unlimited Universal ATS Resume Analyses",
            "Domain Blueprints (Agri, Health, Law, Tech)",
            "AI Interview Arena with Real-time Scoring",
            "Career Radar Market Telemetry",
            "Priority Job Application Matching"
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
    "annual": PlanTier.PRO_199.value,
    "yearly": PlanTier.PRO_199.value,
    "pro_annual": PlanTier.PRO_199.value,
    "pro_yearly": PlanTier.PRO_199.value,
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


def get_plan_price(plan_id: str) -> float:
    """Retrieve official server-side price for a given plan."""
    plan = get_plan(plan_id)
    return float(plan["price"])
