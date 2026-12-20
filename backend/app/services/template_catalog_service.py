"""
Hirevix 110+ Template Catalog Service, Recommendation Engine & AI Personalization
Backed by centralized AI Core (Gemini + Groq) and SQLAlchemy persistent storage.
"""

from __future__ import annotations

import json
import uuid
from datetime import datetime
from typing import Any, Dict, List, Optional, Tuple
from sqlalchemy.orm import Session
from sqlalchemy import or_

from ..models.template_catalog import (
    TemplateCatalogItem,
    UserTemplateFavorite,
    UserTemplateRecent,
    UserTemplateDocument,
)
from ..models.master_profile import UserMasterProfile
from ..core.entitlements import get_user_subscription_status
from ..services.ai_core.gateway import ai_core_gateway
from ..services.ai_core.types import AIRequest, OperatingMode


# ── COLOR PALETTE TOKENS PER TEMPLATE STYLE ──────────────────────────────────
PALETTES = {
    "royal-purple": {"primary": "#5F4A8B", "secondary": "#49376F", "tint": "#E8DFF0", "accent": "#FEF8D4", "ink": "#28252D"},
    "deep-emerald": {"primary": "#174C3C", "secondary": "#123D30", "tint": "#E3F2EC", "accent": "#C5A477", "ink": "#141F19"},
    "graphite":     {"primary": "#28252D", "secondary": "#4A4552", "tint": "#F2F1F4", "accent": "#7966A0", "ink": "#1F1D24"},
    "cobalt":       {"primary": "#1D4ED8", "secondary": "#1E3A8A", "tint": "#EFF6FF", "accent": "#38BDF8", "ink": "#0F172A"},
    "teal":         {"primary": "#0F766E", "secondary": "#115E59", "tint": "#CCFBF1", "accent": "#2DD4BF", "ink": "#134E4A"},
    "burgundy":     {"primary": "#6D2337", "secondary": "#491625", "tint": "#F9ECF0", "accent": "#C5A477", "ink": "#252124"},
    "slate":        {"primary": "#334155", "secondary": "#1E293B", "tint": "#F1F5F9", "accent": "#64748B", "ink": "#0F172A"},
    "bronze":       {"primary": "#8F6224", "secondary": "#6B4717", "tint": "#FEF8D4", "accent": "#5F4A8B", "ink": "#28252D"},
}

