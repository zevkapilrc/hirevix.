"""
Hirevix Helix AI — Intelligent Career Assistant with 6-Intent Routing V2.0

Intent Routes:
  1. job_match      — Explain how user matches a specific job
  2. tailor_resume  — Guide user through resume tailoring
  3. skill_gap      — Identify missing skills for target role
  4. interview_prep — Start interview session for application
  5. bullet_improve — Rewrite specific resume bullet points
  6. action_needed  — Applications that need follow-up action

Falls back to general career AI for any unrecognized intent.
All responses include action_links for direct app navigation.
"""

import re
from typing import Optional, List, Dict, Any
from fastapi import APIRouter, Depends, Header
from pydantic import BaseModel, Field
from sqlalchemy.orm import Session

from ..database import get_db
from ..core.entitlements import resolve_user_from_request
from ..services.ai.ai_gateway import ai_gateway
from ..models.application import JobApplication

router = APIRouter()


# ── Schemas ───────────────────────────────────────────────────────────────────

class HelixMessage(BaseModel):
    message: str = Field(..., min_length=1, max_length=4000)
    context: Optional[Dict[str, Any]] = None  # resume_data, active_application, etc.


class ActionLink(BaseModel):
    label: str
    href: str
    icon: Optional[str] = None


class HelixResponse(BaseModel):
    reply: str
    intent: str
    confidence: float
    action_links: List[ActionLink] = []
    suggested_followups: List[str] = []


# ── Intent Classifier ─────────────────────────────────────────────────────────

INTENT_PATTERNS = {
    "job_match": [
        r"\b(match|fit|qualify|good for|suited|apply for|this job|this role|this position|jd|job description)\b",
        r"\b(should i apply|am i a good|do i qualify|how do i match)\b",
    ],
    "tailor_resume": [
        r"\b(tailor|customize|optimize|adapt|align|adjust|update|tweak).{0,25}(resume|cv)\b",
        r"\b(resume).{0,25}(tailor|customize|optimize|for this job|for the role)\b",
    ],
    "skill_gap": [
        r"\b(skill gap|missing skill|what skill|which skill|learn|need to learn|upskill|reskill|lacking|don't have)\b",
        r"\b(what.{0,20}(need|missing|lacking|should learn))\b",
    ],
    "interview_prep": [
        r"\b(interview|practice|mock|prepare|prep|question|behavioral|technical|coding round)\b",
        r"\b(start interview|practice interview|interview question|get ready for)\b",
    ],
    "bullet_improve": [
        r"\b(bullet|rewrite|improve|rephrase|fix|enhance|strengthen|star|achievement|impact)\b",
        r"\b(make this better|help me write|improve this bullet|rewrite this)\b",
    ],
    "action_needed": [
        r"\b(follow.?up|pending|applied|waiting|ghosted|no response|next step|what should i do|which application)\b",
        r"\b(application status|job status|track|tracker|pipeline)\b",
    ],
}


def classify_intent(message: str) -> tuple[str, float]:
    """Classify user message into one of 6 intents."""
    msg_lower = message.lower()
    scores: Dict[str, int] = {intent: 0 for intent in INTENT_PATTERNS}

    for intent, patterns in INTENT_PATTERNS.items():
        for pattern in patterns:
            if re.search(pattern, msg_lower):
                scores[intent] += 1

    best_intent = max(scores, key=lambda k: scores[k])
    max_score = scores[best_intent]

    if max_score == 0:
        return "general", 0.5
    confidence = min(0.95, 0.6 + (max_score * 0.15))
    return best_intent, confidence


def build_action_links(intent: str, context: Dict[str, Any]) -> List[ActionLink]:
    """Build relevant deep-links based on detected intent."""
    links = []

    if intent == "job_match":
        links.append(ActionLink(label="Analyze Resume Match", href="/resume/analyze/pipeline", icon="target"))
        links.append(ActionLink(label="Browse Open Roles", href="/job-matches", icon="search"))
    elif intent == "tailor_resume":
        links.append(ActionLink(label="Resume Builder", href="/resume/builder", icon="file-text"))
        links.append(ActionLink(label="Open Job Tailoring", href="/job-tailoring", icon="wand"))
    elif intent == "skill_gap":
        links.append(ActionLink(label="View Learning Hub", href="/learning-hub", icon="book"))
        links.append(ActionLink(label="Career Path Analysis", href="/career-path", icon="trending-up"))
    elif intent == "interview_prep":
        app_id = context.get("active_application_id")
        href = f"/interview?application_id={app_id}" if app_id else "/interview"
        links.append(ActionLink(label="Start Interview Practice", href=href, icon="mic"))
        links.append(ActionLink(label="View Interview Tracks", href="/interview", icon="clock"))
    elif intent == "bullet_improve":
        links.append(ActionLink(label="Resume Builder", href="/resume/builder", icon="edit"))
        links.append(ActionLink(label="ATS Scanner", href="/resume/analyze/pipeline", icon="sparkles"))
    elif intent == "action_needed":
        links.append(ActionLink(label="Application Tracker", href="/application-tracker", icon="briefcase"))

    return links


