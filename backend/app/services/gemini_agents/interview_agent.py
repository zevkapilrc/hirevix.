"""
Interview Intelligence Agent V6.0 (Gemini Powered & Universal Domain Fallback)
Generates domain-tailored, resume-specific interview questions across 8 categories,
mock interview sessions with AI evaluation, and readiness scoring.
Adapts question content strictly to candidate's domain (Healthcare, Agriculture, Law,
Commerce, Core Engineering, Technology, Design, Education, etc.).
"""

import json
from typing import Dict, Any, List, Optional


class InterviewGeneratorAgent:
    """Specialized Gemini Agent for Interview Question Generation, Mock Sessions & Readiness Analysis."""

    def __init__(self, gemini_client=None):
        self.gemini_client = gemini_client

    async def generate_questions(self, career_profile: Dict[str, Any], target_company: str = "", difficulty: str = "medium") -> Dict[str, Any]:
        """Generate comprehensive interview questions tailored to the Career Profile."""
        skills = career_profile.get("core_skills", [])
        current_role = career_profile.get("current_role", None)
        career_level = career_profile.get("career_level", "Entry-Level")
        target_role = career_profile.get("target_role", current_role or "Professional")
        experience_years = career_profile.get("experience_years", 0)
        candidate_name = career_profile.get("candidate_name", "Candidate")
        degree_family = career_profile.get("degree_family", "Not Classified")

        prompt = f"""You are the Hirevix Interview Intelligence Engine.
Generate comprehensive, resume-specific interview questions for this candidate.

CRITICAL INSTRUCTION: The candidate may be from ANY educational background — Agriculture, Healthcare & Nursing, Law, Commerce, Engineering, Arts, Science, Design, Education, or Management. Generate interview questions that match their ACTUAL career domain and target role. Do NOT generate coding or software architecture questions for non-tech candidates.
- For Nursing/Healthcare: Generate clinical protocols, patient triage, ICU emergency care, and medication safety questions.
- For Agriculture: Generate soil testing, crop disease diagnosis, IPM, and farm yield optimization questions.
- For Law: Generate case analysis, statutory interpretation, contract clause negotiation, and compliance questions.
- For Commerce/Finance: Generate GST reconciliation, financial modeling, balance sheet finalization, and audit questions.
- For Technology: Generate system design, API contracts, algorithms, and cloud questions.

CANDIDATE PROFILE:
- Name: {candidate_name}
- Current Role: {current_role or "Not Specified"}
- Degree Family: {degree_family}
- Target Role: {target_role}
- Career Level: {career_level}
- Experience: {experience_years} years
- Core Skills: {", ".join(skills[:12]) if skills else "General professional skills"}
- Target Company: {target_company or "Top Company"}
- Difficulty: {difficulty}

Return ONLY valid JSON:
{{
  "readiness_scores": {{
    "Technical": 85,
    "Behavioral": 80,
    "Communication": 82,
    "Leadership": 75,
    "Problem Solving": 88,
    "Domain Knowledge": 83,
    "Cultural Fit": 78,
    "Confidence": 81
  }},
  "overall_readiness": "Strong / Moderate / Needs Preparation",
  "categories": {{
    "hr": [
      {{"question": "specific HR question", "difficulty": "easy/medium/hard", "tip": "answer strategy", "time_limit": "2 min", "ideal_keywords": ["keyword1", "keyword2"]}}
    ],
    "technical": [
      {{"question": "domain-specific technical/clinical/legal question about their skills", "difficulty": "medium", "tip": "approach strategy", "time_limit": "5 min", "ideal_keywords": ["keyword1"]}}
    ],
    "behavioral": [
      {{"question": "STAR behavioral question", "difficulty": "medium", "tip": "use STAR method", "time_limit": "3 min", "ideal_keywords": ["keyword1"]}}
    ],
    "star": [
      {{"question": "situation-task-action-result question", "difficulty": "medium", "tip": "structure answer", "time_limit": "4 min", "ideal_keywords": ["keyword1"]}}
    ],
    "project": [
      {{"question": "question about their specific projects or case studies", "difficulty": "medium", "tip": "highlight impact", "time_limit": "3 min", "ideal_keywords": ["keyword1"]}}
    ],
    "resume_specific": [
      {{"question": "question about a specific resume claim", "difficulty": "medium", "tip": "be specific with evidence", "time_limit": "2 min", "ideal_keywords": ["keyword1"]}}
    ],
    "coding": [
      {{"question": "domain-specific practical problem/scenario (coding for tech, case brief for law, clinical simulation for health, crop plan for agri)", "difficulty": "hard", "tip": "think aloud", "time_limit": "15 min", "ideal_keywords": ["keyword1"]}}
    ],
    "leadership": [
      {{"question": "leadership/team coordination question", "difficulty": "medium", "tip": "demonstrate impact", "time_limit": "3 min", "ideal_keywords": ["keyword1"]}}
    ]
  }},
  "company_specific": {{
    "company": "{target_company or "Top Company"}",
    "culture_notes": "brief notes about organizational culture",
    "interview_format": "typical interview format description",
    "preparation_tips": ["tip1", "tip2", "tip3"]
  }}
}}"""

        if self.gemini_client:
            try:
                res = await self.gemini_client.generate_json(
                    prompt,
                    system_prompt="You are an expert Interview Coach. Generate resume-specific questions. Return only valid JSON.",
                    timeout_seconds=12.0,
                )
                if res and "readiness_scores" in res:
                    return res
            except Exception as e:
                print(f"[InterviewAgent V6] Gemini error: {e}")

        # ── Universal Deterministic Fallback ────────────────────────
        return self._build_fallback(career_profile, target_company, difficulty)

    def _build_fallback(self, profile: Dict, company: str, difficulty: str) -> Dict[str, Any]:
        """Generate high-quality deterministic interview questions tailored by domain."""
        skills = profile.get("core_skills", [])
        target_role = profile.get("target_role", profile.get("current_role", "Professional"))
        level = profile.get("career_level", "Entry-Level")
        years = profile.get("experience_years", 0)
        degree_family = profile.get("degree_family", "Not Classified")

        is_tech = degree_family in ["Engineering", "Computer Applications"] or any(
            s.lower() in ["python", "java", "javascript", "react", "node.js", "sql", "c++"]
            for s in skills[:5]
        )
        is_agri = "agri" in degree_family.lower() or any("crop" in s.lower() or "soil" in s.lower() or "agronomy" in s.lower() for s in skills[:5])
        is_health = "health" in degree_family.lower() or "nurs" in degree_family.lower() or any("patient" in s.lower() or "clinical" in s.lower() or "nursing" in s.lower() for s in skills[:5])
        is_law = "law" in degree_family.lower() or any("legal" in s.lower() or "contract" in s.lower() or "court" in s.lower() for s in skills[:5])
        is_comm = "commerce" in degree_family.lower() or any("tax" in s.lower() or "audit" in s.lower() or "accounting" in s.lower() or "gst" in s.lower() for s in skills[:5])

        if is_agri:
            domain_q = [
                {"question": "How do you approach diagnosing nutrient deficiencies versus pest damage during a field crop inspection?", "difficulty": "medium", "tip": "Contrast visual leaf symptoms and soil test correlations", "time_limit": "4 min", "ideal_keywords": ["soil testing", "chlorosis", "npk", "ipm"]},
                {"question": f"Walk me through how you design an Integrated Pest Management (IPM) regimen using {skills[0] if skills else 'agronomic principles'}.", "difficulty": "hard", "tip": "Combine biological, cultural, and chemical controls", "time_limit": "5 min", "ideal_keywords": ["ipm", "pest threshold", "biological control", "crop protection"]},
                {"question": "How do you leverage GIS or NDVI vegetation indices for precision irrigation and fertilizer scheduling?", "difficulty": "medium", "tip": "Explain canopy density interpretation and variable rate application", "time_limit": "3 min", "ideal_keywords": ["gis", "ndvi", "precision agriculture", "soil moisture"]},
            ]
            practical_q = [
                {"question": "A farmer reports sudden yellowing and root rot across 20 acres of high-value crops. What diagnostic protocol do you follow from soil sample to treatment?", "difficulty": "hard", "tip": "Structure your response: Inspection → Soil/Tissue Sampling → Lab Analysis → Corrective Plan", "time_limit": "10 min", "ideal_keywords": ["soil sampling", "pathogen identification", "fungicide", "drainage", "yield impact"]},
            ]
            leadership_q = [
                {"question": "How do you communicate modern agricultural practices to rural farming communities resistant to change?", "difficulty": "medium", "tip": "Focus on demonstration plots and economic ROI", "time_limit": "3 min", "ideal_keywords": ["farmer outreach", "demonstration", "trust building", "roi"]},
                {"question": "How do you coordinate with field technicians and input dealers during seasonal peak harvesting?", "difficulty": "medium", "tip": "Emphasize logistical planning and supply timeliness", "time_limit": "3 min", "ideal_keywords": ["supply chain", "scheduling", "coordination", "quality"]},
            ]
        elif is_health:
            domain_q = [
                {"question": "Walk me through your systematic protocol for assessing a deteriorating patient showing unstable vital signs.", "difficulty": "hard", "tip": "Follow ABCDE (Airway, Breathing, Circulation, Disability, Exposure) guidelines", "time_limit": "4 min", "ideal_keywords": ["abcde", "vital signs", "escalation", "emergency response"]},
                {"question": f"How do you ensure zero-error medication administration when handling high-risk drugs with {skills[0] if skills else 'clinical standards'}?", "difficulty": "medium", "tip": "Detail the 5/7 Rights of Medication Administration and dual verification", "time_limit": "3 min", "ideal_keywords": ["5 rights", "patient verification", "dosage calculation", "documentation"]},
                {"question": "What infection control protocols do you enforce to prevent hospital-acquired infections (HAIs)?", "difficulty": "medium", "tip": "Detail sterile techniques, hand hygiene, and isolation workflows", "time_limit": "3 min", "ideal_keywords": ["sterile technique", "hand hygiene", "isolation", "nabh standards"]},
            ]
            practical_q = [
                {"question": "During a shift change in the critical care unit, two patients simultaneously trigger telemetry alarms. How do you triage and manage care safely?", "difficulty": "hard", "tip": "Demonstrate rapid prioritization, delegation, and structured SBAR communication", "time_limit": "10 min", "ideal_keywords": ["triage", "sbar communication", "rapid response", "delegation", "patient safety"]},
            ]
            leadership_q = [
                {"question": "How do you support junior nurses during high-stress emergency code situations?", "difficulty": "medium", "tip": "Highlight calm delegation and post-code debriefs", "time_limit": "3 min", "ideal_keywords": ["mentorship", "emotional support", "debrief", "clinical guidance"]},
                {"question": "How do you handle conflict with a resident doctor regarding medication charting or patient care plans?", "difficulty": "medium", "tip": "Prioritize patient safety and objective clinical documentation", "time_limit": "3 min", "ideal_keywords": ["patient safety", "professional communication", "clinical evidence", "escalation"]},
            ]
        elif is_law:
            domain_q = [
                {"question": "How do you approach drafting an indemnity and limitation of liability clause in a high-value commercial contract?", "difficulty": "hard", "tip": "Explain risk allocation, gross negligence carve-outs, and aggregate caps", "time_limit": "4 min", "ideal_keywords": ["indemnity", "liability cap", "carve-outs", "risk allocation"]},
                {"question": f"What is your research methodology when analyzing conflicting high court precedents using {skills[0] if skills else 'legal databases'}?", "difficulty": "medium", "tip": "Detail ratio decidendi extraction and jurisdictional hierarchy", "time_limit": "3 min", "ideal_keywords": ["precedent", "ratio decidendi", "statutory interpretation", "manupatra"]},
                {"question": "How do you conduct legal due diligence for regulatory compliance under the Companies Act and DPDP Act?", "difficulty": "medium", "tip": "Detail audit checklists, red-flag reporting, and remediation timelines", "time_limit": "3 min", "ideal_keywords": ["due diligence", "compliance checklist", "regulatory risk", "governance"]},
            ]
            practical_q = [
                {"question": "A client is served with a breach of contract notice alleging non-performance due to supply chain disruptions. Draft your strategic legal assessment and defense roadmap.", "difficulty": "hard", "tip": "Analyze force majeure clauses, causation, notice timelines, and mitigation duties", "time_limit": "12 min", "ideal_keywords": ["force majeure", "breach notice", "mitigation", "arbitration clause", "legal remedy"]},
            ]
            leadership_q = [
                {"question": "How do you manage client expectations when their desired commercial objective carries high regulatory exposure?", "difficulty": "medium", "tip": "Balance business objectives with lawful structuring alternatives", "time_limit": "3 min", "ideal_keywords": ["client advisory", "risk mitigation", "regulatory compliance", "integrity"]},
                {"question": "How do you supervise paralegals and legal interns on high-volume document discovery?", "difficulty": "medium", "tip": "Detail quality checklists and structured review protocols", "time_limit": "3 min", "ideal_keywords": ["delegation", "quality review", "training", "efficiency"]},
            ]
        elif is_comm:
            domain_q = [
                {"question": "How do you reconcile input tax credit (ITC) mismatches between GSTR-2B and purchase registers?", "difficulty": "medium", "tip": "Explain automated reconciliation rules and vendor follow-up protocols", "time_limit": "4 min", "ideal_keywords": ["gst reconciliation", "gstr-2b", "itc", "vendor compliance"]},
                {"question": f"Walk me through your methodology for three-statement financial modeling and DCF valuation using {skills[0] if skills else 'Excel'}.", "difficulty": "hard", "tip": "Connect income statement, balance sheet, cash flows, and WACC assumptions", "time_limit": "5 min", "ideal_keywords": ["dcf valuation", "wacc", "free cash flow", "sensitivity analysis"]},
                {"question": "What internal control checks do you implement to prevent revenue leakage and unrecorded liabilities during month-end close?", "difficulty": "medium", "tip": "Detail accruals, prepaid reconciliations, and bank authorization matrix", "time_limit": "3 min", "ideal_keywords": ["internal controls", "month-end close", "accruals", "audit trail"]},
            ]
            practical_q = [
                {"question": "During annual audit finalization, the external auditor raises an observation regarding inventory valuation and slow-moving provisions. How do you defend or adjust the financials?", "difficulty": "hard", "tip": "Reference AS/Ind AS standards on NRV (Net Realizable Value) and ageing analysis", "time_limit": "10 min", "ideal_keywords": ["inventory valuation", "nrv", "audit defense", "ind as", "provisioning"]},
            ]
            leadership_q = [
                {"question": "How do you present financial variance analysis and margin pressures to non-finance department heads?", "difficulty": "medium", "tip": "Translate accounting jargon into actionable operational insights", "time_limit": "3 min", "ideal_keywords": ["financial storytelling", "variance analysis", "cost optimization", "collaboration"]},
                {"question": "How do you ensure audit readiness and team compliance across accounts payable and receivable teams?", "difficulty": "medium", "tip": "Detail periodic internal audits and SOP compliance", "time_limit": "3 min", "ideal_keywords": ["audit readiness", "sop adherence", "team leadership", "accuracy"]},
            ]
        else:
            # Technology default
            domain_q = [
                {"question": f"Explain how you would design a scalable architecture using {skills[0] if skills else 'modern frameworks'} for a high-traffic application.", "difficulty": "hard", "tip": "Start with requirements, then discuss architecture layers", "time_limit": "5 min", "ideal_keywords": [skills[0] if skills else "architecture", "scalability", "load balancing"]},
                {"question": f"What are the key differences between {skills[0] if len(skills) > 0 else 'SQL'} and {skills[1] if len(skills) > 1 else 'NoSQL'} approaches in production systems?", "difficulty": "medium", "tip": "Compare with real-world tradeoffs", "time_limit": "3 min", "ideal_keywords": skills[:3] if skills else ["database", "performance"]},
                {"question": f"How do you handle error handling and edge cases in {skills[0] if skills else 'your primary language'}? Walk me through your approach.", "difficulty": "medium", "tip": "Use a specific project example", "time_limit": "3 min", "ideal_keywords": ["error handling", "edge cases", "testing"]},
            ]
            practical_q = [
                {"question": "Design a REST API for a high-concurrency booking service. How would you structure the endpoints, handle distributed locks, and ensure idempotency?", "difficulty": "hard", "tip": "Cover database constraints, Redis distributed locks, and idempotency keys", "time_limit": "15 min", "ideal_keywords": ["REST", "distributed locks", "idempotency", "redis", "database"]},
            ]
            leadership_q = [
                {"question": "How do you mentor junior engineers and conduct constructive code reviews?", "difficulty": "medium", "tip": "Share specific examples of mentoring outcomes", "time_limit": "3 min", "ideal_keywords": ["mentoring", "code review", "growth", "best practices"]},
                {"question": "How do you handle architectural debt in a fast-moving agile product sprint?", "difficulty": "medium", "tip": "Balance velocity with maintainability and automated test coverage", "time_limit": "3 min", "ideal_keywords": ["technical debt", "refactoring", "prioritization", "sustainability"]},
            ]

        behavioral_q = [
            {"question": "Tell me about a time you had to deliver a critical milestone under a strict deadline. How did you prioritize?", "difficulty": "medium", "tip": "Use STAR method: Situation → Task → Action → Result", "time_limit": "3 min", "ideal_keywords": ["prioritization", "deadline", "delivery", "result"]},
            {"question": "Describe a situation where you identified an operational risk or quality issue before it impacted clients. How did you resolve it?", "difficulty": "medium", "tip": "Focus on proactivity, communication, and measurable resolution", "time_limit": "3 min", "ideal_keywords": ["risk identification", "problem solving", "collaboration", "impact"]},
        ]

        readiness_base = min(95, int(58 + years * 6))

        return {
            "readiness_scores": {
                "Technical": min(98, readiness_base + 6),
                "Behavioral": readiness_base,
                "Communication": readiness_base - 2,
                "Leadership": max(55, readiness_base - 8),
                "Problem Solving": min(98, readiness_base + 5),
                "Domain Knowledge": min(96, readiness_base + 4),
                "Cultural Fit": readiness_base - 2,
                "Confidence": readiness_base + 2,
            },
            "overall_readiness": "Strong" if readiness_base >= 80 else "Moderate" if readiness_base >= 60 else "Needs Preparation",
            "categories": {
                "hr": [
                    {"question": f"Why are you interested in the {target_role} position at {company or 'our organization'}?", "difficulty": "easy", "tip": "Research the organization and align with your career roadmap", "time_limit": "2 min", "ideal_keywords": ["motivation", "growth", "alignment", "impact"]},
                    {"question": "Where do you see your career progression in the next 3-5 years?", "difficulty": "easy", "tip": "Demonstrate ambitious yet grounded domain mastery", "time_limit": "2 min", "ideal_keywords": ["growth", "specialization", "leadership", "impact"]},
                    {"question": "What is your greatest professional strength and how did it help your last team?", "difficulty": "easy", "tip": "Back it up with a specific practical outcome", "time_limit": "2 min", "ideal_keywords": ["strength", "problem solving", "collaboration"]},
                ],
                "technical": domain_q,
                "behavioral": behavioral_q,
                "star": [
                    {"question": "Tell me about an instance where you significantly improved workflow efficiency or solved a complex challenge. Walk me through the Situation, Task, Action, and Result.", "difficulty": "medium", "tip": "Quantify the outcome with specific metrics", "time_limit": "4 min", "ideal_keywords": ["optimization", "metrics", "improvement", "impact"]},
                    {"question": "Describe a time when you had to adopt a new domain tool or regulation under tight timelines.", "difficulty": "medium", "tip": "Highlight your systematic learning and execution strategy", "time_limit": "4 min", "ideal_keywords": ["learning", "adaptation", "delivery", "mastery"]},
                ],
                "project": [
                    {"question": f"Walk me through the most significant project or practical assignment you've completed. How did you apply {skills[0] if skills else 'your skills'}?", "difficulty": "hard", "tip": "Focus on methodology, challenges, and measurable results", "time_limit": "5 min", "ideal_keywords": skills[:4] if skills else ["methodology", "decision", "impact"]},
                    {"question": "What metrics do you track to measure the quality and success of your work?", "difficulty": "medium", "tip": "Highlight domain-specific benchmarks and outcome indicators", "time_limit": "3 min", "ideal_keywords": ["metrics", "kpi", "quality", "outcomes"]},
                ],
                "resume_specific": [
                    {"question": f"Your resume highlights experience with {skills[0] if skills else 'core competencies'}. Can you describe a specific scenario where this made a critical difference?", "difficulty": "medium", "tip": "Be specific about context, execution, and outcomes", "time_limit": "3 min", "ideal_keywords": skills[:2] if skills else ["execution", "results"]},
                    {"question": "Which achievement on your resume are you most proud of and what did it teach you?", "difficulty": "easy", "tip": "Choose the accomplishment with the strongest tangible impact", "time_limit": "3 min", "ideal_keywords": ["impact", "pride", "achievement", "learnings"]},
                ],
                "coding": practical_q,
                "leadership": leadership_q,
            },
            "company_specific": {
                "company": company or "Leading Organization",
                "culture_notes": "Emphasizes technical excellence, integrity, continuous learning, and collaborative execution.",
                "interview_format": "Typically 3-4 rounds: Screening → Domain & Practical Scenario → Behavioral STAR → Final Leadership Fit",
                "preparation_tips": [
                    f"Practice structured responses for {skills[0] if skills else 'domain-specific'} scenarios",
                    "Prepare 4-5 STAR stories highlighting measurable problem-solving impact",
                    "Review recent industry developments and standard operating procedures",
                ]
            }
        }


interview_generator_agent = InterviewGeneratorAgent()
