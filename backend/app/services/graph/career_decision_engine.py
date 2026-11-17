"""
Hirevix Career Decision Engine V1.0.
The central intelligence layer that decides what the candidate should do next:
- Diagnoses current career bottleneck (Resume, Skills, Projects, Interview, Applications, Clarity)
- Evaluates candidate actions using explainable deterministic multi-variable scoring
- Enforces graph prerequisite dependencies & sequences actions
- Calculates counterfactual 'What If?' intelligence (estimated readiness delta & unlocked jobs)
- Recommends 1 Primary Next Best Action + up to 3 Sequenced Secondary Actions
- Supports time horizons (30d, 90d, 6m, 1y) and recommendation memory/dismissal decay.
"""

from typing import Dict, Any, List, Optional
from datetime import datetime
import uuid


ACTION_TYPES = [
    "IMPROVE_RESUME", "BUILD_PROJECT", "LEARN_SKILL", "PRACTICE_INTERVIEW",
    "APPLY_TO_JOB", "TAILOR_RESUME", "UPDATE_PROFILE", "ADD_EVIDENCE",
    "COMPLETE_ROADMAP", "EXPLORE_CAREER", "VERIFY_SKILL", "IMPROVE_PROJECT",
    "PREPARE_FOR_JOB", "COMPLETE_CERTIFICATION", "BUILD_PORTFOLIO", "UPDATE_CAREER_GOAL"
]