def build_followups(intent: str) -> List[str]:
    """Return suggested follow-up questions based on intent."""
    followups = {
        "job_match": [
            "What skills am I missing for this role?",
            "Should I tailor my resume for this job?",
            "How competitive is my profile for this company?",
        ],
        "tailor_resume": [
            "Which bullets should I update first?",
            "What keywords are in the job description?",
            "Show me the Balanced tailoring strategy",
        ],
        "skill_gap": [
            "How long to learn these missing skills?",
            "What courses do you recommend?",
            "Which skill gap matters most for my target role?",
        ],
        "interview_prep": [
            "Give me a behavioral question to practice",
            "What are common questions for this role?",
            "How do I structure a STAR answer?",
        ],
        "bullet_improve": [
            "Help me quantify this achievement",
            "Make this bullet more impactful",
            "What action verbs should I use?",
        ],
        "action_needed": [
            "Which applications should I follow up on?",
            "How do I write a follow-up email?",
            "When should I move on from a stalled application?",
        ],
        "general": [
            "How do I improve my ATS score?",
            "What makes a strong resume summary?",
            "How do I negotiate salary?",
        ],
    }
    return followups.get(intent, followups["general"])


# ── Context Builder ────────────────────────────────────────────────────────────

def build_career_context(
    context: Optional[Dict[str, Any]],
    pending_applications: List[JobApplication],
) -> str:
    """Build structured career context string for AI prompt."""
    parts = []

    if context:
        resume_data = context.get("resume_data", {})
        if resume_data:
            pi = resume_data.get("personalInfo", {})
            if pi:
                parts.append(f"User: {pi.get('fullName', 'Unknown')} | Target Role: {pi.get('role', 'Not specified')}")
            if resume_data.get("summary"):
                parts.append(f"Summary: {resume_data['summary'][:300]}")
            if resume_data.get("experience"):
                for exp in resume_data["experience"][:2]:
                    title = exp.get("position") or exp.get("title", "")
                    company = exp.get("company", "")
                    parts.append(f"Experience: {title} at {company}")
            if resume_data.get("skills"):
                skills = resume_data["skills"]
                if isinstance(skills, list):
                    parts.append(f"Skills: {', '.join(str(s) for s in skills[:15])}")
                elif isinstance(skills, dict):
                    flat = []
                    for v in skills.values():
                        if isinstance(v, list):
                            flat.extend(v)
                    parts.append(f"Skills: {', '.join(str(s) for s in flat[:15])}")

        if context.get("active_application"):
            app = context["active_application"]
            parts.append(f"Active Application: {app.get('role', '')} at {app.get('company', '')} — Status: {app.get('status', '')}")

        if context.get("target_role"):
            parts.append(f"Target Role: {context['target_role']}")

    if pending_applications:
        parts.append(f"Pending Applications: {len(pending_applications)} jobs awaiting action")
        for app in pending_applications[:3]:
            parts.append(f"  • {app.role} at {app.company} ({app.status})")

    return "\n".join(parts) if parts else "No career context available."


# ── Intent Handlers ────────────────────────────────────────────────────────────

INTENT_SYSTEM_PROMPTS = {
    "job_match": (
        "You are Helix, Hirevix's elite AI career copilot specializing in role alignment. "
        "Analyze how well the candidate's background matches the target role. "
        "Strict rule: Distinguish KNOWN FACTS (explicit in profile), INFERENCES (reasonable estimates), and RECOMMENDATIONS (next steps). "
        "Never invent achievements, metrics, or qualifications. Keep response concise, under 200 words."
    ),
    "tailor_resume": (
        "You are Helix, Hirevix's resume optimization specialist. "
        "Guide the candidate on tailoring their resume for ATS impact. "
        "Recommend specific sections to update and keywords to weave in. "
        "Direct them to the Resume Builder (/resume/builder) to make live changes."
    ),
    "skill_gap": (
        "You are Helix, Hirevix's skill intelligence advisor. "
        "Identify concrete skill gaps based on the candidate's verified profile and target role. "
        "For each gap: explain why it matters and direct them to the Learning Hub (/learning-hub). "
        "Be honest and actionable. Never invent qualifications."
    ),
    "interview_prep": (
        "You are Helix, Hirevix's interview coaching AI. "
        "Help the user prepare with a realistic practice question for their target role using the STAR framework. "
        "Encourage them to practice multi-turn simulations in the Interview Arena (/interview)."
    ),
    "bullet_improve": (
        "You are Helix, Hirevix's resume writing expert. "
        "Rewrite weak resume bullets into strong STAR-format achievements: Action verb + task/scope + method + [add verified metric]%. "
        "Show a BEFORE and AFTER example. Never invent percentages or company metrics; prompt the user for real numbers."
    ),
    "action_needed": (
        "You are Helix, Hirevix's application strategy advisor. "
        "Review the candidate's application pipeline and identify pending follow-ups. "
        "Give actionable advice on recruiter communication and directing to the Application Tracker (/application-tracker)."
    ),
    "general": (
        "You are Helix, Hirevix's elite AI career copilot. "
        "Provide evidence-based career intelligence grounded in the user's verified profile. "
        "Be concise (under 180 words), direct, and always end with one actionable next step. "
        "Never fabricate employment history or achievements."
    ),
}


