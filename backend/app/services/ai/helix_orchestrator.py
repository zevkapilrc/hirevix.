"""
Hirevix Central Helix AI Orchestrator
Unifies authorized context retrieval, 7-domain career intelligence, strict output
verification / anti-hallucination guardrails, conversation history management,
and schema-validated tool execution.
"""

import json
import re
import time
import uuid
from datetime import datetime
from typing import Any, Dict, List, Optional, Tuple

from pydantic import BaseModel, Field, ValidationError
from sqlalchemy.orm import Session

from .ai_gateway import ai_gateway, wrap_untrusted_document
from .cost_tracker import cost_tracker
from ...models.application import JobApplication
from ...models.career_profile import CareerProfile
from ...models.career_intelligence_system import CareerMission
from ...models.helix import HelixConversation, HelixMessageRecord, HelixToolAudit
from ...models.resume import Resume, ResumeAnalysis
from ...models.user import User


# ── Strict Tool Schemas & Allowlist ──────────────────────────────────────────

ALLOWED_TOOLS = {
    "apply_resume_bullet",
    "update_resume_summary",
    "add_resume_skill",
    "analyze_job_match",
    "generate_cover_letter",
    "start_mock_interview",
    "save_career_roadmap",
}

MUTATING_TOOLS = {
    "apply_resume_bullet",
    "update_resume_summary",
    "add_resume_skill",
    "save_career_roadmap",
}


class ApplyResumeBulletArgs(BaseModel):
    original_text: Optional[str] = ""
    proposed_text: str = Field(..., min_length=10, max_length=600)
    section: str = Field(default="experience")


class UpdateResumeSummaryArgs(BaseModel):
    proposed_summary: str = Field(..., min_length=25, max_length=1200)


class AddResumeSkillArgs(BaseModel):
    skill_name: str = Field(..., min_length=1, max_length=80)
    category: str = Field(default="technical")


class AnalyzeJobMatchArgs(BaseModel):
    job_title: str = Field(..., min_length=2, max_length=160)
    company: str = Field(default="")
    job_description: str = Field(..., min_length=20, max_length=8000)


class GenerateCoverLetterArgs(BaseModel):
    doc_type: str = Field(default="cover-letter")
    tone: str = Field(default="professional")
    length: str = Field(default="medium")  # short | medium | detailed
    purpose: Optional[str] = Field(default="job application", max_length=200)
    target_role: str = Field(..., min_length=2, max_length=150)
    company_name: str = Field(default="", max_length=150)
    custom_notes: Optional[str] = None


class StartMockInterviewArgs(BaseModel):
    target_role: str = Field(..., min_length=2, max_length=150)
    mode: str = Field(default="hr_1on1")  # hr_1on1 | technical | behavioral | system-design
    difficulty: str = Field(default="Adaptive")


class SaveCareerRoadmapArgs(BaseModel):
    title: str = Field(..., min_length=4, max_length=180)
    target_role: str = Field(..., min_length=2, max_length=150)
    steps: List[str] = Field(..., min_length=1, max_length=10)


TOOL_ARG_VALIDATORS = {
    "apply_resume_bullet": ApplyResumeBulletArgs,
    "update_resume_summary": UpdateResumeSummaryArgs,
    "add_resume_skill": AddResumeSkillArgs,
    "analyze_job_match": AnalyzeJobMatchArgs,
    "generate_cover_letter": GenerateCoverLetterArgs,
    "start_mock_interview": StartMockInterviewArgs,
    "save_career_roadmap": SaveCareerRoadmapArgs,
}


# ── Intent Classification Across All 7 Domains ──────────────────────────────

INTENT_PATTERNS: Dict[str, List[str]] = {
    "ats_analysis": [
        r"\b(ats|applicant tracking|ats score|why did my score|parser|keyword gap|formatting issue)\b",
    ],
    "resume_summary": [
        r"\b(summary|objective|bio|about me|headline|opening statement)\b.{0,30}(resume|cv|write|generate|improve|rewrite)?",
    ],
    "bullet_improve": [
        r"\b(bullet|achievement|rewrite|rephrase|action verb|grammar|spelling|fix wording|strengthen)\b",
    ],
    "resume_quality": [
        r"\b(review my resume|resume quality|audit my resume|section improvement|resume feedback)\b",
    ],
    "tailor_resume": [
        r"\b(tailor|customize|adapt|align).{0,25}(resume|cv)\b",
        r"\b(before.?after|tailoring)\b",
    ],
    "job_match": [
        r"\b(match|fit|qualify|suited|compatible|apply for|this job|job description|jd)\b",
    ],
    "interview_prep": [
        r"\b(interview|mock|practice|star method|behavioral question|technical question|hr question)\b",
    ],
    "professional_writing": [
        r"\b(cover letter|linkedin|outreach|cold email|follow.?up email|referral message|recruiter message|email to recruiter)\b",
    ],
    "skill_gap": [
        r"\b(skill gap|missing skill|what skill|which skill|roadmap|career path|learn next|upskill|transition|internship|placement)\b",
    ],
    "action_needed": [
        r"\b(tracker|pending application|application status|stalled)\b",
    ],
    "general_knowledge": [
        r"\b(explain|what is|how does|how to|write a|write code|implement|algorithm|function|sql query|python|javascript|typescript|react|docker|kubernetes|system design|architecture|compare|difference between|debug|fix this code|math|calculate|solve|story|essay|idea|brainstorm|summarize|translate)\b",
    ],
}


