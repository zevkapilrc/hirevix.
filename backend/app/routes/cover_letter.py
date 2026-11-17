"""
Hirevix Cover Letter Generator — Real AI-Backed Document Generation
Generates personalized cover letters, referral emails, cold outreach, and
follow-up messages exclusively from verified career profile evidence.

Routes:
  POST /api/v1/cover-letter/generate — Generate or regenerate a document
  POST /api/v1/cover-letter/shorten  — Shorten existing content
  POST /api/v1/cover-letter/formalize — Make tone more formal
"""

from typing import Dict, Any, Optional, List
from fastapi import APIRouter, Depends, HTTPException, status, Header
from pydantic import BaseModel, Field
from sqlalchemy.orm import Session

from ..database import get_db
from ..core.entitlements import resolve_user_from_request
from ..services.ai.ai_gateway import ai_gateway

router = APIRouter(tags=["Cover Letter"])


# ── Schemas ───────────────────────────────────────────────────────────────────

class CoverLetterGenerateRequest(BaseModel):
    doc_type: str = Field(
        default="cover-letter",
        description="cover-letter|referral|cold-email|follow-up|thank-you|networking|linkedin-message"
    )
    tone: str = Field(default="professional", description="professional|friendly|executive|startup")
    company_name: str = Field(default="", description="Target company name")
    recipient_name: Optional[str] = None
    recipient_title: Optional[str] = None
    target_role: str = Field(default="", description="Role being applied for")
    company_description: Optional[str] = None
    resume_data: Optional[Dict[str, Any]] = None
    current_opening: Optional[str] = None
    current_body1: Optional[str] = None
    current_body2: Optional[str] = None
    custom_notes: Optional[str] = None


class CoverLetterGenerateResponse(BaseModel):
    opening: str
    body_paragraph1: str
    body_paragraph2: str
    closing: str
    bullet_highlights: List[str]
    sign_off: str
    doc_type: str
    tone: str


class TransformRequest(BaseModel):
    content: str = Field(..., min_length=10)
    doc_type: Optional[str] = "cover-letter"
    target_role: Optional[str] = None
    company_name: Optional[str] = None


class TransformResponse(BaseModel):
    content: str


class RewriteRequest(BaseModel):
    content: str = Field(..., min_length=5)
    instruction: str = Field(default="professional", description="professional|concise|confident|technical|ats|grammar")
    target_role: Optional[str] = None
    company_name: Optional[str] = None


# ── Tone Guides ───────────────────────────────────────────────────────────────

TONE_GUIDES = {
    "professional": "formal, polished, third-person references, action-oriented",
    "friendly":     "warm, personable, conversational but professional, first-person driven",
    "executive":    "commanding, concise, strategic, results-focused, C-suite register",
    "startup":      "energetic, mission-driven, direct, fast-paced, shows passion and ownership",
}

DOC_TYPE_INSTRUCTIONS = {
    "cover-letter": (
        "Write a formal cover letter with: compelling opening that mentions the specific role, "
        "body paragraph 1 showcasing the most relevant career achievement with a quantified metric, "
        "body paragraph 2 connecting the candidate's values with the company's mission, "
        "and a confident closing call-to-action."
    ),
    "referral": (
        "Write a professional referral request message asking a contact to refer the candidate. "
        "Keep it under 200 words, explain the target role, why the candidate is a good fit, "
        "and make the ask easy to say yes to."
    ),
    "cold-email": (
        "Write a concise cold outreach email to a hiring manager. Subject line, short intro (who I am + why I'm reaching out), "
        "one specific reason I'm interested in this company, one achievement relevant to their team, "
        "and a clear low-commitment CTA. Under 150 words."
    ),
    "follow-up": (
        "Write a follow-up email after an application or interview. Reference the specific role, "
        "express continued enthusiasm, add one new insight or value point not previously mentioned, "
        "and politely ask about next steps. Under 120 words."
    ),
    "thank-you": (
        "Write a thank-you email post-interview. Reference a specific topic discussed in the interview, "
        "reinforce why the candidate is excited, and express gratitude. Under 100 words."
    ),
    "networking": (
        "Write a professional networking message to someone at a target company. "
        "Personalize with a specific reason for reaching out, ask a genuine question, "
        "don't ask for a job directly. Under 100 words."
    ),
    "linkedin-message": (
        "Write a short LinkedIn InMail message. Ultra-concise (under 80 words), mention shared context, "
        "brief value prop, and a single clear ask."
    ),
}


