"""
Centralized, Strictly User-Isolated Context & Memory Manager for HIREVIX AI CORE 2.0.
Retrieves and budgets context across User profiles, Resumes, Skills, CareerGoals,
JobApplications, Learning progress, and Conversation turns without cross-user leakage.
"""

from typing import Any, Dict, List, Optional
from sqlalchemy.orm import Session

from .security import minimize_context_pii, sanitize_user_text
from ...models.application import JobApplication
from ...models.career_intelligence_system import CareerMission
from ...models.career_profile import CareerProfile, UserLearningProgress
from ...models.helix import HelixConversation
from ...models.resume import Resume, ResumeAnalysis
from ...models.user import User


class ContextManager:
    """Builds compact, token-budgeted, strictly user-scoped AI context bundles."""

    DEFAULT_CHAR_BUDGET = 6000  # ~1,500 tokens max context footprint for ₹0 cost control

    def build_user_context(
        self,
        db: Optional[Session],
        user: Optional[User],
        client_context: Optional[Dict[str, Any]] = None,
        conversation_id: Optional[str] = None,
        char_budget: int = DEFAULT_CHAR_BUDGET,
    ) -> Dict[str, Any]:
        """
        Loads verified facts strictly matching `user.id` from DB + safe session hints.
        Enforces user isolation (never reads records belonging to other user_ids).
        """
        safe_client = minimize_context_pii(client_context or {})
        bundle: Dict[str, Any] = {
            "user_id": str(user.id) if user and getattr(user, "id", None) else "anonymous",
            "candidate_name": getattr(user, "name", None) or safe_client.get("candidate_name") or "Candidate",
            "target_role": safe_client.get("target_role") or "",
            "career_goals": safe_client.get("career_goals") or [],
            "ats_score": None,
            "verified_skills": [],
            "missing_skills": [],
            "education": [],
            "experience": [],
            "recent_applications": [],
            "learning_progress": [],
            "active_missions": [],
            "conversation_history": [],
            "missing_context": [],
        }

        if db is not None and user is not None and getattr(user, "id", None) is not None:
            uid = int(user.id)

            # 1. Latest Resume & Deterministic ATS Analysis (strictly filtered by user_id)
            try:
                resume = (
                    db.query(Resume)
                    .filter(Resume.user_id == uid)
                    .order_by(Resume.id.desc())
                    .first()
                )
                if resume:
                    parsed = resume.parsed_data if isinstance(resume.parsed_data, dict) else {}
                    bundle["education"] = (parsed.get("education") or [])[:3]
                    bundle["experience"] = (parsed.get("experience") or [])[:4]

                    analysis = (
                        db.query(ResumeAnalysis)
                        .filter(ResumeAnalysis.resume_id == resume.id)
                        .order_by(ResumeAnalysis.id.desc())
                        .first()
                    )
                    if analysis:
                        bundle["ats_score"] = float(analysis.ats_score or analysis.overall_score or 0)
                        if isinstance(analysis.skills_detected, list):
                            bundle["verified_skills"].extend(str(s) for s in analysis.skills_detected[:20])
                        if isinstance(analysis.missing_skills, list):
                            bundle["missing_skills"].extend(str(s) for s in analysis.missing_skills[:12])
            except Exception:
                pass

            # 2. Centralized Master Profile + Legacy CareerProfile (strictly isolated to user.id)
            try:
                from ..master_profile_service import get_feature_projection
                mp = get_feature_projection(db, user, "copilot")
                if isinstance(mp, dict):
                    bundle["master_profile"] = mp
                    if mp.get("primary_career_goal") and not bundle["target_role"]:
                        bundle["target_role"] = str(mp["primary_career_goal"])
                    roles_mp = mp.get("target_roles") or []
                    if isinstance(roles_mp, list) and roles_mp:
                        if not bundle["target_role"]:
                            bundle["target_role"] = str(roles_mp[0])
                        bundle["career_goals"] = [str(r) for r in roles_mp[:4]]
                    for sk in (mp.get("top_skills") or [])[:25]:
                        if str(sk) and str(sk) not in bundle["verified_skills"]:
                            bundle["verified_skills"].append(str(sk))
                    if mp.get("experience_level"):
                        bundle["experience_level"] = str(mp["experience_level"])
                    if mp.get("skills_to_develop"):
                        bundle["skills_to_develop"] = [str(s) for s in mp["skills_to_develop"][:8]]
            except Exception:
                pass

            try:
                cp = db.query(CareerProfile).filter(CareerProfile.user_id == uid).first()
                if cp:
                    roles = getattr(cp, "target_roles", None) or []
                    if isinstance(roles, list) and roles and not bundle["target_role"]:
                        bundle["target_role"] = str(roles[0])
                        bundle["career_goals"] = [str(r) for r in roles[:4]]
                    core_sk = getattr(cp, "core_skills", None)
                    if isinstance(core_sk, list):
                        for s in core_sk[:20]:
                            if str(s) and str(s) not in bundle["verified_skills"]:
                                bundle["verified_skills"].append(str(s))
            except Exception:
                pass

            # 3. Job Applications (last 5)
            try:
                apps = (
                    db.query(JobApplication)
                    .filter(JobApplication.user_id == uid)
                    .order_by(JobApplication.id.desc())
                    .limit(5)
                    .all()
                )
                bundle["recent_applications"] = [
                    {"role": a.role, "company": a.company, "status": a.status}
                    for a in apps
                ]
            except Exception:
                pass

            # 4. Learning Progress & Missions (last 5)
            try:
                lps = (
                    db.query(UserLearningProgress)
                    .filter(UserLearningProgress.user_id == uid)
                    .order_by(UserLearningProgress.id.desc())
                    .limit(5)
                    .all()
                )
                bundle["learning_progress"] = [
                    {"title": lp.resource_title, "status": lp.status, "progress_percent": lp.progress_percent}
                    for lp in lps
                ]
                missions = (
                    db.query(CareerMission)
                    .filter(CareerMission.user_id == uid)
                    .order_by(CareerMission.id.desc())
                    .limit(4)
                    .all()
                )
                bundle["active_missions"] = [
                    {"title": m.title, "target_role": m.target_role, "status": m.status}
                    for m in missions
                ]
            except Exception:
                pass

            # 5. Conversation Memory (strictly owned by user_id)
            if conversation_id:
                try:
                    conv = (
                        db.query(HelixConversation)
                        .filter(HelixConversation.id == conversation_id, HelixConversation.user_id == uid)
                        .first()
                    )
                    if conv and conv.messages:
                        bundle["conversation_history"] = [
                            {"role": m.role, "content": sanitize_user_text(m.content, max_chars=600)}
                            for m in conv.messages[-6:]
                        ]
                except Exception:
                    pass

        # Merge safe explicit client skills/score if DB empty (never overrides DB ATS score if present)
        if bundle["ats_score"] is None and safe_client.get("ats_score") is not None:
            bundle["ats_score"] = safe_client.get("ats_score")
        for s in safe_client.get("verified_skills") or []:
            if str(s) not in bundle["verified_skills"]:
                bundle["verified_skills"].append(str(s))
        for s in safe_client.get("missing_skills") or []:
            if str(s) not in bundle["missing_skills"]:
                bundle["missing_skills"].append(str(s))

        if not bundle["verified_skills"]:
            bundle["missing_context"].append("verified_resume_skills")
        if bundle["ats_score"] is None:
            bundle["missing_context"].append("deterministic_ats_audit")

        return self.compact_to_budget(bundle, char_budget=char_budget)

    def compact_to_budget(self, bundle: Dict[str, Any], char_budget: int = DEFAULT_CHAR_BUDGET) -> Dict[str, Any]:
        """Trim non-essential long arrays cleanly to fit strict prompt token budget."""
        compacted = dict(bundle)
        compacted["verified_skills"] = list(dict.fromkeys(compacted.get("verified_skills") or []))[:15]
        compacted["missing_skills"] = list(dict.fromkeys(compacted.get("missing_skills") or []))[:10]
        compacted["experience"] = (compacted.get("experience") or [])[:3]
        compacted["education"] = (compacted.get("education") or [])[:2]
        compacted["recent_applications"] = (compacted.get("recent_applications") or [])[:4]
        compacted["learning_progress"] = (compacted.get("learning_progress") or [])[:4]

        import json
        if len(json.dumps(compacted, default=str)) > char_budget:
            compacted["experience"] = [
                {
                    **(exp if isinstance(exp, dict) else {"title": str(exp)}),
                    "bullets": [str(b)[:120] for b in (exp.get("bullets") or [])[:2]] if isinstance(exp, dict) else [],
                }
                for exp in (compacted.get("experience") or [])[:2]
            ]
            compacted["conversation_history"] = (compacted.get("conversation_history") or [])[-2:]
        if len(json.dumps(compacted, default=str)) > char_budget:
            compacted["experience"] = compacted["experience"][:1]
            compacted["learning_progress"] = []
            compacted["recent_applications"] = []
            compacted["verified_skills"] = compacted["verified_skills"][:8]
            compacted["missing_skills"] = compacted["missing_skills"][:5]
        return compacted


context_manager = ContextManager()