def classify_helix_intent(message: str, current_page: str = "") -> Tuple[str, float]:
    """Classifies user inquiry into Hirevix career domain intents OR open ChatGPT-style general knowledge."""
    msg_lower = message.lower()
    scores: Dict[str, int] = {k: 0 for k in INTENT_PATTERNS}
    for intent, patterns in INTENT_PATTERNS.items():
        for pat in patterns:
            if re.search(pat, msg_lower):
                scores[intent] += 1

    # Career-personal intents take priority only when user actually references resume/ATS/job/interview
    career_priority_keys = [
        "ats_analysis", "bullet_improve", "resume_summary", "resume_quality",
        "tailor_resume", "job_match", "interview_prep", "professional_writing",
        "skill_gap", "action_needed",
    ]
    top_career = max(career_priority_keys, key=lambda k: scores[k])
    if scores[top_career] > 0:
        return top_career, round(min(0.96, 0.65 + scores[top_career] * 0.14), 2)

    if scores["general_knowledge"] > 0 or len(msg_lower.split()) >= 2:
        return "general_knowledge", 0.82

    return "general", 0.55


# ── Grounded Context Loader (Strictly User-Isolated) ────────────────────────

def load_authorized_context(
    db: Session,
    user: Optional[User],
    client_context: Optional[Dict[str, Any]],
) -> Dict[str, Any]:
    """
    Loads authoritative facts strictly for the authenticated user.
    Never exposes another user's records. Tracks missing context transparently.
    """
    ctx: Dict[str, Any] = dict(client_context or {})
    missing: List[str] = []

    verified_ats_score: Optional[float] = None
    verified_skills: List[str] = []
    missing_skills: List[str] = []
    experience_items: List[Dict[str, Any]] = []
    education_summary: str = ""
    pending_apps: List[Dict[str, Any]] = []

    # 1. Load DB-authoritative records strictly for authenticated user.id
    if user and getattr(user, "id", None):
        uid = user.id
        try:
            latest_resume = (
                db.query(Resume)
                .filter(Resume.user_id == uid)
                .order_by(Resume.id.desc())
                .first()
            )
            if latest_resume:
                if isinstance(latest_resume.parsed_data, dict):
                    ctx.setdefault("db_resume_parsed", latest_resume.parsed_data)
                    ed = latest_resume.parsed_data.get("education")
                    if ed:
                        education_summary = str(ed)[:250]

                latest_analysis = (
                    db.query(ResumeAnalysis)
                    .filter(ResumeAnalysis.resume_id == latest_resume.id)
                    .order_by(ResumeAnalysis.id.desc())
                    .first()
                )
                if latest_analysis:
                    verified_ats_score = float(latest_analysis.ats_score or latest_analysis.overall_score or 0)
                    if isinstance(latest_analysis.skills_detected, list):
                        verified_skills.extend([str(s) for s in latest_analysis.skills_detected[:20]])
                    if isinstance(latest_analysis.skill_gaps, list):
                        missing_skills.extend([str(s) for s in latest_analysis.skill_gaps[:10]])
        except Exception:
            pass

        try:
            cp = db.query(CareerProfile).filter(CareerProfile.user_id == uid).first()
            if cp:
                if getattr(cp, "target_roles", None) and not ctx.get("target_role"):
                    roles = cp.target_roles
                    if isinstance(roles, list) and roles:
                        ctx["target_role"] = roles[0]
                if getattr(cp, "education_summary", None) and not education_summary:
                    education_summary = str(cp.education_summary)[:250]
        except Exception:
            pass

        try:
            from ..master_profile_service import get_feature_projection
            mp_ctx = get_feature_projection(db, user, "copilot")
            if isinstance(mp_ctx, dict):
                ctx["master_profile"] = mp_ctx
                if mp_ctx.get("primary_career_goal") and not ctx.get("target_role"):
                    ctx["target_role"] = mp_ctx["primary_career_goal"]
                if mp_ctx.get("top_skills"):
                    verified_skills.extend([str(s) for s in mp_ctx["top_skills"] if str(s) not in verified_skills])
                if mp_ctx.get("education_summary") and not education_summary:
                    education_summary = "; ".join(mp_ctx["education_summary"])[:250]
        except Exception:
            pass

        try:
            apps = (
                db.query(JobApplication)
                .filter(JobApplication.user_id == uid)
                .order_by(JobApplication.id.desc())
                .limit(5)
                .all()
            )
            pending_apps = [
                {"role": a.role, "company": a.company, "status": a.status}
                for a in apps
            ]
        except Exception:
            pass

    # 2. Merge explicit page/session context safely
    resume_data = ctx.get("resume_data") or {}
    if isinstance(resume_data, dict):
        exps = resume_data.get("experience") or []
        if isinstance(exps, list):
            for e in exps[:4]:
                if isinstance(e, dict):
                    experience_items.append({
                        "title": e.get("title") or e.get("position") or "",
                        "company": e.get("company") or "",
                        "bullets": (e.get("bullets") or e.get("achievements") or [])[:4],
                    })
        skills_field = resume_data.get("skills")
        if isinstance(skills_field, list):
            for s in skills_field[:20]:
                label = s if isinstance(s, str) else s.get("name", "")
                if label and label not in verified_skills:
                    verified_skills.append(label)
        elif isinstance(skills_field, dict):
            for bucket in skills_field.values():
                if isinstance(bucket, list):
                    for s in bucket[:15]:
                        label = s if isinstance(s, str) else s.get("name", "")
                        if label and label not in verified_skills:
                            verified_skills.append(label)

    if verified_ats_score is None and ctx.get("ats_score") is not None:
        try:
            verified_ats_score = float(ctx["ats_score"])
        except Exception:
            verified_ats_score = None

    if not missing_skills and isinstance(ctx.get("missing_skills"), list):
        missing_skills = [
            s if isinstance(s, str) else str(s.get("name", ""))
            for s in ctx["missing_skills"][:10]
        ]

    if not verified_skills and not experience_items:
        missing.append("No verified resume skills or work experience loaded yet.")
    if verified_ats_score is None:
        missing.append("No deterministic ATS analysis score found for this session.")

    return {
        "authenticated": bool(user and getattr(user, "id", None)),
        "user_id": str(user.id) if user and getattr(user, "id", None) else None,
        "current_page": ctx.get("current_page") or "/",
        "selected_section": ctx.get("selected_section") or "",
        "target_role": ctx.get("target_role") or resume_data.get("personalInfo", {}).get("professionalTitle") or "Software Engineer",
        "ats_score": round(verified_ats_score, 1) if verified_ats_score is not None else None,
        "readiness_score": ctx.get("readiness_score"),
        "verified_skills": verified_skills,
        "missing_skills": [m for m in missing_skills if m],
        "summary": str(resume_data.get("summary") or "")[:500],
        "experience": experience_items,
        "education": education_summary,
        "selected_job": ctx.get("selected_job"),
        "job_description": str(ctx.get("job_description") or "")[:3000],
        "saved_jobs": ctx.get("saved_jobs") or [],
        "pending_applications": pending_apps,
        "ats_report": ctx.get("ats_report"),
        "missing_context": missing,
    }


