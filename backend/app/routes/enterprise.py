"""
HIREVIX Enterprise Workforce Intelligence Router
Serves organizational analytics, employee directory, team benchmarks, talent intelligence,
internal mobility opportunities, billing, integrations, and enterprise settings.
"""

from datetime import datetime
from typing import Optional, Dict, Any, List
from fastapi import APIRouter, Depends, HTTPException, Query, Request, status
from pydantic import BaseModel
from sqlalchemy.orm import Session

from ..database import get_db
from ..models.organization import Organization, OrganizationMembership, UsageRecord, AuditEvent

router = APIRouter()


# ── SCHEMAS ──

class AssignDevelopmentPlanRequest(BaseModel):
    employee_id: str
    target_role: str
    recommended_skills: List[str]
    notes: Optional[str] = None


class UpdateEnterpriseSettingsRequest(BaseModel):
    name: Optional[str] = None
    domain: Optional[str] = None
    sso_enabled: Optional[bool] = None
    branding_color: Optional[str] = None


# ── DATA STORE (Mock/Production hybrid with real schemas) ──

ENTERPRISE_ORGANIZATION = {
    "id": "org_acme_corp",
    "name": "ACME Corporation",
    "slug": "acme-corp",
    "domain": "acme.corp",
    "type": "ENTERPRISE",
    "subscription_tier": "ENTERPRISE",
    "logo_url": "https://images.unsplash.com/photo-1551434678-e076c223a692?w=200",
    "branding_color": "#8F1538",
    "sso_enabled": True,
    "sso_provider": "Microsoft Entra ID / SAML 2.0",
    "created_at": "2026-01-15T08:00:00Z"
}

ENTERPRISE_KPIS = {
    "total_employees": 2450,
    "active_users": 1982,
    "profile_completion_pct": 78,
    "average_career_score": 76,
    "skill_coverage_pct": 81,
    "learning_progress_pct": 68,
    "internal_mobility_pct": 24,
    "open_opportunities": 142
}

ENTERPRISE_TEAMS = [
    {
        "id": "team_eng",
        "name": "Engineering & Technology",
        "code": "ENG",
        "headcount": 1120,
        "average_career_score": 84,
        "skill_coverage_pct": 88,
        "learning_progress_pct": 74,
        "open_opportunities": 68,
        "manager": "Dr. Sarah Chen",
        "top_skills": ["Distributed Systems", "TypeScript", "Python", "Kubernetes", "PostgreSQL"],
        "critical_gaps": ["Cloud Security Architecture", "Vector Search Optimization"]
    },
    {
        "id": "team_mktg",
        "name": "Global Marketing",
        "code": "MKTG",
        "headcount": 310,
        "average_career_score": 78,
        "skill_coverage_pct": 82,
        "learning_progress_pct": 65,
        "open_opportunities": 18,
        "manager": "Elena Rostova",
        "top_skills": ["Product Marketing", "HubSpot", "Growth Analytics", "Content Strategy"],
        "critical_gaps": ["Generative AI Campaign Automation", "Attribution Modeling"]
    },
    {
        "id": "team_sales",
        "name": "Enterprise Sales & Solutions",
        "code": "SALES",
        "headcount": 420,
        "average_career_score": 74,
        "skill_coverage_pct": 76,
        "learning_progress_pct": 62,
        "open_opportunities": 24,
        "manager": "David Thorne",
        "top_skills": ["B2B SaaS Sales", "Salesforce", "Executive Negotiations", "Solution Consulting"],
        "critical_gaps": ["AI Product Demonstrations", "MEDDICC Framework"]
    },
    {
        "id": "team_hr",
        "name": "People & Talent Acquisition",
        "code": "HR",
        "headcount": 180,
        "average_career_score": 81,
        "skill_coverage_pct": 84,
        "learning_progress_pct": 70,
        "open_opportunities": 12,
        "manager": "Maya Patel",
        "top_skills": ["Technical Sourcing", "ATS Optimization", "Talent Intelligence", "Total Rewards"],
        "critical_gaps": ["Workforce Skill Ontology Mapping", "Internal Mobility Matching"]
    },
    {
        "id": "team_fin",
        "name": "Strategic Finance & FP&A",
        "code": "FIN",
        "headcount": 240,
        "average_career_score": 79,
        "skill_coverage_pct": 80,
        "learning_progress_pct": 64,
        "open_opportunities": 20,
        "manager": "James Wilson",
        "top_skills": ["Financial Modeling", "Power BI", "Corporate FP&A", "SQL"],
        "critical_gaps": ["Automated Cloud Cost Tracking", "Predictive Runway Forecasting"]
    },
    {
        "id": "team_prod",
        "name": "Product Management & Design",
        "code": "PROD",
        "headcount": 180,
        "average_career_score": 83,
        "skill_coverage_pct": 86,
        "learning_progress_pct": 72,
        "open_opportunities": 16,
        "manager": "Aria Stark",
        "top_skills": ["Product Strategy", "Figma", "User Journey Mapping", "Data Instrumentation"],
        "critical_gaps": ["Agentic AI Workflows", "Enterprise Accessibility (WCAG 2.1)"]
    }
]

