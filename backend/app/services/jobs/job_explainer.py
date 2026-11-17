"""
AI Job Explainer Service V3.0
Generates personalized answers to candidate questions about specific job postings
("Why is this job suitable for me?", "What should I learn?", "Am I qualified?")
using verified resume evidence, job requirements, and gap analysis.
"""

from typing import Dict, Any, Optional
from .models import NormalizedJob
from ..ai.gemini_client import gemini_client


class JobExplainerService:
    async def explain_job_fit(
        self,
        job: NormalizedJob,
        candidate_profile: Dict[str, Any],
        user_question: Optional[str] = None,
    ) -> Dict[str, Any]:
        """Provide detailed AI explanations for why a job fits and how to close gaps."""
        candidate_name = candidate_profile.get("candidate_name") or "Candidate"
        target_role = candidate_profile.get("target_role") or "Target Professional"
        degree_family = candidate_profile.get("degree_family") or "General"
        skills = candidate_profile.get("core_skills") or []
        skills_str = ", ".join(skills[:12]) if skills else "General professional competencies"

        question = user_question or "Why is this job suitable for me and what should I improve?"

        prompt = f"""You are the Hirevix AI Career & Job Intelligence Explainer.
Explain the exact fit and actionable advice for the candidate regarding this specific job posting.

Candidate Profile:
- Name: {candidate_name}
- Target Direction: {target_role}
- Degree/Background: {degree_family}
- Verified Core Skills: {skills_str}

Target Job Posting:
- Title: {job.title}
- Company: {job.company}
- Location: {job.location} ({job.workMode})
- Industry/Category: {job.industry} / {job.category}
- Required Skills: {', '.join(job.requiredSkills)}
- Description: {job.description[:1200]}

Candidate's Question:
"{question}"

CRITICAL MANDATES:
1. DEGREE ≠ CAREER: Do not assume the candidate is an engineer unless their skills explicitly indicate it.
2. Ground all claims in the candidate's actual skills and the job's actual requirements.
3. Be encouraging yet realistic with concrete actionable next steps.

Return ONLY this JSON:
{{
  "answer": "3-paragraph clear, inspiring, and evidence-grounded explanation answering the candidate's question.",
  "strengths_for_role": ["3 specific reasons why candidate's background aligns with this role"],
  "critical_skill_gaps": ["2-3 specific skills or tools candidate should prioritize learning for this role"],
  "interview_focus_topics": ["2-3 topics likely to come up during interviews for this role"],
  "estimated_time_to_ready": "Immediate (Ready to Apply) | 2 - 4 Weeks | 1 - 2 Months"
}}
"""

        try:
            if gemini_client.api_key:
                result = await gemini_client.generate_json(prompt, system_prompt="You are an expert AI Career Match Explainer.")
                if result and isinstance(result, dict) and "answer" in result:
                    return result
        except Exception as e:
            print(f"[JobExplainer] Gemini API error: {e}")

        # Deterministic fallback
        matched = [s for s in skills if s.lower() in f"{job.title} {job.description}".lower()]
        missing = [s for s in job.requiredSkills if s.lower() not in [k.lower() for k in skills]]
        if not missing:
            missing = ["Domain Standards Optimization", "Advanced Tooling"]

        return {
            "answer": (
                f"Based on your profile as a {target_role} with strengths in {', '.join(skills[:3]) if skills else 'your field'}, "
                f"this {job.title} position at {job.company} offers strong alignment. "
                f"Your background in {degree_family} provides the foundational methodology required. "
                f"To maximize your callback rate, consider closing the gap in {', '.join(missing[:2])}."
            ),
            "strengths_for_role": [
                f"Direct skill overlap in {', '.join(matched[:2]) if matched else 'core domain practices'}",
                f"Educational foundation aligned with {job.industry}",
                f"Experience matches {job.experienceLevel} responsibilities"
            ],
            "critical_skill_gaps": missing[:3],
            "interview_focus_topics": [
                f"Practical scenarios in {job.title} execution",
                "STAR behavioral examples from past projects",
                f"Domain tools: {', '.join(job.requiredSkills[:2]) if job.requiredSkills else 'core methodologies'}"
            ],
            "estimated_time_to_ready": "Immediate (Ready to Apply)" if len(missing) <= 1 else "2 - 4 Weeks"
        }


job_explainer = JobExplainerService()