def _build_domain_action_links(intent: str) -> List[Dict[str, str]]:
    mapping = {
        "ats_analysis": [
            {"label": "ATS Pipeline", "href": "/resume/analyze/pipeline", "icon": "target"},
            {"label": "Resume Builder", "href": "/resume/builder", "icon": "file-text"},
        ],
        "bullet_improve": [
            {"label": "Resume Builder", "href": "/resume/builder", "icon": "edit"},
            {"label": "Resume AI", "href": "/resume-ai", "icon": "sparkles"},
        ],
        "resume_summary": [
            {"label": "Resume Builder", "href": "/resume/builder", "icon": "edit"},
        ],
        "resume_quality": [
            {"label": "ATS Lab", "href": "/resume/analyze/pipeline", "icon": "target"},
            {"label": "Resume Builder", "href": "/resume/builder", "icon": "file-text"},
        ],
        "tailor_resume": [
            {"label": "Resume Builder", "href": "/resume/builder", "icon": "file-text"},
            {"label": "Job Tailoring", "href": "/job-tailoring", "icon": "wand"},
        ],
        "job_match": [
            {"label": "Job Matches", "href": "/job-matches", "icon": "search"},
            {"label": "ATS Lab", "href": "/resume/analyze/pipeline", "icon": "target"},
        ],
        "interview_prep": [
            {"label": "1-on-1 Interview Arena", "href": "/interview", "icon": "mic"},
            {"label": "Question Bank", "href": "/interview/questions", "icon": "book"},
        ],
        "professional_writing": [
            {"label": "Cover Letter Studio", "href": "/cover-letter", "icon": "file-text"},
            {"label": "LinkedIn Optimizer", "href": "/career", "icon": "sparkles"},
        ],
        "skill_gap": [
            {"label": "Learning Hub", "href": "/learning", "icon": "book"},
            {"label": "Career Trajectory", "href": "/career", "icon": "trending-up"},
        ],
        "action_needed": [
            {"label": "Application Tracker", "href": "/application-tracker", "icon": "briefcase"},
            {"label": "Job Matches", "href": "/job-matches", "icon": "search"},
        ],
    }
    if intent == "general_knowledge":
        return []
    return mapping.get(intent, [
        {"label": "Resume Builder", "href": "/resume/builder", "icon": "file-text"},
        {"label": "ATS Pipeline", "href": "/resume/analyze/pipeline", "icon": "target"},
        {"label": "Interview Arena", "href": "/interview", "icon": "mic"},
    ])