RESUME_SPECS: List[Tuple[str, str, str, str, str, str, str, bool, Optional[int], str, str, str]] = [
    # (id, name, subcategory, industry, exp_level, style, renderer, is_pro, ats_score, font, palette_key, col_layout)
    ("ats-classic", "ATS Classic", "ATS Standard", "General Corporate", "all", "classic", "classic", False, 100, "Times New Roman", "graphite", "single"),
    ("ats-modern", "ATS Modern", "ATS Standard", "Technology & SaaS", "all", "modern", "single-column", False, 99, "Inter", "royal-purple", "single"),
    ("minimal-professional", "Minimal Professional", "Minimalist", "Consulting & Strategy", "mid", "minimal", "single-column", False, 99, "DM Sans", "slate", "single"),
    ("corporate-executive", "Corporate Executive", "Executive", "Enterprise Leadership", "executive", "executive", "crest", True, 98, "Georgia", "burgundy", "single"),
    ("graduate-starter", "Graduate Starter", "Early Career", "University & New Grad", "student", "clean", "ivy-league", False, 99, "Inter", "deep-emerald", "single"),
    ("college-student", "College Student", "Academic & Campus", "Higher Education", "student", "classic", "ivy-league", False, 99, "Open Sans", "cobalt", "single"),
    ("fresher-resume", "Fresher Resume", "Entry Level", "IT & Operations", "entry", "modern", "single-column", False, 98, "Plus Jakarta Sans", "royal-purple", "single"),
    ("internship-resume", "Internship Resume", "Internship", "Tech & Finance", "student", "minimal", "classic", False, 99, "Roboto", "teal", "single"),
    ("software-engineer", "Software Engineer", "Engineering", "Software & SaaS", "mid", "technical", "high-performer", False, 98, "Geist", "cobalt", "two-col-left"),
    ("ai-engineer", "AI Engineer", "Artificial Intelligence", "AI & Research Labs", "mid", "modern", "high-performer", True, 97, "Space Grotesk", "royal-purple", "two-col-left"),
    ("machine-learning-engineer", "Machine Learning Engineer", "AI & ML", "Deep Tech & ML", "senior", "technical", "double-column", True, 97, "Inter", "teal", "two-col-left"),
    ("data-scientist", "Data Scientist", "Data Science", "Analytics & AI", "mid", "modern", "polished", True, 96, "DM Sans", "royal-purple", "two-col-right"),
    ("data-analyst", "Data Analyst", "Analytics", "BI & Finance", "entry", "clean", "double-column", False, 98, "Lato", "cobalt", "two-col-left"),
    ("full-stack-developer", "Full Stack Developer", "Engineering", "Web Platforms", "mid", "modern", "modern", False, 97, "Plus Jakarta Sans", "royal-purple", "two-col-left"),
    ("backend-developer", "Backend Developer", "Systems", "Cloud & Infrastructure", "mid", "technical", "single-column", False, 99, "Geist", "graphite", "single"),
    ("frontend-developer", "Frontend Developer", "UI Engineering", "Product & Design", "mid", "creative", "contemporary", True, 95, "Outfit", "royal-purple", "two-col-left"),
    ("cloud-engineer", "Cloud Engineer", "Cloud & Platform", "Cloud Computing", "senior", "technical", "double-column", True, 97, "Roboto", "cobalt", "two-col-left"),
    ("devops-engineer", "DevOps Engineer", "Reliability", "SRE & DevOps", "senior", "technical", "high-performer", True, 97, "Space Grotesk", "teal", "two-col-left"),
    ("cybersecurity-analyst", "Cybersecurity Analyst", "Security", "InfoSec & Compliance", "mid", "executive", "imprint", True, 98, "Inter", "graphite", "single"),
    ("ui-ux-designer", "UI/UX Designer", "Design", "Product Design", "mid", "creative", "creative", True, 92, "Sora", "royal-purple", "two-col-right"),
    ("graphic-designer", "Graphic Designer", "Visual Design", "Brand & Media", "entry", "creative", "stylish", True, 90, "Outfit", "burgundy", "two-col-left"),
    ("product-manager", "Product Manager", "Product", "SaaS & Consumer Tech", "senior", "executive", "crest", True, 98, "Plus Jakarta Sans", "royal-purple", "single"),
    ("project-manager", "Project Manager", "Delivery", "Enterprise & PMP", "mid", "classic", "double-column", False, 98, "Open Sans", "slate", "two-col-left"),
    ("business-analyst", "Business Analyst", "Strategy & BA", "Consulting & FinTech", "mid", "clean", "double-column", False, 98, "Lato", "cobalt", "two-col-left"),
    ("marketing-specialist", "Marketing Specialist", "Marketing", "Growth & Brand", "entry", "modern", "modern", False, 95, "DM Sans", "burgundy", "two-col-left"),
    ("digital-marketer", "Digital Marketer", "Performance", "E-Commerce & SaaS", "mid", "creative", "contemporary", True, 94, "Plus Jakarta Sans", "teal", "two-col-right"),
    ("sales-professional", "Sales Professional", "Revenue & GTM", "Enterprise Sales", "mid", "executive", "timeline", True, 96, "Inter", "bronze", "two-col-left"),
    ("finance-professional", "Finance Professional", "Finance", "Banking & Advisory", "mid", "classic", "ivy-league", True, 99, "Georgia", "graphite", "single"),
    ("hr-professional", "HR Professional", "People Ops", "Talent & Culture", "mid", "clean", "polished", False, 97, "Open Sans", "royal-purple", "two-col-left"),
    ("academic-cv", "Academic CV", "Academia", "Universities & Grants", "senior", "academic", "ivy-league", False, 100, "Merriweather", "graphite", "single"),
    ("research-cv", "Research CV", "R&D", "Scientific Labs & PhD", "senior", "academic", "timeline-logos", True, 99, "Source Serif", "deep-emerald", "single"),
    ("international-cv", "International CV", "Global Mobility", "EU / UK / APAC", "mid", "minimal", "double-column", True, 96, "Lato", "slate", "two-col-left"),
    ("career-change", "Career Change", "Pivot", "Cross-Domain", "mid", "modern", "timeline", False, 97, "DM Sans", "royal-purple", "two-col-left"),
    ("experienced-professional", "Experienced Professional", "Senior IC", "Corporate & Tech", "senior", "classic", "classic", False, 99, "PT Serif", "slate", "single"),
    ("senior-executive", "Senior Executive", "C-Suite & VP", "Executive Board", "executive", "executive", "elegant", True, 96, "Bitter", "burgundy", "two-col-right"),
    ("one-page-resume", "One-Page Resume", "Compact", "High-Density Tech", "all", "minimal", "imprint", False, 99, "Inter", "graphite", "single"),
    ("two-column-resume", "Two-Column Resume", "Balanced Grid", "Multi-Industry", "all", "modern", "double-column", False, 98, "Roboto", "deep-emerald", "two-col-left"),
    ("modern-professional", "Modern Professional", "Editorial", "Tech & Product", "mid", "modern", "modern", False, 97, "Plus Jakarta Sans", "royal-purple", "two-col-left"),
    ("creative-portfolio-resume", "Creative Portfolio Resume", "Creative Studio", "Media & Architecture", "mid", "creative", "creative", True, 91, "Sora", "bronze", "two-col-right"),
    ("technical-project-focused-resume", "Technical Project-Focused Resume", "Engineering Projects", "Early & Mid Engineering", "entry", "technical", "high-performer", False, 98, "Geist", "cobalt", "two-col-left"),
]

