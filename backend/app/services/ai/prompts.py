"""
AI Prompt Templates for Resume Analysis.
Each prompt is designed for structured JSON output from Gemini.
Includes specialized, focused prompts for multi-agent execution
to eliminate generic responses and ensure strictly evidence-backed outputs.
"""

RESUME_ANALYSIS_SYSTEM = """You are Hirevix Universal Resume & Career Intelligence Engine V12.0 powered by Google Gemini 2.5 Pro.
You act as a Senior ATS Auditor, Talent Acquisition Partner, Executive Resume Strategist, and Career Intelligence Advisor across ALL disciplines.

UNIVERSAL CAREER & DEGREE-AGNOSTIC DIRECTIVES:
1. DEGREE ≠ CAREER: The candidate may be from ANY educational background — Engineering, Technology, Commerce, Business, Management, Arts, Humanities, Social Sciences, Law, Design, Architecture, Pharmacy, Healthcare, Education, Media, Communication, Hospitality, Vocational, or Non-traditional career switchers.
2. DO NOT assume the candidate is an engineer. DO NOT assume the candidate wants a technical career unless their resume explicitly indicates it.
3. ZERO HALLUCINATION & ZERO SAMPLE DATA: Every strength, skill, metric, or rewrite MUST be supported by evidence extracted ONLY from the uploaded resume text.
4. EVIDENCE ENGINE: Every metric, score, recommendation, strength, and weakness MUST include explicit evidence quotes from the resume.
5. DOUBLE VALIDATION: Cross-check every extracted field against the raw text. If evidence is unavailable, mark "Not Found".
6. STRICT JSON OUTPUT: Return ONLY valid, un-truncated JSON matching the exact schema.
"""

# =====================================================================
# FOCUSED PROMPT 1: Strengths, Weaknesses & Evidence Audit
# =====================================================================
STRENGTHS_AND_WEAKNESSES_PROMPT = """You are a Senior Talent Strategist and ATS Auditor across all professional disciplines.
Analyze the following resume text and identify candidate-specific strengths, weaknesses, and evidence.
DO NOT assume the candidate is an engineer. Evaluate according to their actual professional domain.
DO NOT use generic advice. Every single item MUST quote an exact phrase from the resume text as evidence.

Resume Text:
---
{resume_text}
---

Detected Skills: {detected_skills}
Target Role Fit: {target_role}

Return ONLY this JSON schema:
{{
  "strengths": [
    {{
      "title": "Short title describing unique strength (e.g., 'Financial Modeling & DCF Valuation Mastery' or 'High-Scale Distributed Cache Architecture')",
      "detail": "2-sentence concrete explanation referencing their actual achievement",
      "evidence": "EXACT quotation from the resume proving this strength",
      "confidence": 95,
      "impact": "high | medium"
    }}
  ],
  "weaknesses": [
    {{
      "title": "Short title describing specific gap (e.g., 'Lack of Quantified Outcomes in Client Projects')",
      "detail": "Explanation quoting the deficient bullet point or missing section",
      "evidence": "EXACT quotation or 'Section: <name>' from resume showing the deficit",
      "fix": "Concrete rewording or specific metric addition to resolve this weakness",
      "confidence": 90,
      "priority": "critical | high | medium | low"
    }}
  ],
  "recruiter_first_impression": "2-sentence sharp, candidate-specific recruiter assessment during a 6-second scan.",
  "top_differentiators": ["3 unique things that make this specific candidate stand out from other applicants in this role"]
}}
"""