def _verify_and_sanitize_ai_output(
    raw: Dict[str, Any],
    auth_ctx: Dict[str, Any],
    intent: str,
) -> Dict[str, Any]:
    """
    Validates structured LLM output against authoritative data.
    Prevents fabricated ATS scores, unsupported claims, or schema drift.
    """
    reply = str(raw.get("reply") or "").strip()
    if not reply or len(reply) < 8:
        raise ValueError("Rejected empty/malformed LLM reply.")

    # Guardrail 1: If a real ATS score exists and intent is ATS analysis, never claim a fake score
    real_ats = auth_ctx.get("ats_score")
    final_intent = str(raw.get("intent") or intent)
    is_open_qa = final_intent == "general_knowledge"
    limitations: List[str] = [] if is_open_qa else list(auth_ctx.get("missing_context") or [])
    if real_ats is not None and intent == "ats_analysis":
        mentioned_scores = re.findall(r"(?:ats\s*score\s*(?:is|of|:)?\s*)(\d{1,3})\b", reply, re.IGNORECASE)
        for ms in mentioned_scores:
            if abs(float(ms) - real_ats) > 2:
                reply = re.sub(
                    r"(ats\s*score\s*(?:is|of|:)?\s*)\d{1,3}",
                    rf"\g<1>{int(round(real_ats))}",
                    reply,
                    flags=re.IGNORECASE,
                )
                limitations.append(f"Enforced deterministic ATS source-of-truth score ({real_ats}/100).")

    ev = raw.get("evidence") if isinstance(raw.get("evidence"), dict) else {}
    facts = [str(x) for x in (ev.get("facts") or [])[:4] if x]
    inferences = [str(x) for x in (ev.get("inferences") or [])[:4] if x]
    recommendations = [str(x) for x in (ev.get("recommendations") or [])[:4] if x]

    if not is_open_qa:
        if not facts:
            if real_ats is not None:
                facts.append(f"Verified ATS Score: {real_ats}/100")
            facts.append(f"Target Role: {auth_ctx['target_role']}")
            if auth_ctx["verified_skills"]:
                facts.append(f"Verified Skills: {', '.join(auth_ctx['verified_skills'][:6])}")
        if not inferences:
            inferences.append("Response synthesized strictly from current authorized session records.")
        if not recommendations:
            recommendations.append("Confirm any proposed resume or roadmap changes before saving.")

    proposed_change = raw.get("proposed_change")
    if isinstance(proposed_change, dict):
        p_type = proposed_change.get("type")
        if p_type not in ("bullet_improve", "skill_add", "summary_update"):
            proposed_change = None
    else:
        proposed_change = None

    tool_suggestion = raw.get("tool_suggestion")
    if isinstance(tool_suggestion, dict):
        if tool_suggestion.get("tool_name") not in ALLOWED_TOOLS:
            tool_suggestion = None
        else:
            tool_suggestion["requires_confirmation"] = (
                tool_suggestion.get("tool_name") in MUTATING_TOOLS
            )
    else:
        tool_suggestion = None

    followups = [str(f) for f in (raw.get("suggested_followups") or [])[:3] if f]
    if not followups:
        followups = [
            f"Analyze my top gaps for {auth_ctx['target_role']}",
            "Strengthen my latest experience bullet using STAR format",
            "Start a realistic 1-on-1 mock interview session",
        ]

    conf = raw.get("confidence", 0.86)
    try:
        conf = max(0.2, min(0.98, float(conf)))
    except Exception:
        conf = 0.85

    return {
        "reply": reply,
        "intent": str(raw.get("intent") or intent),
        "confidence": round(conf, 2),
        "evidence": {
            "facts": facts,
            "inferences": inferences,
            "recommendations": recommendations,
        },
        "proposed_change": proposed_change,
        "tool_suggestion": tool_suggestion,
        "action_links": _build_domain_action_links(str(raw.get("intent") or intent)),
        "suggested_followups": followups,
        "limitations": limitations,
    }


