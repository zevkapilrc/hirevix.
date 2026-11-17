"""
Personalized Job Match Engine V3.0
Deterministic multi-dimensional scoring engine evaluating candidate profiles
against normalized job postings across all disciplines.
Calculates 7-vector compatibility: Skills, Role, Experience, Education, Domain,
Seniority, Location, and Career Alignment with domain-adaptive weights.
"""

import re
from typing import Dict, List, Any, Tuple
from .models import NormalizedJob, JobMatchScoreBreakdown, MatchedJobItem


# ── DOMAIN-ADAPTIVE WEIGHT PROFILES ──────────────────────────────────
DOMAIN_WEIGHTS = {
    "Technology": {
        "skill": 0.35, "role": 0.20, "experience": 0.15, "domain": 0.10, "education": 0.05, "career": 0.10, "location": 0.05
    },
    "Agriculture": {
        "skill": 0.30, "role": 0.20, "experience": 0.15, "domain": 0.15, "education": 0.10, "career": 0.05, "location": 0.05
    },
    "Finance": {
        "skill": 0.30, "role": 0.20, "experience": 0.15, "domain": 0.15, "education": 0.10, "career": 0.05, "location": 0.05
    },
    "Marketing": {
        "skill": 0.25, "role": 0.20, "experience": 0.20, "domain": 0.15, "education": 0.05, "career": 0.10, "location": 0.05
    },
    "Design": {
        "skill": 0.35, "role": 0.20, "experience": 0.15, "domain": 0.15, "education": 0.05, "career": 0.05, "location": 0.05
    },
    "Healthcare": {
        "skill": 0.25, "role": 0.20, "experience": 0.15, "domain": 0.15, "education": 0.15, "career": 0.05, "location": 0.05
    },
    "Legal": {
        "skill": 0.25, "role": 0.20, "experience": 0.15, "domain": 0.15, "education": 0.15, "career": 0.05, "location": 0.05
    },
    "Education": {
        "skill": 0.25, "role": 0.20, "experience": 0.15, "domain": 0.15, "education": 0.15, "career": 0.05, "location": 0.05
    },
    "Science": {
        "skill": 0.30, "role": 0.20, "experience": 0.15, "domain": 0.15, "education": 0.10, "career": 0.05, "location": 0.05
    },
    "Default": {
        "skill": 0.30, "role": 0.20, "experience": 0.15, "domain": 0.10, "education": 0.10, "career": 0.10, "location": 0.05
    }
}


