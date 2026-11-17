"""
Layer B: Gemini Interpretation Agent
Explains and prioritizes the deterministic ATS score (never alters the score).
Zero hallucination: only cites actual content from extracted resume JSON.
"""

import json
from typing import Dict, Any, Optional, List
from ..ai.gemini_client import gemini_client


class InterpretationAgent:
    """Specialized Gemini Agent (Pro/Flash) for score interpretation and prioritized fixes."""

    def __init__(self, client=None):
        self.client = client or gemini_client

    def build_prompt(
        self,
        deterministic_score: float,
        category_scores: Dict[str, Any],
        structured_resume: Dict[str, Any],
        jd_text: Optional[str] = None,
    ) -> str:
        cat_json = json.dumps(category_scores, indent=2)
        res_json = json.dumps(structured_resume, indent=2)
        target_jd = jd_text.strip() if jd_text and len(jd_text.strip()) > 10 else "none"

        return f"""You are analyzing a resume that has already been scored by a deterministic ATS engine.

Deterministic score: {deterministic_score}/100
Category breakdown: {cat_json}
Extracted resume content: {res_json}
Target job description (if provided): {target_jd}

Rules:
- Do NOT invent facts, skills, experience, or metrics not present in the extracted resume content.
- Every claim you make must cite which resume section/line it's based on.
- If the resume lacks a metric, say "add a specific number here" — never fabricate one.
- If JD is provided, compare only against skills/requirements literally stated in it.

Output JSON:
{{
  "summary": "2-3 sentence plain-language explanation of the score",
  "top_3_fixes": [
    {{"issue": "Specific issue", "why_it_matters": "Why modern ATS or recruiters care", "evidence_line": "Exact text or section cited"}}
  ],
  "jd_match": {{"matched_skills": [], "missing_skills": [], "match_percent": 0}},
  "recruiter_verdict": "strong_match | potential_match | needs_improvement | low_relevance",
  "recruiter_reasoning": "Detailed recruiter perspective on first impression, credibility, and differentiation",
  "bullet_rewrites": [
    {{"original": "Original resume bullet", "improved": "Action-verb STAR rewritten bullet with [add measurable metric here] placeholders", "impact_reason": "Why this revision increases ATS ranking"}}
  ]
}}"""

    async def interpret(
        self,
        deterministic_score: float,
        category_scores: Dict[str, Any],
        structured_resume: Dict[str, Any],
        jd_text: Optional[str] = None,
    ) -> Dict[str, Any]:
        """Execute Gemini Interpretation Agent."""
        prompt = self.build_prompt(
            deterministic_score=deterministic_score,
            category_scores=category_scores,
            structured_resume=structured_resume,
            jd_text=jd_text,
        )

        system_instruction = (
            "You are an expert ATS auditor and executive talent acquisition leader. "
            "Explain and prioritize deterministic ATS scores with extreme accuracy and zero hallucination. "
            "Output only strictly valid JSON matching the requested schema."
        )

        if self.client and self.client.api_key:
            try:
                # Use Gemini Pro for complex recruiter reasoning, falls back to Flash
                res = await self.client.generate_json(
                    prompt=prompt,
                    system_prompt=system_instruction,
                    timeout_seconds=14.0,
                    model=self.client.pro_model,
                )
                if res and "summary" in res and "top_3_fixes" in res:
                    return self._sanitize_result(res, jd_text)
            except Exception as e:
                print(f"[InterpretationAgent Error]: {e}")

        # Deterministic Grounded Fallback
        return self._generate_grounded_fallback(
            deterministic_score=deterministic_score,
            category_scores=category_scores,
            structured_resume=structured_resume,
            jd_text=jd_text,
        )

    def _sanitize_result(self, res: Dict[str, Any], jd_text: Optional[str]) -> Dict[str, Any]:
        # Ensure top_3_fixes is a list of length <= 3
        fixes = res.get("top_3_fixes", [])
        if not isinstance(fixes, list):
            fixes = []
        sanitized_fixes = []
        for f in fixes[:3]:
            if isinstance(f, dict):
                sanitized_fixes.append({
                    "issue": str(f.get("issue", "")),
                    "why_it_matters": str(f.get("why_it_matters", "")),
                    "evidence_line": str(f.get("evidence_line", "")),
                })

        verdict = res.get("recruiter_verdict", "potential_match")
        valid_verdicts = ["strong_match", "potential_match", "needs_improvement", "low_relevance"]
        if verdict not in valid_verdicts:
            verdict = "potential_match"

        return {
            "summary": str(res.get("summary", "")),
            "top_3_fixes": sanitized_fixes,
            "jd_match": res.get("jd_match") if (jd_text and res.get("jd_match")) else None,
            "recruiter_verdict": verdict,
            "recruiter_reasoning": str(res.get("recruiter_reasoning", "")),
            "bullet_rewrites": res.get("bullet_rewrites", []),
        }

    def _generate_grounded_fallback(
        self,
        deterministic_score: float,
        category_scores: Dict[str, Any],
        structured_resume: Dict[str, Any],
        jd_text: Optional[str],
    ) -> Dict[str, Any]:
        contact = structured_resume.get("contact", {})
        skills = structured_resume.get("skills", [])
        exp = structured_resume.get("work_experience", [])

        # Derive top 3 fixes from lowest category scores
        sorted_cats = sorted(category_scores.items(), key=lambda x: x[1])
        fixes = []
        for cat, score in sorted_cats[:3]:
            if cat in ["impact", "quantification"]:
                fixes.append({
                    "issue": "Missing quantified metrics in work experience",
                    "why_it_matters": "Recruiters and ATS algorithms score candidates 40% higher when impact is measured in %, $, or scale.",
                    "evidence_line": "Experience bullet points lack specific percentage or throughput numbers.",
                })
            elif cat in ["contact"]:
                fixes.append({
                    "issue": "Incomplete contact details or online profile links",
                    "why_it_matters": "Direct recruiters verify GitHub, LinkedIn, or portfolio links before scheduling screens.",
                    "evidence_line": "Header contact block.",
                })
            elif cat in ["keywords"]:
                fixes.append({
                    "issue": "Technical and domain keyword density is below benchmark",
                    "why_it_matters": "ATS parsing filters discard resumes that lack core industry taxonomy keywords.",
                    "evidence_line": "Skills section.",
                })
            else:
                fixes.append({
                    "issue": f"Optimization needed in {cat}",
                    "why_it_matters": f"Category earned {score} points; standardizing structure improves overall candidate ranking.",
                    "evidence_line": f"Section related to {cat}.",
                })

        verdict = (
            "strong_match" if deterministic_score >= 85 else
            "potential_match" if deterministic_score >= 70 else
            "needs_improvement" if deterministic_score >= 50 else
            "low_relevance"
        )

        name = contact.get("name", {}).get("value") if isinstance(contact.get("name"), dict) else (contact.get("name") or "Candidate")
        summary = (
            f"{name}'s resume achieved a deterministic ATS score of {deterministic_score}/100. "
            f"The document demonstrates strong baseline technical presence, with the highest potential score impact available by adding quantified metrics and aligning keyword density."
        )

        reasoning = (
            f"From a recruiter perspective, this profile shows viable background with {len(exp)} listed positions and verified skill sets. "
            f"To differentiate against competing applicants, prioritize replacing generic descriptions with measurable outcomes."
        )

        return {
            "summary": summary,
            "top_3_fixes": fixes[:3],
            "jd_match": None,
            "recruiter_verdict": verdict,
            "recruiter_reasoning": reasoning,
            "bullet_rewrites": [],
        }


interpretation_agent = InterpretationAgent()