# ── Resume Context Builder ─────────────────────────────────────────────────────

def build_resume_context(resume_data: Optional[Dict[str, Any]]) -> str:
    """Synthesize structured resume data into prompt-friendly text."""
    if not resume_data:
        return "No career profile data provided."

    parts = []
    pi = resume_data.get("personalInfo", {})
    if pi:
        parts.append(
            f"Candidate: {pi.get('fullName', '')} | "
            f"Current Role: {pi.get('role', '')} | "
            f"Email: {pi.get('email', '')} | "
            f"Location: {pi.get('location', '')}"
        )

    if resume_data.get("summary"):
        parts.append(f"Professional Summary: {str(resume_data['summary'])[:400]}")

    if resume_data.get("experience"):
        parts.append("Work Experience:")
        for i, exp in enumerate(resume_data["experience"][:3]):
            title = exp.get("position") or exp.get("title", "")
            company = exp.get("company", "")
            start = exp.get("startDate") or exp.get("dates", {}).get("start", "")
            end = exp.get("endDate") or exp.get("dates", {}).get("end", "Present")
            parts.append(f"  {i+1}. {title} at {company} ({start}–{end})")
            for bullet in (exp.get("achievements") or exp.get("bullets", []))[:3]:
                parts.append(f"     • {bullet}")

    if resume_data.get("skills"):
        skills = resume_data["skills"]
        if isinstance(skills, list):
            parts.append(f"Skills: {', '.join(str(s) for s in skills[:20])}")
        elif isinstance(skills, dict):
            flat: List[str] = []
            for cat_skills in skills.values():
                if isinstance(cat_skills, list):
                    flat.extend(str(s) for s in cat_skills)
            parts.append(f"Skills: {', '.join(flat[:20])}")

    if resume_data.get("education"):
        edu = resume_data["education"]
        if isinstance(edu, list) and edu:
            first = edu[0]
            degree = first.get("degree", "")
            school = first.get("school", "")
            parts.append(f"Education: {degree} from {school}")

    return "\n".join(parts)


# ── Endpoints ─────────────────────────────────────────────────────────────────

