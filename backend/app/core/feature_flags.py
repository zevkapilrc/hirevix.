"""
Hirevix Feature Flags Configuration V1.0.
Centralized feature toggle system for safe rollout of new capabilities.
"""

import os
from typing import Dict


def get_default_feature_flags() -> Dict[str, bool]:
    """
    Returns the default feature flag configuration.
    Flags can be overridden via environment variables: HIREVIX_FLAG_<NAME>=true|false
    """
    defaults = {
        # ── Core Features (Stable) ──────────────────────────
        "resume_analyzer": True,
        "resume_builder": True,
        "resume_forge": True,
        "ats_engine": True,
        "career_intelligence": True,
        "salary_predictor": True,
        "career_radar": True,
        "career_path": True,
        "learning_path": True,
        "job_search": True,
        "job_matching": True,
        "interview_arena": True,
        "mock_interview": True,
        "question_bank": True,
        "ai_assistant": True,
        "application_tracker": True,
        "admin_portal": True,
        "notifications": True,

        # ── AI Agents (Stable) ──────────────────────────────
        "ai_agents": True,
        "ai_gateway_fallback": True,
        "ai_cost_tracking": True,

        # ── Phase 1: Foundation (Rolling out) ───────────────
        "universal_career_profile": True,
        "api_v1_standardized": True,
        "rate_limiting": True,
        "feature_flags": True,

        # ── Phase 2: Career Intelligence (Building) ─────────
        "career_graph": False,
        "career_readiness_score": False,
        "skill_graph": False,
        "career_simulator": False,
        "career_os_page": False,

        # ── Phase 3: Resume 2.0 (Planned) ──────────────────
        "resume_version_control": False,
        "resume_forge_v2": False,
        "resume_comparison": False,
        "resume_performance_analytics": False,

        # ── Phase 4: Jobs (Planned) ─────────────────────────
        "company_intelligence": False,
        "job_match_explainable": False,
        "personalized_job_feed": False,

        # ── Phase 5: Learning (Planned) ─────────────────────
        "learning_os": False,
        "free_resource_intelligence": False,
        "skill_gap_learning_map": False,

        # ── Phase 6: Projects (Planned) ─────────────────────
        "project_forge": False,
        "portfolio_integration": False,

        # ── Phase 7: Interview 2.0 (Planned) ────────────────
        "company_specific_interview": False,
        "interview_analytics_v2": False,

        # ── Phase 8: Applications (Planned) ─────────────────
        "application_analytics": False,
        "resume_application_linking": False,

        # ── Phase 9: AI Agents 2.0 (Planned) ────────────────
        "ai_orchestrator_v2": False,
        "career_copilot": False,

        # ── Phase 10: Career Twin (Future) ──────────────────
        "career_twin": False,
        "career_simulation_engine": False,

        # ── Experimental ────────────────────────────────────
        "voice_interview": False,
        "vector_search": False,
        "market_intelligence": False,
    }

    # Override from environment variables
    for key in defaults:
        env_key = f"HIREVIX_FLAG_{key.upper()}"
        env_val = os.getenv(env_key)
        if env_val is not None:
            defaults[key] = env_val.lower() in ("true", "1", "yes")

    return defaults