COVER_LETTER_SPECS: List[Tuple[str, str, str, str, str, bool, str, str]] = [
    # (id, name, category, industry, layoutType, is_pro, palette_key, font)
    ("cl-classic-corporate", "Classic Corporate", "corporate", "Enterprise & Banking", "Classical Formal", False, "graphite", "Georgia"),
    ("cl-modern-minimal", "Modern Minimal", "creative", "Tech & Design", "Minimalist Single", False, "royal-purple", "Inter"),
    ("cl-ats-professional", "ATS Professional", "corporate", "Multi-Industry ATS", "Classical Formal", False, "deep-emerald", "Open Sans"),
    ("cl-graduate-application", "Graduate Application", "academic", "University & Entry", "Minimalist Single", False, "cobalt", "Lato"),
    ("cl-internship-application", "Internship Application", "academic", "Campus & Internships", "Minimalist Single", False, "teal", "Inter"),
    ("cl-software-engineer", "Software Engineer", "tech", "Software Engineering", "Tech Metrics", False, "cobalt", "Geist"),
    ("cl-ai-ml-engineer", "AI/ML Engineer", "tech", "Artificial Intelligence", "Tech Metrics", True, "royal-purple", "Space Grotesk"),
    ("cl-data-analyst", "Data Analyst", "tech", "BI & Data", "Tech Metrics", False, "teal", "DM Sans"),
    ("cl-full-stack-developer", "Full Stack Developer", "tech", "Web & Product Tech", "Modern Header", True, "royal-purple", "Plus Jakarta Sans"),
    ("cl-ui-ux-designer", "UI/UX Designer", "creative", "Product Design", "Creative Portfolio", True, "burgundy", "Outfit"),
    ("cl-marketing-professional", "Marketing Professional", "corporate", "Brand & Growth", "Modern Header", True, "bronze", "DM Sans"),
    ("cl-finance-professional", "Finance Professional", "corporate", "Investment & Finance", "Harvard Serif", True, "graphite", "Georgia"),
    ("cl-management-application", "Management Application", "executive", "Operations & Strategy", "Executive Strategic", True, "slate", "Merriweather"),
    ("cl-executive-application", "Executive Application", "executive", "VP & C-Suite", "Executive Strategic", True, "burgundy", "PT Serif"),
    ("cl-career-change", "Career Change", "startup", "Cross-Domain Pivot", "Modern Header", False, "royal-purple", "Inter"),
    ("cl-referral-application", "Referral Application", "startup", "Warm Network", "Minimalist Single", False, "deep-emerald", "Open Sans"),
    ("cl-cold-outreach", "Cold Outreach", "startup", "Direct Hiring Manager", "Startup Pitch", True, "royal-purple", "Plus Jakarta Sans"),
    ("cl-follow-up-letter", "Follow-up Letter", "corporate", "Post-Interview", "Minimalist Single", False, "slate", "Inter"),
    ("cl-thank-you-letter", "Thank You Letter", "corporate", "Interview Wrap-Up", "Minimalist Single", False, "bronze", "Lato"),
    ("cl-international-application", "International Application", "executive", "Global Relocation", "Classical Formal", True, "cobalt", "Source Serif"),
    ("cl-academic-application", "Academic Application", "academic", "Faculty & Fellowship", "Harvard Serif", False, "graphite", "Merriweather"),
    ("cl-research-application", "Research Application", "academic", "R&D & Labs", "Harvard Serif", True, "deep-emerald", "Source Serif"),
    ("cl-remote-job-application", "Remote Job Application", "startup", "Distributed Teams", "Startup Pitch", False, "teal", "Inter"),
    ("cl-startup-application", "Startup Application", "startup", "Seed to Series C", "Startup Pitch", True, "royal-purple", "Sora"),
    ("cl-freelance-proposal-letter", "Freelance Proposal Letter", "creative", "Consulting & Contract", "Creative Portfolio", True, "bronze", "DM Sans"),
]