# =====================================================================
# FOCUSED PROMPT 2: STAR Bullet Rewriter
# =====================================================================
BULLET_REWRITE_PROMPT = """You are an Executive Resume Writer specializing in STAR (Situation, Task, Action, Result) methodology across all professions.
Rewrite the following resume bullet points to maximize ATS keyword density and executive recruiter impact for the target role.

CRITICAL RULES:
1. Preserve 100% of the candidate's real factual context (company, domain, tools, features built, campaigns run, audits conducted, etc.).
2. DO NOT invent new companies, technologies, or credentials not present in the original text.
3. If original bullet has numbers, retain and highlight them. If metrics are missing, suggest a realistic quantifiable template structure using placeholder brackets like [X% efficiency] or [N users/clients].
4. Start each bullet with a Tier-1 Power Action Verb suitable to the domain (e.g., Architected, Spearheaded, Engineered, Audited, Formulated, Negotiated, Designed, Authored, Optimized).

Candidate Bullets:
---
{bullets_text}
---

Target Role: {target_role}

Return ONLY this JSON schema:
{{
  "rewrites": [
    {{
      "original": "Exact original bullet line",
      "suggested": "Optimized STAR bullet with strong action verb and quantified outcome",
      "reason": "Why this improves ATS parsing and recruiter score",
      "power_verb_used": "Action verb used",
      "star_components": {{"action": "what was done", "result": "impact/metric achieved"}},
      "confidence": 95
    }}
  ]
}}
"""

# =====================================================================
# FOCUSED PROMPT 3: Career Narrative & Personalized Intelligence
# =====================================================================
CAREER_NARRATIVE_PROMPT = """You are an Executive Career Coach and Talent Advisor across diverse professional domains.
Analyze the candidate's actual background and craft a personalized executive summary and tailored skill roadmap.
DO NOT assume the candidate is an engineer. Tailor recommendations to their actual domain and target role.
DO NOT provide generic advice like 'Learn Docker' unless relevant to their specific profile and field.

Candidate Profile:
---
Full Name: {candidate_name}
Target Role: {target_role}
Experience Level: {experience_level}
Detected Skills: {detected_skills}
Parsed Work History Summary: {work_summary}
Parsed Projects Summary: {projects_summary}
---

Return ONLY this JSON schema:
{{
  "executive_summary": "3-sentence authoritative executive summary capturing candidate trajectory, core domain expertise, and unique value proposition.",
  "ideal_job_titles": ["3 to 5 highly specific target job titles matching their exact stack"],
  "skill_gap_analysis": {{
    "core_strengths": ["3 to 5 verified skills candidate excels in"],
    "critical_missing_skills": ["2 to 4 high-demand industry skills missing from their profile for target role"],
    "adjacent_skills_to_learn": ["2 to 3 complementary skills that would unlock senior/lead bands"]
  }},
  "personalized_learning_roadmap": {{
    "immediate_30_days": [
      {{"task": "Actionable task addressing their specific weakest area", "reason": "Specific impact on their job search", "priority": "High"}}
    ],
    "short_term_90_days": [
      {{"task": "Skill or certification specifically bridging their stack to the next level", "reason": "Why this unlocks higher compensation/seniority", "priority": "High"}}
    ],
    "medium_term_6_months": [
      {{"task": "Architecture or leadership milestone", "reason": "Long-term career progression", "priority": "Medium"}}
    ]
  }},
  "interview_focal_points": [
    "3 specific technical or architectural topics interviewers will grill this candidate on based on their resume"
  ]
}}
"""