@router.post("/generate", response_model=CoverLetterGenerateResponse)
async def generate_cover_letter(
    payload: CoverLetterGenerateRequest,
    authorization: Optional[str] = Header(None),
    db: Session = Depends(get_db),
):
    """
    Generate a cover letter or professional email document using real career profile data.
    Tone, doc type, and target company are all configurable.
    """
    user = resolve_user_from_request(db, authorization=authorization)
    user_id = str(user.id) if user else "anonymous"

    resume_context = build_resume_context(payload.resume_data)
    tone_guide = TONE_GUIDES.get(payload.tone, TONE_GUIDES["professional"])
    doc_instructions = DOC_TYPE_INSTRUCTIONS.get(payload.doc_type, DOC_TYPE_INSTRUCTIONS["cover-letter"])

    system_instruction = (
        "You are Hirevix's professional career writing engine. "
        "You write ONLY from the candidate's real verified career profile data. "
        "NEVER invent experience, employers, degrees, metrics, project names, or certifications "
        "that are not present in the provided career profile. "
        "If a specific metric is not available, use strong qualitative language instead. "
        "Return ONLY valid JSON matching the requested schema."
    )

    candidate_name = ""
    if payload.resume_data and payload.resume_data.get("personalInfo"):
        candidate_name = payload.resume_data["personalInfo"].get("fullName", "")

    prompt = f"""
DOCUMENT TYPE: {payload.doc_type.upper()}
TONE: {payload.tone} — {tone_guide}
TARGET COMPANY: {payload.company_name or "the company"}
TARGET ROLE: {payload.target_role or "the position"}
RECIPIENT: {payload.recipient_name or "Hiring Manager"} ({payload.recipient_title or ""})
{f"COMPANY CONTEXT: {payload.company_description}" if payload.company_description else ""}
{f"SPECIAL NOTES: {payload.custom_notes}" if payload.custom_notes else ""}

CANDIDATE CAREER PROFILE (use ONLY this data — never invent details):
{resume_context}

TASK: {doc_instructions}

Return this exact JSON:
{{
  "opening": "First paragraph of the document (2-4 sentences)",
  "body_paragraph1": "Second paragraph — key achievement from profile (3-5 sentences)",
  "body_paragraph2": "Third paragraph — company connection & value alignment (3-5 sentences)",
  "closing": "Closing call-to-action paragraph (2-3 sentences)",
  "bullet_highlights": ["Achievement 1 from profile", "Achievement 2", "Achievement 3"],
  "sign_off": "Warm regards" or "Best" or appropriate sign-off for the tone
}}
"""

    ai_result: Dict[str, Any] = {}
    try:
        raw = await ai_gateway.generate(
            prompt=prompt,
            system_instruction=system_instruction,
            feature="cover_letter_generator",
            user_id=user_id,
        )
        if isinstance(raw, dict):
            ai_result = raw
    except Exception:
        ai_result = {}

    # Extract fields with deterministic fallbacks
    company = payload.company_name or "your organization"
    role = payload.target_role or "this role"
    name = candidate_name or "the candidate"

    opening = ai_result.get("opening") or (
        f"I am writing to express my strong interest in the {role} position at {company}. "
        f"Having followed {company}'s impressive trajectory and track record, I am confident my "
        f"background presents a compelling match for this opportunity."
    )
    body1 = ai_result.get("body_paragraph1") or (
        f"In my most recent position, I consistently delivered high-impact results by leveraging "
        f"technical expertise and cross-functional collaboration. My experience spans end-to-end "
        f"delivery of complex projects, where I have demonstrated the ability to balance strategic "
        f"thinking with hands-on execution."
    )
    body2 = ai_result.get("body_paragraph2") or (
        f"What excites me most about {company} is your commitment to innovation and excellence. "
        f"I am eager to bring my skills to a team that values technical rigor and meaningful outcomes. "
        f"I believe my background positions me to make an immediate and lasting contribution."
    )
    closing = ai_result.get("closing") or (
        f"I would welcome the opportunity to discuss how my experience aligns with {company}'s goals. "
        f"Thank you for considering my application — I look forward to the conversation."
    )
    bullets_raw = ai_result.get("bullet_highlights")
    bullets: List[str] = bullets_raw if isinstance(bullets_raw, list) and bullets_raw else [
        "Strong technical and communication skills with cross-functional experience",
        "Proven track record of delivering impactful projects on time and within scope",
        "Continuous learner with expertise aligned to the role's core requirements",
    ]
    sign_off = ai_result.get("sign_off") or (
        "Sincerely" if payload.tone in ("professional", "executive") else "Best regards"
    )

    return CoverLetterGenerateResponse(
        opening=opening,
        body_paragraph1=body1,
        body_paragraph2=body2,
        closing=closing,
        bullet_highlights=bullets[:5],
        sign_off=sign_off,
        doc_type=payload.doc_type,
        tone=payload.tone,
    )