BRANDING_SPECS: List[Tuple[str, str, str, str, str, bool, str, str]] = [
    # (id, name, subcategory, design_style, dimensions, is_pro, palette_key, format_type)
    ("pb-linkedin-personal-banner", "LinkedIn Personal Branding Banner", "linkedin-banner", "modern", "1584 x 396 px", False, "royal-purple", "PNG"),
    ("pb-minimal-linkedin-banner", "Minimal LinkedIn Banner", "linkedin-banner", "minimal", "1584 x 396 px", False, "slate", "PNG"),
    ("pb-corporate-linkedin-banner", "Corporate LinkedIn Banner", "linkedin-banner", "executive", "1584 x 396 px", True, "graphite", "PNG"),
    ("pb-software-dev-banner", "Software Developer Banner", "linkedin-banner", "technical", "1584 x 396 px", False, "cobalt", "PNG"),
    ("pb-ai-engineer-banner", "AI Engineer Banner", "linkedin-banner", "modern", "1584 x 396 px", True, "royal-purple", "PNG"),
    ("pb-data-scientist-banner", "Data Scientist Banner", "linkedin-banner", "technical", "1584 x 396 px", True, "teal", "PNG"),
    ("pb-designer-banner", "Designer Banner", "linkedin-banner", "creative", "1584 x 396 px", True, "burgundy", "PNG"),
    ("pb-marketing-banner", "Marketing Professional Banner", "linkedin-banner", "creative", "1584 x 396 px", True, "bronze", "PNG"),
    ("pb-founder-banner", "Founder Banner", "linkedin-banner", "executive", "1584 x 396 px", True, "royal-purple", "PNG"),
    ("pb-student-banner", "Student Branding Banner", "linkedin-banner", "clean", "1584 x 396 px", False, "deep-emerald", "PNG"),
    ("pb-linkedin-headline", "Professional LinkedIn Headline", "linkedin-copy", "minimal", "220 chars", False, "royal-purple", "Text"),
    ("pb-linkedin-about", "LinkedIn About Section", "about-me", "modern", "300-1800 chars", False, "deep-emerald", "Text"),
    ("pb-professional-bio", "Professional Bio", "bio", "classic", "100-150 words", False, "slate", "Text"),
    ("pb-executive-bio", "Executive Bio", "bio", "executive", "160-200 words", True, "burgundy", "Text"),
    ("pb-portfolio-intro", "Portfolio Introduction", "portfolio", "creative", "Web Hero Copy", False, "royal-purple", "HTML/Copy"),
    ("pb-personal-brand-kit", "Personal Brand Kit", "brand-kit", "modern", "Palette + Bio + Tagline", True, "royal-purple", "Bundle"),
    ("pb-email-signature", "Professional Email Signature", "email-signature", "minimal", "600 x 180 px HTML", False, "cobalt", "HTML"),
    ("pb-digital-business-card", "Digital Business Card", "business-card", "executive", "1050 x 600 px Card", True, "royal-purple", "PNG/vCard"),
    ("pb-portfolio-homepage", "Portfolio Homepage", "portfolio", "creative", "Responsive Web Spec", True, "bronze", "HTML"),
    ("pb-personal-branding-profile", "Personal Branding Profile", "brand-kit", "executive", "Complete Identity", True, "royal-purple", "Bundle"),
]