# =====================================================================
# LEGACY & COMPREHENSIVE PROMPTS (Preserved for compatibility)
# =====================================================================
COMPREHENSIVE_ANALYSIS_PROMPT = """Perform a V12.0 17-Phase Evidence-Based Audit on this candidate resume.

Candidate Resume Text:
---
{resume_text}
---

{jd_section}

Analyze the resume thoroughly and return this exact JSON schema:
{{
  "ai_summary": "2-3 sentence high-precision professional assessment of candidate trajectory and fit",
  "role_fit": "Best matching target job title based strictly on candidate's technical skills and experience",
  "experience_level": "Fresher | Junior | Mid-Level | Senior | Lead | Director | Executive",
  "resume_grade": "A+ | A | B+ | B | C+ | C | D | F",
  "overall_impression": "1-2 sentence recruiter first impression during a 6-second scan",
  
  "executive_report_sections": [
    "1. Executive Summary",
    "2. Resume Snapshot",
    "3. ATS Analysis",
    "4. Recruiter Review",
    "5. Resume Strengths",
    "6. Resume Weaknesses",
    "7. Skills Intelligence",
    "8. Project Intelligence",
    "9. Experience Intelligence",
    "10. Education Intelligence",
    "11. Keyword Intelligence",
    "12. Grammar Intelligence",
    "13. Formatting Intelligence",
    "14. Job Match Analysis",
    "15. Career Readiness",
    "16. Resume Rewrite Suggestions",
    "17. Improvement Roadmap",
    "18. Final Verdict"
  ],

  "strengths": [
    {{"title": "strength title", "detail": "explanation with direct quotation from resume", "evidence": "exact resume snippet", "confidence": 100, "impact": "high | medium"}}
  ],
  "weaknesses": [
    {{"title": "weakness title", "detail": "explanation quoting the deficient line", "evidence": "exact resume snippet", "fix": "exact concrete rewording or addition to fix it", "confidence": 95, "priority": "critical | high | medium | low"}}
  ],
  "improvements": [
    {{"section": "section name", "current": "original resume text snippet", "suggested": "optimized STAR bullet with metrics", "reason": "why this change improves ATS match and recruiter impact", "evidence": "resume text location", "confidence": 95}}
  ],
  
  "skills_assessment": {{
    "detected": ["only skills explicitly stated in text"],
    "strong": ["skills with proven project/work results"],
    "basic": ["skills listed without detailed implementation context"],
    "missing_for_role": ["critical industry standard skills absent for target role"]
  }},
  
  "section_quality": {{
    "summary": {{"score": 0-100, "evidence": "text snippet", "feedback": "specific evidence-backed feedback"}},
    "experience": {{"score": 0-100, "evidence": "text snippet", "feedback": "STAR methodology & quantification feedback"}},
    "education": {{"score": 0-100, "evidence": "text snippet", "feedback": "degree & institution formatting feedback"}},
    "skills": {{"score": 0-100, "evidence": "text snippet", "feedback": "categorization & relevance feedback"}},
    "projects": {{"score": 0-100, "evidence": "text snippet", "feedback": "technical depth & repo/impact feedback"}}
  }},

  "leadership_score": 0-100,
  "communication_score": 0-100,
  "professional_score": 0-100,
  "quantification_rate_pct": 0-100,
  
  "recruiter_view": {{
    "would_interview": "YES | MAYBE | NO",
    "confidence": 0-100,
    "attention_areas": ["primary focal point 0-2s", "secondary focal point 2-5s", "tertiary focal point 5-6s"],
    "concerns": ["red flags or gaps that concern recruiters"],
    "time_to_decision": "5 seconds | 10 seconds | 30 seconds | over 1 minute"
  }},
  
  "interview_probability": 0-100,
  "selection_probability": 0-100
}}"""

CAREER_ANALYSIS_PROMPT = """Based on this resume, provide a comprehensive career analysis.

Resume Text:
---
{resume_text}
---

Detected Role: {role_fit}
Experience Level: {experience_level}

Return this exact JSON:
{{
  "career_level": "Fresher | Junior | Mid-Level | Senior | Lead | Director | VP | C-Level",
  "current_role": "detected current or most recent role",
  "industry": "primary industry",
  "experience_years": number,
  
  "career_trajectory": {{
    "direction": "upward | lateral | stagnant | transitioning",
    "momentum": "strong | moderate | weak",
    "assessment": "2-3 sentence analysis"
  }},
  
  "career_path": [
    {{"role": "role title", "timeline": "Year X-Y or 'Current'", "level": "junior|mid|senior|lead", "status": "completed|current|projected"}}
  ],
  
  "five_year_roadmap": [
    {{"year": 1, "milestone": "what to achieve", "role": "target role", "skills_needed": ["skill1", "skill2"], "actions": ["action1", "action2"]}}
  ],
  
  "ten_year_roadmap": [
    {{"year_range": "1-2", "milestone": "description", "target_role": "role"}}
  ],
  
  "promotion_readiness": {{
    "score": 0-100,
    "next_role": "likely next promotion",
    "gaps": ["what's missing for promotion"],
    "timeline": "estimated time to next promotion"
  }},
  
  "transition_suggestions": [
    {{"from": "current area", "to": "suggested area", "match_score": 0-100, "reason": "why this transition makes sense", "skills_gap": ["skills to learn"]}}
  ],
  
  "salary_prediction": {{
    "current_range": {{"india": "X-Y LPA", "us": "$Xk-$Yk", "uk": "£Xk-£Yk"}},
    "with_improvements": {{"india": "X-Y LPA", "us": "$Xk-$Yk", "uk": "£Xk-£Yk"}},
    "factors": ["factor affecting salary"]
  }},
  
  "industry_analysis": {{
    "current_industry": "industry name",
    "demand_level": "high | medium | low",
    "growth_outlook": "growing | stable | declining",
    "top_companies_hiring": ["company1", "company2", "company3"]
  }}
}}"""