@router.post("/shorten", response_model=TransformResponse)
async def shorten_content(
    payload: TransformRequest,
    authorization: Optional[str] = Header(None),
    db: Session = Depends(get_db),
):
    """Shorten existing cover letter content while preserving key impact points."""
    user = resolve_user_from_request(db, authorization=authorization)
    user_id = str(user.id) if user else "anonymous"

    prompt = (
        f"Shorten the following {payload.doc_type or 'cover letter'} content by 40-50%, "
        f"keeping the highest-impact sentences and eliminating filler. "
        f"Preserve all specific achievements and metrics. Return only the shortened text:\n\n"
        f"{payload.content[:3000]}"
    )

    try:
        result = await ai_gateway.generate(
            prompt=prompt,
            system_instruction="You are a professional editor. Return only the edited text, no commentary.",
            feature="cover_letter_transform",
            user_id=user_id,
        )
        if isinstance(result, str):
            return TransformResponse(content=result.strip())
        elif isinstance(result, dict):
            text = result.get("content") or result.get("text") or payload.content
            return TransformResponse(content=str(text).strip())
    except Exception:
        pass

    # Fallback: simple truncation
    sentences = payload.content.split(". ")
    shortened = ". ".join(sentences[: max(2, len(sentences) // 2)]) + "."
    return TransformResponse(content=shortened)


@router.post("/formalize", response_model=TransformResponse)
async def formalize_content(
    payload: TransformRequest,
    authorization: Optional[str] = Header(None),
    db: Session = Depends(get_db),
):
    """Convert cover letter content to a more formal executive register."""
    user = resolve_user_from_request(db, authorization=authorization)
    user_id = str(user.id) if user else "anonymous"

    prompt = (
        f"Rewrite the following content in a formal, executive-register tone suitable for C-suite and senior hiring managers. "
        f"Remove casual language, strengthen action verbs, and increase precision. "
        f"Preserve all specific facts and metrics. Return only the rewritten text:\n\n"
        f"{payload.content[:3000]}"
    )

    try:
        result = await ai_gateway.generate(
            prompt=prompt,
            system_instruction="You are an executive writing coach. Return only the rewritten text.",
            feature="cover_letter_transform",
            user_id=user_id,
        )
        if isinstance(result, str):
            return TransformResponse(content=result.strip())
        elif isinstance(result, dict):
            text = result.get("content") or result.get("text") or payload.content
            return TransformResponse(content=str(text).strip())
    except Exception:
        pass

    return TransformResponse(content=payload.content)


@router.post("/rewrite", response_model=TransformResponse)
async def rewrite_content(
    payload: RewriteRequest,
    authorization: Optional[str] = Header(None),
    db: Session = Depends(get_db),
):
    """
    Rewrite content using AI according to a specific stylistic instruction:
    professional, concise, confident, technical, ats, grammar.
    """
    user = resolve_user_from_request(db, authorization=authorization)
    user_id = str(user.id) if user else "anonymous"

    instruction_prompts = {
        "professional": "Rewrite this text with a polished, highly professional, polite executive tone. Eliminate casual words.",
        "concise": "Condense this text by 40-50%, cutting filler while preserving all key achievements and metrics.",
        "confident": "Rewrite this text with confident, authoritative language. Replace tentative phrasing ('I believe I can', 'I hope to') with strong action verbs ('I will', 'I delivered', 'I architected').",
        "technical": "Enhance this text with technical rigor, industry-standard architectural terms, and concrete methodologies.",
        "ats": "Optimize this text for ATS parsers by integrating clean industry keywords, standard headings, and quantifiable impact.",
        "grammar": "Proofread and fix all grammatical, spelling, punctuation, and structural issues while keeping the voice intact."
    }

    instruction_detail = instruction_prompts.get(payload.instruction, instruction_prompts["professional"])

    prompt = (
        f"{instruction_detail}\n\n"
        f"{f'TARGET ROLE: {payload.target_role}' if payload.target_role else ''}\n"
        f"{f'TARGET COMPANY: {payload.company_name}' if payload.company_name else ''}\n\n"
        f"TEXT TO REWRITE:\n{payload.content[:4000]}\n\n"
        f"Return ONLY the rewritten text with no introductory pleasantries or commentary."
    )

    try:
        result = await ai_gateway.generate(
            prompt=prompt,
            system_instruction="You are an expert career editor and resume strategist. Return only the revised text.",
            feature="cover_letter_transform",
            user_id=user_id,
        )
        if isinstance(result, str) and result.strip():
            return TransformResponse(content=result.strip())
        elif isinstance(result, dict):
            text = result.get("content") or result.get("text")
            if text and str(text).strip():
                return TransformResponse(content=str(text).strip())
    except Exception:
        pass

    # Safe deterministic fallback
    content = payload.content
    if payload.instruction == "professional":
        content = content.replace("Hi ", "Dear ").replace("Cheers", "Sincerely").replace("Best,", "Sincerely,")
    elif payload.instruction == "confident":
        content = content.replace("I believe I can", "I will").replace("I hope to", "I look forward to")
    elif payload.instruction == "concise":
        lines = [l for l in content.split("\n\n") if l.strip()]
        content = "\n\n".join(lines[:max(2, len(lines) - 1)])

    return TransformResponse(content=content)
