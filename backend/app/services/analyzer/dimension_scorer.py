"""
Explainable 6-Dimension Hirevix Estimate Scorer & Evidence-Grounded Job Match Analyzer.

Strict Rules:
- Never modifies or replaces the existing 28-point deterministic ATS engine.
- Clearly labels every dimension score as a Hirevix estimate — NEVER claiming third-party ATS internals.
- Distinguishes exact keyword matches, semantic/taxonomy matches, weak-evidence skills,
  and missing qualifications without rewarding keyword stuffing.
"""

from __future__ import annotations

import re
from typing import Any, Dict, List, Optional

from ..parser.nlp_service import SKILLS_TAXONOMY, resume_nlp_service
from ..parser.resume_profile_schema import ResumeProfile


ESTIMATE_DISCLAIMER = (
    "Hirevix scores are transparent deterministic estimates derived from parsed document structure "
    "and evidence. They do not represent proprietary internal scores of third-party ATS software."
)

JOB_MATCH_DISCLAIMER = (
    "Estimated role alignment measures evidence-backed skill and experience coverage. "
    "High alignment improves application clarity but does not guarantee an interview."
)


def compute_six_dimension_estimates(
    resume_profile: ResumeProfile,
    ats_result: Dict[str, Any],
    scoring_result: Dict[str, Any],
    grammar_result: Dict[str, Any],
    formatting_result: Dict[str, Any],
    job_match_intel: Optional[Dict[str, Any]] = None,
) -> Dict[str, Any]:
    """Compute the 6 explainable Hirevix estimate dimensions without inventing unsupported metrics."""
    scores_map = scoring_result.get("scores", {})
    meta = resume_profile.extraction_metadata
    exp_metrics = resume_profile.experience_metrics

    # A. ATS Compatibility
    ats_comp = round(
        min(
            100.0,
            max(
                0.0,
                float(scores_map.get("atsCompatibility", ats_result.get("overall_score", 60.0)))
                * (0.85 + 0.15 * float(meta.quality_score)),
            ),
        ),
        1,
    )

    # B. Content Quality
    content_q = round(
        min(
            100.0,
            (
                float(scores_map.get("grammarClarity", grammar_result.get("score", 70.0))) * 0.35
                + float(scores_map.get("contentImpact", 65.0)) * 0.45
                + float(scores_map.get("professionalSummary", 60.0)) * 0.20
            ),
        ),
        1,
    )

    # C. Skills Relevance (weighted by evidence status — demonstrated > explicit > inferred)
    demonstrated = sum(1 for s in resume_profile.skills if s.validation_status == "demonstrated")
    explicit = sum(1 for s in resume_profile.skills if s.validation_status == "explicitly_mentioned")
    inferred = sum(1 for s in resume_profile.skills if s.validation_status == "contextually_inferred")
    raw_skill_pts = min(100.0, demonstrated * 11.0 + explicit * 5.0 + inferred * 1.5)
    skills_rel = round(
        min(100.0, raw_skill_pts * 0.65 + float(scores_map.get("technicalSkills", 60.0)) * 0.35),
        1,
    )

    # D. Experience Quality
    exp_count = len(resume_profile.experience)
    ach_count = sum(len(e.achievements) for e in resume_profile.experience)
    if exp_count > 0:
        exp_q = round(
            min(
                100.0,
                40.0
                + min(30.0, exp_metrics.total_professional_months * 0.6)
                + min(30.0, ach_count * 7.5),
            ),
            1,
        )
    else:
        exp_q = round(float(scores_map.get("experience", 35.0)) * 0.5, 1)

    # E. Project Quality
    proj_count = len(resume_profile.projects)
    proj_with_tech = sum(1 for p in resume_profile.projects if len(p.technologies) > 0)
    proj_with_outcomes = sum(1 for p in resume_profile.projects if len(p.outcomes) > 0)
    if proj_count > 0:
        proj_q = round(
            min(
                100.0,
                35.0 + min(25.0, proj_count * 8.0) + min(20.0, proj_with_tech * 8.0) + min(20.0, proj_with_outcomes * 10.0),
            ),
            1,
        )
    else:
        proj_q = 25.0

    # F. Job-Specific Match
    has_jd = bool(job_match_intel and job_match_intel.get("provided"))
    jd_score = float(job_match_intel.get("overall_estimated_match", 0.0)) if has_jd else None

    return {
        "is_estimate": True,
        "disclaimer": ESTIMATE_DISCLAIMER,
        "dimensions": {
            "ats_compatibility": {
                "score": ats_comp,
                "label": "ATS Compatibility (Estimated)",
                "explanation": f"Derived from reading order, {len(resume_profile.sections)} detected sections, contact anchors, and {round(meta.quality_score * 100)}% parse quality.",
            },
            "content_quality": {
                "score": content_q,
                "label": "Content Quality (Estimated)",
                "explanation": "Evaluates clarity, active action verbs, summary presence, and measurable impact.",
            },
            "skills_relevance": {
                "score": skills_rel,
                "label": "Skills Relevance (Estimated)",
                "explanation": f"{demonstrated} skills demonstrated in experience/projects, {explicit} explicitly listed, {inferred} contextually inferred.",
            },
            "experience_quality": {
                "score": exp_q,
                "label": "Experience Quality (Estimated)",
                "explanation": (
                    f"{exp_count} roles verified totaling {exp_metrics.total_professional_months} non-overlapping professional months"
                    + (f" ({exp_metrics.internship_months} internship months separated)." if exp_metrics.internship_months else ".")
                ),
            },
            "project_quality": {
                "score": proj_q,
                "label": "Project Quality (Estimated)",
                "explanation": f"{proj_count} projects ({proj_with_tech} with grounded technologies, {proj_with_outcomes} with quantified outcomes).",
            },
            "job_specific_match": {
                "score": jd_score,
                "label": "Job-Specific Match (Estimated)",
                "status": "evaluated" if has_jd else "not_provided",
                "explanation": (
                    job_match_intel.get("summary")
                    if has_jd
                    else "Paste a real job description to evaluate required/preferred skill coverage."
                ),
            },
        },
    }


