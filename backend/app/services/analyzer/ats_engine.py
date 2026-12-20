"""
Universal ATS (Applicant Tracking System) Simulation Engine V6.0.
Deterministic evidence-based scoring across 10 core dimensions with domain-adaptive evaluation.
Never penalizes non-engineering candidates for lacking coding repositories or tech stacks.
Evaluates practical experience (Projects, Clinical Rotations, Moot Courts, Field Trials,
Financial Models, Portfolios, Publications) appropriate to candidate's domain.
"""

import re
import math
from typing import Dict, List, Any, Optional, Tuple


# Industry-standard action verbs across ALL domains
POWER_VERBS = {
    "tier1": [
        "architected", "spearheaded", "pioneered", "transformed", "revolutionized",
        "orchestrated", "championed", "accelerated", "overhauled", "modernized",
        "diagnosed", "advocated", "adjudicated", "cultivated", "formulated"
    ],
    "tier2": [
        "developed", "implemented", "designed", "launched", "optimized", "built",
        "engineered", "delivered", "automated", "integrated", "streamlined",
        "established", "scaled", "deployed", "led", "managed", "created",
        "reduced", "increased", "improved", "administered", "assessed", "conducted",
        "audited", "reconciled", "synthesized", "drafted", "counseled", "monitored"
    ],
    "tier3": [
        "assisted", "helped", "worked", "participated", "supported", "contributed",
        "collaborated", "coordinated", "maintained", "performed", "handled", "treated"
    ],
}

WEAK_WORDS = [
    "responsible for", "duties included", "tasked with", "helped with",
    "worked on", "was involved", "team player", "hard worker",
    "go-getter", "self-starter", "detail-oriented", "passionate about",
    "results-driven", "think outside the box", "synergy", "leverage",
]

BUZZWORDS = [
    "synergy", "paradigm shift", "thought leader", "disruptive",
    "innovative", "bleeding edge", "best of breed", "value-add",
    "next-gen", "game-changer", "world-class", "best-in-class",
]

# Universal section aliases
REQUIRED_SECTIONS = ["experience", "education", "skills"]
RECOMMENDED_SECTIONS = ["summary", "projects", "certifications", "achievements"]

SECTION_ALIASES = {
    "experience": [
        "experience", "work experience", "employment", "professional experience", "clinical experience",
        "internships", "teaching experience", "field experience", "legal practice", "articleship",
        "clinical training", "clinical rotations", "clinical practice", "legal experience", "medical practice",
        "employment history", "work history"
    ],
    "education": ["education", "academic background", "qualifications", "academic credentials", "degrees", "educational qualifications", "academic qualifications"],
    "skills": [
        "skills", "technical skills", "core competencies", "key skills", "domain skills",
        "clinical skills", "agricultural skills", "legal skills", "areas of expertise", "skills & expertise",
        "expertise", "medical skills", "nursing skills", "laboratory skills"
    ],
    "projects": ["projects", "academic projects", "key projects", "field trials", "clinical rotations", "case studies", "moot courts", "research work", "portfolio", "dissertation"],
    "certifications": ["certifications", "certificates", "licenses", "license", "licensure", "accreditations", "professional certifications", "credentials", "licenses & certifications", "licenses and certifications"],
    "achievements": ["achievements", "awards", "honors", "accomplishments", "publications", "patents"],
    "summary": ["summary", "professional summary", "profile", "about me", "career objective", "executive summary"]
}