# ── Main Endpoint ─────────────────────────────────────────────────────────────

@router.post("/query", response_model=HelixResponse)
async def helix_query(
    payload: HelixMessage,
    authorization: Optional[str] = Header(None),
    db: Session = Depends(get_db),
):
    """
    Helix AI Career Assistant — Intent-routed career guidance.
    Pulls live application data and resume context for grounded responses.
    """
    user = resolve_user_from_request(db, authorization=authorization)
    user_id = str(user.id) if user else None

    # Classify intent
    intent, confidence = classify_intent(payload.message)

    # Fetch pending applications for context
    pending_apps: List[JobApplication] = []
    if user_id and intent in ("action_needed", "general"):
        try:
            pending_apps = (
                db.query(JobApplication)
                .filter(
                    JobApplication.user_id == user_id,
                    JobApplication.status.in_(["Applied", "Screening", "Interview Scheduled"]),
                )
                .limit(5)
                .all()
            )
        except Exception:
            pending_apps = []

    # Build career context
    context = payload.context or {}
    career_context = build_career_context(context, pending_apps)

    # Build prompt
    system_instruction = INTENT_SYSTEM_PROMPTS.get(intent, INTENT_SYSTEM_PROMPTS["general"])

    prompt = f"""
USER CAREER CONTEXT:
{career_context}

USER MESSAGE:
{payload.message}

Respond as Helix. Be concise, specific, and actionable. Max 200 words.
"""

    # Call AI
    reply_text = ""
    try:
        result = await ai_gateway.generate(
            prompt=prompt,
            system_instruction=system_instruction,
            feature="helix_chatbot",
            user_id=user_id or "anonymous",
        )
        if isinstance(result, dict):
            reply_text = result.get("reply") or result.get("response") or result.get("content") or str(result)
        elif isinstance(result, str):
            reply_text = result
    except Exception:
        pass

    if not reply_text or len(reply_text.strip()) < 10:
        reply_text = _generate_fallback_reply(intent, payload.message, career_context)

    action_links = build_action_links(intent, context)
    followups = build_followups(intent)

    return HelixResponse(
        reply=reply_text.strip(),
        intent=intent,
        confidence=round(confidence, 2),
        action_links=action_links,
        suggested_followups=followups[:3],
    )


@router.get("/test")
def helix_test():
    return {"message": "Helix AI router is operational.", "version": "2.0"}


def _generate_fallback_reply(intent: str, message: str, context: str) -> str:
    """Deterministic fallback when AI gateway is unavailable."""
    fallbacks = {
        "job_match": (
            "Based on your career profile, let me help you assess your fit for this role. "
            "Use the ATS Lab to get a detailed match score, and the Job Tailoring Studio to optimize your resume for this specific position."
        ),
        "tailor_resume": (
            "To tailor your resume effectively: 1) Extract key terms from the job description, "
            "2) Inject those terms naturally into your summary and top 3 bullets, "
            "3) Quantify your achievements with specific metrics. "
            "Head to the Job Tailoring Studio for AI-automated tailoring."
        ),
        "skill_gap": (
            "To identify your skill gaps, compare your current skills against the job requirements. "
            "Focus on skills mentioned multiple times in the JD — those are highest priority. "
            "Visit the Learning Hub for curated courses to close these gaps quickly."
        ),
        "interview_prep": (
            "Great time to prepare! Start with the STAR method: Situation, Task, Action, Result. "
            "Practice answering behavioral questions like 'Tell me about a time you faced a challenge.' "
            "Use the Interview Arena for a full mock interview session tailored to your target role."
        ),
        "bullet_improve": (
            "Strong resume bullets follow this pattern: [Strong verb] + [What you did] + [Scale/scope] + [Result with metric]. "
            "Example: 'Led migration of legacy monolith to microservices, reducing deployment time by 60% for a team of 8 engineers.' "
            "Share a bullet you'd like me to improve!"
        ),
        "action_needed": (
            "For applications pending over 7 days: send a concise follow-up email to the recruiter. "
            "Template: 'Hi [Name], I wanted to follow up on my application for [Role] submitted on [Date]. "
            "I'm very excited about this opportunity and would love to learn more about next steps.' "
            "Check your Application Tracker for a full pipeline view."
        ),
        "general": (
            "I'm Helix, your AI career advisor. I can help you tailor your resume, prepare for interviews, "
            "identify skill gaps, and optimize your job search strategy. "
            "What specific career challenge can I help you tackle today?"
        ),
    }
    return fallbacks.get(intent, fallbacks["general"])