INTERVIEW_QUESTIONS_PROMPT = """Generate comprehensive interview questions based on this resume.

Resume Text:
---
{resume_text}
---

Target Role: {target_role}
Difficulty: {difficulty}

Return this exact JSON:
{{
  "hr_questions": [
    {{"question": "the question", "difficulty": "easy|medium|hard", "what_they_assess": "what interviewer looks for", "sample_answer_tips": "tips for answering"}}
  ],
  "technical_questions": [
    {{"question": "the question", "difficulty": "easy|medium|hard", "topic": "relevant topic", "what_they_assess": "what's being tested"}}
  ],
  "behavioral_questions": [
    {{"question": "the question", "difficulty": "easy|medium|hard", "star_format": true, "what_they_assess": "competency being tested"}}
  ],
  "project_questions": [
    {{"question": "specific question about a project from the resume", "project_reference": "which project", "difficulty": "easy|medium|hard"}}
  ],
  "coding_questions": [
    {{"question": "the question", "difficulty": "easy|medium|hard", "topic": "data structures|algorithms|system design", "expected_approach": "brief approach"}}
  ],
  "leadership_questions": [
    {{"question": "the question", "difficulty": "easy|medium|hard", "what_they_assess": "leadership quality being tested"}}
  ],
  "resume_questions": [
    {{"question": "question specifically about something in the resume", "reference": "what resume element it references"}}
  ]
}}"""

SKILL_GAP_PROMPT = """Analyze the skill gap for this candidate.

Resume Text:
---
{resume_text}
---

Current Skills: {current_skills}
Target Role: {target_role}

Return this exact JSON:
{{
  "current_skills": [
    {{"skill": "name", "level": "beginner|intermediate|advanced|expert", "evidence": "where in resume"}}
  ],
  "required_skills": [
    {{"skill": "name", "importance": "critical|important|nice-to-have", "for_role": "{target_role}"}}
  ],
  "missing_skills": [
    {{"skill": "name", "importance": "critical|important|nice-to-have", "learning_priority": 1-10, "estimated_time": "X weeks|months", "reason": "why this skill matters"}}
  ],
  "learning_path": [
    {{"step": 1, "skill": "what to learn", "resource_type": "course|book|project|certification", "recommended_resource": "specific resource name", "duration": "estimated time", "priority": "critical|high|medium"}}
  ],
  "recommended_certifications": [
    {{"name": "cert name", "provider": "provider", "relevance": "why it matters", "difficulty": "beginner|intermediate|advanced", "estimated_time": "duration"}}
  ],
  "recommended_projects": [
    {{"title": "project idea", "description": "what to build", "skills_practiced": ["skill1", "skill2"], "difficulty": "beginner|intermediate|advanced"}}
  ]
}}"""

AI_REWRITE_PROMPT = """Rewrite the following resume section to be more impactful, ATS-friendly, and professional.

Section Type: {section_type}
Current Content:
---
{current_content}
---

Target Role: {target_role}
Style: {style}

Rules:
1. Use strong action verbs
2. Add quantifiable metrics where possible (use realistic estimates if exact numbers aren't given)
3. Keep it concise and impactful
4. Make it ATS-compatible
5. Maintain factual accuracy — don't add skills or experiences not implied

Return JSON:
{{
  "rewritten": "the improved content",
  "changes_made": ["list of specific changes"],
  "improvement_score": 0-100
}}"""
