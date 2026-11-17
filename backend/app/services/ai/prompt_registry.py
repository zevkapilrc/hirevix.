"""
Hirevix Prompt Registry V1.0.
Centralized repository for versioned, schema-validated prompt templates.
Ensures zero prompt duplication and standardized AI outputs across modules.
"""

from typing import Dict, Any, Optional
from dataclasses import dataclass


@dataclass
class PromptTemplate:
    prompt_id: str
    version: str
    feature: str
    system_instruction: str
    user_template: str
    temperature: float = 0.2
    max_output_tokens: int = 4096
    expected_keys: Optional[list] = None


class PromptRegistry:
    """Enterprise Prompt Registry maintaining versioned AI templates."""

    def __init__(self):
        self._registry: Dict[str, PromptTemplate] = {}
        self._register_default_prompts()

    def register(self, template: PromptTemplate):
        self._registry[template.prompt_id] = template

    def get(self, prompt_id: str) -> Optional[PromptTemplate]:
        return self._registry.get(prompt_id)

    def render(self, prompt_id: str, **kwargs) -> Dict[str, Any]:
        """Render a prompt template with given keyword arguments."""
        template = self.get(prompt_id)
        if not template:
            raise ValueError(f"Prompt ID '{prompt_id}' not found in registry.")

        rendered_user = template.user_template
        for key, val in kwargs.items():
            rendered_user = rendered_user.replace(f"{{{key}}}", str(val))

        return {
            "prompt_id": template.prompt_id,
            "version": template.version,
            "feature": template.feature,
            "system_instruction": template.system_instruction,
            "user_prompt": rendered_user,
            "temperature": template.temperature,
            "max_output_tokens": template.max_output_tokens,
            "expected_keys": template.expected_keys or [],
        }

    def _register_default_prompts(self):
        # 1. Helix Career Copilot
        self.register(
            PromptTemplate(
                prompt_id="helix_career_copilot",
                version="1.0.0",
                feature="helix_copilot",
                system_instruction=(
                    "You are Helix, the elite AI Career Intelligence Copilot for Hirevix. "
                    "You provide sharp, evidence-grounded, actionable career strategy. "
                    "Never invent user achievements. Always structure answers with immediate priority actions, "
                    "expected readiness impact, and concise rationale. Output valid JSON."
                ),
                user_template=(
                    "Candidate Profile:\n"
                    "- Target Role: {target_role}\n"
                    "- Current Readiness: {readiness_score}/100\n"
                    "- Top Missing Skills: {missing_skills}\n"
                    "- Recent ATS Score: {ats_score}/100\n"
                    "- Context: {user_query}\n\n"
                    "Respond with a JSON object containing:\n"
                    "{\n"
                    '  "headline": "Short strategic summary",\n'
                    '  "primary_recommendation": "Most impactful immediate move",\n'
                    '  "action_items": [\n'
                    '    {"title": "Action title", "impact": "+X readiness", "priority": "HIGH|MEDIUM|RECOMMENDED", "details": "Step details"}\n'
                    "  ],\n"
                    '  "skill_bridge": ["Skill 1", "Skill 2"],\n'
                    '  "encouragement": "Grounded confident closing statement"\n'
                    "}"
                ),
                temperature=0.3,
                expected_keys=["headline", "primary_recommendation", "action_items", "skill_bridge"],
            )
        )

        # 2. STAR Bullet Optimization
        self.register(
            PromptTemplate(
                prompt_id="star_bullet_enhancer",
                version="1.0.0",
                feature="bullet_rewrite",
                system_instruction=(
                    "You are an executive resume writer and ATS optimization expert. "
                    "Transform weak, passive bullet points into high-impact STAR statements. "
                    "Formula: Strong Active Verb + Technical Stack/Methodology + Quantified Metric/Scale + Business Outcome. "
                    "Never fabricate company names or impossible numbers. Output valid JSON."
                ),
                user_template=(
                    "Original Bullet Point:\n\"{original_bullet}\"\n\n"
                    "Role/Context: {role_context}\n\n"
                    "Generate 3 distinct STAR-optimized variations in JSON:\n"
                    "{\n"
                    '  "metric_driven": "Variation with quantified scale/performance",\n'
                    '  "leadership_scale": "Variation highlighting architecture/ownership",\n'
                    '  "technical_depth": "Variation emphasizing deep stack/tooling precision",\n'
                    '  "key_improvements": ["Improvement 1", "Improvement 2"]\n'
                    "}"
                ),
                temperature=0.2,
                expected_keys=["metric_driven", "leadership_scale", "technical_depth", "key_improvements"],
            )
        )

        # 3. Job Description Semantic Match & Gap Analysis
        self.register(
            PromptTemplate(
                prompt_id="job_gap_analysis",
                version="1.0.0",
                feature="job_matching",
                system_instruction=(
                    "You are an enterprise technical recruiter analyzing resume fit against a job description. "
                    "Perform a deterministic, objective skill and qualification match. Output valid JSON."
                ),
                user_template=(
                    "Resume Verified Data:\n{resume_text}\n\n"
                    "Target Job Description:\n{job_description}\n\n"
                    "Return a JSON object with:\n"
                    "{\n"
                    '  "match_score": 85,\n'
                    '  "interview_readiness_score": 78,\n'
                    '  "strong_matches": ["Skill/Experience 1", "Skill/Experience 2"],\n'
                    '  "critical_missing_skills": ["Skill 1", "Skill 2"],\n'
                    '  "tailoring_suggestions": ["Suggestion 1", "Suggestion 2"],\n'
                    '  "recruiter_fit_summary": "2-sentence objective executive assessment"\n'
                    "}"
                ),
                temperature=0.15,
                expected_keys=["match_score", "strong_matches", "critical_missing_skills", "tailoring_suggestions"],
            )
        )

        # ═══════════════════════════════════════════════════════════
        # CAREER OS PROMPT TEMPLATES (Phase 2+)
        # ═══════════════════════════════════════════════════════════

        # 4. Career Readiness Analysis
        self.register(
            PromptTemplate(
                prompt_id="career_readiness_analysis",
                version="1.0.0",
                feature="career_intelligence",
                system_instruction=(
                    "You are a senior career strategist analyzing a candidate's career readiness. "
                    "Score across multiple dimensions with clear evidence and factors. "
                    "Every score MUST be explainable — never output a mysterious number. "
                    "Label all data: USER-PROVIDED, SYSTEM-CALCULATED, or AI-INFERRED. Output valid JSON."
                ),
                user_template=(
                    "Candidate Career Profile:\n"
                    "- Name: {candidate_name}\n"
                    "- Target Role: {target_role}\n"
                    "- Experience: {experience_years} years\n"
                    "- Core Skills: {core_skills}\n"
                    "- Missing Skills: {missing_skills}\n"
                    "- ATS Score: {ats_score}/100\n"
                    "- Projects: {project_count}\n"
                    "- Certifications: {certifications}\n\n"
                    "Return a JSON object with:\n"
                    "{\n"
                    '  "readiness_score": 82,\n'
                    '  "dimensions": {\n'
                    '    "resume": 91, "skills": 79, "projects": 84,\n'
                    '    "experience": 71, "interview": 76, "portfolio": 68, "market_fit": 88\n'
                    "  },\n"
                    '  "top_gaps": [{"area": "...", "impact": "...", "fix": "..."}],\n'
                    '  "top_strengths": [{"area": "...", "evidence": "..."}],\n'
                    '  "next_actions": [{"action": "...", "impact": "+X readiness", "priority": "HIGH|MEDIUM"}],\n'
                    '  "confidence": 0.85,\n'
                    '  "source": "AI-INFERRED"\n'
                    "}"
                ),
                temperature=0.2,
                max_output_tokens=4096,
                expected_keys=["readiness_score", "dimensions", "top_gaps", "next_actions"],
            )
        )

        # 5. Career Simulation ("What-If" Engine)
        self.register(
            PromptTemplate(
                prompt_id="career_simulation",
                version="1.0.0",
                feature="career_simulation",
                system_instruction=(
                    "You are a career simulation engine. Given a candidate's current profile and a hypothetical change, "
                    "project the impact on career readiness, role compatibility, job matches, salary, and skill coverage. "
                    "Clearly label all projections as ESTIMATES, not guarantees. Output valid JSON."
                ),
                user_template=(
                    "Current Profile:\n"
                    "- Target Role: {target_role}\n"
                    "- Current Readiness: {current_readiness}/100\n"
                    "- Core Skills: {core_skills}\n"
                    "- Missing Skills: {missing_skills}\n"
                    "- Experience: {experience_years} years\n\n"
                    "Simulation Scenario: {scenario}\n\n"
                    "Return a JSON object with:\n"
                    "{\n"
                    '  "scenario": "description of what was simulated",\n'
                    '  "projected_readiness": 88,\n'
                    '  "readiness_delta": "+6",\n'
                    '  "projected_role_compatibility": [{"role": "...", "current": 82, "projected": 88}],\n'
                    '  "projected_salary_impact": {"current_range": "...", "projected_range": "...", "lift": "..."},\n'
                    '  "skill_coverage_change": {"before": 75, "after": 85},\n'
                    '  "recommendation": "actionable advice based on simulation",\n'
                    '  "confidence": 0.75,\n'
                    '  "disclaimer": "These are projections based on market patterns, not guarantees."\n'
                    "}"
                ),
                temperature=0.3,
                max_output_tokens=4096,
                expected_keys=["scenario", "projected_readiness", "readiness_delta", "recommendation"],
            )
        )

        # 6. Learning Roadmap Generator
        self.register(
            PromptTemplate(
                prompt_id="learning_roadmap_generator",
                version="1.0.0",
                feature="learning_roadmap",
                system_instruction=(
                    "You are a personalized learning architect. Given a target role and skill gaps, "
                    "generate a structured, prioritized learning roadmap. "
                    "ONLY recommend real, verifiable free resources from: official docs, NPTEL, freeCodeCamp, "
                    "MIT OCW, Stanford, Hugging Face, Kaggle, GitHub, YouTube educational channels, "
                    "Google Learning, Microsoft Learn, AWS Training. "
                    "NEVER fabricate courses, URLs, or certifications. Output valid JSON."
                ),
                user_template=(
                    "Candidate Profile:\n"
                    "- Target Role: {target_role}\n"
                    "- Current Skills: {current_skills}\n"
                    "- Missing Skills (prioritized): {missing_skills}\n"
                    "- Experience Level: {experience_level}\n"
                    "- Available Hours/Week: {hours_per_week}\n\n"
                    "Return a JSON object with:\n"
                    "{\n"
                    '  "target_role": "...",\n'
                    '  "estimated_duration_weeks": 12,\n'
                    '  "phases": [\n'
                    '    {\n'
                    '      "phase": 1, "title": "...", "duration_weeks": 3,\n'
                    '      "skills": ["..."], "difficulty": "beginner|intermediate|advanced",\n'
                    '      "resources": [\n'
                    '        {"title": "...", "provider": "...", "type": "video|docs|course|practice", "is_free": true, "url_hint": "search term to find it"}\n'
                    '      ],\n'
                    '      "project": {"title": "...", "skills_practiced": ["..."]}\n'
                    '    }\n'
                    "  ],\n"
                    '  "milestones": [{"week": 4, "checkpoint": "..."}],\n'
                    '  "confidence": 0.8,\n'
                    '  "source": "AI-GENERATED"\n'
                    "}"
                ),
                temperature=0.25,
                max_output_tokens=6144,
                expected_keys=["target_role", "estimated_duration_weeks", "phases"],
            )
        )

        # 7. Project Forge Recommendation
        self.register(
            PromptTemplate(
                prompt_id="project_forge_recommendation",
                version="1.0.0",
                feature="project_recommendation",
                system_instruction=(
                    "You are a senior engineering mentor recommending portfolio projects. "
                    "Given a candidate's target role and skill gaps, generate project recommendations "
                    "that are practical, buildable, and directly improve employability. "
                    "Each project should progress from beginner to portfolio-grade. "
                    "Include architecture, milestones, and how each project maps to resume bullets. "
                    "Never recommend impractical or overly ambitious projects. Output valid JSON."
                ),
                user_template=(
                    "Candidate Profile:\n"
                    "- Target Role: {target_role}\n"
                    "- Current Skills: {current_skills}\n"
                    "- Skill Gaps: {skill_gaps}\n"
                    "- Experience Level: {experience_level}\n\n"
                    "Return a JSON object with:\n"
                    "{\n"
                    '  "projects": [\n'
                    '    {\n'
                    '      "title": "...",\n'
                    '      "problem": "What real problem this solves",\n'
                    '      "why_it_matters": "Why recruiters care about this",\n'
                    '      "difficulty": "beginner|intermediate|advanced|production",\n'
                    '      "skills_demonstrated": ["..."],\n'
                    '      "tech_stack": ["..."],\n'
                    '      "milestones": ["Week 1: ...", "Week 2: ..."],\n'
                    '      "resume_bullet": "How to describe this on a resume",\n'
                    '      "interview_questions": ["Possible interview questions about this project"]\n'
                    '    }\n'
                    "  ],\n"
                    '  "progression_path": "beginner → intermediate → advanced → portfolio-grade",\n'
                    '  "confidence": 0.8,\n'
                    '  "source": "AI-GENERATED"\n'
                    "}"
                ),
                temperature=0.3,
                max_output_tokens=6144,
                expected_keys=["projects"],
            )
        )

        # 8. Helix Universal Career Copilot
        self.register(
            PromptTemplate(
                prompt_id="helix_career_copilot",
                version="1.0.0",
                feature="career_intelligence",
                system_instruction=(
                    "You are Helix, the Universal AI Career Copilot for Hirevix. "
                    "You provide sharp, encouraging, evidence-grounded career intelligence. "
                    "Adapt dynamically to the candidate's exact academic background, domain, and career intent: "
                    "Whether they are Engineering (CSE, Mech, ECE, Civil, etc.), Science, Commerce, Healthcare, Law, Arts, or other fields. "
                    "Never assume software or coding unless the candidate's target role or profile explicitly supports it. "
                    "If they are making a career transition (e.g. Mechanical -> Data Analytics or Nursing -> Healthcare Tech), "
                    "highlight transferable strengths and high-leverage bridge skills. Output valid JSON."
                ),
                user_template=(
                    "Candidate Profile Context:\n"
                    "- Academic Stream / Degree: {academic_domain}\n"
                    "- Target Career Direction: {target_role}\n"
                    "- Current Career Readiness: {readiness_score}%\n"
                    "- Resume ATS Score: {ats_score}/100\n"
                    "- Identified Skill Gaps: {missing_skills}\n"
                    "- Transferable Strengths: {transferable_skills}\n"
                    "- Career Transition: {is_transition}\n\n"
                    "User Question:\n\"{user_query}\"\n\n"
                    "Return a JSON object with this exact structure:\n"
                    "{\n"
                    '  "headline": "Personalized diagnostic headline tailored to {target_role}",\n'
                    '  "primaryRecommendation": "1-2 sentence high-impact strategic guidance",\n'
                    '  "actionItems": [\n'
                    '    {"title": "Action 1 title", "impact": "+X readiness", "priority": "HIGH", "details": "Actionable explanation", "actionHref": "/resume-ai"},\n'
                    '    {"title": "Action 2 title", "impact": "+Y score", "priority": "MEDIUM", "details": "Actionable explanation", "actionHref": "/interview"},\n'
                    '    {"title": "Action 3 title", "impact": "Career Opportunity", "priority": "RECOMMENDED", "details": "Actionable explanation", "actionHref": "/job-matches"}\n'
                    '  ],\n'
                    '  "skillBridge": ["Priority Skill 1", "Priority Skill 2", "Priority Skill 3"],\n'
                    '  "encouragement": "Grounding motivation based on their actual evidence"\n'
                    "}"
                ),
                temperature=0.25,
                max_output_tokens=4096,
                expected_keys=["headline", "primaryRecommendation", "actionItems", "skillBridge", "encouragement"],
            )
        )


# Global singleton instance
prompt_registry = PromptRegistry()