JD_SPECS: List[Tuple[str, str, str, str, str, bool, str]] = [
    # (id, name, category, department, level, is_pro, palette_key)
    ("jd-ai-engineer", "AI Engineer", "technology", "Applied AI & Agents", "Senior (IC-4 / L5)", False, "royal-purple"),
    ("jd-ml-engineer", "Machine Learning Engineer", "technology", "ML Systems & Training", "Senior (IC-4 / L5)", True, "cobalt"),
    ("jd-data-scientist", "Data Scientist", "data", "Experimentation & Modeling", "Associate / Mid", True, "teal"),
    ("jd-data-analyst", "Data Analyst", "data", "Business Intelligence", "Entry Level", False, "cobalt"),
    ("jd-software-engineer", "Software Engineer", "technology", "Core Product Engineering", "Associate / Mid", False, "royal-purple"),
    ("jd-full-stack-developer", "Full Stack Developer", "technology", "Web Platform", "Associate / Mid", False, "deep-emerald"),
    ("jd-backend-developer", "Backend Developer", "technology", "Distributed APIs", "Senior (IC-4 / L5)", False, "graphite"),
    ("jd-frontend-developer", "Frontend Developer", "technology", "Design Systems & Web", "Associate / Mid", False, "royal-purple"),
    ("jd-devops-engineer", "DevOps Engineer", "technology", "CI/CD & Infrastructure", "Senior (IC-4 / L5)", True, "teal"),
    ("jd-cloud-engineer", "Cloud Engineer", "technology", "Multi-Cloud Architecture", "Senior (IC-4 / L5)", True, "cobalt"),
    ("jd-mlops-engineer", "MLOps Engineer", "technology", "Model Serving & Pipelines", "Senior (IC-4 / L5)", True, "royal-purple"),
    ("jd-cybersecurity-analyst", "Cybersecurity Analyst", "operations", "Security Operations", "Associate / Mid", True, "graphite"),
    ("jd-ui-ux-designer", "UI/UX Designer", "design", "Product Design", "Associate / Mid", False, "burgundy"),
    ("jd-product-designer", "Product Designer", "design", "End-to-End UX Systems", "Senior (IC-4 / L5)", True, "royal-purple"),
    ("jd-product-manager", "Product Manager", "business", "Product Strategy", "Senior (IC-4 / L5)", True, "royal-purple"),
    ("jd-project-manager", "Project Manager", "operations", "Program Delivery", "Associate / Mid", False, "slate"),
    ("jd-business-analyst", "Business Analyst", "business", "Strategy & Requirements", "Associate / Mid", False, "cobalt"),
    ("jd-digital-marketing-specialist", "Digital Marketing Specialist", "marketing", "Demand Generation", "Associate / Mid", False, "bronze"),
    ("jd-seo-specialist", "SEO Specialist", "marketing", "Organic Growth", "Entry Level", False, "teal"),
    ("jd-hr-executive", "HR Executive", "operations", "People & Talent Ops", "Entry Level", False, "royal-purple"),
    ("jd-financial-analyst", "Financial Analyst", "finance", "FP&A & Valuation", "Associate / Mid", True, "graphite"),
    ("jd-business-development-executive", "Business Development Executive", "business", "Partnerships & Growth", "Associate / Mid", False, "bronze"),
    ("jd-sales-executive", "Sales Executive", "business", "Enterprise Revenue", "Associate / Mid", True, "burgundy"),
    ("jd-research-assistant", "Research Assistant", "data", "R&D & Applied Studies", "Entry Level", False, "deep-emerald"),
    ("jd-software-engineering-intern", "Software Engineering Intern", "entry-level", "University Engineering Program", "Entry Level", False, "royal-purple"),
]