def _split_jd_required_vs_preferred(jd_text: str) -> Dict[str, List[str]]:
    """Extract canonical skills mentioned in JD, splitting Required vs Preferred sections when headings exist."""
    if not jd_text or not jd_text.strip():
        return {"required": [], "preferred": []}

    lines = jd_text.splitlines()
    mode = "required"
    req_chunks: List[str] = []
    pref_chunks: List[str] = []

    for line in lines:
        low = line.strip().lower()
        if any(k in low for k in ["preferred", "nice to have", "bonus", "plus", "good to have", "optional"]):
            mode = "preferred"
        elif any(k in low for k in ["required", "must have", "requirements", "qualifications", "minimum", "what you bring"]):
            mode = "required"
        if mode == "preferred":
            pref_chunks.append(line)
        else:
            req_chunks.append(line)

    req_blob = "\n".join(req_chunks)
    pref_blob = "\n".join(pref_chunks)

    req_skills = [
        s.normalized_name
        for s in resume_nlp_service.extract_skills_with_evidence(req_blob, sections={"skills": req_blob})
    ]
    pref_skills = [
        s.normalized_name
        for s in resume_nlp_service.extract_skills_with_evidence(pref_blob, sections={"skills": pref_blob})
        if s.normalized_name not in req_skills
    ]
    return {"required": req_skills, "preferred": pref_skills}