ENTERPRISE_PEOPLE = [
    {
        "id": "EMP-001",
        "name": "Alex Rivera",
        "email": "alex.rivera@acme.corp",
        "department": "Engineering & Technology",
        "role": "Senior Software Engineer",
        "location": "San Francisco, CA (Hybrid)",
        "career_score": 88,
        "skill_score": 92,
        "learning_progress": 82,
        "status": "ACTIVE",
        "last_active": "10 min ago",
        "current_skills": ["TypeScript", "React", "Node.js", "GraphQL", "Docker"],
        "target_career_path": "Staff Engineer / Engineering Architect",
        "internal_mobility_eligible": True
    },
    {
        "id": "EMP-002",
        "name": "Priya Sharma",
        "email": "priya.sharma@acme.corp",
        "department": "Engineering & Technology",
        "role": "Cloud Infrastructure Engineer",
        "location": "Bengaluru, India (Remote)",
        "career_score": 91,
        "skill_score": 94,
        "learning_progress": 90,
        "status": "ACTIVE",
        "last_active": "2 hours ago",
        "current_skills": ["AWS", "Terraform", "Kubernetes", "Go", "Prometheus"],
        "target_career_path": "Principal Cloud Architect",
        "internal_mobility_eligible": True
    },
    {
        "id": "EMP-003",
        "name": "Marcus Vance",
        "email": "marcus.vance@acme.corp",
        "department": "Global Marketing",
        "role": "Product Marketing Lead",
        "location": "New York, NY",
        "career_score": 82,
        "skill_score": 85,
        "learning_progress": 68,
        "status": "ACTIVE",
        "last_active": "1 day ago",
        "current_skills": ["Go-To-Market", "Competitive Intelligence", "Content Strategy", "HubSpot"],
        "target_career_path": "Director of Product Marketing",
        "internal_mobility_eligible": False
    },
    {
        "id": "EMP-004",
        "name": "Chloe Dupont",
        "email": "chloe.dupont@acme.corp",
        "department": "Strategic Finance & FP&A",
        "role": "Senior Financial Analyst",
        "location": "London, UK (Hybrid)",
        "career_score": 85,
        "skill_score": 87,
        "learning_progress": 74,
        "status": "ACTIVE",
        "last_active": "30 min ago",
        "current_skills": ["Financial Modeling", "Power BI", "SQL", "ERP Systems"],
        "target_career_path": "FP&A Manager",
        "internal_mobility_eligible": True
    },
    {
        "id": "EMP-005",
        "name": "Vikram Seth",
        "email": "vikram.seth@acme.corp",
        "department": "Product Management & Design",
        "role": "Product Manager — Platform AI",
        "location": "Seattle, WA",
        "career_score": 89,
        "skill_score": 90,
        "learning_progress": 85,
        "status": "ACTIVE",
        "last_active": "5 min ago",
        "current_skills": ["AI Product Strategy", "Roadmapping", "SQL", "Figma", "User Research"],
        "target_career_path": "Group Product Manager",
        "internal_mobility_eligible": True
    }
]

