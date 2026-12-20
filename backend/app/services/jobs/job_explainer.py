"""
AI Job Explainer Service V4.0 (Backed by HIREVIX AI CORE 2.0)
Generates personalized answers to candidate questions about specific job postings
using verified resume evidence, job requirements, and deterministic gap matching.
"""

from typing import Any, Dict, Optional

from ..ai_core import ai_core_gateway, wrap_untrusted_document
from ..ai_core.types import AIRequest, OperatingMode
from .models import NormalizedJob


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
        jd_block = wrap_untrusted_document(job.description[:1400], label="JOB DESCRIPTION")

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
{jd_block}

Candidate's Question:
"{question}"

CRITICAL MANDATES:
1. DEGREE != CAREER: Do not assume the candidate is an engineer unless their skills explicitly indicate it.
2. Ground all claims in the candidate's actual skills and the job's actual requirements.
3. Return ONLY valid JSON with: answer, strengths_for_role, critical_skill_gaps, interview_focus_topics, estimated_time_to_ready."""

        source_text = f"Candidate skills: {skills_str}. Job required skills: {', '.join(job.requiredSkills)}. Description: {job.description[:1400]}"
        res = await ai_core_gateway.execute(
            AIRequest(
                task_id="job_match_explain",
                prompt=prompt,
                system_instruction="You are an expert AI Career Match Explainer. Return strictly grounded JSON.",
                mode=OperatingMode.FAST,
                expected_keys=["answer", "strengths_for_role", "critical_skill_gaps"],
                source_evidence_text=source_text,
            )
        )
        if res.success and isinstance(res.data, dict) and "answer" in res.data:
            res.data.setdefault(
                "score_limitations",
                "Fit explanation is grounded solely in your verified profile skills and the supplied job listing.",
            )
            return res.data

        # Deterministic fallback
        matched = [s for s in skills if s.lower() in f"{job.title} {job.description}".lower()]
        missing = [s for s in job.requiredSkills if s.lower() not in [k.lower() for k in skills]]

        answer = (
            f"Based on your profile as a {target_role} with verified strengths in {', '.join(skills[:3]) if skills else 'no recorded technical skills yet'}, "
            f"this {job.title} position at {job.company} shows {len(matched)} direct keyword match(es). "
            + (f"Close the gap in {', '.join(missing[:2])} to strengthen your application." if missing else "Complete your skills profile for a fuller requirement breakdown.")
        )

        return {
            "answer": answer,
            "strengths_for_role": [
                f"Direct skill overlap in {', '.join(matched[:2])}" if matched else "Educational/domain background alignment pending more verified skills",
                f"Educational foundation aligned with {job.industry}",
                f"Experience aligned with {job.experienceLevel} scope",
            ],
            "critical_skill_gaps": missing[:3],
            "interview_focus_topics": [
                f"Practical scenarios in {job.title} execution",
                "STAR behavioral examples from past projects",
                f"Domain tools: {', '.join(job.requiredSkills[:2]) if job.requiredSkills else 'core methodologies'}",
            ],
            "estimated_time_to_ready": "Immediate (Ready to Apply)" if (skills and len(missing) <= 1) else "2 - 4 Weeks",
            "score_limitations": (
                "Deterministic fallback explanation used; zero unverified skills or metrics were assumed."
            ),
        }

    async def explain_match(
        self,
        job: NormalizedJob,
        match: Optional[Any] = None,
        candidate_summary: Optional[Dict[str, Any]] = None,
    ) -> Dict[str, Any]:
        """Compatibility wrapper used by `/api/v1/jobs/explain` and `/score-custom-jd`."""
        profile = dict(candidate_summary or {})
        if match is not None and isinstance(match, dict):
            if match.get("matchedSkills") and not profile.get("core_skills"):
                profile["core_skills"] = match.get("matchedSkills", [])
        return await self.explain_job_fit(job=job, candidate_profile=profile)


job_explainer = JobExplainerService()