def evaluate_job_match_intelligence(
    resume_profile: ResumeProfile,
    raw_text: str,
    job_description: Optional[str],
) -> Dict[str, Any]:
    """
    Compare ResumeProfile against a real job description.
    Distinguishes exact_matches, semantic_matches, weak_evidence_skills, and missing skills
    while preventing keyword-stuffing inflation.
    """
    if not job_description or len(job_description.strip()) < 15:
        return {
            "provided": False,
            "overall_estimated_match": None,
            "disclaimer": JOB_MATCH_DISCLAIMER,
            "summary": "No job description provided.",
            "exact_matches": [],
            "semantic_matches": [],
            "weak_evidence_skills": [],
            "missing_required_skills": [],
            "missing_preferred_skills": [],
            "section_relevance": {},
        }

    jd_reqs = _split_jd_required_vs_preferred(job_description)
    req_skills = jd_reqs["required"]
    pref_skills = jd_reqs["preferred"]

    # Map candidate skill -> Item
    cand_map = {s.normalized_name.lower(): s for s in resume_profile.skills}
    cand_categories: Dict[str, List[str]] = {}
    for s in resume_profile.skills:
        cand_categories.setdefault(s.category, []).append(s.normalized_name)

    exact_matches: List[Dict[str, Any]] = []
    semantic_matches: List[Dict[str, Any]] = []
    weak_evidence_skills: List[Dict[str, Any]] = []
    missing_required: List[str] = []
    missing_preferred: List[str] = []

    def _classify_target(skill_name: str, is_required: bool):
        key = skill_name.lower()
        cand_item = cand_map.get(key)
        if cand_item:
            if cand_item.validation_status == "demonstrated":
                exact_matches.append({
                    "skill": skill_name,
                    "tier": "required" if is_required else "preferred",
                    "evidence_status": cand_item.validation_status,
                    "evidence": cand_item.evidence_sentence,
                })
                return 1.0
            else:
                # Only mentioned in skills/summary without project/experience proof -> weak evidence!
                weak_evidence_skills.append({
                    "skill": skill_name,
                    "tier": "required" if is_required else "preferred",
                    "reason": f"Listed in {cand_item.source_section} but not yet demonstrated in Experience/Projects bullets.",
                })
                exact_matches.append({
                    "skill": skill_name,
                    "tier": "required" if is_required else "preferred",
                    "evidence_status": cand_item.validation_status,
                    "evidence": cand_item.evidence_sentence,
                })
                return 0.65

        # Check semantic/same-category taxonomy transfer (partial credit only; still flag absent skill honestly)
        target_cat = SKILLS_TAXONOMY.get(skill_name, ("", []))[0]
        same_cat = cand_categories.get(target_cat, []) if target_cat else []
        if same_cat:
            semantic_matches.append({
                "skill": skill_name,
                "required_skill": skill_name,
                "matched_via": same_cat[:3],
                "category": target_cat,
                "note": f"Related {target_cat.replace('_', ' ')} capability present, though {skill_name} itself is absent.",
            })
            if is_required:
                missing_required.append(skill_name)
            else:
                missing_preferred.append(skill_name)
            return 0.35

        if is_required:
            missing_required.append(skill_name)
        else:
            missing_preferred.append(skill_name)
        return 0.0

    req_points = sum(_classify_target(sk, True) for sk in req_skills)
    pref_points = sum(_classify_target(sk, False) for sk in pref_skills)

    req_coverage = round((req_points / len(req_skills)) * 100.0, 1) if req_skills else None
    pref_coverage = round((pref_points / len(pref_skills)) * 100.0, 1) if pref_skills else None

    # Keyword overlap capped against stuffing (unique normalized JD words vs unique resume words)
    stop = {"with", "from", "that", "this", "have", "will", "your", "team", "work", "experience", "skills", "role", "years"}
    jd_tokens = {w for w in re.findall(r"\b[a-zA-Z]{4,}\b", job_description.lower()) if w not in stop}
    res_tokens = set(re.findall(r"\b[a-zA-Z]{4,}\b", (raw_text or "").lower()))
    lexical_overlap = round((len(jd_tokens & res_tokens) / max(1, min(len(jd_tokens), 40))) * 100.0, 1)

    if req_skills:
        base_score = (req_coverage or 0.0) * 0.72 + (pref_coverage if pref_coverage is not None else (req_coverage or 0.0)) * 0.13 + min(100.0, lexical_overlap) * 0.15
    else:
        base_score = min(100.0, lexical_overlap)

    overall_est = round(max(0.0, min(98.0, base_score)), 1)

    # Section relevance audit
    section_relevance: Dict[str, Any] = {}
    for sec_name in ["experience", "projects", "skills", "education", "summary"]:
        sec_obj = resume_profile.sections.get(sec_name)
        sec_text = sec_obj.content.lower() if sec_obj else ""
        sec_hits = [sk for sk in (req_skills + pref_skills) if sk.lower() in sec_text]
        section_relevance[sec_name] = {
            "present": bool(sec_obj),
            "matched_jd_skills": sec_hits[:8],
            "relevance_level": "high" if len(sec_hits) >= 2 else ("moderate" if sec_hits else "low"),
        }

    suggestions: List[str] = []
    if missing_required:
        suggestions.append(
            f"Address missing required competencies only if genuinely held: {', '.join(missing_required[:5])}."
        )
    if weak_evidence_skills:
        suggestions.append(
            f"Substantiate listed skills inside Experience or Projects bullets: {', '.join(w['skill'] for w in weak_evidence_skills[:4])}."
        )
    if not resume_profile.experience and not resume_profile.projects:
        suggestions.append("Add structured Work Experience or Project entries with measurable engineering outcomes.")

    return {
        "provided": True,
        "overall_estimated_match": overall_est,
        "required_skill_coverage_pct": req_coverage,
        "preferred_skill_coverage_pct": pref_coverage,
        "disclaimer": JOB_MATCH_DISCLAIMER,
        "summary": (
            f"Estimated {overall_est}% match ({len(exact_matches)} exact, "
            f"{len(semantic_matches)} semantic, {len(missing_required)} missing required skills)."
        ),
        "exact_matches": exact_matches,
        "semantic_matches": semantic_matches,
        "weak_evidence_skills": weak_evidence_skills,
        "missing_required_skills": missing_required,
        "missing_preferred_skills": missing_preferred,
        "section_relevance": section_relevance,
        "improvement_suggestions": suggestions,
    }