def _build_verified_fallback_response(
    message: str,
    intent: str,
    auth_ctx: Dict[str, Any],
    provider_error: bool = False,
) -> Dict[str, Any]:
    """Grounded deterministic fallback when live LLM providers are unavailable."""
    role = auth_ctx["target_role"]
    skills = auth_ctx["verified_skills"]
    gaps = auth_ctx["missing_skills"]
    real_ats = auth_ctx["ats_score"]
    limitations = list(auth_ctx["missing_context"] or [])

    if provider_error:
        limitations.insert(0, "Live LLM providers failed/unavailable; served deterministic profile-grounded response.")

    facts: List[str] = [f"Target Role: {role}"]
    if real_ats is not None:
        facts.append(f"Deterministic ATS Score: {real_ats}/100")
    if skills:
        facts.append(f"Verified Skills: {', '.join(skills[:6])}")

    inferences: List[str] = []
    recommendations: List[str] = []
    proposed_change = None
    tool_suggestion = None
    reply = ""

    if intent == "ats_analysis":
        if real_ats is not None:
            reply = (
                f"Your current deterministic ATS score is **{int(round(real_ats))}/100** for **{role}**.\n\n"
                f"• **Verified Skills Found:** {', '.join(skills[:6]) or 'None parsed yet — upload or edit skills cleanly'}\n"
                f"• **Identified Keyword Gaps:** {', '.join(gaps[:4]) or 'No critical gaps recorded in current session'}\n\n"
                "Helix never overrides deterministic ATS scoring. To improve it honestly, add verifiable examples showcasing missing keywords in your experience section."
            )
        else:
            reply = (
                "No deterministic ATS score is currently available in your session. Run an ATS scan in the **ATS Pipeline** so I can explain exact section scores, keyword matches, and formatting checks."
            )
        inferences.append("Deterministic keyword density and section hierarchy drive ATS parse scores.")
        recommendations.append("Open the ATS Pipeline for a full category-by-category check breakdown.")

    elif intent in ("bullet_improve", "resume_summary", "tailor_resume"):
        orig_bullet = ""
        if auth_ctx["experience"] and auth_ctx["experience"][0].get("bullets"):
            orig_bullet = str(auth_ctx["experience"][0]["bullets"][0])
        elif message and len(message.strip()) > 20 and intent == "bullet_improve":
            orig_bullet = message.strip()

        if intent == "resume_summary":
            skill_phrase = ", ".join(skills[:4]) if skills else "software engineering and problem solving"
            proposed_summary = (
                f"{role} leveraging verified experience in {skill_phrase} to design reliable deliverables "
                "and collaborate across product and engineering teams. Focused on measurable quality, maintainability, and delivery impact."
            )
            reply = (
                f"Here is an editable **Professional Summary** grounded strictly in your verified profile ({role}):\n\n"
                f"> \"{proposed_summary}\"\n\n"
                "Review and confirm below if you want me to update your Resume Builder summary."
            )
            proposed_change = {
                "type": "summary_update",
                "title": f"Tailored {role} Summary",
                "section": "summary",
                "originalText": auth_ctx["summary"] or "(Empty summary)",
                "proposedText": proposed_summary,
                "explanation": "Grounded strictly in your verified target role and skills with zero fabricated metrics.",
            }
        else:
            source_bullet = orig_bullet or "Built and maintained core application workflows."
            proposed = (
                f"Engineered and optimized {source_bullet.rstrip('.').lower()}, improving reliability and "
                "achieving [Add verified metric]% measurable impact across production workflows."
            )
            reply = (
                "Here is a STAR-aligned revision preserving honest attribution:\n\n"
                f"**Before:**\n> \"{source_bullet}\"\n\n"
                f"**After (Editable):**\n> \"{proposed}\"\n\n"
                "*Replace `[Add verified metric]` with your actual measured figure before applying.*"
            )
            proposed_change = {
                "type": "bullet_improve",
                "title": "STAR Impact Bullet Rewrite",
                "section": "experience",
                "originalText": source_bullet,
                "proposedText": proposed,
                "explanation": "Strengthened action verb and outcome framing without inventing unverified numbers.",
            }
        inferences.append("Passive verbs reduce recruiter scannability during 6-second screenings.")
        recommendations.append("Confirm any proposed text changes explicitly before saving to your resume.")

    elif intent == "job_match":
        jd = auth_ctx["job_description"]
        selected_job = auth_ctx["selected_job"]
        if jd or selected_job:
            title = (selected_job or {}).get("title") or role
            company = (selected_job or {}).get("company") or "Target Employer"
            matched = [s for s in skills if s.lower() in (jd or "").lower()]
            reply = (
                f"Job Compatibility Assessment for **{title}** ({company}):\n\n"
                f"• **Verified Matched Skills:** {', '.join(matched[:6]) or 'Partial conceptual alignment; paste full JD for exact keyword match'}\n"
                f"• **Remaining Gaps to Verify:** {', '.join(gaps[:4]) or 'Review full job requirements vs your projects'}"
            )
            inferences.append("Skill overlap computed directly against your supplied job context.")
        else:
            reply = (
                f"Targeting **{role}**. Select a job in **Job Matches** or paste a job description here so I can compute exact compatibility, matched skills, and missing qualifications without guessing."
            )
            inferences.append("No active job description supplied for direct keyword comparison.")
        recommendations.append("Only submit applications where core must-have requirements align with your evidenced work.")

    elif intent == "professional_writing":
        reply = (
            f"Ready to draft verified outreach or a tailored **Cover Letter** for **{role}** grounded strictly in your skills "
            f"({', '.join(skills[:4]) or 'core background'}). Tell me your preferred **tone** (`professional`, `friendly`, `executive`, `startup`), **company name**, and **length** (`short`, `medium`, `detailed`)."
        )
        tool_suggestion = {
            "tool_name": "generate_cover_letter",
            "label": "Draft Grounded Cover Letter",
            "requires_confirmation": False,
            "arguments": {"target_role": role, "doc_type": "cover-letter", "tone": "professional", "length": "medium"},
        }
        inferences.append("Tone and recipient customization improve response rates.")
        recommendations.append("Confirm company specifics so zero generic placeholders remain.")

    elif intent == "interview_prep":
        reply = (
            f"For **{role}** interviews, I recommend starting a realistic **1-on-1 Live HR & Hiring Call** or targeted drill in the Interview Arena.\n\n"
            "Focus on 3 STAR examples showing personal ownership (`I designed / I resolved`) paired with verified outcomes."
        )
        tool_suggestion = {
            "tool_name": "start_mock_interview",
            "label": "Launch 1-on-1 Interview Room",
            "requires_confirmation": False,
            "arguments": {"target_role": role, "mode": "hr_1on1", "difficulty": "Adaptive"},
        }
        inferences.append("Live spoken rehearsal reduces pacing errors and vague STAR framing.")
        recommendations.append("Launch a 1-on-1 session to receive an objective post-call hiring debrief.")

    else:
        reply = (
            f"I'm **Helix**, grounded in your Hirevix context for **{role}**"
            + (f" (ATS Score: **{int(round(real_ats))}/100**)" if real_ats is not None else "")
            + ".\n\nI can inspect your ATS categories, tailor bullets honestly, compare jobs against verified skills, draft cover letters/LinkedIn copy, or launch a 1-on-1 mock interview."
        )
        inferences.append("Multi-domain career intelligence context loaded cleanly.")
        recommendations.append("Choose one quick action below or share a job description / resume section to review.")

    return {
        "reply": reply,
        "intent": intent,
        "confidence": 0.72 if not provider_error else 0.55,
        "evidence": {"facts": facts, "inferences": inferences, "recommendations": recommendations},
        "proposed_change": proposed_change,
        "tool_suggestion": tool_suggestion,
        "action_links": _build_domain_action_links(intent),
        "suggested_followups": [
            "Explain my current ATS score and missing keywords",
            "Rewrite one of my resume bullets honestly",
            "Start a 1-on-1 mock interview session",
        ],
        "limitations": limitations,
    }