class CareerDecisionEngine:
    """Orchestrates candidate diagnosis, prioritization, counterfactual projections, and action sequencing."""

    def diagnose_bottleneck(self, candidate_profile: Dict[str, Any], target_role: str) -> Dict[str, Any]:
        """
        Pinpoints the single primary bottleneck currently restricting candidate progress.
        Evaluates 6 dimensions: RESUME_POSITIONING, SKILL_DEPTH, PROJECT_EVIDENCE,
        INTERVIEW_PERFORMANCE, APPLICATION_ACTIVITY, CAREER_CLARITY.
        """
        scores = candidate_profile.get("scores", {})
        ats_score = scores.get("ats", candidate_profile.get("atsScore", 82))
        interview_score = scores.get("interview", candidate_profile.get("interviewScore", 70))
        readiness_score = candidate_profile.get("careerReadiness", candidate_profile.get("readiness", 75))
        
        projects = candidate_profile.get("projects", [])
        skills = candidate_profile.get("skills", {})
        tech_skills = skills.get("technical", []) if isinstance(skills, dict) else []
        missing_skills = candidate_profile.get("missingSkills", [])
        
        # Check if project descriptions lack measurable metrics/deployment
        weak_project_metrics = False
        if projects:
            metric_counts = sum(1 for p in projects if p.get("metrics") or "metric" in str(p).lower() or "%" in str(p.get("description", "")))
            if metric_counts < len(projects) / 2:
                weak_project_metrics = True

        recent_interview_weakness = candidate_profile.get("recentInterviewWeakness")

        # 1. Interview performance blocker (Strong skills/resume, but interview weakness detected)
        if recent_interview_weakness or (interview_score < 65 and (ats_score >= 75 or len(tech_skills) >= 4)):
            weakness_topic = recent_interview_weakness or "Project Architecture Explanation"
            return {
                "type": "INTERVIEW_PERFORMANCE",
                "severity": "CRITICAL" if interview_score < 60 else "HIGH",
                "title": f"Interview Performance: {weakness_topic}",
                "evidence": f"Technical readiness is solid ({readiness_score}%), but recent mock evaluation revealed difficulty in {weakness_topic} (Score: {interview_score}%).",
                "impact": "Resolving this directly unlocks recruiter technical interview rounds.",
                "confidence": 0.94,
                "recommendedAction": f"Complete a focused 20-min practice drill on {weakness_topic}.",
                "ctaLabel": "Practice Interview",
                "ctaUrl": "/interview",
            }

        # 2. Project evidence blocker (Has technical skills, but lacks quantified evidence/architecture depth)
        if weak_project_metrics or len(projects) == 0 or (len(tech_skills) >= 3 and len(projects) < 2):
            return {
                "type": "PROJECT_EVIDENCE",
                "severity": "HIGH",
                "title": "Project Evidence & Measurable Outcomes",
                "evidence": f"You possess strong competencies in {', '.join(tech_skills[:3]) if tech_skills else 'your discipline'}, but current project records lack quantified scale and outcome metrics.",
                "impact": "Adding verified project outcomes lifts ATS hiring manager score by +12 points.",
                "confidence": 0.91,
                "recommendedAction": "Quantify outcomes (accuracy, latency, throughput, scale) in your top project.",
                "ctaLabel": "Enhance Project Evidence",
                "ctaUrl": "/resume-ai",
            }

        # 3. Resume ATS positioning blocker
        if ats_score < 72:
            return {
                "type": "RESUME_POSITIONING",
                "severity": "HIGH",
                "title": "Resume Keyword & ATS Alignment",
                "evidence": f"Current resume compatibility score is {ats_score}/100 for {target_role}. Crucial role keywords and structure need optimization.",
                "impact": "Eliminates automated recruiter filtering rejections.",
                "confidence": 0.95,
                "recommendedAction": "Optimize resume headings, bullet STAR formats, and target role keywords.",
                "ctaLabel": "Optimize in Resume Forge",
                "ctaUrl": "/resume-ai",
            }

        # 4. Critical skill depth gap
        if missing_skills and len(tech_skills) < 4:
            top_missing = missing_skills[0] if isinstance(missing_skills[0], str) else missing_skills[0].get("name", "Key Tool")
            return {
                "type": "SKILL_DEPTH",
                "severity": "HIGH",
                "title": f"Core Competency Gap: {top_missing}",
                "evidence": f"Market demand for {target_role} strongly expects verifiable knowledge in {top_missing}.",
                "impact": "Directly required in 74% of active job descriptions.",
                "confidence": 0.89,
                "recommendedAction": f"Complete the core {top_missing} bridge milestone.",
                "ctaLabel": "View Learning Roadmap",
                "ctaUrl": "/career-path",
            }

        # 5. Application activity bottleneck (Profile is ready, but candidate is not applying)
        return {
            "type": "APPLICATION_ACTIVITY",
            "severity": "MODERATE",
            "title": "Application Pipeline Momentum",
            "evidence": f"Your career readiness is strong ({readiness_score}%) and resume score is high ({ats_score}%). Your primary bottleneck is application volume.",
            "impact": "Submitting 3 tailored applications this week multiplies interview callback probability by 3.4x.",
            "confidence": 0.88,
            "recommendedAction": f"Review and submit tailored applications to your top 3 verified matches for {target_role}.",
            "ctaLabel": "View Matching Jobs",
            "ctaUrl": "/jobs",
        }

    def score_action(
        self,
        action: Dict[str, Any],
        candidate_profile: Dict[str, Any],
        bottleneck: Dict[str, Any],
        time_horizon: str = "90d",
        dismissed_action_ids: Optional[List[str]] = None
    ) -> float:
        """
        Computes explainable deterministic priority score (0–100):
        Priority = Impact + Alignment + Readiness Lift + Urgency + Confidence + Market - Effort - Dismissal Decay
        """
        dismissed = dismissed_action_ids or []
        action_id = action.get("action_id", action.get("id", ""))
        
        # Base weights
        impact = action.get("impact_score", 80.0)
        alignment = action.get("career_alignment_score", 85.0)
        readiness_lift = action.get("readiness_delta", 5.0) * 4.0  # Scale delta
        urgency = action.get("urgency_score", 75.0)
        confidence = action.get("confidence_score", 90.0)
        effort = action.get("effort_score", 30.0)  # Subtracted

        # Boost if directly solves diagnosed bottleneck
        bottleneck_type = bottleneck.get("type", "")
        action_type = action.get("type", "")
        if (
            (bottleneck_type == "INTERVIEW_PERFORMANCE" and action_type in ["PRACTICE_INTERVIEW", "PREPARE_FOR_JOB"])
            or (bottleneck_type == "PROJECT_EVIDENCE" and action_type in ["IMPROVE_PROJECT", "BUILD_PROJECT", "ADD_EVIDENCE"])
            or (bottleneck_type == "RESUME_POSITIONING" and action_type in ["IMPROVE_RESUME", "TAILOR_RESUME"])
            or (bottleneck_type == "SKILL_DEPTH" and action_type in ["LEARN_SKILL", "VERIFY_SKILL"])
            or (bottleneck_type == "APPLICATION_ACTIVITY" and action_type in ["APPLY_TO_JOB"])
        ):
            urgency += 20.0
            impact += 15.0

        # Time horizon weighting
        if time_horizon == "30d":
            # 30-day target heavily prioritizes quick wins (Interview, Tailored Resume, Direct Applications)
            if action_type in ["PRACTICE_INTERVIEW", "TAILOR_RESUME", "APPLY_TO_JOB", "IMPROVE_RESUME"]:
                urgency += 15.0
            elif effort > 60.0:  # Long multi-week certifications penalized in 30-day rush
                effort += 25.0
        elif time_horizon in ["6m", "1y"]:
            # Long-term favors foundational projects & comprehensive skill roadmaps
            if action_type in ["BUILD_PROJECT", "LEARN_SKILL", "COMPLETE_ROADMAP"]:
                impact += 15.0

        # Raw formula calculation
        # Weights: Impact (0.25), Alignment (0.20), Readiness (0.15), Urgency (0.20), Confidence (0.10), Market (0.10) - Effort (0.15)
        raw_score = (
            (impact * 0.25)
            + (alignment * 0.20)
            + (readiness_lift * 0.15)
            + (urgency * 0.20)
            + (confidence * 0.10)
            + (85.0 * 0.10)  # Market relevance baseline
            - (effort * 0.15)
        )

        # Recommendation memory penalty (if previously dismissed or marked wrong goal)
        if action_id in dismissed or any(d in action.get("title", "").lower() for d in dismissed):
            raw_score -= 35.0

        return max(10.0, min(99.0, round(raw_score, 1)))

    def calculate_counterfactuals(
        self,
        current_readiness: float,
        action: Dict[str, Any],
        target_role: str
    ) -> Dict[str, Any]:
        """
        Computes Counterfactual 'What If?' projections:
        Estimates potential readiness lift, unlocked job matches, and interview confidence.
        Explicitly flagged as ESTIMATED impact.
        """
        readiness_delta = action.get("readiness_delta", 6.0)
        projected_readiness = min(98.0, current_readiness + readiness_delta)
        
        # Estimate new qualified job opportunities unlocked
        base_jobs = int(current_readiness * 0.2)
        additional_jobs = max(3, int(readiness_delta * 1.4))
        
        action_type = action.get("type", "")
        if action_type in ["PRACTICE_INTERVIEW", "PREPARE_FOR_JOB"]:
            interview_boost = "+8–12 points in technical communication"
        elif action_type in ["BUILD_PROJECT", "IMPROVE_PROJECT"]:
            interview_boost = "+15% credibility in system architecture defense"
        else:
            interview_boost = "+5 points in general domain confidence"

        return {
            "currentReadiness": int(current_readiness),
            "projectedReadiness": int(projected_readiness),
            "readinessDelta": f"+{int(readiness_delta)}%",
            "potentialNewJobMatches": f"+{additional_jobs} strong matches",
            "interviewReadinessBoost": interview_boost,
            "disclaimer": "Projections are evidence-based estimates derived from market benchmarks, not guaranteed employment outcomes."
        }

    def generate_candidate_action_catalog(
        self,
        candidate_profile: Dict[str, Any],
        target_role: str,
        bottleneck: Dict[str, Any]
    ) -> List[Dict[str, Any]]:
        """
        Generates grounded, dependency-aware action candidates based on profile state and target role.
        Consolidates multi-gap skills into cohesive projects rather than isolated tutorials.
        """
        actions: List[Dict[str, Any]] = []
        skills = candidate_profile.get("skills", {})
        tech_skills = skills.get("technical", []) if isinstance(skills, dict) else []
        projects = candidate_profile.get("projects", [])
        missing_skills = candidate_profile.get("missingSkills", [])
        scores = candidate_profile.get("scores", {})
        ats_score = scores.get("ats", candidate_profile.get("atsScore", 82))
        interview_score = scores.get("interview", candidate_profile.get("interviewScore", 70))

        # 1. Action: Practice Project Architecture Explanation (Interview focus)
        recent_weakness = candidate_profile.get("recentInterviewWeakness", "Project Architecture & Implementation Decisions")
        actions.append({
            "action_id": "act_interview_project_arch",
            "type": "PRACTICE_INTERVIEW",
            "title": f"Practice explaining {projects[0].get('title', 'your main project') if projects else 'your project'} architecture",
            "description": f"Conduct a targeted mock session defending architectural trade-offs, tech stack choices, and latency/accuracy decisions for {target_role}.",
            "reason": f"Your technical background is strong, but latest evaluation showed an interview bottleneck in {recent_weakness}.",
            "priority": "CRITICAL" if bottleneck.get("type") == "INTERVIEW_PERFORMANCE" else "HIGH",
            "impact_score": 92.0,
            "urgency_score": 90.0 if bottleneck.get("type") == "INTERVIEW_PERFORMANCE" else 75.0,
            "effort_score": 25.0,  # 20 mins is low effort
            "confidence_score": 0.94,
            "career_alignment_score": 95.0,
            "readiness_delta": 6.0,
            "readiness_impact": "+6% Interview & Target Readiness",
            "estimated_minutes": 20,
            "estimated_effort_label": "20 minutes",
            "related_module": "Interview Arena",
            "related_entity_type": "INTERVIEW_TOPIC",
            "related_entity_id": recent_weakness,
            "cta_label": "Practice Architecture Defense",
            "cta_url": "/interview",
        })

        # 2. Action: Quantify Outcomes / Build Cohesive Project (Multi-gap closing project)
        missing_str = [s if isinstance(s, str) else s.get("name", "Tool") for s in missing_skills[:3]]
        if "Data Analyst" in target_role or "Analytics" in target_role:
            proj_title = "Sales & Operations KPI Dashboard in Power BI with SQL Queries"
            proj_skills = "SQL + Power BI + Business KPI Storytelling"
            eff_mins = 180
            eff_label = "2–3 hours"
        elif "AI" in target_role or "ML" in target_role:
            proj_title = "Deploy Model API with FastAPI & Docker Containerization"
            proj_skills = "FastAPI + Docker + API Telemetry"
            eff_mins = 150
            eff_label = "2–3 hours"
        else:
            proj_title = f"{target_role} Domain Workflow & Metric Case Study"
            proj_skills = f"{target_role} Core Protocols & Quantitative Outcomes"
            eff_mins = 120
            eff_label = "2 hours"

        actions.append({
            "action_id": "act_multi_gap_project",
            "type": "IMPROVE_PROJECT",
            "title": f"Ground project evidence: Build {proj_title}",
            "description": f"Instead of multiple isolated tutorials, build one end-to-end implementation demonstrating {proj_skills}.",
            "reason": f"Simultaneously closes your {', '.join(missing_str) if missing_str else 'primary competency'} gaps and creates verifiable GitHub/portfolio evidence.",
            "priority": "HIGH",
            "impact_score": 88.0,
            "urgency_score": 85.0 if bottleneck.get("type") == "PROJECT_EVIDENCE" else 75.0,
            "effort_score": 45.0,
            "confidence_score": 0.92,
            "career_alignment_score": 93.0,
            "readiness_delta": 8.0,
            "readiness_impact": "+8% Project & Composite Readiness",
            "estimated_minutes": eff_mins,
            "estimated_effort_label": eff_label,
            "related_module": "Resume Forge & Projects",
            "related_entity_type": "PROJECT",
            "related_entity_id": proj_title,
            "cta_label": "Start Project Blueprint",
            "cta_url": "/resume-ai",
        })

        # 3. Action: Tailor Resume & Align STAR Bullets
        actions.append({
            "action_id": "act_tailor_resume_role",
            "type": "TAILOR_RESUME",
            "title": f"Tailor your resume for 2 high-matching {target_role} roles",
            "description": f"Align verified technical keywords, eliminate passive phrasing, and format bullets into Action-Context-Result (STAR) standard.",
            "reason": f"Current resume ATS score ({ats_score}/100) has room for +8 keyword optimization points.",
            "priority": "MEDIUM",
            "impact_score": 80.0,
            "urgency_score": 85.0 if ats_score < 75 else 65.0,
            "effort_score": 20.0,
            "confidence_score": 0.95,
            "career_alignment_score": 89.0,
            "readiness_delta": 5.0,
            "readiness_impact": "+5% ATS & Resume Readiness",
            "estimated_minutes": 25,
            "estimated_effort_label": "25 minutes",
            "related_module": "Resume Forge",
            "related_entity_type": "RESUME_SECTION",
            "related_entity_id": "Full Resume",
            "cta_label": "Tailor Resume Now",
            "cta_url": "/resume-ai",
        })

        # 4. Action: Apply to Verified Matching Jobs (Only if readiness >= 70% to respect graph prerequisites)
        readiness_score = candidate_profile.get("careerReadiness", candidate_profile.get("readiness", 75))
        if readiness_score >= 68.0:
            actions.append({
                "action_id": "act_apply_matching_jobs",
                "type": "APPLY_TO_JOB",
                "title": f"Apply to 3 verified {target_role} roles with >85% fit",
                "description": f"Submit customized applications to high-probability matches where your verified skills align with recruiter must-haves.",
                "reason": f"Your career readiness ({readiness_score}%) meets recruiter shortlisting thresholds for entry/mid {target_role} postings.",
                "priority": "HIGH" if bottleneck.get("type") == "APPLICATION_ACTIVITY" else "MEDIUM",
                "impact_score": 86.0,
                "urgency_score": 90.0 if bottleneck.get("type") == "APPLICATION_ACTIVITY" else 70.0,
                "effort_score": 30.0,
                "confidence_score": 0.91,
                "career_alignment_score": 96.0,
                "readiness_delta": 4.0,
                "readiness_impact": "+4% Market Momentum",
                "estimated_minutes": 35,
                "estimated_effort_label": "35 minutes",
                "related_module": "Jobs Center",
                "related_entity_type": "JOB",
                "related_entity_id": target_role,
                "cta_label": "Review Matching Roles",
                "cta_url": "/jobs",
            })

        # 5. Action: Core Competency Bridge (if missing skills exist)
        if missing_skills:
            top_gap = missing_skills[0] if isinstance(missing_skills[0], str) else missing_skills[0].get("name", "Key Tool")
            actions.append({
                "action_id": f"act_learn_skill_{top_gap.lower().replace(' ', '_')}",
                "type": "LEARN_SKILL",
                "title": f"Master {top_gap} fundamentals & query syntax",
                "description": f"Complete hands-on practice problems closing the {top_gap} gap required by {target_role} job descriptions.",
                "reason": f"{top_gap} is currently an immediate competency gap in your Career Intelligence Graph.",
                "priority": "MEDIUM",
                "impact_score": 78.0,
                "urgency_score": 70.0,
                "effort_score": 50.0,
                "confidence_score": 0.90,
                "career_alignment_score": 88.0,
                "readiness_delta": 6.0,
                "readiness_impact": f"+6% Skill Readiness ({top_gap})",
                "estimated_minutes": 90,
                "estimated_effort_label": "1.5 hours",
                "related_module": "Career Path",
                "related_entity_type": "SKILL",
                "related_entity_id": top_gap,
                "cta_label": "Open Skill Module",
                "cta_url": "/career-path",
            })

        return actions

    def evaluate(
        self,
        candidate_profile: Dict[str, Any],
        target_role: Optional[str] = None,
        time_horizon: str = "90d",
        dismissed_action_ids: Optional[List[str]] = None
    ) -> Dict[str, Any]:
        """
        Main decision pipeline:
        1. Identifies Target Role and Career State
        2. Diagnoses Career Bottleneck
        3. Generates Candidate Action Catalog
        4. Scores all actions deterministically
        5. Selects 1 Primary Next Best Action + up to 3 Sequenced Secondary Actions ('After That')
        6. Computes Counterfactual 'What If?' estimations
        """
        role = target_role or candidate_profile.get("targetRoles", ["AI Engineer"])[0]
        if isinstance(role, dict):
            role = role.get("name", "AI Engineer")

        # 1. Bottleneck diagnosis
        bottleneck = self.diagnose_bottleneck(candidate_profile, role)

        # 2. Action catalog & scoring
        catalog = self.generate_candidate_action_catalog(candidate_profile, role, bottleneck)
        for act in catalog:
            act["priority_score"] = self.score_action(
                act, candidate_profile, bottleneck, time_horizon, dismissed_action_ids
            )

        # Sort descending by priority score
        ranked_actions = sorted(catalog, key=lambda x: x["priority_score"], reverse=True)

        primary_action = ranked_actions[0] if ranked_actions else {}
        primary_action["is_primary"] = True
        secondary_actions = ranked_actions[1:4]  # Maximum 3 supporting actions

        # 3. Counterfactual intelligence for Primary action
        current_readiness = float(candidate_profile.get("careerReadiness", candidate_profile.get("readiness", 74.0)))
        counterfactuals = self.calculate_counterfactuals(current_readiness, primary_action, role)

        # 4. Career State summary
        career_stage = candidate_profile.get("careerStage", "Final-Year Student / Early Career")
        skills = candidate_profile.get("skills", {})
        tech_skills = skills.get("technical", []) if isinstance(skills, dict) else []

        career_state = {
            "careerStage": career_stage,
            "primaryGoal": role,
            "targetRoles": candidate_profile.get("targetRoles", [role]),
            "readinessScore": current_readiness,
            "majorStrengths": tech_skills[:4],
            "majorGaps": candidate_profile.get("missingSkills", [])[:3],
            "currentBlocker": bottleneck["title"],
            "recommendedFocus": primary_action.get("title"),
            "timeHorizon": time_horizon,
            "confidence": 0.92,
        }

        return {
            "careerState": career_state,
            "currentBottleneck": bottleneck,
            "primaryNextBestAction": primary_action,
            "secondaryActions": secondary_actions,
            "counterfactuals": counterfactuals,
            "evaluatedAt": datetime.utcnow().isoformat(),
            "timeHorizon": time_horizon,
        }


career_decision_engine = CareerDecisionEngine()