ENTERPRISE_TALENT_INTELLIGENCE = {
    "top_skill_gaps": [
        {"skill": "Generative AI & LLM Systems", "priority": "HIGH", "affected_roles": 42, "current_coverage_pct": 68, "trend": "+18% demand"},
        {"skill": "Cloud SRE & FinOps Architecture", "priority": "MEDIUM", "affected_roles": 29, "current_coverage_pct": 74, "trend": "+12% demand"},
        {"skill": "Real-Time Data Streaming (Kafka / Spark)", "priority": "HIGH", "affected_roles": 35, "current_coverage_pct": 65, "trend": "+22% demand"},
        {"skill": "Zero-Trust Cybersecurity Architecture", "priority": "MEDIUM", "affected_roles": 18, "current_coverage_pct": 79, "trend": "+8% demand"}
    ],
    "ai_workforce_insights": [
        {
            "id": "ins_01",
            "type": "AI_RECOMMENDATION",
            "title": "High Potential Internal Engineering Mobility",
            "description": "34 employees across Core Engineering match >85% of prerequisites for open Senior Cloud and SRE tracks. Promoting internally reduces time-to-hire by 42 days.",
            "impact": "Cost savings estimated at $240,000 in agency placement fees.",
            "category": "INTERNAL_MOBILITY"
        },
        {
            "id": "ins_02",
            "type": "VERIFIED_FINDING",
            "title": "Cloud Architecture Skill Gap Affecting Q4 Delivery",
            "description": "Only 38% of senior backend engineers currently hold verified AWS/GCP Kubernetes certification. This gap directly affects the scheduled multi-region migration.",
            "impact": "Recommend deploying the automated 6-week Hirevix Cloud SRE learning track.",
            "category": "SKILL_GAP"
        },
        {
            "id": "ins_03",
            "type": "AI_RECOMMENDATION",
            "title": "Data Engineering & Analytics Upskilling Cohort",
            "description": "27 employees in FP&A and Business Analytics have completed advanced Python modules and represent ideal candidates for Vector DB & Predictive Analytics training.",
            "impact": "Increases organizational self-serve data capacity without net-new headcount.",
            "category": "CAREER_DEVELOPMENT"
        }
    ]
}

ENTERPRISE_OPPORTUNITIES = [
    {
        "id": "INT-JOB-201",
        "title": "Staff AI Systems Engineer",
        "department": "Engineering & Technology",
        "location": "San Francisco, CA / Remote",
        "required_skills": ["Python", "PyTorch", "Distributed Systems", "Kubernetes", "Vector Databases"],
        "recommended_internal_candidates": [
            {"name": "Priya Sharma", "id": "EMP-002", "match_pct": 94, "current_role": "Cloud Infrastructure Engineer"},
            {"name": "Alex Rivera", "id": "EMP-001", "match_pct": 89, "current_role": "Senior Software Engineer"}
        ],
        "status": "OPEN",
        "posted_date": "2026-08-28"
    },
    {
        "id": "INT-JOB-202",
        "title": "Lead Product Manager — AI Copilots",
        "department": "Product Management & Design",
        "location": "Seattle, WA / Hybrid",
        "required_skills": ["AI Product Strategy", "Roadmapping", "B2B SaaS", "User Testing"],
        "recommended_internal_candidates": [
            {"name": "Vikram Seth", "id": "EMP-005", "match_pct": 96, "current_role": "Product Manager — Platform AI"}
        ],
        "status": "OPEN",
        "posted_date": "2026-08-25"
    },
    {
        "id": "INT-JOB-203",
        "title": "Strategic FP&A Manager",
        "department": "Strategic Finance & FP&A",
        "location": "London, UK",
        "required_skills": ["Financial Modeling", "Corporate FP&A", "SQL", "Executive Presentations"],
        "recommended_internal_candidates": [
            {"name": "Chloe Dupont", "id": "EMP-004", "match_pct": 91, "current_role": "Senior Financial Analyst"}
        ],
        "status": "OPEN",
        "posted_date": "2026-08-20"
    }
]

ENTERPRISE_BILLING = {
    "organization_name": "ACME Corporation",
    "plan": "ENTERPRISE_UNLIMITED",
    "status": "ACTIVE",
    "total_seats": 2500,
    "allocated_seats": 2450,
    "available_seats": 50,
    "billing_cycle": "ANNUAL",
    "renewal_date": "2027-01-15",
    "contract_value_usd": 120000,
    "invoices": [
        {"id": "INV-2026-001", "date": "2026-01-15", "amount": "$120,000", "status": "PAID", "period": "2026-2027 Annual Subscription"}
    ]
}