# ── Central Query Runner ─────────────────────────────────────────────────────

async def run_helix_query(
    db: Session,
    user: Optional[User],
    message: str,
    client_context: Optional[Dict[str, Any]] = None,
    conversation_history: Optional[List[Dict[str, str]]] = None,
) -> Dict[str, Any]:
    """
    Runs a verified, grounded Helix query through AI Gateway with strict schemas,
    hallucination controls, token accounting, and transparent error attribution.
    """
    start = time.time()
    auth_ctx = load_authorized_context(db, user, client_context)
    intent, confidence = classify_helix_intent(message, auth_ctx["current_page"])

    isolated_jd = (
        wrap_untrusted_document(auth_ctx["job_description"])
        if auth_ctx["job_description"]
        else "None supplied."
    )

    history_block = ""
    if conversation_history:
        history_block = "\n".join(
            f"{m.get('role', 'user').upper()}: {str(m.get('content', ''))[:320]}"
            for m in conversation_history[-6:]
        )

    is_open_qa = intent == "general_knowledge"

    if is_open_qa:
        system_instruction = (
            "You are Helix, Hirevix's flagship general & career AI assistant — capable of answering ANY question across programming, system design, algorithms, debugging, science, math, business strategy, creative writing, and everyday knowledge, like ChatGPT.\n"
            "INSTRUCTIONS:\n"
            "1. Give a thorough, accurate, well-structured Markdown answer (headings, bullet lists, and fenced code blocks ```lang when writing code).\n"
            "2. Only reference user resume/ATS context if explicitly relevant or asked by the user; do NOT shoehorn ATS scores into unrelated coding/conceptual questions.\n"
            "3. Never fabricate external URLs, fake citations, or user employment facts.\n"
            "4. Return ONLY valid JSON matching:\n"
            '{"reply":"complete Markdown answer (can be detailed multi-paragraph + code blocks)","intent":"general_knowledge","confidence":0.92,'
            '"evidence":{"facts":[],"inferences":[],"recommendations":[]},'
            '"proposed_change":null,"tool_suggestion":null,"suggested_followups":[...]}'
        )
        prompt = (
            f"RECENT CONVERSATION:\n{history_block or '(New session)'}\n\n"
            f"USER QUESTION:\n{message.strip()[:3500]}\n\n"
            f"(Optional user context for relevance only if helpful: Target Role = {auth_ctx['target_role']})"
        )
    else:
        system_instruction = (
            "You are Helix, Hirevix's truth-preserving AI Career Operating System.\n"
            "STRICT VERIFICATION RULES:\n"
            "1. Rely ONLY on verified facts inside VERIFIED CANDIDATE CONTEXT and supplied job text. "
            "NEVER fabricate companies, degrees, dates, URLs, salaries, or percentage metrics.\n"
            "2. For ATS scores, report the exact deterministic score verbatim if provided; NEVER invent or modify numeric ATS scores.\n"
            "3. Separate KNOWN FACTS, INFERENCES, and RECOMMENDATIONS inside the JSON `evidence` object.\n"
            "4. If proposing a resume rewrite, set `proposed_change` (`bullet_improve` | `summary_update` | `skill_add`) "
            "using `[Add verified metric]` wherever real metrics are missing.\n"
            "5. If user wants an action executed (cover letter, mock interview, roadmap save, job match), optionally set `tool_suggestion` from: "
            f"{sorted(ALLOWED_TOOLS)}.\n"
            "6. Return ONLY valid JSON matching schema: "
            '{"reply":"markdown string <=260 words","intent":"' + intent + '","confidence":0.9,'
            '"evidence":{"facts":[...],"inferences":[...],"recommendations":[...]},'
            '"proposed_change":null,"tool_suggestion":null,"suggested_followups":[...]}'
        )

        prompt = (
            f"DETECTED INTENT: {intent} (base confidence {confidence})\n"
            f"CURRENT PAGE: {auth_ctx['current_page']} | SECTION: {auth_ctx['selected_section'] or 'general'}\n"
            f"VERIFIED CANDIDATE CONTEXT:\n"
            f"- Target Role: {auth_ctx['target_role']}\n"
            f"- Deterministic ATS Score: {auth_ctx['ats_score']}\n"
            f"- Verified Skills: {', '.join(auth_ctx['verified_skills'][:20]) or 'None recorded'}\n"
            f"- Missing Skills: {', '.join(auth_ctx['missing_skills'][:10]) or 'None recorded'}\n"
            f"- Education: {auth_ctx['education'] or 'Not supplied'}\n"
            f"- Experience Summary: {json.dumps(auth_ctx['experience'][:3])}\n"
            f"- Pending Applications: {json.dumps(auth_ctx['pending_applications'][:3])}\n"
            f"- Missing Context Notices: {json.dumps(auth_ctx['missing_context'])}\n\n"
            f"JOB DESCRIPTION CONTEXT:\n{isolated_jd}\n\n"
            f"RECENT CONVERSATION:\n{history_block or '(New session)'}\n\n"
            f"USER REQUEST:\n{message.strip()[:2500]}"
        )

    provider_used = "deterministic-fallback"
    model_used = "deterministic-rules"
    tokens_used = 0
    cost_usd = 0.0
    provider_error = False

    # Route Helix through centralized AI Core 2.0 via ai_gateway facade
    try:
        source_evidence = (
            f"Target role: {auth_ctx['target_role']}. ATS score: {auth_ctx['ats_score']}. "
            f"Skills: {', '.join(auth_ctx['verified_skills'])}. "
            f"Missing: {', '.join(auth_ctx['missing_skills'])}. "
            f"Education: {auth_ctx.get('education', '')}."
        )
        raw = await ai_gateway.generate(
            prompt=prompt,
            system_instruction=system_instruction,
            feature="helix_copilot",
            user_id=auth_ctx["user_id"] or "anonymous",
            timeout=16.0,
            source_evidence_text=source_evidence,
        )
        if isinstance(raw, dict) and raw.get("status") != "deterministic_fallback" and raw.get("reply"):
            verified = _verify_and_sanitize_ai_output(raw, auth_ctx, intent)
            core_meta = ai_gateway.get_last_response_meta() or {}
            verified["provider_meta"] = {
                "trace_id": core_meta.get("trace_id"),
                "provider": core_meta.get("provider", "gemini"),
                "model": core_meta.get("model", ai_gateway.gemini_model),
                "mode_used": core_meta.get("mode_used", "primary"),
                "tokens_used": int(core_meta.get("tokens_used", 0) or 0),
                "cost_usd": float(core_meta.get("cost_usd", 0.0) or 0.0),
                "latency_ms": float(core_meta.get("latency_ms", round((time.time() - start) * 1000, 1))),
                "verified": bool(core_meta.get("verified", True)),
                "fallback": bool(core_meta.get("fallback", False)),
                "cached": bool(core_meta.get("cached", False)),
            }
            return verified
        provider_error = True
    except Exception:
        provider_error = True

    fallback = _build_verified_fallback_response(message, intent, auth_ctx, provider_error=provider_error)
    fallback["provider_meta"] = {
        "provider": "Hirevix Grounded Engine",
        "model": "deterministic-rules",
        "tokens_used": 0,
        "cost_usd": 0.0,
        "latency_ms": round((time.time() - start) * 1000, 1),
        "verified": True,
        "fallback": True,
        "provider_error": provider_error,
    }
    return fallback


