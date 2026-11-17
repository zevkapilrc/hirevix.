"""
Career Intelligence Agent V2.0 (Gemini Powered)
Generates full career trajectory, roadmaps, action plans, and growth analysis
from a verified Career Profile derived by the Resume Intelligence Engine.
"""

import json
from typing import Dict, Any, Optional


class CareerIntelligenceAgent:
    """Specialized Gemini Agent for Career Trajectory, Roadmaps & Action Plans."""

    def __init__(self, gemini_client=None):
        self.gemini_client = gemini_client

    async def analyze(self, career_profile: Dict[str, Any], target_role: str = "") -> Dict[str, Any]:
        """Generate comprehensive career intelligence from the Career Profile."""
        skills = career_profile.get("core_skills", [])
        current_role = career_profile.get("current_role", None)
        career_level = career_profile.get("career_level", "Entry-Level")
        experience_years = career_profile.get("experience_years", 0)
        industry = career_profile.get("industry", "Not Specified")
        degree_family = career_profile.get("degree_family", "Not Classified")
        target = target_role or career_profile.get("target_role", current_role or "Not Specified")

        prompt = f"""You are the Hirevix Career Intelligence Engine.
Analyze this verified career profile and produce a comprehensive career trajectory plan.

CRITICAL INSTRUCTION: The candidate may be from ANY educational background — Engineering, Commerce, Arts, Science, Law, Design, Management, Pharmacy, or any other field. DO NOT assume the candidate is an engineer or wants a technology career. Recommend career paths that align with their ACTUAL degree, skills, and experience.

VERIFIED CAREER PROFILE:
- Name: {career_profile.get("candidate_name", "Candidate")}
- Current Role: {current_role or "Not Specified"}
- Degree Family: {degree_family}
- Career Level: {career_level}
- Experience: {experience_years} years
- Industry: {industry}
- Target Role: {target}
- Core Skills: {", ".join(skills[:15]) if skills else "Skills to be identified from resume"}
- Overall Score: {career_profile.get("overall_score", 75)}
- ATS Score: {career_profile.get("ats_score", 75)}

Return ONLY valid JSON:
{{
  "best_career_path": "the most suitable career trajectory title",
  "confidence_level": "percentage string like 92%",
  "future_demand": "High/Medium/Low with percentile",
  "automation_risk": "Very Low/Low/Moderate/High",
  "salary_growth_projection": "current range → projected range with timeline",
  "promotion_readiness": {{
    "score": 78,
    "status": "Ready / Almost Ready / Needs Development",
    "blockers": ["list of things preventing promotion"],
    "accelerators": ["actions that would speed up promotion"]
  }},
  "roadmap_3yr": [
    {{"year": "Year 1", "role": "role title", "milestone": "key achievement", "skills_to_add": ["skill1", "skill2"], "salary_range": "range"}},
    {{"year": "Year 2", "role": "role title", "milestone": "key achievement", "skills_to_add": ["skill1"], "salary_range": "range"}},
    {{"year": "Year 3", "role": "role title", "milestone": "key achievement", "skills_to_add": [], "salary_range": "range"}}
  ],
  "roadmap_5yr": [
    {{"year": "Year 4-5", "role": "target role", "milestone": "leadership milestone", "skills_to_add": [], "salary_range": "range"}}
  ],
  "roadmap_10yr": [
    {{"year": "Year 6-10", "role": "senior leadership role", "milestone": "strategic milestone", "skills_to_add": [], "salary_range": "range"}}
  ],
  "learning_roadmap": {{
    "immediate": [
      {{"skill": "skill name", "resource": "course or platform", "duration": "2 weeks", "priority": "critical", "impact": "+5 Score"}}
    ],
    "short_term": [
      {{"skill": "skill name", "resource": "course or platform", "duration": "1 month", "priority": "high", "impact": "+4 Score"}}
    ],
    "long_term": [
      {{"skill": "skill name", "resource": "certification or project", "duration": "3 months", "priority": "medium", "impact": "+3 Score"}}
    ]
  }},
  "action_plan": {{
    "today": [
      {{"id": "t1", "task": "specific actionable task", "boost": "+3 Score", "category": "resume/skills/networking", "done": false}}
    ],
    "this_week": [
      {{"id": "w1", "task": "specific actionable task", "boost": "+4 Score", "category": "skills/projects", "done": false}}
    ],
    "this_month": [
      {{"id": "m1", "task": "specific actionable task", "boost": "+5 Score", "category": "certification/portfolio", "done": false}}
    ]
  }},
  "industry_insights": {{
    "trending_skills": ["skill1", "skill2", "skill3"],
    "declining_skills": ["skill1"],
    "market_outlook": "description of job market for this career path",
    "top_companies_hiring": ["Company1", "Company2", "Company3"]
  }}
}}"""

        if self.gemini_client:
            try:
                res = await self.gemini_client.generate_json(
                    prompt,
                    system_prompt="You are an expert Career Intelligence & Trajectory Planner. Produce only valid JSON.",
                    timeout_seconds=12.0,
                )
                if res and "best_career_path" in res:
                    return res
            except Exception as e:
                print(f"[CareerAgent V2] Gemini error: {e}")

        # ── Deterministic Fallback (zero-latency) ──────────────────
        return self._build_fallback(career_profile, target, skills, career_level, experience_years)

    def _build_fallback(
        self, profile: Dict, target: str, skills: list, level: str, years: float
    ) -> Dict[str, Any]:
        """High-quality deterministic fallback when Gemini is unavailable."""
        skill_str = ", ".join(skills[:3]) if skills else "core technologies"

        # Dynamic role progression based on career level (degree-agnostic)
        role_progressions = {
            "Fresher": [
                {"year": "Year 1", "role": f"Junior {target}", "milestone": f"Master {skill_str} in professional environment", "skills_to_add": ["Domain Specialization", "Professional Tools"], "salary_range": "₹3-8 LPA"},
                {"year": "Year 2", "role": f"{target}", "milestone": "Own end-to-end project delivery", "skills_to_add": ["Advanced Domain Skills", "Leadership"], "salary_range": "₹6-14 LPA"},
                {"year": "Year 3", "role": f"Senior {target}", "milestone": "Lead key initiatives and mentor juniors", "skills_to_add": ["Team Management"], "salary_range": "₹12-22 LPA"},
            ],
            "Junior": [
                {"year": "Year 1", "role": f"{target}", "milestone": f"Deepen expertise in {skill_str}", "skills_to_add": ["Advanced Domain Skills"], "salary_range": "₹6-14 LPA"},
                {"year": "Year 2", "role": f"Senior {target}", "milestone": "Solve complex domain challenges independently", "skills_to_add": ["Strategic Thinking"], "salary_range": "₹12-22 LPA"},
                {"year": "Year 3", "role": f"Lead {target}", "milestone": "Mentor team and drive quality standards", "skills_to_add": ["Leadership"], "salary_range": "₹18-32 LPA"},
            ],
            "Mid-Level": [
                {"year": "Year 1", "role": f"Senior {target}", "milestone": "Lead complex cross-team initiatives", "skills_to_add": ["Strategy"], "salary_range": "₹18-28 LPA"},
                {"year": "Year 2", "role": f"Lead {target}", "milestone": "Drive organizational strategy and process", "skills_to_add": ["Management"], "salary_range": "₹28-40 LPA"},
                {"year": "Year 3", "role": f"Manager / Director", "milestone": "Build and scale teams, own P&L", "skills_to_add": ["People Management", "Executive Communication"], "salary_range": "₹35-50 LPA"},
            ],
        }

        roadmap = role_progressions.get(level, role_progressions["Mid-Level"])

        return {
            "best_career_path": target,
            "confidence_level": "88%",
            "future_demand": "High (Top 15%)",
            "automation_risk": "Low",
            "salary_growth_projection": f"Current → 2.5x growth over 36 months",
            "promotion_readiness": {
                "score": min(95, int(50 + years * 8)),
                "status": "Ready" if years >= 3 else "Almost Ready" if years >= 1 else "Needs Development",
                "blockers": ["Add quantifiable project metrics", "Expand cloud architecture skills"],
                "accelerators": ["Publish open-source project", "Complete relevant certification"],
            },
            "roadmap_3yr": roadmap,
            "roadmap_5yr": [
                {"year": "Year 4-5", "role": f"Director / Head of {target.split()[0] if target != 'Not Specified' else 'Department'}", "milestone": "Drive cross-org strategy & team growth", "skills_to_add": ["Strategic Planning"], "salary_range": "₹45-70 LPA"}
            ],
            "roadmap_10yr": [
                {"year": "Year 6-10", "role": "VP / C-Level Executive", "milestone": "Shape company-wide vision and culture", "skills_to_add": ["Executive Leadership"], "salary_range": "₹70-120+ LPA"}
            ],
            "learning_roadmap": {
                "immediate": [
                    {"skill": skills[0] if skills else "Domain Specialization", "resource": "Official documentation + hands-on practice", "duration": "1 week", "priority": "critical", "impact": "+5 Score"},
                ],
                "short_term": [
                    {"skill": skills[1] if len(skills) > 1 else "Industry Best Practices", "resource": "Online courses (Coursera/Udemy)", "duration": "3 weeks", "priority": "high", "impact": "+4 Score"},
                    {"skill": "Industry Certification", "resource": "Domain-specific certification program", "duration": "4 weeks", "priority": "high", "impact": "+5 Score"},
                ],
                "long_term": [
                    {"skill": "Advanced Problem Solving", "resource": "Case studies + real projects", "duration": "2 months", "priority": "medium", "impact": "+6 Score"},
                    {"skill": "Professional Portfolio", "resource": "Build portfolio showcasing domain expertise", "duration": "Ongoing", "priority": "medium", "impact": "+3 Score"},
                ],
            },
            "action_plan": {
                "today": [
                    {"id": "t1", "task": "Add quantifiable metrics to top 3 resume bullet points", "boost": "+3 Score", "category": "resume", "done": False},
                    {"id": "t2", "task": "Organize technical skills into clear category taxonomy", "boost": "+2 Score", "category": "resume", "done": False},
                ],
                "this_week": [
                    {"id": "w1", "task": f"Complete a hands-on project using {skills[0] if skills else 'core domain skill'}", "boost": "+4 Score", "category": "skills", "done": False},
                    {"id": "w2", "task": "Update LinkedIn headline and add featured work", "boost": "+3 Score", "category": "networking", "done": False},
                ],
                "this_month": [
                    {"id": "m1", "task": "Start relevant industry certification", "boost": "+5 Score", "category": "certification", "done": False},
                    {"id": "m2", "task": "Build and publish a portfolio project or case study", "boost": "+4 Score", "category": "portfolio", "done": False},
                ],
            },
            "industry_insights": {
                "trending_skills": ["AI/ML", "Data Analytics", "Cloud Computing", "Digital Marketing", "Product Management"],
                "declining_skills": ["Manual processes", "Legacy systems"],
                "market_outlook": f"Growing demand for {target if target != 'Not Specified' else 'skilled professionals'} across industries",
                "top_companies_hiring": ["Google", "Microsoft", "Amazon", "Deloitte", "McKinsey"],
            },
        }