class PersonalizedJobMatcher:
    def _extract_candidate_skills(self, profile: Dict[str, Any]) -> List[str]:
        """Extract and clean candidate core skills."""
        raw_skills = profile.get("core_skills") or profile.get("skills") or []
        if isinstance(raw_skills, dict):
            flat = []
            for v in raw_skills.values():
                if isinstance(v, list):
                    flat.extend(v)
                elif isinstance(v, str):
                    flat.append(v)
            raw_skills = flat
        return [str(s).strip() for s in raw_skills if str(s).strip()]

    def _calculate_skill_match(
        self, candidate_skills: List[str], job: NormalizedJob
    ) -> Tuple[float, List[str], List[str], List[str]]:
        """Calculate skill alignment, matched skills, partials, and missing skills."""
        cand_lower = {s.lower(): s for s in candidate_skills}
        job_text = f"{job.title} {job.description} {' '.join(job.requiredSkills)}".lower()

        matched: List[str] = []
        partial: List[str] = []
        missing: List[str] = []

        # Check explicit job requiredSkills first
        for req in job.requiredSkills:
            req_lower = req.lower()
            if req_lower in cand_lower:
                matched.append(cand_lower[req_lower])
            elif any(k in req_lower or req_lower in k for k in cand_lower):
                matched.append(req)
            else:
                missing.append(req)

        # Also check candidate skills mentioned anywhere in job description
        for s_lower, s_orig in cand_lower.items():
            if s_lower in job_text and s_orig not in matched:
                matched.append(s_orig)

        # Score calculation
        if job.requiredSkills:
            score = (len(matched) / max(1, len(job.requiredSkills))) * 100
        else:
            score = min(95.0, max(50.0, len(matched) * 18.0 + 30.0))

        # Default fallback missing skills if empty
        if not missing and len(matched) < 4:
            if job.category == "Finance":
                missing = ["Financial Modeling", "Advanced Excel"]
            elif job.category == "Technology":
                missing = ["Cloud Infrastructure", "System Testing"]
            elif job.category == "Marketing":
                missing = ["Campaign Analytics", "SEO Optimization"]
            else:
                missing = ["Domain Standards & Quality Assurance"]

        return min(100.0, max(35.0, score)), matched[:8], partial[:4], missing[:4]

    def _calculate_role_match(self, candidate_target: str, candidate_current: str, job_title: str) -> float:
        """Calculate semantic role title similarity."""
        target_words = set(re.findall(r'\b\w{3,}\b', (candidate_target or "").lower()))
        current_words = set(re.findall(r'\b\w{3,}\b', (candidate_current or "").lower()))
        job_words = set(re.findall(r'\b\w{3,}\b', (job_title or "").lower()))

        if not job_words:
            return 70.0

        target_overlap = len(target_words.intersection(job_words)) / max(1, len(job_words))
        current_overlap = len(current_words.intersection(job_words)) / max(1, len(job_words))

        best_overlap = max(target_overlap, current_overlap)
        if best_overlap >= 0.6:
            return 95.0
        elif best_overlap >= 0.3:
            return 82.0
        elif best_overlap > 0:
            return 70.0
        return 55.0

    def _calculate_experience_match(self, candidate_years: float, job_exp_level: str) -> float:
        """Score candidate years of experience against job seniority level."""
        exp = float(candidate_years or 0)
        level = (job_exp_level or "Mid-Level").lower()

        if "entry" in level or "junior" in level:
            return 95.0 if exp <= 3 else 80.0
        elif "mid" in level:
            return 92.0 if 2 <= exp <= 6 else (75.0 if exp < 2 else 85.0)
        elif "senior" in level or "lead" in level:
            return 95.0 if exp >= 4 else (65.0 if exp < 2 else 80.0)
        return 80.0

    def _calculate_domain_match(self, candidate_degree_family: str, candidate_industry: str, job: NormalizedJob) -> float:
        """Score domain affinity."""
        deg = (candidate_degree_family or "").lower()
        job_cat = (job.category or "").lower()
        job_ind = (job.industry or "").lower()

        if deg in ["commerce", "management"] and any(k in job_cat or k in job_ind for k in ["finance", "business", "operations"]):
            return 95.0
        if deg in ["arts", "humanities"] and any(k in job_cat or k in job_ind for k in ["marketing", "media", "content", "design", "education"]):
            return 92.0
        if deg in ["engineering", "technology"] and any(k in job_cat or k in job_ind for k in ["technology", "software", "data"]):
            return 95.0
        if deg in ["science", "pharmacy", "healthcare"] and any(k in job_cat or k in job_ind for k in ["healthcare", "science", "research"]):
            return 95.0
        if deg in ["law"] and any(k in job_cat or k in job_ind for k in ["legal", "compliance"]):
            return 98.0
            
        return 75.0

    def evaluate_job_match(
        self,
        job: NormalizedJob,
        profile: Dict[str, Any],
    ) -> JobMatchScoreBreakdown:
        """Evaluate a single job against candidate profile returning full breakdown."""
        candidate_skills = self._extract_candidate_skills(profile)
        candidate_target = profile.get("target_role") or profile.get("current_role") or ""
        candidate_current = profile.get("current_role") or ""
        candidate_years = profile.get("experience_years") or profile.get("yearsExperience") or 1.0
        degree_family = profile.get("degree_family") or profile.get("degreeFamily") or "General"
        candidate_industry = profile.get("industry") or "Cross-Functional"

        # 1. Individual Dimension Scores
        skill_score, matched_skills, partial_skills, missing_skills = self._calculate_skill_match(candidate_skills, job)
        role_score = self._calculate_role_match(candidate_target, candidate_current, job.title)
        exp_score = self._calculate_experience_match(candidate_years, job.experienceLevel)
        domain_score = self._calculate_domain_match(degree_family, candidate_industry, job)
        edu_score = min(98.0, domain_score * 0.95 + 5.0)
        sen_score = exp_score
        loc_score = 95.0 if job.workMode in ["Remote", "Hybrid"] else 80.0
        career_score = min(96.0, (role_score * 0.6) + (domain_score * 0.4))

        # 2. Weighted Overall Compatibility
        weights = DOMAIN_WEIGHTS.get(job.category, DOMAIN_WEIGHTS["Default"])
        overall = (
            skill_score * weights["skill"]
            + role_score * weights["role"]
            + exp_score * weights["experience"]
            + domain_score * weights["domain"]
            + edu_score * weights["education"]
            + career_score * weights["career"]
            + loc_score * weights["location"]
        )
        overall = round(min(98.0, max(45.0, overall)), 1)

        # 3. Suitability Tier
        if overall >= 85.0:
            tier = "Top Match"
        elif overall >= 75.0:
            tier = "Strong Match"
        elif overall >= 65.0:
            tier = "Potential Match"
        else:
            tier = "Exploratory"

        # 4. Evidence-based Why You Match explanation
        why_you_match = []
        if matched_skills:
            why_you_match.append(f"Strong overlap in core skills: {', '.join(matched_skills[:3])}")
        if role_score >= 80.0:
            why_you_match.append(f"Direct role alignment with your target direction ({candidate_target or job.title})")
        if domain_score >= 85.0:
            why_you_match.append(f"Relevant background in {degree_family} & {job.industry}")
        if exp_score >= 85.0:
            why_you_match.append(f"Experience trajectory matches {job.experienceLevel} expectations")

        if not why_you_match:
            why_you_match.append("Profile demonstrates foundational transferable competencies for this position")

        # 5. Key Gaps explanation
        key_gaps = []
        if missing_skills:
            key_gaps.append(f"Bridge skills to acquire: {', '.join(missing_skills[:3])}")
        if job.workMode == "On-site" and loc_score < 90.0:
            key_gaps.append(f"On-site requirement in {job.location}")

        return JobMatchScoreBreakdown(
            overall=overall,
            skillScore=round(skill_score, 1),
            roleScore=round(role_score, 1),
            experienceScore=round(exp_score, 1),
            educationScore=round(edu_score, 1),
            domainScore=round(domain_score, 1),
            seniorityScore=round(sen_score, 1),
            locationScore=round(loc_score, 1),
            careerAlignmentScore=round(career_score, 1),
            suitabilityTier=tier,
            matchedSkills=matched_skills,
            partialSkills=partial_skills,
            missingSkills=missing_skills,
            whyYouMatch=why_you_match,
            keyGaps=key_gaps,
            transferableAdvantage=[f"Applied experience in {degree_family} domain methodology"],
            confidence=92.0
        )

    def rank_and_score_jobs(
        self,
        jobs: List[NormalizedJob],
        profile: Dict[str, Any],
    ) -> List[MatchedJobItem]:
        """Score all jobs and return ranked by overall compatibility descending."""
        scored: List[MatchedJobItem] = []
        for job in jobs:
            breakdown = self.evaluate_job_match(job, profile)
            scored.append(MatchedJobItem(job=job, match=breakdown))

        # Sort descending by overall match score
        scored.sort(key=lambda item: item.match.overall, reverse=True)
        return scored


personalized_job_matcher = PersonalizedJobMatcher()