# ── Validated Tool Executor ──────────────────────────────────────────────────

async def execute_helix_tool(
    db: Session,
    user: Optional[User],
    tool_name: str,
    arguments: Dict[str, Any],
    confirmed: bool = False,
    conversation_id: Optional[str] = None,
) -> Dict[str, Any]:
    """
    Executes strictly allow-listed tools with Pydantic validation, permission checks,
    mandatory confirmation for mutating operations, and audit logging.
    """
    if tool_name not in ALLOWED_TOOLS:
        raise ValueError(f"Tool '{tool_name}' is not permitted.")

    validator = TOOL_ARG_VALIDATORS[tool_name]
    try:
        validated = validator(**(arguments or {}))
    except ValidationError as ve:
        raise ValueError(f"Invalid arguments for '{tool_name}': {ve.errors()}")

    uid = user.id if user and getattr(user, "id", None) else None

    if tool_name in MUTATING_TOOLS and not confirmed:
        db.add(
            HelixToolAudit(
                user_id=uid,
                conversation_id=conversation_id,
                tool_name=tool_name,
                arguments_json=validated.model_dump(),
                status="pending_confirmation",
                result_summary="Awaiting explicit user confirmation.",
            )
        )
        db.commit()
        return {
            "executed": False,
            "requires_confirmation": True,
            "tool_name": tool_name,
            "preview": validated.model_dump(),
            "message": f"Confirmation required before executing '{tool_name}'.",
        }

    result: Dict[str, Any] = {}

    if tool_name == "apply_resume_bullet":
        args: ApplyResumeBulletArgs = validated  # type: ignore
        result = {
            "executed": True,
            "patch_type": "bullet_improve",
            "section": args.section,
            "original_text": args.original_text,
            "applied_text": args.proposed_text,
            "message": "Validated bullet update ready for editor state.",
        }
    elif tool_name == "update_resume_summary":
        args_sum: UpdateResumeSummaryArgs = validated  # type: ignore
        result = {
            "executed": True,
            "patch_type": "summary_update",
            "applied_text": args_sum.proposed_summary,
            "message": "Validated professional summary update applied.",
        }
    elif tool_name == "add_resume_skill":
        args_sk: AddResumeSkillArgs = validated  # type: ignore
        result = {
            "executed": True,
            "patch_type": "skill_add",
            "skill": args_sk.skill_name,
            "category": args_sk.category,
            "message": f"Added skill '{args_sk.skill_name}' cleanly.",
        }
    elif tool_name == "analyze_job_match":
        args_jm: AnalyzeJobMatchArgs = validated  # type: ignore
        auth_ctx = load_authorized_context(db, user, None)
        jd_lower = args_jm.job_description.lower()
        matched = [s for s in auth_ctx["verified_skills"] if s.lower() in jd_lower]
        ratio = round((len(matched) / max(1, min(8, len(jd_lower.split()) // 15 + 3))) * 100)
        result = {
            "executed": True,
            "job_title": args_jm.job_title,
            "company": args_jm.company,
            "matched_verified_skills": matched,
            "overlap_estimate_percent": min(95, max(15, ratio)) if auth_ctx["verified_skills"] else None,
            "note": "Grounded strictly against verified user skills.",
        }
    elif tool_name == "generate_cover_letter":
        args_cl: GenerateCoverLetterArgs = validated  # type: ignore
        auth_ctx = load_authorized_context(db, user, None)
        word_limit = "110 words" if args_cl.length == "short" else "260 words" if args_cl.length == "detailed" else "180 words"
        cl_prompt = (
            f"Write a {args_cl.tone} {args_cl.doc_type} (under {word_limit}) for {args_cl.target_role}"
            + (f" at {args_cl.company_name}" if args_cl.company_name else "")
            + f". Purpose: {args_cl.purpose}. Verified candidate skills: {', '.join(auth_ctx['verified_skills'][:8])}. "
            + "Return JSON: {\"subject\":\"...\",\"draft\":\"...\"}. Never invent unverified employment or numbers."
        )
        gen = await ai_gateway.generate(
            prompt=cl_prompt,
            system_instruction="You write concise, honest, tailored career correspondence in strict JSON.",
            feature="helix_writing",
            user_id=str(uid or "anonymous"),
        )
        draft = gen.get("draft") if isinstance(gen, dict) and gen.get("draft") else (
            f"Dear Hiring Team,\n\nI am writing to express strong interest in the {args_cl.target_role} position"
            + (f" at {args_cl.company_name}" if args_cl.company_name else "")
            + f". With grounded experience across {', '.join(auth_ctx['verified_skills'][:4]) or 'software delivery'}, "
            "I focus on building dependable, high-impact solutions. Thank you for considering my application."
        )
        result = {
            "executed": True,
            "doc_type": args_cl.doc_type,
            "tone": args_cl.tone,
            "length": args_cl.length,
            "subject": gen.get("subject", f"Application for {args_cl.target_role}") if isinstance(gen, dict) else f"Application for {args_cl.target_role}",
            "draft": draft,
        }
    elif tool_name == "start_mock_interview":
        args_iv: StartMockInterviewArgs = validated  # type: ignore
        result = {
            "executed": True,
            "redirect_url": f"/interview?role={args_iv.target_role}",
            "target_role": args_iv.target_role,
            "mode": args_iv.mode,
            "difficulty": args_iv.difficulty,
            "message": f"Prepared live {args_iv.mode} interview session for {args_iv.target_role}.",
        }
    elif tool_name == "save_career_roadmap":
        args_rm: SaveCareerRoadmapArgs = validated  # type: ignore
        if not uid:
            raise PermissionError("Authentication required to persist career roadmap in database.")
        mission = CareerMission(
            user_id=uid,
            target_role=args_rm.target_role,
            competency="Career Roadmap",
            title=args_rm.title,
            description="\n".join(f"- {s}" for s in args_rm.steps),
            reason="Confirmed Helix AI Career Roadmap step sequence.",
            gap_type="career_roadmap",
            priority="high",
            status="planned",
            completion_criteria=f"Complete {len(args_rm.steps)} confirmed roadmap milestones.",
            user_notes="; ".join(args_rm.steps),
        )
        db.add(mission)
        db.flush()
        result = {
            "executed": True,
            "mission_id": mission.id,
            "title": args_rm.title,
            "steps_count": len(args_rm.steps),
            "message": "Career roadmap saved to your persistent profile.",
        }

    db.add(
        HelixToolAudit(
            user_id=uid,
            conversation_id=conversation_id,
            tool_name=tool_name,
            arguments_json=validated.model_dump(),
            status="executed",
            result_summary=str(result.get("message") or "Executed successfully")[:400],
        )
    )
    db.commit()
    return result


# ── Conversation CRUD & Context Window Helpers (Strictly User-Isolated) ──────

def get_or_create_conversation(
    db: Session,
    user: Optional[User],
    conversation_id: Optional[str],
    initial_title: str,
    context_page: str,
    target_role: str,
) -> Optional[HelixConversation]:
    """Only authenticated users get persistent DB conversations (zero cross-user leakage)."""
    if not user or not getattr(user, "id", None):
        return None

    if conversation_id:
        existing = (
            db.query(HelixConversation)
            .filter(HelixConversation.id == conversation_id, HelixConversation.user_id == user.id)
            .first()
        )
        if existing:
            return existing

    new_conv = HelixConversation(
        id=str(uuid.uuid4()),
        user_id=user.id,
        title=(initial_title or "New Career Session")[:120],
        context_page=context_page[:120] if context_page else "/",
        target_role=target_role[:120] if target_role else "Software Engineer",
    )
    db.add(new_conv)
    db.commit()
    db.refresh(new_conv)
    return new_conv


def append_conversation_turns(
    db: Session,
    conversation: Optional[HelixConversation],
    user_text: str,
    assistant_payload: Dict[str, Any],
) -> None:
    if not conversation:
        return

    meta = assistant_payload.get("provider_meta") or {}
    db.add(
        HelixMessageRecord(
            conversation_id=conversation.id,
            role="user",
            content=user_text,
            intent=assistant_payload.get("intent"),
        )
    )
    db.add(
        HelixMessageRecord(
            conversation_id=conversation.id,
            role="assistant",
            content=assistant_payload["reply"],
            intent=assistant_payload.get("intent"),
            confidence=assistant_payload.get("confidence", 0.85),
            evidence_json=assistant_payload.get("evidence"),
            action_links_json=assistant_payload.get("action_links"),
            proposed_change_json=assistant_payload.get("proposed_change"),
            tool_suggestion_json=assistant_payload.get("tool_suggestion"),
            provider=meta.get("provider"),
            model=meta.get("model"),
            tokens_used=int(meta.get("tokens_used") or 0),
        )
    )
    conversation.updated_at = datetime.utcnow()
    db.commit()