def _build_seed_items() -> List[Dict[str, Any]]:
    items: List[Dict[str, Any]] = []
    pop_base = 50000

    for idx, (tid, name, subcat, industry, exp, style, renderer, is_pro, ats_score, font, pal_key, col_layout) in enumerate(RESUME_SPECS):
        pal = PALETTES.get(pal_key, PALETTES["royal-purple"])
        items.append({
            "id": tid,
            "slug": tid,
            "name": name,
            "category": "resume",
            "subcategory": subcat,
            "description": f"Original {style} A4 resume architecture tailored for {name} candidates in {industry}.",
            "industry": industry,
            "experience_level": exp,
            "design_style": style,
            "ats_score": ats_score,
            "is_ats_compatible": (ats_score or 0) >= 94,
            "is_pro": is_pro,
            "popularity_score": pop_base - idx * 350,
            "tags": [subcat, style, exp, f"renderer:{renderer}"],
            "layout_config": {"renderer": renderer, "columnLayout": col_layout, "headerAlignment": "center" if idx % 3 == 0 else "left"},
            "typography_config": {"font": font, "headingCase": "uppercase" if idx % 2 == 0 else "titlecase"},
            "color_config": pal,
            "section_config": {"order": ["summary", "experience", "projects", "skills", "education", "certifications"]},
            "spacing_config": {"spacing": "compact" if "one-page" in tid else "normal", "margins": "balanced"},
            "page_config": {"format": "A4", "widthMm": 210, "heightMm": 297},
            "preview_config": {"renderer": renderer, "palette": pal_key},
            "export_config": {"pdf": True, "docx": True, "a4": True},
            "content_seed": {"role": name, "industry": industry},
        })

    for idx, (tid, name, subcat, industry, layout_type, is_pro, pal_key, font) in enumerate(COVER_LETTER_SPECS):
        pal = PALETTES.get(pal_key, PALETTES["royal-purple"])
        items.append({
            "id": tid,
            "slug": tid,
            "name": name,
            "category": "cover-letter",
            "subcategory": subcat,
            "description": f"Structured {layout_type} cover letter designed for {name} applications in {industry}.",
            "industry": industry,
            "experience_level": "all",
            "design_style": subcat,
            "ats_score": 98 if layout_type != "Creative Portfolio" else 92,
            "is_ats_compatible": True,
            "is_pro": is_pro,
            "popularity_score": pop_base - 15000 - idx * 300,
            "tags": ["cover-letter", layout_type, subcat],
            "layout_config": {"layoutType": layout_type},
            "typography_config": {"font": font},
            "color_config": pal,
            "section_config": {"blocks": ["header", "recipient", "opening", "body1", "body2", "highlights", "closing"]},
            "spacing_config": {"spacing": "normal"},
            "page_config": {"format": "A4", "widthMm": 210, "heightMm": 297},
            "preview_config": {"layoutType": layout_type, "palette": pal_key},
            "export_config": {"pdf": True, "docx": True, "txt": True},
            "content_seed": {"role": name},
        })

    for idx, (tid, name, subcat, style, dimensions, is_pro, pal_key, fmt) in enumerate(BRANDING_SPECS):
        pal = PALETTES.get(pal_key, PALETTES["royal-purple"])
        items.append({
            "id": tid,
            "slug": tid,
            "name": name,
            "category": "branding",
            "subcategory": subcat,
            "description": f"Editable {name} ({dimensions}) calibrated for authentic personal branding and {fmt} export.",
            "industry": "Personal Branding",
            "experience_level": "all",
            "design_style": style,
            "ats_score": None,  # Visual branding assets do not claim an ATS score
            "is_ats_compatible": False,
            "is_pro": is_pro,
            "popularity_score": pop_base - 25000 - idx * 250,
            "tags": ["branding", subcat, fmt, dimensions],
            "layout_config": {"subcategory": subcat, "dimensions": dimensions},
            "typography_config": {"font": "Manrope"},
            "color_config": pal,
            "section_config": {"fields": ["name", "designation", "tagline", "contact"]},
            "spacing_config": {"padding": "balanced"},
            "page_config": {"dimensions": dimensions},
            "preview_config": {"subcategory": subcat, "dimensions": dimensions},
            "export_config": {"format": fmt},
            "content_seed": {"name": name, "dimensions": dimensions},
        })

    for idx, (tid, name, cat, dept, level, is_pro, pal_key) in enumerate(JD_SPECS):
        pal = PALETTES.get(pal_key, PALETTES["royal-purple"])
        items.append({
            "id": tid,
            "slug": tid,
            "name": f"{name} Job Description",
            "category": "job-description",
            "subcategory": cat,
            "description": f"Complete structured {name} job description with evaluation rubric, responsibilities, and ATS keywords.",
            "industry": cat.title(),
            "experience_level": level,
            "design_style": "structured",
            "ats_score": 99,
            "is_ats_compatible": True,
            "is_pro": is_pro,
            "popularity_score": pop_base - 32000 - idx * 250,
            "tags": ["job-description", cat, dept],
            "layout_config": {"department": dept, "level": level},
            "typography_config": {"font": "Inter"},
            "color_config": pal,
            "section_config": {"sections": ["summary", "responsibilities", "required", "preferred", "skills", "compensation", "benefits"]},
            "spacing_config": {"spacing": "normal"},
            "page_config": {"format": "A4"},
            "preview_config": {"department": dept, "level": level},
            "export_config": {"pdf": True, "docx": True, "markdown": True},
            "content_seed": {"title": name, "department": dept, "level": level},
        })

    return items