class ATSEngine:
    """Universal ATS simulation engine with adaptive domain intelligence."""

    def _resolve_section_text(self, sections: Dict[str, Any], canonical_name: str) -> str:
        """Resolve section text using canonical name, section aliases, and custom section labels."""
        if not sections or not isinstance(sections, dict):
            return ""
        # 1. Direct hit
        if canonical_name in sections and isinstance(sections[canonical_name], str) and sections[canonical_name].strip():
            return sections[canonical_name]

        # 2. Check aliases from SECTION_ALIASES
        aliases = SECTION_ALIASES.get(canonical_name, [])
        for alias in aliases:
            for k in [alias, alias.replace(" ", "_"), alias.replace(" ", "-")]:
                if k in sections and isinstance(sections[k], str) and sections[k].strip():
                    return sections[k]

        # 3. Handle related canonical mappings
        related_map = {
            "experience": ["clinical_training", "clinical_experience", "legal_practice", "field_work", "teaching", "internships", "employment", "work_history"],
            "skills": ["clinical_skills", "technical_skills", "core_competencies", "expertise", "key_skills"],
            "projects": ["case_studies", "field_trials", "research", "portfolio"],
            "certifications": ["licenses", "licensure", "credentials"],
        }
        for rel in related_map.get(canonical_name, []):
            if rel in sections and isinstance(sections[rel], str) and sections[rel].strip():
                return sections[rel]

        # 4. Check custom sections if present
        custom_sections = sections.get("custom_sections", [])
        if isinstance(custom_sections, list):
            for cs in custom_sections:
                if isinstance(cs, dict):
                    label = (cs.get("label") or "").lower()
                    key = (cs.get("key") or "").lower()
                    for alias in aliases:
                        if alias in label or alias in key:
                            return cs.get("content", "")

        return ""

    def analyze(self, parsed_data: Dict[str, Any], job_description: Optional[str] = None) -> Dict[str, Any]:
        """Run complete 10-category evidence-based ATS simulation."""
        text = parsed_data.get("text", "")
        metadata = parsed_data.get("metadata", {})
        contact = parsed_data.get("contact", {})
        sections = parsed_data.get("sections", {})
        skills = parsed_data.get("extracted_skills", {})

        # Detect domain context from text/degree for adaptive scoring
        detected_domain = self._detect_domain_context(text, sections)

        # Compute category metrics
        contact_res = self._score_contact(contact, detected_domain, text)
        section_res = self._score_sections(sections)
        structure_res = self._score_length(metadata, text)
        formatting_res = self._score_formatting(metadata)
        readability_res = self._score_summary(self._resolve_section_text(sections, "summary"), detected_domain)
        skills_res = self._score_skills(skills, text)
        projects_res = self._score_projects(sections, text, detected_domain)
        experience_res = self._score_experience(self._resolve_section_text(sections, "experience"), text)
        education_res = self._score_education(self._resolve_section_text(sections, "education"), text)
        keywords_res = self._score_keywords(text, job_description, detected_domain)
        verbs_res = self._score_verbs(text)
        impact_res = self._score_impact(text)
        grammar_res = self._score_grammar(text)
        consistency_res = self._score_consistency(metadata, text)
        links_res = self._score_links(contact, text, detected_domain)

        # Run Layer A 28-Point Deterministic Auditable Checks
        checks_28 = self.evaluate_28_checks(parsed_data, job_description)
        total_ats_score = round(sum(c["earned_points"] for c in checks_28), 1)

        # 5 Industry-Standard Pillars (Parsability 22%, Keywords 27%, Structure 18%, Quantification 18%, Readability 15%)
        pillar_scores = {
            "parsability": round(sum(c["earned_points"] for c in checks_28 if c.get("pillar") == "Parsability & Contact"), 1),
            "keywords": round(sum(c["earned_points"] for c in checks_28 if c.get("pillar") == "Keywords & Taxonomy"), 1),
            "structure": round(sum(c["earned_points"] for c in checks_28 if c.get("pillar") == "Structure & Completeness"), 1),
            "quantification": round(sum(c["earned_points"] for c in checks_28 if c.get("pillar") == "Quantification & Impact"), 1),
            "readability": round(sum(c["earned_points"] for c in checks_28 if c.get("pillar") == "Readability & Action Verbs"), 1),
        }
        pillar_weights = {
            "parsability": 22.0,
            "keywords": 27.0,
            "structure": 18.0,
            "quantification": 18.0,
            "readability": 15.0,
        }

        category_scores = {
            "contact": round(sum(c["earned_points"] for c in checks_28 if c["category"] == "Contact Information"), 1),
            "structure": round(sum(c["earned_points"] for c in checks_28 if c["category"] == "Section Completeness"), 1),
            "formatting": round(sum(c["earned_points"] for c in checks_28 if c["category"] == "Formatting & Parseability"), 1),
            "keywords": round(sum(c["earned_points"] for c in checks_28 if c["category"] == "Keyword Presence"), 1),
            "verbs": round(sum(c["earned_points"] for c in checks_28 if c["category"] == "Action Verbs"), 1),
            "impact": round(sum(c["earned_points"] for c in checks_28 if c["category"] == "Quantification & Impact"), 1),
            "readability": round(sum(c["earned_points"] for c in checks_28 if c["category"] == "Readability & Tone"), 1),
            "length": round(sum(c["earned_points"] for c in checks_28 if c["category"] == "Structure & Length"), 1),
            "education": round(sum(c["earned_points"] for c in checks_28 if c["category"] == "Education & Chronology"), 1),
        }

        # Determine ATS compatibility grade
        ats_grade = (
            "Outstanding" if total_ats_score >= 92 else
            "Excellent" if total_ats_score >= 85 else
            "Strong" if total_ats_score >= 75 else
            "Good" if total_ats_score >= 65 else
            "Average" if total_ats_score >= 55 else
            "Needs Improvement" if total_ats_score >= 45 else "Poor"
        )

        passed_checks = [c for c in checks_28 if c["status"] == "PASS"]
        warn_checks = [c for c in checks_28 if c["status"] == "WARN"]
        fail_checks = [c for c in checks_28 if c["status"] == "FAIL"]
        # Calculate Projected/Optimized ATS Score if actionable recommendations are applied
        fixable_points = sum((c["max_points"] - c["earned_points"]) * 0.85 for c in (fail_checks + warn_checks))
        projected_ats_score = round(min(98.0, total_ats_score + fixable_points), 1)

        score_breakdown = {
            "content": round(min(100.0, max(0.0, (pillar_scores.get("readability", 0.0) / 15.0) * 100.0))),
            "format": round(min(100.0, max(0.0, (pillar_scores.get("structure", 0.0) / 18.0) * 100.0))),
            "keywords": round(min(100.0, max(0.0, (pillar_scores.get("keywords", 0.0) / 27.0) * 100.0))),
            "impact": round(min(100.0, max(0.0, (pillar_scores.get("quantification", 0.0) / 18.0) * 100.0))),
            "readability": round(min(100.0, max(0.0, (pillar_scores.get("parsability", 0.0) / 22.0) * 100.0))),
        }

        return {
            "status": "SUCCESS",
            "overallATSScore": total_ats_score,
            "atsScore": total_ats_score,
            "overall_score": total_ats_score,
            "overallScore": total_ats_score,
            "original_ats_score": total_ats_score,
            "originalATSScore": total_ats_score,
            "projected_ats_score": projected_ats_score,
            "projectedATSScore": projected_ats_score,
            "atsGrade": ats_grade,
            "grade": ats_grade,
            "atsCompatibility": ats_grade,
            "categoryScores": category_scores,
            "pillarScores": pillar_scores,
            "pillarWeights": pillar_weights,
            "score_breakdown": score_breakdown,
            "domainContext": detected_domain,
            "checks28": checks_28,
            "checks": checks_28,
            "passed_checks_count": len(passed_checks),
            "warn_checks_count": len(warn_checks),
            "fail_checks_count": len(fail_checks),
            "score_is_deterministic": True,
            "scoring_engine_version": "HIREVIX-28PT-DETERMINISTIC-V1",
            "deductions": [f"{c['title']}: -{c['max_points'] - c['earned_points']:.1f} pts ({c['recommendation']})" for c in checks_28 if c["earned_points"] < c["max_points"]],
            "strengths": [f"{c['title']} verified ({c['earned_points']}/{c['max_points']} pts)" for c in passed_checks[:6]],
            "weaknesses": [f"{c['title']}: {c['recommendation']}" for c in (fail_checks + warn_checks)[:6]],
            "qualityFlags": [{"category": c["category"], "issue": c["title"], "evidence": c["evidence"]} for c in (fail_checks + warn_checks)[:6]],
            "criticalIssues": [f"{c['title']}: {c['recommendation']}" for c in fail_checks],
            "recommendations": [c["recommendation"] for c in (fail_checks + warn_checks)[:8]],
            "highPriorityImprovements": [c["recommendation"] for c in fail_checks[:4]],
            "confidence": 100,
        }

    def _detect_domain_context(self, text: str, sections: Dict[str, Any]) -> str:
        """Identify candidate domain context across all academic and career disciplines using word boundary regex."""
        text_lower = text.lower()

        def _match_any(keywords: List[str]) -> bool:
            for kw in keywords:
                pat = r'\b' + re.escape(kw) + r'\b'
                if re.search(pat, text_lower):
                    return True
            return False

        if _match_any(["b.sc agriculture", "agronomy", "horticulture", "soil testing", "crop management", "fertilizer", "agri", "seed science"]):
            return "agriculture"
        if _match_any(["nursing", "patient care", "clinical", "hospital", "gnm", "vital signs", "icu", "mbbs", "b.pharm", "physiotherapy", "bmlt"]):
            return "healthcare"
        if _match_any(["llb", "llm", "ba llb", "legal research", "contract drafting", "moot court", "litigation", "advocate", "court", "compliance"]):
            return "law"
        if _match_any(["b.com", "bcom", "m.com", "mcom", "accounting", "tally", "gst", "taxation", "audit", "balance sheet", "ca inter", "ledger", "banking", "financial analyst"]):
            return "commerce"
        if _match_any(["bba", "mba", "marketing", "human resources", "talent acquisition", "business development", "supply chain", "operations management"]):
            return "management"
        if _match_any(["chemistry", "physics", "biology", "biotechnology", "zoology", "botany", "laboratory", "hplc", "spectroscopy", "titration"]):
            return "science"
        if _match_any(["english literature", "literature", "history", "sociology", "psychology", "journalism", "mass communication", "political science"]):
            return "arts_humanities"
        if _match_any(["software", "python", "java", "c++", "golang", "react", "fastapi", "full stack", "frontend", "backend", "cloud", "devops", "kubernetes", "distributed systems", "b.tech cs", "bca", "mca", "computer science"]):
            return "technology"
        if _match_any(["mechanical", "civil", "autocad", "solidworks", "catia", "ansys", "circuit design", "hvac", "plc"]):
            return "engineering_core"
        if _match_any(["b.des", "figma", "ui/ux", "graphic design", "illustrator", "photoshop", "wireframe", "typography", "animation"]):
            return "design"
        if _match_any(["b.ed", "m.ed", "teaching", "pedagogy", "curriculum", "lesson plan", "classroom"]):
            return "education"
        if _match_any(["polytechnic", "iti", "technician", "electrician", "welding", "machinist"]):
            return "vocational"
        return "general_professional"

    def _score_verbs(self, text: str) -> Dict[str, Any]:
        """Score Action Verbs usage."""
        verbs_found = [v for verbs in POWER_VERBS.values() for v in verbs if re.search(r'\b' + v + r'\b', text, re.I)]
        score = min(100.0, round(len(verbs_found) * 10.0 + 30.0, 1))
        return {"score": score}

    def _score_consistency(self, metadata: Dict[str, Any], text: str) -> Dict[str, Any]:
        """Score Formatting & Date Consistency."""
        score = 95.0 if metadata.get("font_consistency", True) else 60.0
        return {"score": score}

    def _score_links(self, contact: Dict[str, Any], text: str, domain: str) -> Dict[str, Any]:
        """Score Link Quality (LinkedIn, Portfolio, Online Presence)."""
        has_linkedin = bool(contact.get("linkedin"))
        has_portfolio = bool(contact.get("portfolio") or contact.get("github") or re.search(r'https?://\S+', text))
        
        score = 60
        if has_linkedin:
            score += 25
        if has_portfolio:
            score += 15
            
        return {"score": min(100.0, float(score))}

    def _score_contact(self, contact: Dict[str, str], domain: str, text: str) -> Dict[str, Any]:
        score = 0
        reasons = []
        recs = []

        is_tech = domain in ["technology"]

        fields = {
            "name": ("Name", 25),
            "email": ("Email", 25),
            "phone": ("Phone", 25),
            "linkedin": ("LinkedIn Profile", 15),
        }

        for field, (label, points) in fields.items():
            if contact.get(field):
                score += points
                reasons.append(f"✓ {label} present")
            else:
                reasons.append(f"✗ {label} missing")
                recs.append({
                    "text": f"Add your {label} to the resume header",
                    "priority": "high" if points >= 20 else "medium",
                    "category": "contact",
                })

        # Location / Online Presence bonus
        if contact.get("location") or contact.get("address"):
            score += 10
            reasons.append("✓ Location present")
        elif is_tech and (contact.get("github") or contact.get("portfolio")):
            score += 10
            reasons.append("✓ Portfolio/GitHub present")
        elif contact.get("portfolio") or re.search(r'https?://', text):
            score += 10
            reasons.append("✓ Online profile/portfolio present")
        else:
            score += 5

        return {"score": min(100, score), "reasons": reasons, "recommendations": recs}

    def _score_length(self, metadata: Dict, text: str) -> Dict[str, Any]:
        pages = metadata.get("page_count", 1)
        word_count = metadata.get("word_count", len(text.split()))
        recs = []

        if pages == 1 and 250 <= word_count <= 850:
            score = 100
            reason = "Optimal resume length — 1 page with well-distributed content"
        elif pages == 1 and word_count < 250:
            score = 65
            reason = f"Resume has light content ({word_count} words). Add more details to experiences and achievements."
            recs.append({"text": "Expand descriptions with specific responsibilities and outcomes", "priority": "high", "category": "length"})
        elif pages == 2 and word_count >= 400:
            score = 85
            reason = "2 pages — appropriate for candidates with multiple roles, publications, or clinical rotations"
        elif pages == 2 and word_count < 400:
            score = 60
            reason = "2 pages but low word density — consolidate to 1 page"
            recs.append({"text": "Consolidate into 1 clean page to maximize ATS scan score", "priority": "medium", "category": "length"})
        elif pages >= 3:
            score = 45
            reason = f"Resume is {pages} pages — standard ATS and recruiters prefer 1-2 pages"
            recs.append({"text": "Trim to 1-2 pages for maximum ATS compatibility", "priority": "high", "category": "length"})
        else:
            score = 75
            reason = "Acceptable length"

        return {"score": score, "reasons": [reason], "word_count": word_count, "page_count": pages, "recommendations": recs}

    def _score_sections(self, sections: Dict[str, Any]) -> Dict[str, Any]:
        score = 0
        reasons = []
        recs = []
        
        # Flatten detected section keys
        found_sections = set(k.lower() for k in sections.keys() if k != "custom_sections")

        # Check required sections with alias tolerance
        for req in REQUIRED_SECTIONS:
            sec_text = self._resolve_section_text(sections, req)
            if sec_text and len(sec_text.split()) >= 3:
                score += 25
                reasons.append(f"✓ {req.title()} section detected")
            else:
                reasons.append(f"✗ {req.title()} section missing")
                recs.append({
                    "text": f"Add a clear '{req.title()}' section header",
                    "priority": "critical",
                    "category": "sections",
                })

        # Check recommended sections
        for rec in RECOMMENDED_SECTIONS:
            sec_text = self._resolve_section_text(sections, rec)
            if sec_text and len(sec_text.split()) >= 3:
                score += 6.25
                reasons.append(f"✓ {rec.title()} section detected")
            else:
                recs.append({
                    "text": f"Consider adding a '{rec.title()}' section",
                    "priority": "medium",
                    "category": "sections",
                })

        return {"score": min(100, int(score)), "reasons": reasons, "found_sections": list(found_sections), "recommendations": recs}

    def _score_skills(self, skills: Dict[str, List[str]], text: str) -> Dict[str, Any]:
        all_skills = []
        if isinstance(skills, dict):
            for category, skill_list in skills.items():
                if isinstance(skill_list, list):
                    all_skills.extend(skill_list)
        elif isinstance(skills, list):
            all_skills = skills

        count = len(all_skills)
        recs = []

        if count >= 12:
            score = 95
        elif count >= 8:
            score = 85
        elif count >= 5:
            score = 70
        elif count >= 2:
            score = 50
        else:
            score = 30
            recs.append({"text": "Add a dedicated skills section highlighting domain and professional competencies", "priority": "critical", "category": "skills"})

        return {
            "score": score,
            "total_skills": count,
            "all_skills": all_skills,
            "recommendations": recs,
        }

    def _score_experience(self, experience_text: str, full_text: str) -> Dict[str, Any]:
        recs = []
        if not experience_text or not str(experience_text).strip():
            # Check if internships or clinical experience exist in full text
            if re.search(r'\b(?:intern|internship|trainee|clinical|rotation|field work|articleship|chamber)\b', full_text, re.IGNORECASE):
                return {"score": 70, "reasons": ["Practical internship/clinical training detected in resume text"], "recommendations": []}
            return {"score": 35, "reasons": ["No experience section detected"], "recommendations": [
                {"text": "Add work experience, clinical exposure, internships, or field training", "priority": "high", "category": "experience"}
            ]}

        score = 55  # Base score
        text_lower = str(experience_text).lower()

        # Action verbs
        tier1_found = [v for v in POWER_VERBS["tier1"] if v in text_lower]
        tier2_found = [v for v in POWER_VERBS["tier2"] if v in text_lower]
        verb_score = len(tier1_found) * 5 + len(tier2_found) * 3
        score += min(20, verb_score)

        # Quantifiable metrics
        metrics = re.findall(r'\b\d+%|\b\d+x\b|\b\d+\+|\$[\d,]+|₹[\d,]+|\b\d{2,}\b(?:\s+(?:patients?|crops?|acres?|cases?|clients?|students?|users?|samples?|hectares?|records?))', text_lower)
        metrics_count = len(metrics)
        score += min(15, metrics_count * 3)

        if metrics_count == 0:
            recs.append({"text": "Add quantifiable results (e.g., % improvement, scale of clients/patients/acres/cases) to bullet points", "priority": "medium", "category": "experience"})

        # Dates / Duration
        date_patterns = re.findall(r'\b(?:jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec|january|february|march|april|may|june|july|august|september|october|november|december)\s*\d{4}\b|\b\d{4}\s*[-–]\s*(?:\d{4}|present|current)\b', text_lower)
        if date_patterns:
            score += 10

        return {
            "score": min(100, max(0, score)),
            "metrics_count": metrics_count,
            "has_dates": bool(date_patterns),
            "recommendations": recs,
        }

    def _score_education(self, education_text: str, full_text: str) -> Dict[str, Any]:
        recs = []
        edu_str = str(education_text or "").strip()
        if not edu_str:
            # Check full text for degree mentions
            if re.search(r'\b(?:b\.?tech|b\.?e|b\.?sc|b\.?com|b\.?a|mba|bba|llb|mbbs|b\.?pharm|b\.?ed)\b', full_text, re.IGNORECASE):
                return {"score": 75, "reasons": ["Education detected in resume text"], "recommendations": []}
            return {"score": 40, "reasons": ["No education section detected"],
                    "recommendations": [{"text": "Add education section with degree, institution, and completion year", "priority": "high", "category": "education"}]}

        score = 55
        text_lower = edu_str.lower()

        # Check for degrees across ALL fields
        degrees = [
            "bachelor", "master", "phd", "b.tech", "b.sc", "m.tech", "m.sc",
            "mba", "b.e", "b.a", "m.a", "bca", "mca", "diploma", "b.com", "m.com",
            "mbbs", "b.pharm", "m.pharm", "bpt", "gnm", "nursing", "llb", "llm",
            "b.des", "b.ed", "bba", "ca", "cma"
        ]
        found_degrees = [d for d in degrees if d in text_lower]
        if found_degrees:
            score += 25

        # Check for institution
        institution_indicators = ["university", "institute", "college", "school", "academy", "hospital", "faculty"]
        if any(ind in text_lower for ind in institution_indicators):
            score += 10

        # Check for CGPA / Percentage / Year
        if re.search(r'(?:gpa|cgpa|percentage|marks|percentage|first class)[\s:]*[\d.]+', text_lower) or re.search(r'\b\d{4}\b', edu_str):
            score += 10

        return {"score": min(100, score), "degrees_found": found_degrees, "recommendations": recs}

    def _score_projects(self, sections: Dict[str, Any], text: str, domain: str) -> Dict[str, Any]:
        """
        Domain-adaptive practical experience scoring.
        Evaluates Projects, Clinical Rotations, Moot Courts, Field Trials, Portfolios, Publications, or Case Studies.
        """
        recs = []
        proj_text = str(sections.get("projects") or sections.get("clinical_experience") or sections.get("field_experience") or "").strip()
        
        # If no explicit projects section, search for practical experience in text
        if not proj_text:
            practical_matches = re.findall(
                r'\b(?:project|field trial|clinical rotation|case study|moot court|published|thesis|internship|portfolio|exhibition|seminar)\b',
                text, re.IGNORECASE
            )
            if len(practical_matches) >= 3:
                return {"score": 80, "reasons": ["Practical experience & project applications detected throughout resume"], "recommendations": []}
            elif len(practical_matches) >= 1:
                return {"score": 65, "reasons": ["Some practical project application mentioned"], "recommendations": [
                    {"text": "Add a structured practical projects or field experience section with outcomes", "priority": "medium", "category": "projects"}
                ]}
            return {"score": 40, "reasons": ["No dedicated practical projects or portfolio section detected"],
                    "recommendations": [{"text": "Add 2-3 relevant projects, case studies, or field experiences showcasing practical skills", "priority": "high", "category": "projects"}]}

        score = 55
        text_lower = proj_text.lower()

        # Count project or practical entries
        entries = re.findall(r'^[A-Z•\-\*].*', proj_text, re.MULTILINE)
        entry_count = min(len(entries), 8)
        score += min(25, entry_count * 6)

        # Domain-aware skill / methodology keyword mentions in practical section
        domain_practical_keywords = {
            "agriculture": ["crop", "soil", "yield", "field", "fertilizer", "pest", "gis", "irrigation", "trial", "harvest"],
            "healthcare": ["patient", "clinical", "hospital", "assessment", "treatment", "protocol", "care", "diagnosis", "emr"],
            "law": ["contract", "court", "case", "statute", "compliance", "drafting", "moot", "research", "legal"],
            "commerce": ["audit", "tax", "gst", "reconciliation", "model", "balance sheet", "tally", "excel", "financial"],
            "management": ["strategy", "marketing", "campaign", "operations", "stakeholder", "kpi", "process", "analytics", "sales"],
            "science": ["research", "laboratory", "assay", "spectroscopy", "titration", "chromatography", "experiment", "synthesis"],
            "arts_humanities": ["publication", "editorial", "article", "writing", "interview", "research", "communication", "media"],
            "engineering_core": ["autocad", "solidworks", "design", "matlab", "simulation", "circuit", "fabrication", "plc"],
            "design": ["figma", "ui", "ux", "prototype", "wireframe", "visual", "typography", "branding", "user research"],
            "education": ["curriculum", "lesson", "student", "classroom", "instruction", "pedagogy", "assessment", "learning"],
            "vocational": ["maintenance", "troubleshooting", "safety", "inspection", "wiring", "machinery", "fabrication", "hvac"],
            "technology": ["python", "react", "api", "database", "node", "aws", "docker", "machine learning", "frontend", "backend"],
            "general_professional": ["coordination", "initiative", "stakeholder", "implementation", "process", "deliverable", "reporting", "operations"],
        }

        kw_list = domain_practical_keywords.get(domain, domain_practical_keywords["general_professional"])
        kw_matches = sum(1 for kw in kw_list if kw in text_lower)
        score += min(15, kw_matches * 3)

        # Links or verification reference
        if re.search(r'https?://', proj_text) or "published" in text_lower or "presented" in text_lower:
            score += 5

        return {"score": min(100, score), "entry_count": entry_count, "recommendations": recs}

    def _score_formatting(self, metadata: Dict) -> Dict[str, Any]:
        score = 100
        recs = []

        tables = metadata.get("tables_count", 0)
        if tables > 1:
            score -= tables * 5
            recs.append({"text": "Minimize multi-column tables to ensure seamless machine parsing across older ATS", "priority": "medium", "category": "formatting"})

        images = metadata.get("images_count", 0)
        if images > 2:
            score -= (images - 1) * 4

        if not metadata.get("font_consistency", True):
            score -= 8

        return {"score": max(50, score), "recommendations": recs}

    def _score_grammar(self, text: str) -> Dict[str, Any]:
        score = 88
        recs = []
        issues = []

        passive_patterns = re.findall(r'\b(?:was|were|been|being|is|are|am)\s+\w+ed\b', text.lower())
        passive_count = len(passive_patterns)
        if passive_count > 6:
            score -= min(15, (passive_count - 6) * 2)
            issues.append(f"Found {passive_count} passive voice instances")
            recs.append({"text": "Convert passive phrases into active action verbs for punchier impact", "priority": "medium", "category": "grammar"})

        found_buzzwords = [b for b in BUZZWORDS if b in text.lower()]
        if len(found_buzzwords) >= 2:
            score -= len(found_buzzwords) * 2
            issues.append(f"Overused buzzwords: {', '.join(found_buzzwords[:2])}")

        return {"score": max(40, min(100, score)), "issues": issues, "recommendations": recs}

    def _score_keywords(self, text: str, job_description: Optional[str] = None, domain: str = "general_professional") -> Dict[str, Any]:
        recs = []
        text_lower = text.lower()

        if not job_description:
            # Domain-adaptive keywords
            domain_core_keywords = {
                "agriculture": ["crop", "soil", "agronomy", "management", "testing", "field", "results", "analysis", "yield", "quality"],
                "healthcare": ["patient", "clinical", "care", "assessment", "monitoring", "protocol", "hospital", "safety", "documentation"],
                "law": ["legal", "research", "contract", "compliance", "case", "analysis", "statutory", "drafting", "litigation"],
                "commerce": ["accounting", "financial", "audit", "taxation", "reporting", "gst", "analysis", "reconciliation", "compliance"],
                "management": ["management", "operations", "marketing", "strategy", "analysis", "business", "planning", "stakeholder", "performance"],
                "science": ["research", "laboratory", "experiment", "analysis", "data", "testing", "quality", "synthesis", "scientific"],
                "arts_humanities": ["writing", "research", "communication", "analysis", "editorial", "media", "content", "critical", "presentation"],
                "engineering_core": ["design", "engineering", "analysis", "cad", "testing", "quality", "manufacturing", "implementation"],
                "design": ["design", "ui", "ux", "user", "visual", "prototype", "research", "product", "creative"],
                "education": ["curriculum", "teaching", "student", "learning", "assessment", "instructional", "pedagogy", "education"],
                "vocational": ["maintenance", "technical", "inspection", "troubleshooting", "safety", "equipment", "operations", "repair"],
                "technology": ["developed", "implemented", "architecture", "system", "data", "performance", "api", "testing", "design"],
                "general_professional": ["management", "operations", "coordination", "communication", "strategy", "implementation", "reporting", "analysis", "results"],
            }
            important_keywords = domain_core_keywords.get(domain, domain_core_keywords["general_professional"])
            found = [k for k in important_keywords if k in text_lower]
            score = min(100, max(50, len(found) * 10 + 20))
            return {"score": score, "matched_keywords": found, "total_keywords": len(important_keywords), "recommendations": recs}

        # With JD: compute actual keyword matching
        jd_lower = job_description.lower()
        jd_words = set(re.findall(r'\b[a-z]{3,}\b', jd_lower))
        stop_words = {"the", "and", "for", "are", "but", "not", "you", "all", "can", "her", "was", "one",
                      "our", "out", "has", "had", "how", "its", "may", "new", "now", "old", "see", "way",
                      "who", "did", "get", "got", "let", "say", "she", "too", "use", "with", "will", "have",
                      "from", "this", "that", "they", "been", "than", "them", "then", "what", "when", "your",
                      "also", "into", "more", "some", "such", "about", "other", "which", "their", "there"}
        jd_keywords = jd_words - stop_words

        matched = [k for k in jd_keywords if k in text_lower]
        missing = list(jd_keywords - set(matched))[:12]
        match_pct = round(len(matched) / max(1, len(jd_keywords)) * 100, 1)

        score = min(100, max(35, match_pct * 1.1 + 20))

        if match_pct < 50:
            recs.append({"text": f"Add target keywords from job description: {', '.join(missing[:4])}", "priority": "high", "category": "keywords"})

        return {
            "score": round(score, 1),
            "matched_keywords": matched[:20],
            "missing_keywords": missing,
            "match_percentage": match_pct,
            "recommendations": recs,
        }

    def _score_impact(self, text: str) -> Dict[str, Any]:
        recs = []
        text_lower = text.lower()

        metrics = re.findall(r'\b\d+%|\b\d+x\b|\$[\d,]+|₹[\d,]+|\b\d+\+\s*(?:patients?|acres?|cases?|clients?|students?|users?|samples?|records?|members?)', text_lower)
        metrics_count = len(metrics)
        score = min(100, max(40, metrics_count * 12 + 40))

        return {
            "score": score,
            "metrics_found": metrics[:8],
            "metrics_count": metrics_count,
            "recommendations": recs,
        }

    def _score_summary(self, summary_text: str, domain: str = "technology") -> Dict[str, Any]:
        recs = []
        summ_str = str(summary_text or "").strip()
        if not summ_str:
            return {"score": 60, "recommendations": [
                {"text": "Add a crisp 2-3 sentence professional summary at the top of your resume", "priority": "medium", "category": "summary"}
            ]}

        word_count = len(summ_str.split())
        score = 70

        if 20 <= word_count <= 80:
            score += 20
        elif word_count < 20:
            score += 5
        elif word_count > 80:
            score += 10

        # Check for professional role keywords
        role_pats = [
            "engineer", "developer", "agronomist", "nurse", "physiotherapist", "advocate", "lawyer",
            "accountant", "analyst", "specialist", "designer", "researcher", "educator", "teacher",
            "manager", "coordinator", "consultant", "executive", "officer"
        ]
        if any(r in summ_str.lower() for r in role_pats):
            score += 10

        return {"score": min(100, score), "word_count": word_count, "recommendations": recs}

    def evaluate_28_checks(self, parsed_data: Dict[str, Any], job_description: Optional[str] = None) -> List[Dict[str, Any]]:
        """
        Layer A: Evaluates fixed 28-point deterministic auditable ATS rules.
        Guarantees the exact same score for the same resume every time (zero AI randomness).
        Total sum of max points across all 28 checks = 100.0.
        """
        text = parsed_data.get("text", "")
        text_lower = text.lower()
        contact = parsed_data.get("contact", {})
        sections = parsed_data.get("sections", {})
        skills = parsed_data.get("extracted_skills", {})
        metadata = parsed_data.get("metadata", {})
        words = text.split()
        word_count = len(words)
        page_count = metadata.get("page_count", 1)

        detected_domain = self._detect_domain_context(text, sections)

        checks = []

        # ── 1. Contact Information (16 pts total) ──
        # Check 1: Full Name (4 pts)
        name = contact.get("name")
        if name and len(str(name).strip()) >= 2 and not any(c in str(name) for c in "@:/\\#"):
            checks.append({
                "id": "chk_1_name",
                "category": "Contact Information",
                "title": "Full Name Presence",
                "description": "Candidate full name clearly detected at document top.",
                "max_points": 4.0,
                "earned_points": 4.0,
                "status": "PASS",
                "evidence": f'Detected Name: "{name}"',
                "recommendation": "Full name clearly formatted.",
            })
        else:
            checks.append({
                "id": "chk_1_name",
                "category": "Contact Information",
                "title": "Full Name Presence",
                "description": "Candidate full name clearly detected at document top.",
                "max_points": 4.0,
                "earned_points": 0.0,
                "status": "FAIL",
                "evidence": "No clear candidate name detected in header text.",
                "recommendation": "Add your full name in prominent text at the very top of your resume.",
            })

        # Check 2: Professional Email (4 pts)
        email = contact.get("email")
        if email and re.match(r"[^@]+@[^@]+\.[^@]+", str(email)):
            checks.append({
                "id": "chk_2_email",
                "category": "Contact Information",
                "title": "Professional Email",
                "description": "Valid contact email address found.",
                "max_points": 4.0,
                "earned_points": 4.0,
                "status": "PASS",
                "evidence": f'Email: "{email}"',
                "recommendation": "Email correctly specified.",
            })
        else:
            checks.append({
                "id": "chk_2_email",
                "category": "Contact Information",
                "title": "Professional Email",
                "description": "Valid contact email address found.",
                "max_points": 4.0,
                "earned_points": 0.0,
                "status": "FAIL",
                "evidence": "No valid email address detected.",
                "recommendation": "Add a professional email address (e.g. first.last@gmail.com).",
            })

        # Check 3: Valid Phone Number (3 pts)
        phone = contact.get("phone")
        if phone and re.search(r"\d{7,}", re.sub(r"[\s\-\(\)\+]", "", str(phone))):
            checks.append({
                "id": "chk_3_phone",
                "category": "Contact Information",
                "title": "Valid Phone Number",
                "description": "Phone number with proper dialing digits.",
                "max_points": 3.0,
                "earned_points": 3.0,
                "status": "PASS",
                "evidence": f'Phone: "{phone}"',
                "recommendation": "Phone number detected.",
            })
        else:
            checks.append({
                "id": "chk_3_phone",
                "category": "Contact Information",
                "title": "Valid Phone Number",
                "description": "Phone number with proper dialing digits.",
                "max_points": 3.0,
                "earned_points": 0.0,
                "status": "FAIL",
                "evidence": "No valid phone number detected.",
                "recommendation": "Include a reachable phone number with area or country code.",
            })

        # Check 4: Location (2 pts)
        loc = contact.get("address") or contact.get("location")
        if loc and len(str(loc).strip()) >= 3:
            checks.append({
                "id": "chk_4_location",
                "category": "Contact Information",
                "title": "Location / Geographic Data",
                "description": "City, State or Country for geographic filtering.",
                "max_points": 2.0,
                "earned_points": 2.0,
                "status": "PASS",
                "evidence": f'Location: "{loc}"',
                "recommendation": "Location specified.",
            })
        else:
            checks.append({
                "id": "chk_4_location",
                "category": "Contact Information",
                "title": "Location / Geographic Data",
                "description": "City, State or Country for geographic filtering.",
                "max_points": 2.0,
                "earned_points": 0.0,
                "status": "WARN",
                "evidence": "Location missing from header.",
                "recommendation": "Add City, State (or Country) so ATS geographic filters do not reject you.",
            })

        # Check 5: Professional Links (3 pts)
        has_links = bool(
            contact.get("linkedin") or contact.get("github") or contact.get("portfolio")
            or "linkedin.com" in text_lower or "github.com" in text_lower
        )
        if not has_links and detected_domain in ["healthcare", "law", "education", "vocational"]:
            if any(k in text_lower for k in ["license", "licensure", "registration", "bar council", "board", "hospital", "court", "registry"]):
                has_links = True

        if has_links:
            link_ev = contact.get("linkedin") or contact.get("github") or contact.get("portfolio") or "Verified in text / Credential"
            checks.append({
                "id": "chk_5_links",
                "category": "Contact Information",
                "title": "Professional Portfolio / LinkedIn",
                "description": "Online proof of work or professional profile link.",
                "max_points": 3.0,
                "earned_points": 3.0,
                "status": "PASS",
                "evidence": f'Link: "{link_ev}"',
                "recommendation": "Online presence verified.",
            })
        else:
            checks.append({
                "id": "chk_5_links",
                "category": "Contact Information",
                "title": "Professional Portfolio / LinkedIn",
                "description": "Online proof of work or professional profile link.",
                "max_points": 3.0,
                "earned_points": 0.0,
                "status": "WARN",
                "evidence": "No LinkedIn, GitHub, or portfolio URL detected.",
                "recommendation": "Include a clickable LinkedIn profile or portfolio link.",
            })

        # ── 2. Section Completeness (24 pts total) ──
        # Check 6: Experience Section (5 pts)
        exp_text = self._resolve_section_text(sections, "experience")
        if exp_text and len(exp_text.split()) >= 30:
            checks.append({
                "id": "chk_6_sec_exp",
                "category": "Section Completeness",
                "title": "Experience Section",
                "description": "Dedicated Work Experience / Employment History block.",
                "max_points": 5.0,
                "earned_points": 5.0,
                "status": "PASS",
                "evidence": f"Experience section detected ({len(exp_text.split())} words)",
                "recommendation": "Experience section clearly delineated.",
            })
        elif exp_text:
            checks.append({
                "id": "chk_6_sec_exp",
                "category": "Section Completeness",
                "title": "Experience Section",
                "description": "Dedicated Work Experience / Employment History block.",
                "max_points": 5.0,
                "earned_points": 3.0,
                "status": "WARN",
                "evidence": f"Experience section is short ({len(exp_text.split())} words)",
                "recommendation": "Expand your experience entries with detailed bullet points.",
            })
        else:
            checks.append({
                "id": "chk_6_sec_exp",
                "category": "Section Completeness",
                "title": "Experience Section",
                "description": "Dedicated Work Experience / Employment History block.",
                "max_points": 5.0,
                "earned_points": 0.0,
                "status": "FAIL",
                "evidence": "Experience section missing.",
                "recommendation": "Add a structured 'Experience' or 'Work History' section.",
            })

        # Check 7: Education Section (4 pts)
        edu_text = self._resolve_section_text(sections, "education")
        edu_words = len(edu_text.split()) if edu_text else 0
        has_academic_kw = any(k in (edu_text or "").lower() for k in ["bachelor", "master", "phd", "b.s", "b.a", "m.s", "b.tech", "m.tech", "degree", "university", "college", "institute", "school", "gpa"])
        if edu_text and (edu_words >= 8 or (edu_words >= 4 and has_academic_kw)):
            checks.append({
                "id": "chk_7_sec_edu",
                "category": "Section Completeness",
                "title": "Education Section",
                "description": "Academic credentials, degree, and institution.",
                "max_points": 4.0,
                "earned_points": 4.0,
                "status": "PASS",
                "evidence": f"Education section detected ({edu_words} words)",
                "recommendation": "Education section present.",
            })
        elif edu_text:
            checks.append({
                "id": "chk_7_sec_edu",
                "category": "Section Completeness",
                "title": "Education Section",
                "description": "Academic credentials, degree, and institution.",
                "max_points": 4.0,
                "earned_points": 2.0,
                "status": "WARN",
                "evidence": f"Education section is brief ({edu_words} words)",
                "recommendation": "Expand education with institution name, degree title, and graduation year.",
            })
        else:
            checks.append({
                "id": "chk_7_sec_edu",
                "category": "Section Completeness",
                "title": "Education Section",
                "description": "Academic credentials, degree, and institution.",
                "max_points": 4.0,
                "earned_points": 0.0,
                "status": "FAIL",
                "evidence": "Education section missing.",
                "recommendation": "Add an 'Education' section with your degree, institution, and graduation year.",
            })

        # Check 8: Skills Section (5 pts)
        skills_text = self._resolve_section_text(sections, "skills")
        all_skills = list(skills.get("all", [])) if isinstance(skills, dict) else []
        if not all_skills:
            if skills_text:
                raw_items = re.split(r'[,;\n\|•\*\u2022\u2023\u25E6]', skills_text)
                non_skill_phrases = (
                    "synergy", "paradigm", "thought leader", "thought leadership",
                    "best of breed", "best-of-breed", "game changer", "game-changer",
                    "results-driven", "team player", "strategic vision", "innovation",
                    "hard worker", "coding", "computers", "problem solving", "teamwork",
                    "self-starter", "value-add", "bleeding edge", "bleeding-edge",
                )
                for item in raw_items:
                    cleaned = re.sub(r'^[a-zA-Z\s]+:\s*', '', item).strip()
                    cleaned_lower = cleaned.lower()
                    if 2 <= len(cleaned) <= 35 and not any(w in cleaned_lower for w in non_skill_phrases):
                        if cleaned not in all_skills:
                            all_skills.append(cleaned)
            if len(all_skills) < 5:
                common_kws = [
                    # Multi-domain skill keywords
                    "python", "java", "sql", "react", "docker", "aws", "git", "excel",
                    "tally", "gst", "taxation", "auditing", "financial modeling", "ifrs",
                    "patient care", "vital signs", "medication administration", "bls", "clinical", "triage",
                    "contract drafting", "legal research", "compliance", "due diligence", "litigation",
                    "agronomy", "crop management", "soil testing", "pest management", "irrigation",
                    "figma", "ui/ux", "wireframing", "prototyping", "typography", "photoshop",
                    "curriculum", "lesson planning", "pedagogy", "classroom management",
                    "laboratory", "hplc", "spectroscopy", "titration", "chemical analysis",
                    "market research", "project management", "operations", "strategic planning",
                    "equipment maintenance", "troubleshooting", "safety protocols"
                ]
                for kw in common_kws:
                    if re.search(r'\b' + re.escape(kw) + r'\b', text_lower) and kw.lower() not in [s.lower() for s in all_skills]:
                        all_skills.append(kw.title())
        if len(all_skills) >= 6:
            checks.append({
                "id": "chk_8_sec_skills",
                "category": "Section Completeness",
                "title": "Skills Section",
                "description": "Explicit skills or core competencies block.",
                "max_points": 5.0,
                "earned_points": 5.0,
                "status": "PASS",
                "evidence": f"Skills verified ({len(all_skills)} individual skills detected)",
                "recommendation": "Skills section clearly identified.",
            })
        elif len(all_skills) >= 3:
            checks.append({
                "id": "chk_8_sec_skills",
                "category": "Section Completeness",
                "title": "Skills Section",
                "description": "Explicit skills or core competencies block.",
                "max_points": 5.0,
                "earned_points": 3.0,
                "status": "WARN",
                "evidence": f"Moderate skills listed ({len(all_skills)} skills verified).",
                "recommendation": "List 6-12 concrete technical and domain tools.",
            })
        elif skills_text:
            checks.append({
                "id": "chk_8_sec_skills",
                "category": "Section Completeness",
                "title": "Skills Section",
                "description": "Explicit skills or core competencies block.",
                "max_points": 5.0,
                "earned_points": 1.5,
                "status": "WARN",
                "evidence": "Skills section detected but lacks recognized industry or domain tools.",
                "recommendation": "List concrete domain and professional skills rather than generic buzzwords.",
            })
        else:
            checks.append({
                "id": "chk_8_sec_skills",
                "category": "Section Completeness",
                "title": "Skills Section",
                "description": "Explicit skills or core competencies block.",
                "max_points": 5.0,
                "earned_points": 0.0,
                "status": "FAIL",
                "evidence": "No distinct skills section found.",
                "recommendation": "Add an explicit 'Skills' or 'Core Competencies' section.",
            })

        # Check 9: Summary Section (3 pts)
        summary_text = self._resolve_section_text(sections, "summary")
        summ_words = len(summary_text.split()) if summary_text else 0
        if 20 <= summ_words <= 100:
            checks.append({
                "id": "chk_9_sec_summary",
                "category": "Section Completeness",
                "title": "Professional Summary",
                "description": "Concise summary outlining professional narrative.",
                "max_points": 3.0,
                "earned_points": 3.0,
                "status": "PASS",
                "evidence": f"Summary detected ({summ_words} words)",
                "recommendation": "Summary length is optimal.",
            })
        elif summary_text:
            checks.append({
                "id": "chk_9_sec_summary",
                "category": "Section Completeness",
                "title": "Professional Summary",
                "description": "Concise summary outlining professional narrative.",
                "max_points": 3.0,
                "earned_points": 2.0,
                "status": "WARN",
                "evidence": f"Summary detected ({summ_words} words - target 30-80)",
                "recommendation": "Adjust summary length to 30-80 words for maximum impact.",
            })
        else:
            checks.append({
                "id": "chk_9_sec_summary",
                "category": "Section Completeness",
                "title": "Professional Summary",
                "description": "Concise summary outlining professional narrative.",
                "max_points": 3.0,
                "earned_points": 0.0,
                "status": "WARN",
                "evidence": "Summary section missing.",
                "recommendation": "Add a 2-3 sentence Professional Summary to anchor your profile.",
            })

        # Check 10: Projects / Practical Work (4 pts)
        proj_text = self._resolve_section_text(sections, "projects")
        if (not proj_text or len(proj_text.split()) < 15) and detected_domain in ["healthcare", "law", "agriculture", "education"]:
            if exp_text and len(exp_text.split()) >= 40:
                proj_text = exp_text

        if proj_text and len(proj_text.split()) >= 15:
            checks.append({
                "id": "chk_10_sec_projects",
                "category": "Section Completeness",
                "title": "Projects / Practical Demonstrations",
                "description": "Hands-on projects, case studies, or portfolio work.",
                "max_points": 4.0,
                "earned_points": 4.0,
                "status": "PASS",
                "evidence": f"Projects section verified ({len(proj_text.split())} words)",
                "recommendation": "Practical projects present.",
            })
        else:
            checks.append({
                "id": "chk_10_sec_projects",
                "category": "Section Completeness",
                "title": "Projects / Practical Demonstrations",
                "description": "Hands-on projects, case studies, or portfolio work.",
                "max_points": 4.0,
                "earned_points": 0.0,
                "status": "WARN",
                "evidence": "Projects section not detected.",
                "recommendation": "Add 2-3 structured project entries demonstrating hands-on expertise.",
            })

        # Check 11: Certifications / Accreditations (3 pts)
        certs_text = self._resolve_section_text(sections, "certifications") or self._resolve_section_text(sections, "achievements")
        if certs_text:
            checks.append({
                "id": "chk_11_sec_certs",
                "category": "Section Completeness",
                "title": "Certifications & Credentials",
                "description": "Recognized third-party credentials or professional licenses.",
                "max_points": 3.0,
                "earned_points": 3.0,
                "status": "PASS",
                "evidence": "Certifications or Achievements section detected.",
                "recommendation": "Credentials present.",
            })
        else:
            checks.append({
                "id": "chk_11_sec_certs",
                "category": "Section Completeness",
                "title": "Certifications & Credentials",
                "description": "Recognized third-party credentials or professional licenses.",
                "max_points": 3.0,
                "earned_points": 1.0,
                "status": "WARN",
                "evidence": "No separate Certifications section found.",
                "recommendation": "Include industry-recognized certifications (e.g. AWS, PMP, Scrum Master).",
            })

        # ── 3. Formatting & Parseability (13 pts total) ──
        # Check 12: Font Hierarchy & Consistency (3 pts)
        font_consistent = metadata.get("font_consistency", True)
        if font_consistent:
            checks.append({
                "id": "chk_12_fmt_fonts",
                "category": "Formatting & Parseability",
                "title": "Font Consistency & Hierarchy",
                "description": "Consistent font styles across headers and body.",
                "max_points": 3.0,
                "earned_points": 3.0,
                "status": "PASS",
                "evidence": "Standard uniform typography detected.",
                "recommendation": "Font formatting is clean.",
            })
        else:
            checks.append({
                "id": "chk_12_fmt_fonts",
                "category": "Formatting & Parseability",
                "title": "Font Consistency & Hierarchy",
                "description": "Consistent font styles across headers and body.",
                "max_points": 3.0,
                "earned_points": 1.5,
                "status": "WARN",
                "evidence": f"Multiple font families detected ({len(metadata.get('font_names', []))})",
                "recommendation": "Stick to 1-2 standard fonts (e.g., Arial, Calibri, Helvetica).",
            })

        # Check 13: Standard ATS Headers (4 pts)
        standard_headers_count = len([s for s in ["experience", "education", "skills", "projects", "summary"] if sections.get(s)])
        if standard_headers_count >= 3:
            checks.append({
                "id": "chk_13_fmt_headers",
                "category": "Formatting & Parseability",
                "title": "Standard ATS Section Headers",
                "description": "Uses industry-recognized headers that ATS parsers map reliably.",
                "max_points": 4.0,
                "earned_points": 4.0,
                "status": "PASS",
                "evidence": f"{standard_headers_count} standard headers mapped successfully.",
                "recommendation": "Headers follow ATS conventions.",
            })
        else:
            checks.append({
                "id": "chk_13_fmt_headers",
                "category": "Formatting & Parseability",
                "title": "Standard ATS Section Headers",
                "description": "Uses industry-recognized headers that ATS parsers map reliably.",
                "max_points": 4.0,
                "earned_points": 2.0,
                "status": "WARN",
                "evidence": "Non-standard section header naming detected.",
                "recommendation": "Use simple standard headers: 'Experience', 'Education', 'Skills', 'Projects'.",
            })

        # Check 14: Bullet Point Structure (3 pts)
        bullets_count = metadata.get("bullet_count", len(re.findall(r'^[•\-\*\u2022\u2023\u25E6]\s', text, re.MULTILINE)))
        if bullets_count >= 5:
            checks.append({
                "id": "chk_14_fmt_bullets",
                "category": "Formatting & Parseability",
                "title": "Bullet Point Formatting",
                "description": "Entries formatted with standard bullet characters.",
                "max_points": 3.0,
                "earned_points": 3.0,
                "status": "PASS",
                "evidence": f"{bullets_count} bullet points formatted.",
                "recommendation": "Bullets well-structured.",
            })
        elif bullets_count >= 2:
            checks.append({
                "id": "chk_14_fmt_bullets",
                "category": "Formatting & Parseability",
                "title": "Bullet Point Formatting",
                "description": "Entries formatted with standard bullet characters.",
                "max_points": 3.0,
                "earned_points": 1.5,
                "status": "WARN",
                "evidence": f"Only {bullets_count} bullets detected.",
                "recommendation": "Format experience and project responsibilities with bullet points rather than dense paragraphs.",
            })
        else:
            checks.append({
                "id": "chk_14_fmt_bullets",
                "category": "Formatting & Parseability",
                "title": "Bullet Point Formatting",
                "description": "Entries formatted with standard bullet characters.",
                "max_points": 3.0,
                "earned_points": 0.5,
                "status": "FAIL",
                "evidence": "No clear bullet list characters detected.",
                "recommendation": "Use standard bullet points (• or -) to structure achievements.",
            })

        # Check 15: Clean Text Stream & Encoding (3 pts)
        corrupt_chars = len(re.findall(r'[^\x00-\x7F\u2022\u2013\u2014\u2018\u2019\u201C\u201D]', text))
        if corrupt_chars <= 5:
            checks.append({
                "id": "chk_15_fmt_encoding",
                "category": "Formatting & Parseability",
                "title": "Text Stream Encoding & Glyph Cleanliness",
                "description": "Zero corrupt bytes or unmapped PDF symbols.",
                "max_points": 3.0,
                "earned_points": 3.0,
                "status": "PASS",
                "evidence": "Clean text stream with valid character encoding.",
                "recommendation": "Document parses cleanly.",
            })
        else:
            checks.append({
                "id": "chk_15_fmt_encoding",
                "category": "Formatting & Parseability",
                "title": "Text Stream Encoding & Glyph Cleanliness",
                "description": "Zero corrupt bytes or unmapped PDF symbols.",
                "max_points": 3.0,
                "earned_points": 1.0,
                "status": "FAIL",
                "evidence": f"{corrupt_chars} anomalous glyphs detected.",
                "recommendation": "Avoid copying special decorative symbols that corrupt into garbled characters in ATS engines.",
            })

        # ── 4. Keyword Presence & Skills (12 pts total) ──
        # Evaluate which skills are actively evidenced inside Experience or Projects
        evidence_corpus = (
            (exp_text or "") + " " + (self._resolve_section_text(sections, "projects") or "")
        ).lower()
        skills_in_context = [
            s for s in all_skills
            if len(str(s).strip()) >= 2 and str(s).lower() in evidence_corpus
        ]

        # Check 16: Skills Density (4 pts)
        skills_detected_count = len(all_skills)
        if skills_detected_count >= 12 or (skills_detected_count >= 9 and len(skills_in_context) >= 4):
            checks.append({
                "id": "chk_16_kw_density",
                "category": "Keyword Presence",
                "title": "Core Domain Skills Density",
                "description": "High concentration of verified domain skills.",
                "max_points": 4.0,
                "earned_points": 4.0,
                "status": "PASS",
                "evidence": f"{skills_detected_count} skills extracted ({len(skills_in_context)} evidenced in experience/projects): {', '.join(all_skills[:6])}",
                "recommendation": "Strong skills density.",
            })
        elif skills_detected_count >= 6:
            checks.append({
                "id": "chk_16_kw_density",
                "category": "Keyword Presence",
                "title": "Core Domain Skills Density",
                "description": "High concentration of verified domain skills.",
                "max_points": 4.0,
                "earned_points": 2.5,
                "status": "WARN",
                "evidence": f"Moderate skills count ({skills_detected_count} listed, {len(skills_in_context)} evidenced in work history)",
                "recommendation": "Incorporate additional specialized tools and demonstrate their usage directly inside experience bullets.",
            })
        else:
            checks.append({
                "id": "chk_16_kw_density",
                "category": "Keyword Presence",
                "title": "Core Domain Skills Density",
                "description": "High concentration of verified domain skills.",
                "max_points": 4.0,
                "earned_points": 1.0,
                "status": "FAIL",
                "evidence": f"Low skills count ({skills_detected_count} skills)",
                "recommendation": "List at least 8-12 relevant technical or functional skills.",
            })

        # Check 17: Industry Taxonomy Standards (4 pts)
        taxonomy_terms = [
            "python", "java", "sql", "aws", "docker", "react", "node", "git", "api", "rest", "ci/cd",
            "kubernetes", "terraform", "linux", "postgresql", "mongodb", "typescript", "javascript",
            "accounting", "finance", "audit", "tax", "tally", "excel", "gst", "balance sheet", "quickbooks",
            "clinical", "patient care", "nursing", "vital signs", "hospital", "bls", "medication", "ehr", "fhir",
            "legal", "contract", "compliance", "litigation", "statutory", "pleadings", "moot court",
            "agronomy", "crop", "soil", "fertilizer", "pest management", "irrigation", "horticulture",
            "figma", "ui/ux", "wireframe", "prototype", "typography", "adobe", "user research", "photoshop",
            "curriculum", "lesson plan", "pedagogy", "classroom", "instructional",
            "marketing", "business development", "operations", "stakeholder", "strategy", "kpi", "hubspot",
            "laboratory", "hplc", "spectroscopy", "titration", "assay", "synthesis",
            "maintenance", "troubleshooting", "safety protocols", "inspection",
            "coordination", "administration", "process improvement", "reporting"
        ]
        matched_taxonomy = [k for k in taxonomy_terms if re.search(r'\b' + re.escape(k) + r'\b', text_lower)]
        if len(matched_taxonomy) >= 4:
            checks.append({
                "id": "chk_17_kw_taxonomy",
                "category": "Keyword Presence",
                "title": "Industry Standard Taxonomy",
                "description": "Standardized skill names aligned with job market taxonomies.",
                "max_points": 4.0,
                "earned_points": 4.0,
                "status": "PASS",
                "evidence": f"Standard industry terminology verified ({', '.join(matched_taxonomy[:5])}).",
                "recommendation": "Terminology matches market standards.",
            })
        elif len(matched_taxonomy) >= 2:
            checks.append({
                "id": "chk_17_kw_taxonomy",
                "category": "Keyword Presence",
                "title": "Industry Standard Taxonomy",
                "description": "Standardized skill names aligned with job market taxonomies.",
                "max_points": 4.0,
                "earned_points": 2.5,
                "status": "WARN",
                "evidence": f"Limited industry taxonomy density ({len(matched_taxonomy)} standard terms matched).",
                "recommendation": "Add recognized industry-standard tools and frameworks for your target domain.",
            })
        else:
            checks.append({
                "id": "chk_17_kw_taxonomy",
                "category": "Keyword Presence",
                "title": "Industry Standard Taxonomy",
                "description": "Standardized skill names aligned with job market taxonomies.",
                "max_points": 4.0,
                "earned_points": 1.0,
                "status": "WARN",
                "evidence": "Standardized industry terms missing or replaced with vague buzzwords.",
                "recommendation": "Use exact industry terminology instead of proprietary or vague corporate jargon.",
            })

        # Check 18: Job Description Alignment / Domain Breadth (4 pts)
        if job_description and len(job_description.strip()) > 30:
            jd_words = set(re.findall(r'\b[a-zA-Z]{3,}\b', job_description.lower()))
            resume_words = set(re.findall(r'\b[a-zA-Z]{3,}\b', text_lower))
            overlap = jd_words.intersection(resume_words)
            overlap_pct = (len(overlap) / max(1, len(jd_words))) * 100.0
            if overlap_pct >= 40.0:
                checks.append({
                    "id": "chk_18_kw_jd",
                    "pillar": "Keywords & Taxonomy",
                    "category": "Keyword Presence",
                    "title": "Target Job Description Match",
                    "description": "Keyword coverage against provided job description.",
                    "max_points": 4.0,
                    "earned_points": 4.0,
                    "status": "PASS",
                    "evidence": f"{overlap_pct:.1f}% keyword overlap with target JD.",
                    "recommendation": "Strong alignment with target role requirements.",
                })
            else:
                checks.append({
                    "id": "chk_18_kw_jd",
                    "pillar": "Keywords & Taxonomy",
                    "category": "Keyword Presence",
                    "title": "Target Job Description Match",
                    "description": "Keyword coverage against provided job description.",
                    "max_points": 4.0,
                    "earned_points": round(max(1.0, (overlap_pct / 40.0) * 4.0), 1),
                    "status": "WARN",
                    "evidence": f"Moderate keyword match ({overlap_pct:.1f}%).",
                    "recommendation": "Incorporate key terms and required technologies directly stated in the job description.",
                })
        else:
            # Baseline domain breadth when no specific JD is provided (rewards skills proven in Experience/Projects)
            if len(skills_in_context) >= 6:
                checks.append({
                    "id": "chk_18_kw_jd",
                    "pillar": "Keywords & Taxonomy",
                    "category": "Keyword Presence",
                    "title": "General Domain Keyword Breadth",
                    "description": "Domain skill breadth and contextual proof evaluated in general mode.",
                    "max_points": 4.0,
                    "earned_points": 4.0,
                    "status": "PASS",
                    "evidence": f"{len(skills_in_context)} skills backed by experience/project bullets. General analysis mode active.",
                    "recommendation": "Optionally supply a target job description for precise role-matching gap analysis.",
                })
            elif len(skills_in_context) >= 3:
                checks.append({
                    "id": "chk_18_kw_jd",
                    "pillar": "Keywords & Taxonomy",
                    "category": "Keyword Presence",
                    "title": "General Domain Keyword Breadth",
                    "description": "Domain skill breadth evaluated in general mode (no target job description supplied).",
                    "max_points": 4.0,
                    "earned_points": 2.5,
                    "status": "WARN",
                    "evidence": f"Moderate skills-in-context proof ({len(skills_in_context)} skills cited in experience/projects).",
                    "recommendation": "Demonstrate more of your listed skills directly inside work experience or project bullets.",
                })
            elif skills_detected_count >= 4:
                checks.append({
                    "id": "chk_18_kw_jd",
                    "pillar": "Keywords & Taxonomy",
                    "category": "Keyword Presence",
                    "title": "General Domain Keyword Breadth",
                    "description": "Domain skill breadth evaluated in general mode (no target job description supplied).",
                    "max_points": 4.0,
                    "earned_points": 1.5,
                    "status": "WARN",
                    "evidence": f"{skills_detected_count} skills listed, but few ({len(skills_in_context)}) are proven inside experience bullets.",
                    "recommendation": "Connect your listed skills to concrete tasks and outcomes in Experience/Projects.",
                })
            else:
                checks.append({
                    "id": "chk_18_kw_jd",
                    "pillar": "Keywords & Taxonomy",
                    "category": "Keyword Presence",
                    "title": "General Domain Keyword Breadth",
                    "description": "Domain skill breadth evaluated in general mode (no target job description supplied).",
                    "max_points": 4.0,
                    "earned_points": 0.5,
                    "status": "FAIL",
                    "evidence": f"Sparse domain keyword presence ({skills_detected_count} skills).",
                    "recommendation": "Add a dedicated Skills section with industry-standard terminology.",
                })

        # ── 5. Action Verbs (7 pts total) ──
        # Check 19: High-Impact Action Verbs (4 pts)
        all_power = POWER_VERBS["tier1"] + POWER_VERBS["tier2"]
        found_power = [v for v in all_power if re.search(r'\b' + v + r'\b', text_lower)]
        if len(found_power) >= 5:
            checks.append({
                "id": "chk_19_verb_power",
                "category": "Action Verbs",
                "title": "High-Impact Action Verbs",
                "description": "Bullets start with decisive action verbs.",
                "max_points": 4.0,
                "earned_points": 4.0,
                "status": "PASS",
                "evidence": f"{len(found_power)} action verbs detected: {', '.join(found_power[:5])}",
                "recommendation": "Strong leadership verbs utilized.",
            })
        elif len(found_power) >= 2:
            checks.append({
                "id": "chk_19_verb_power",
                "category": "Action Verbs",
                "title": "High-Impact Action Verbs",
                "description": "Bullets start with decisive action verbs.",
                "max_points": 4.0,
                "earned_points": 2.5,
                "status": "WARN",
                "evidence": f"Only {len(found_power)} action verbs detected.",
                "recommendation": "Start more bullet points with verbs like 'Architected', 'Spearheaded', 'Optimized'.",
            })
        else:
            checks.append({
                "id": "chk_19_verb_power",
                "category": "Action Verbs",
                "title": "High-Impact Action Verbs",
                "description": "Bullets start with decisive action verbs.",
                "max_points": 4.0,
                "earned_points": 1.0,
                "status": "FAIL",
                "evidence": "Sparse high-impact action verbs found.",
                "recommendation": "Replace weak phrasing with assertive action verbs.",
            })

        # Check 20: Lack of Passive Starter Phrases (3 pts)
        found_weak = [w for w in WEAK_WORDS if w in text_lower]
        if not found_weak:
            checks.append({
                "id": "chk_20_verb_active",
                "category": "Action Verbs",
                "title": "Active Voice & Ownership",
                "description": "Absence of passive starter phrases like 'Responsible for'.",
                "max_points": 3.0,
                "earned_points": 3.0,
                "status": "PASS",
                "evidence": "Zero passive starter phrases found.",
                "recommendation": "Direct, active voice maintained throughout.",
            })
        else:
            checks.append({
                "id": "chk_20_verb_active",
                "category": "Action Verbs",
                "title": "Active Voice & Ownership",
                "description": "Absence of passive starter phrases like 'Responsible for'.",
                "max_points": 3.0,
                "earned_points": 1.0,
                "status": "WARN",
                "evidence": f"Found passive phrases: {', '.join(found_weak[:3])}",
                "recommendation": f"Eliminate '{found_weak[0]}' — state what you achieved directly.",
            })

        # ── 6. Quantification & Impact (9 pts total) ──
        # Check 21: Quantified Achievements (5 pts)
        metrics = re.findall(
            r'(?<!\w)\d+(?:\.\d+)?%|\b\d+(?:\.\d+)?x\b|\$[\d,]+|₹[\d,]+|\b\d{2,}\+?\s*(?:users?|requests?|clients?|students?|patients?|records?|stars?|hours?|nodes?|servers?|microservices?|hospitals?|clinicians?|downloads?|interviews?|accounts?)',
            text_lower,
        )
        if len(metrics) >= 5:
            checks.append({
                "id": "chk_21_quant_metrics",
                "category": "Quantification & Impact",
                "title": "Quantified Metrics (%, $, Numbers)",
                "description": "Measurable business or technical outcomes.",
                "max_points": 5.0,
                "earned_points": 5.0,
                "status": "PASS",
                "evidence": f"Found {len(metrics)} metrics: {', '.join(metrics[:4])}",
                "recommendation": "Measurable outcomes present.",
            })
        elif len(metrics) >= 3:
            checks.append({
                "id": "chk_21_quant_metrics",
                "category": "Quantification & Impact",
                "title": "Quantified Metrics (%, $, Numbers)",
                "description": "Measurable business or technical outcomes.",
                "max_points": 5.0,
                "earned_points": 3.5,
                "status": "WARN",
                "evidence": f"Found {len(metrics)} quantified metrics ({', '.join(metrics[:3])}); target 5+ for senior impact.",
                "recommendation": "Quantify additional experience bullets with percentages, dollar impact, or operational scale.",
            })
        elif len(metrics) >= 1:
            checks.append({
                "id": "chk_21_quant_metrics",
                "category": "Quantification & Impact",
                "title": "Quantified Metrics (%, $, Numbers)",
                "description": "Measurable business or technical outcomes.",
                "max_points": 5.0,
                "earned_points": 2.0,
                "status": "WARN",
                "evidence": f"Only {len(metrics)} quantified metric detected ({metrics[0]}).",
                "recommendation": "Add specific percentages, dollar figures, or scale numbers to show impact.",
            })
        else:
            checks.append({
                "id": "chk_21_quant_metrics",
                "category": "Quantification & Impact",
                "title": "Quantified Metrics (%, $, Numbers)",
                "description": "Measurable business or technical outcomes.",
                "max_points": 5.0,
                "earned_points": 0.0,
                "status": "FAIL",
                "evidence": "No quantifiable metrics found in bullets.",
                "recommendation": "Every major project or role should feature at least one quantified result (e.g. reduced latency by 35%).",
            })

        # Check 22: Scope & Scale Indicators (4 pts)
        scale_terms = ["scale", "volume", "throughput", "latency", "revenue", "budget", "team of", "users", "cross-functional"]
        found_scale = [s for s in scale_terms if s in text_lower]
        if len(found_scale) >= 3:
            checks.append({
                "id": "chk_22_quant_scale",
                "category": "Quantification & Impact",
                "title": "Scale & Scope Indicators",
                "description": "Demonstrates operational scale and business context.",
                "max_points": 4.0,
                "earned_points": 4.0,
                "status": "PASS",
                "evidence": f"Scale indicators verified: {', '.join(found_scale[:4])}",
                "recommendation": "Scope of responsibility is clear.",
            })
        elif len(found_scale) >= 1 and (len(metrics) >= 1 or len(found_scale) >= 2):
            checks.append({
                "id": "chk_22_quant_scale",
                "category": "Quantification & Impact",
                "title": "Scale & Scope Indicators",
                "description": "Demonstrates operational scale and business context.",
                "max_points": 4.0,
                "earned_points": 2.0,
                "status": "WARN",
                "evidence": f"Found scope term: {found_scale[0]}",
                "recommendation": "Clarify team size, budget size, or customer reach.",
            })
        else:
            checks.append({
                "id": "chk_22_quant_scale",
                "category": "Quantification & Impact",
                "title": "Scale & Scope Indicators",
                "description": "Demonstrates operational scale and business context.",
                "max_points": 4.0,
                "earned_points": 0.5,
                "status": "FAIL" if len(found_scale) == 0 else "WARN",
                "evidence": "Sparse or unquantified scope indicators found.",
                "recommendation": "Specify the scale of systems, teams, or budgets you contributed to with concrete numbers.",
            })

        # ── 7. Readability & Tone (9 pts total) ──
        # Check 23: Bullet Length (3 pts)
        lines = [line.strip() for line in text.split("\n") if line.strip().startswith(("•", "-", "*"))]
        if lines:
            line_lengths = [len(l.split()) for l in lines]
            avg_len = sum(line_lengths) / max(1, len(line_lengths))
            if 10 <= avg_len <= 35:
                checks.append({
                    "id": "chk_23_read_length",
                    "category": "Readability & Tone",
                    "title": "Optimal Bullet Length",
                    "description": "Concise bullets between 10-35 words for fast recruiter scanning.",
                    "max_points": 3.0,
                    "earned_points": 3.0,
                    "status": "PASS",
                    "evidence": f"Average bullet length is {avg_len:.1f} words.",
                    "recommendation": "Scannable length maintained.",
                })
            else:
                checks.append({
                    "id": "chk_23_read_length",
                    "category": "Readability & Tone",
                    "title": "Optimal Bullet Length",
                    "description": "Concise bullets between 10-35 words for fast recruiter scanning.",
                    "max_points": 3.0,
                    "earned_points": 1.5,
                    "status": "WARN",
                    "evidence": f"Average bullet length is {avg_len:.1f} words (aim for 12-30).",
                    "recommendation": "Trim long bullet points so recruiters can scan them in 6 seconds.",
                })
        else:
            checks.append({
                "id": "chk_23_read_length",
                "category": "Readability & Tone",
                "title": "Optimal Bullet Length",
                "description": "Concise bullets between 10-35 words for fast recruiter scanning.",
                "max_points": 3.0,
                "earned_points": 2.0,
                "status": "PASS",
                "evidence": "Standard paragraph cadence.",
                "recommendation": "Maintain succinct sentence length.",
            })

        # Check 24: Buzzword Elimination (3 pts)
        buzz_patterns = [
            r'\bsynerg(?:y|ies)\b', r'\bparadigm(?:\s+shifts?)?\b', r'\bthought\s+leader(?:ship)?\b',
            r'\bdisrupt(?:ive|ion|ions)\b', r'\bbleeding[- ]edge\b', r'\bbest[- ]of[- ]breed\b',
            r'\bvalue[- ]add\b', r'\bnext[- ]gen\b', r'\bgame[- ]chang(?:er|ing)\b',
            r'\bworld[- ]class\b', r'\bbest[- ]in[- ]class\b', r'\bgo[- ]getter\b', r'\bself[- ]starter\b',
        ]
        found_buzz = [pat.strip(r'\b').replace(r'[- ]', '-').replace(r'\s+', ' ') for pat in buzz_patterns if re.search(pat, text_lower)]
        if not found_buzz:
            checks.append({
                "id": "chk_24_read_buzzwords",
                "category": "Readability & Tone",
                "title": "Buzzword Elimination",
                "description": "Absence of overused corporate jargon and clichés.",
                "max_points": 3.0,
                "earned_points": 3.0,
                "status": "PASS",
                "evidence": "Zero cliché buzzwords detected.",
                "recommendation": "Resume is free of fluff jargon.",
            })
        elif len(found_buzz) >= 4:
            checks.append({
                "id": "chk_24_read_buzzwords",
                "category": "Readability & Tone",
                "title": "Buzzword Elimination",
                "description": "Absence of overused corporate jargon and clichés.",
                "max_points": 3.0,
                "earned_points": 0.0,
                "status": "FAIL",
                "evidence": f"Heavy corporate buzzword stuffing detected ({len(found_buzz)} cliché patterns).",
                "recommendation": "Replace empty buzzwords with concrete domain tools, deliverables, and measurable outcomes.",
            })
        else:
            checks.append({
                "id": "chk_24_read_buzzwords",
                "category": "Readability & Tone",
                "title": "Buzzword Elimination",
                "description": "Absence of overused corporate jargon and clichés.",
                "max_points": 3.0,
                "earned_points": 1.0,
                "status": "WARN",
                "evidence": f"Found corporate buzzwords: {', '.join(found_buzz[:3])}",
                "recommendation": f"Remove vague clichés — replace with concrete technical contributions.",
            })

        # Check 25: Professional Tone (Minimal First-Person) (3 pts)
        pronouns = re.findall(r'\b(?:I|my|me|myself)\b', text, re.IGNORECASE)
        if len(pronouns) <= 1:
            checks.append({
                "id": "chk_25_read_tone",
                "category": "Readability & Tone",
                "title": "Third-Person Professional Tone",
                "description": "Standard executive voice with minimal personal pronouns.",
                "max_points": 3.0,
                "earned_points": 3.0,
                "status": "PASS",
                "evidence": "Professional third-person voice used.",
                "recommendation": "Tone adheres to modern resume standards.",
            })
        else:
            checks.append({
                "id": "chk_25_read_tone",
                "category": "Readability & Tone",
                "title": "Third-Person Professional Tone",
                "description": "Standard executive voice with minimal personal pronouns.",
                "max_points": 3.0,
                "earned_points": 1.0,
                "status": "WARN",
                "evidence": f"Found {len(pronouns)} instances of first-person pronouns (I/my/me).",
                "recommendation": "Remove personal pronouns ('I developed' -> 'Developed').",
            })

        # ── 8. Structure & Length (6 pts total) ──
        # Check 26: Page Count Suitability (3 pts)
        if 1 <= page_count <= 2 and word_count >= 200:
            checks.append({
                "id": "chk_26_struct_pages",
                "category": "Structure & Length",
                "title": "Page Length Appropriateness",
                "description": "Standard 1-2 page length for optimum retention.",
                "max_points": 3.0,
                "earned_points": 3.0,
                "status": "PASS",
                "evidence": f"Resume is {page_count} page(s) with balanced length.",
                "recommendation": "Length is optimal.",
            })
        elif 1 <= page_count <= 2:
            checks.append({
                "id": "chk_26_struct_pages",
                "category": "Structure & Length",
                "title": "Page Length Appropriateness",
                "description": "Standard 1-2 page length for optimum retention.",
                "max_points": 3.0,
                "earned_points": 2.0,
                "status": "WARN",
                "evidence": f"Resume is {page_count} page(s) but under-filled ({word_count} words).",
                "recommendation": "Expand core experience and project details for stronger section balance.",
            })
        else:
            checks.append({
                "id": "chk_26_struct_pages",
                "category": "Structure & Length",
                "title": "Page Length Appropriateness",
                "description": "Standard 1-2 page length for optimum retention.",
                "max_points": 3.0,
                "earned_points": 1.0,
                "status": "WARN",
                "evidence": f"Document spans {page_count} pages.",
                "recommendation": "Condense your resume to 1-2 pages.",
            })

        # Check 27: Word Count Density (3 pts)
        if 350 <= word_count <= 950:
            checks.append({
                "id": "chk_27_struct_density",
                "category": "Structure & Length",
                "title": "Word Count Density",
                "description": "Balanced density avoiding sparse or overcrowded layouts.",
                "max_points": 3.0,
                "earned_points": 3.0,
                "status": "PASS",
                "evidence": f"Optimal word count ({word_count} words).",
                "recommendation": "Density is well balanced.",
            })
        elif 200 <= word_count < 350 or 950 < word_count <= 1300:
            checks.append({
                "id": "chk_27_struct_density",
                "category": "Structure & Length",
                "title": "Word Count Density",
                "description": "Balanced density avoiding sparse or overcrowded layouts.",
                "max_points": 3.0,
                "earned_points": 2.0,
                "status": "WARN",
                "evidence": f"Word count is {word_count} words (ideal: 350-950).",
                "recommendation": "Adjust content volume toward the 450-800 word range.",
            })
        else:
            checks.append({
                "id": "chk_27_struct_density",
                "category": "Structure & Length",
                "title": "Word Count Density",
                "description": "Balanced density avoiding sparse or overcrowded layouts.",
                "max_points": 3.0,
                "earned_points": 1.0,
                "status": "FAIL",
                "evidence": f"Atypical word count ({word_count} words).",
                "recommendation": "Ensure your resume contains substantial professional details without overwhelming the reader.",
            })

        # ── 9. Education & Chronology (4 pts total) ──
        # Check 28: Degree & Chronology Consistency (4 pts)
        has_degree = bool(re.search(r'\b(?:b\.?tech|b\.?e|b\.?sc|b\.?a|m\.?tech|m\.?e|m\.?sc|m\.?b\.?a|ph\.?d|bachelor|master|diploma|associate)\b', text_lower))
        has_dates = bool(re.search(r'\b(?:20\d\d|19\d\d)\b', text))
        if has_degree and has_dates:
            checks.append({
                "id": "chk_28_edu_chronology",
                "category": "Education & Chronology",
                "title": "Degree & Timeline Consistency",
                "description": "Explicit degree qualification and chronological years verified.",
                "max_points": 4.0,
                "earned_points": 4.0,
                "status": "PASS",
                "evidence": "Degree credentials and timeline dates confirmed.",
                "recommendation": "Chronology verified.",
            })
        elif has_degree or has_dates:
            checks.append({
                "id": "chk_28_edu_chronology",
                "category": "Education & Chronology",
                "title": "Degree & Timeline Consistency",
                "description": "Explicit degree qualification and chronological years verified.",
                "max_points": 4.0,
                "earned_points": 2.5,
                "status": "WARN",
                "evidence": "Partial degree or date presence.",
                "recommendation": "Clearly state degree title, institution, and graduation year.",
            })
        else:
            checks.append({
                "id": "chk_28_edu_chronology",
                "category": "Education & Chronology",
                "title": "Degree & Timeline Consistency",
                "description": "Explicit degree qualification and chronological years verified.",
                "max_points": 4.0,
                "earned_points": 1.0,
                "status": "FAIL",
                "evidence": "Degree credentials or date timelines not clearly found.",
                "recommendation": "List formal education degrees along with start/graduation years.",
            })

        # Align each check to canonical 5-pillar industry weights summing exactly to 100.0 pts
        pillar_spec = {
            # Pillar 1: Parsability & Contact (22 pts)
            "chk_1_name": ("Parsability & Contact", 3.0),
            "chk_2_email": ("Parsability & Contact", 3.0),
            "chk_3_phone": ("Parsability & Contact", 2.0),
            "chk_4_location": ("Parsability & Contact", 1.0),
            "chk_5_links": ("Parsability & Contact", 2.0),
            "chk_12_fmt_fonts": ("Parsability & Contact", 3.0),
            "chk_13_fmt_headers": ("Parsability & Contact", 3.0),
            "chk_14_fmt_bullets": ("Parsability & Contact", 2.5),
            "chk_15_fmt_encoding": ("Parsability & Contact", 2.5),

            # Pillar 2: Keywords & Taxonomy (27 pts)
            "chk_8_sec_skills": ("Keywords & Taxonomy", 5.0),
            "chk_16_kw_density": ("Keywords & Taxonomy", 8.0),
            "chk_17_kw_taxonomy": ("Keywords & Taxonomy", 7.0),
            "chk_18_kw_jd": ("Keywords & Taxonomy", 7.0),

            # Pillar 3: Structure & Completeness (18 pts)
            "chk_6_sec_exp": ("Structure & Completeness", 5.0),
            "chk_7_sec_edu": ("Structure & Completeness", 4.0),
            "chk_10_sec_projects": ("Structure & Completeness", 3.0),
            "chk_11_sec_certs": ("Structure & Completeness", 2.0),
            "chk_26_struct_pages": ("Structure & Completeness", 2.0),
            "chk_28_edu_chronology": ("Structure & Completeness", 2.0),

            # Pillar 4: Quantification & Impact (18 pts)
            "chk_21_quant_metrics": ("Quantification & Impact", 10.0),
            "chk_22_quant_scale": ("Quantification & Impact", 8.0),

            # Pillar 5: Readability & Action Verbs (15 pts)
            "chk_9_sec_summary": ("Readability & Action Verbs", 2.5),
            "chk_19_verb_power": ("Readability & Action Verbs", 4.0),
            "chk_20_verb_active": ("Readability & Action Verbs", 2.5),
            "chk_23_read_length": ("Readability & Action Verbs", 2.5),
            "chk_24_read_buzzwords": ("Readability & Action Verbs", 1.5),
            "chk_25_read_tone": ("Readability & Action Verbs", 1.0),
            "chk_27_struct_density": ("Readability & Action Verbs", 1.0),
        }

        calibrated_checks = []
        for c in checks:
            cid = c.get("id")
            if cid in pillar_spec:
                pillar_name, target_max = pillar_spec[cid]
                c["pillar"] = pillar_name
                orig_max = c.get("max_points", 1.0) or 1.0
                ratio = min(1.0, max(0.0, c.get("earned_points", 0.0) / orig_max))
                c["earned_points"] = round(ratio * target_max, 1)
                c["max_points"] = target_max
            else:
                c["pillar"] = "Parsability & Contact"
            calibrated_checks.append(c)

        return calibrated_checks


# Singleton
ats_engine = ATSEngine()