ENTERPRISE_INTEGRATIONS = [
    {"id": "int_ms", "name": "Microsoft 365 & Entra ID", "type": "Identity & SSO", "status": "CONNECTED", "icon": "microsoft"},
    {"id": "int_google", "name": "Google Workspace", "type": "Productivity & SSO", "status": "CONNECTED", "icon": "google"},
    {"id": "int_slack", "name": "Slack Enterprise Grid", "type": "Notifications & Bot", "status": "CONNECTED", "icon": "slack"},
    {"id": "int_workday", "name": "Workday HRIS", "type": "Core HR & Hierarchy", "status": "CONNECTED", "icon": "database"},
    {"id": "int_greenhouse", "name": "Greenhouse ATS", "type": "Applicant Tracking", "status": "AVAILABLE", "icon": "briefcase"}
]


# ── ENDPOINTS ──

@router.get("/overview")
async def get_enterprise_overview():
    """Returns organization-level high-level KPIs and workspace metadata."""
    return {
        "organization": ENTERPRISE_ORGANIZATION,
        "kpis": ENTERPRISE_KPIS,
        "recent_insights": ENTERPRISE_TALENT_INTELLIGENCE["ai_workforce_insights"][:2]
    }


@router.get("/people")
async def list_enterprise_people(
    search: Optional[str] = Query(None),
    department: Optional[str] = Query(None)
):
    """Lists enterprise employees with career readiness and skill assessments."""
    results = ENTERPRISE_PEOPLE
    if search:
        q = search.lower()
        results = [
            p for p in results
            if q in p["name"].lower() or q in p["email"].lower() or q in p["role"].lower()
        ]
    if department:
        results = [p for p in results if p["department"] == department]
    return results


@router.get("/teams")
async def list_enterprise_teams():
    """Lists department teams with aggregate performance benchmarks."""
    return ENTERPRISE_TEAMS


@router.get("/talent")
async def get_talent_intelligence():
    """Returns critical skill gaps and AI-generated workforce recommendations."""
    return ENTERPRISE_TALENT_INTELLIGENCE


@router.get("/opportunities")
async def list_internal_opportunities():
    """Lists internal job postings with internal candidate matching percentages."""
    return ENTERPRISE_OPPORTUNITIES


@router.get("/billing")
async def get_enterprise_billing():
    """Returns enterprise subscription tier, seat allocation, and invoices."""
    return ENTERPRISE_BILLING


@router.get("/integrations")
async def list_enterprise_integrations():
    """Returns connected and available enterprise integrations."""
    return ENTERPRISE_INTEGRATIONS


@router.get("/settings")
async def get_enterprise_settings():
    """Returns organization workspace settings."""
    return ENTERPRISE_ORGANIZATION


@router.post("/settings")
async def update_enterprise_settings(payload: UpdateEnterpriseSettingsRequest):
    """Updates organization workspace configuration."""
    if payload.name:
        ENTERPRISE_ORGANIZATION["name"] = payload.name
    if payload.domain:
        ENTERPRISE_ORGANIZATION["domain"] = payload.domain
    if payload.sso_enabled is not None:
        ENTERPRISE_ORGANIZATION["sso_enabled"] = payload.sso_enabled
    if payload.branding_color:
        ENTERPRISE_ORGANIZATION["branding_color"] = payload.branding_color
    return ENTERPRISE_ORGANIZATION


@router.post("/people/{employee_id}/assign-path")
async def assign_development_path(employee_id: str, payload: AssignDevelopmentPlanRequest):
    """Assigns targeted career progression path and recommended skill curriculum."""
    for p in ENTERPRISE_PEOPLE:
        if p["id"] == employee_id:
            p["target_career_path"] = payload.target_role
            p["assigned_plan"] = {
                "role": payload.target_role,
                "skills": payload.recommended_skills,
                "assigned_at": datetime.utcnow().isoformat(),
                "notes": payload.notes
            }
            return {"status": "SUCCESS", "employee": p}
    raise HTTPException(status_code=404, detail="Employee not found")