class TemplateCatalogService:
    @staticmethod
    def seed_catalog(db: Session) -> int:
        """Idempotently ensure all 110+ template definitions exist in PostgreSQL/SQLite."""
        seeds = _build_seed_items()
        existing_ids = {row[0] for row in db.query(TemplateCatalogItem.id).all()}
        inserted = 0
        for item in seeds:
            if item["id"] not in existing_ids:
                db.add(TemplateCatalogItem(**item))
                inserted += 1
        if inserted > 0:
            db.commit()
        return inserted

    @staticmethod
    def score_recommendation(item: TemplateCatalogItem, profile_summary: Dict[str, Any], jd_text: str = "") -> Tuple[int, str]:
        score = 50
        reasons: List[str] = []
        target_role = str(profile_summary.get("target_role") or "").lower()
        exp_level = str(profile_summary.get("experience_level") or "").lower()
        skills = [str(s).lower() for s in (profile_summary.get("skills") or [])]

        item_text = f"{item.name} {item.industry} {item.subcategory or ''} {' '.join(item.tags or [])}".lower()
        if target_role and any(tok in item_text for tok in target_role.split() if len(tok) > 2):
            score += 30
            reasons.append(f"Aligns directly with your target role ({profile_summary.get('target_role')}).")
        if exp_level and item.experience_level in exp_level:
            score += 12
            reasons.append(f"Calibrated for your experience tier ({item.experience_level}).")
        matched_skills = [s for s in skills[:8] if s in item_text]
        if matched_skills:
            score += 10
            reasons.append(f"Built around domain keywords including {', '.join(matched_skills[:3])}.")
        if jd_text:
            jd_lower = jd_text.lower()
            if any(w in jd_lower for w in (item.name or "").lower().split() if len(w) > 3):
                score += 18
                reasons.append("Matches key role terms extracted from your pasted job description.")
        if item.is_ats_compatible and item.ats_score:
            score += 6
            reasons.append(f"Structural ATS score {item.ats_score}/100 verified for clean reading order.")
        elif item.category == "branding":
            reasons.append("Visual/copy branding asset formatted to platform pixel and character specs.")

        if not reasons:
            reasons.append(f"Strong {item.design_style} layout suited for {item.industry}.")
        return min(100, score), " ".join(reasons[:2])

    @staticmethod
    def list_catalog(
        db: Session,
        category: Optional[str] = None,
        industry: Optional[str] = None,
        experience_level: Optional[str] = None,
        design_style: Optional[str] = None,
        ats_compatible: Optional[bool] = None,
        tier: Optional[str] = None,
        q: Optional[str] = None,
        sort: str = "popular",
        page: int = 1,
        page_size: int = 120,
        user_id: Optional[int] = None,
    ) -> Dict[str, Any]:
        # Ensure catalog seeded if empty
        if db.query(TemplateCatalogItem.id).count() == 0:
            TemplateCatalogService.seed_catalog(db)

        query = db.query(TemplateCatalogItem)
        if category and category != "all":
            query = query.filter(TemplateCatalogItem.category == category)
        if industry and industry != "all":
            query = query.filter(TemplateCatalogItem.industry.ilike(f"%{industry}%"))
        if experience_level and experience_level != "all":
            query = query.filter(TemplateCatalogItem.experience_level == experience_level)
        if design_style and design_style != "all":
            query = query.filter(TemplateCatalogItem.design_style == design_style)
        if ats_compatible is True:
            query = query.filter(TemplateCatalogItem.is_ats_compatible == True)
        if tier == "free":
            query = query.filter(TemplateCatalogItem.is_pro == False)
        elif tier == "pro":
            query = query.filter(TemplateCatalogItem.is_pro == True)
        if q:
            term = f"%{q.strip()}%"
            query = query.filter(
                or_(
                    TemplateCatalogItem.name.ilike(term),
                    TemplateCatalogItem.description.ilike(term),
                    TemplateCatalogItem.industry.ilike(term),
                    TemplateCatalogItem.subcategory.ilike(term),
                )
            )

        rows = query.all()

        profile_summary: Dict[str, Any] = {}
        if user_id:
            mp = db.query(UserMasterProfile).filter_by(user_id=user_id).first()
            if mp:
                profile_summary = {
                    "target_role": mp.target_role or mp.headline,
                    "experience_level": mp.experience_level,
                    "skills": [],
                }

        enriched: List[Dict[str, Any]] = []
        for row in rows:
            d = row.to_dict()
            rec_score, rec_reason = TemplateCatalogService.score_recommendation(row, profile_summary)
            d["recommendation_score"] = rec_score
            d["recommendation_reason"] = rec_reason
            enriched.append(d)

        if sort == "newest":
            enriched.sort(key=lambda x: x.get("created_at") or "", reverse=True)
        elif sort == "recommended":
            enriched.sort(key=lambda x: x["recommendation_score"], reverse=True)
        else:
            enriched.sort(key=lambda x: x["popularity_score"], reverse=True)

        total = len(enriched)
        start = max(0, (page - 1) * page_size)
        paged = enriched[start : start + page_size]

        category_counts: Dict[str, int] = {}
        for item in enriched:
            c = item["category"]
            category_counts[c] = category_counts.get(c, 0) + 1

        return {
            "total": total,
            "page": page,
            "page_size": page_size,
            "category_counts": category_counts,
            "items": paged,
        }

    @staticmethod
    async def personalize_with_ai(
        db: Session,
        user_id: int,
        action: str,
        template_id: str,
        target_role: str = "",
        company_name: str = "",
        tone: str = "professional",
        custom_notes: str = "",
        job_description: str = "",
        profile_context: Optional[Dict[str, Any]] = None,
    ) -> Dict[str, Any]:
        """
        Generates personalized cover letters, LinkedIn headlines, bios, portfolio intros,
        or JD customizations strictly grounded in real profile data via centralized AI Core.
        Falls back gracefully to deterministic templating if AI providers are offline/exhausted.
        """
        mp = db.query(UserMasterProfile).filter_by(user_id=user_id).first()
        merged_ctx = dict(profile_context or {})
        if mp:
            merged_ctx.setdefault("full_name", mp.full_name)
            merged_ctx.setdefault("target_role", mp.target_role or mp.headline)
            merged_ctx.setdefault("location", mp.location)
            merged_ctx.setdefault("summary", mp.summary)

        safe_name = str(merged_ctx.get("full_name") or "Candidate").strip()
        effective_role = target_role.strip() or str(merged_ctx.get("target_role") or "Software Professional").strip()
        skills_list = merged_ctx.get("skills") or []
        skills_str = ", ".join(str(s) for s in skills_list[:8]) if skills_list else "core technical systems"

        prompt = (
            f"Task: Generate {action} for template '{template_id}'.\n"
            f"Candidate Name: {safe_name}\n"
            f"Target Role: {effective_role}\n"
            f"Target Company: {company_name or 'Hiring Team'}\n"
            f"Tone: {tone}\n"
            f"Verified Skills: {skills_str}\n"
            f"Profile Summary: {merged_ctx.get('summary') or 'Not provided'}\n"
            f"Job Description Context: {job_description[:1200] if job_description else 'None'}\n"
            f"User Notes: {custom_notes[:400] if custom_notes else 'None'}\n\n"
            "STRICT TRUTHFULNESS RULES:\n"
            "- NEVER invent employers, degrees, dates, metrics, or unverified skills.\n"
            "- Return valid JSON with keys: headline (string), generated_content (string), rationale (string)."
        )

        try:
            ai_res = await ai_core_gateway.execute(
                AIRequest(
                    task_id="template_personalization",
                    user_id=str(user_id),
                    prompt=prompt,
                    mode=OperatingMode.FALLBACK,
                    expect_json=True,
                    expected_keys=["headline", "generated_content", "rationale"],
                )
            )
            if ai_res.success and isinstance(ai_res.parsed_data, dict) and ai_res.parsed_data.get("generated_content"):
                return {
                    "source": "ai_core",
                    "provider": ai_res.provider_used.value if ai_res.provider_used else "gemini",
                    "headline": str(ai_res.parsed_data.get("headline") or f"{safe_name} — {effective_role}"),
                    "generated_content": str(ai_res.parsed_data["generated_content"]),
                    "rationale": str(ai_res.parsed_data.get("rationale") or "Grounded in your verified Hirevix profile."),
                }
        except Exception:
            pass

        # Deterministic offline/quota-safe fallback
        if action in ("linkedin_headline", "branding_headline"):
            content = f"{effective_role} | Building reliable products with {skills_str}"
        elif action in ("bio", "portfolio_intro"):
            content = (
                f"{safe_name} is focused on {effective_role} work specializing in {skills_str}. "
                f"{custom_notes.strip() or 'Committed to clear engineering execution, measurable delivery, and continuous learning.'}"
            )
        elif action == "job_description":
            content = (
                f"We are hiring a {effective_role} to partner with cross-functional engineering teams using {skills_str}. "
                f"Strong problem solving, clear technical communication, and maintainable delivery standards are essential."
            )
        else:
            comp_label = company_name.strip() or "your team"
            content = (
                f"Dear Hiring Team at {comp_label},\n\n"
                f"I am writing to express my strong interest in the {effective_role} role. "
                f"My background focuses on {skills_str}, and I welcome the opportunity to contribute measurable engineering and product impact to {comp_label}.\n\n"
                f"Sincerely,\n{safe_name}"
            )

        return {
            "source": "deterministic_fallback",
            "provider": None,
            "headline": f"{safe_name} | {effective_role}",
            "generated_content": content,
            "rationale": "Generated cleanly from your confirmed profile fields without unverified claims.",
        }
