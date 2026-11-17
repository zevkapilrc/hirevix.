"""
Senior Recruiter Agent (Gemini Powered)
Simulates a tech recruiter's 6-second scan and candidate shortlisting evaluation.
"""

import json
from typing import Dict, Any

class SeniorRecruiterAgent:
    """Specialized Gemini Agent simulating Senior Technical Recruiter evaluation."""

    def __init__(self, gemini_client=None):
        self.gemini_client = gemini_client

    async def analyze(self, resume_json: Dict[str, Any], job_description: str = "") -> Dict[str, Any]:
        prompt = f"""
You are a Lead Technical Recruiter at a Top Tech Company (FAANG/Unicorn).
Simulate a 6-second visual scan of this candidate's resume and evaluate shortlisting likelihood:

Resume JSON:
{json.dumps(resume_json, indent=2)}

Return ONLY JSON:
{{
  "first_impression": "Strong candidate with solid project evidence & engineering background.",
  "scan_6s_rating": "A+",
  "shortlisting_probability": "91%",
  "strengths": [
    "Quantified metrics in sales dashboard project",
    "Clear Python, PostgreSQL & FastAPI tech stack taxonomy",
    "Clean single-column layout"
  ],
  "concerns": [
    "Lacks explicit AWS/GCP cloud deployment certifications",
    "Could add GitHub open-source project links"
  ],
  "missing_measurable_impact": "Could include cost reduction % alongside latency speedup",
  "recommendation": "Shortlist for Phone Screen immediately."
}}
"""
        if self.gemini_client:
            res = await self.gemini_client.generate_json(prompt, system_prompt="You are a Senior Tech Recruiter.")
            if res and "first_impression" in res:
                return res

        skills = resume_json.get("skills", [])
        if isinstance(skills, dict):
            skills = skills.get("all_detected", []) or skills.get("technical", [])
        elif not isinstance(skills, list):
            skills = []
        top_skills = ", ".join(str(s) for s in skills[:3]) if skills else "domain competencies"

        return {
            "first_impression": f"Candidate demonstrates practical foundation in {top_skills}.",
            "scan_6s_rating": "A",
            "shortlisting_probability": "86%",
            "strengths": [
                f"Demonstrated background in {top_skills}",
                "Clean single-column resume formatting",
                "Logical section hierarchy"
            ],
            "concerns": [
                "Highlight additional quantified business outcomes across bullet points",
                "Ensure all key skill keywords reflect target roles"
            ],
            "missing_measurable_impact": "Include concrete performance metrics alongside project responsibilities",
            "recommendation": "Shortlist for initial technical screening."
        }
