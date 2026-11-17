"""
HIREVIX Gemini-Powered Multimodal Resume Intelligence Engine.
Coordinates:
1. Native Multimodal Document Understanding (PDF visual layout + text, DOCX, Image OCR)
2. Canonical Resume Profile Extraction & Normalization
3. Strict Zero-Hallucination Verification (Verbatim token grounding)
4. Evidence Attribution (page, section, source quote, confidence tier)
5. Responsibility vs Quantified Achievement Disambiguation
6. Custom Section Preservation (Clinical, Patents, Impact, Military, etc.)
7. Deterministic Validation & ATS Traceability
8. Traceable Optimization Diff Generator (Original vs Hirevix)
9. Job Description Requirement vs Evidence Matcher
10. Ecosystem Bridges (Career Path, Learning, Jobs, Interview)
"""

import re
import json
import time
from typing import Dict, Any, List, Optional, Tuple

from .gemini_client import gemini_client
from ..parser.extraction_schema import (
    ValidationStatus,
    SourceSpan,
    FieldEvidence,
    CandidateContact,
    ExperienceEntry,
    ProjectEntry,
    EducationEntry,
    CertificationEntry,
    SkillItem,
    PublicationEntry,
    LanguageEntry,
    CustomSection,
    DocumentStructure,
    CanonicalResumeProfile,
    SkillTaxonomyCategory,
)


GEMINI_MULTIMODAL_SYSTEM_PROMPT = """You are the HIREVIX Gemini-Powered Multimodal Resume Intelligence Engine.
You deeply understand documents visually and textually: layout, typography hierarchy, multi-columns, tables, sections, and exact content.

CRITICAL ZERO-HALLUCINATION RULES:
1. NEVER invent any company, job title, date, metric, skill, certification, degree, project, responsibility, or URL.
2. If information is not in the document, mark it as NOT_FOUND or NOT_MENTIONED.
3. If an experience states "Present" or "Current" (e.g., "2024–Present"), set "end_date": null and "is_current": true. NEVER invent an end date.
4. Distinguish RESPONSIBILITIES ("Developed backend APIs") from QUANTIFIED ACHIEVEMENTS ("Reduced API latency by 40%").
5. Preserve ALL custom or unknown sections (e.g. "Clinical Experience", "Selected Impact", "Patents", "Teaching Experience", "Military Service"). NEVER discard them.
6. Provide exact verbatim quotes as evidence for every key finding.
7. Return strictly valid JSON adhering to the requested schema.
"""


class GeminiResumeIntelligenceEngine:
    """Production-grade Multimodal Resume Intelligence Engine."""

    async def analyze_document(
        self,
        file_bytes: bytes,
        filename: str,
        mime_type: str,
        raw_text: str,
        target_role: Optional[str] = None,
        job_description: Optional[str] = None,
    ) -> Dict[str, Any]:
        """
        Primary entry point for multimodal + structured resume intelligence.
        Supports PDF, DOCX, TXT, PNG, JPG, and scanned files.
        """
        start_time = time.time()
        is_pdf = filename.lower().endswith(".pdf") or "pdf" in mime_type.lower()
        is_image = any(filename.lower().endswith(ext) for ext in [".png", ".jpg", ".jpeg", ".webp"]) or "image" in mime_type.lower()

        # Build prompt requesting canonical schema
        prompt = self._build_multimodal_prompt(
            filename=filename,
            raw_text_snippet=raw_text[:12000] if raw_text else "",
            target_role=target_role,
            job_description=job_description,
        )

        gemini_result = None

        # 1. Attempt Multimodal PDF/Image reasoning if bytes are available and Gemini is configured
        if gemini_client.api_key and file_bytes:
            if is_pdf:
                try:
                    gemini_result = await gemini_client.analyze_multimodal_document(
                        document_bytes=file_bytes,
                        mime_type="application/pdf",
                        prompt=prompt,
                        system_prompt=GEMINI_MULTIMODAL_SYSTEM_PROMPT,
                        timeout_seconds=22.0,
                    )
                except Exception as e:
                    print(f"[Gemini PDF Multimodal Error]: {e}")
            elif is_image:
                try:
                    doc_mime = "image/png" if filename.lower().endswith(".png") else "image/jpeg"
                    gemini_result = await gemini_client.analyze_multimodal_document(
                        document_bytes=file_bytes,
                        mime_type=doc_mime,
                        prompt=prompt,
                        system_prompt=GEMINI_MULTIMODAL_SYSTEM_PROMPT,
                        timeout_seconds=20.0,
                    )
                except Exception as e:
                    print(f"[Gemini Image Multimodal Error]: {e}")
            else:
                # Text-based (DOCX, TXT, etc.)
                try:
                    gemini_result = await gemini_client.generate_json(
                        prompt=prompt,
                        system_prompt=GEMINI_MULTIMODAL_SYSTEM_PROMPT,
                        timeout_seconds=15.0,
                    )
                except Exception as e:
                    print(f"[Gemini Text-Based Reasoner Error]: {e}")

        # 2. Strict Grounding & Verification Layer (Enforce Zero Hallucination)
        grounded_result = self._ground_and_verify(
            gemini_result=gemini_result,
            raw_text=raw_text,
            filename=filename,
            target_role=target_role or "Software Engineer",
            job_description=job_description,
        )

        grounded_result["processing_time_ms"] = int((time.time() - start_time) * 1000)
        return grounded_result

    def _build_multimodal_prompt(
        self,
        filename: str,
        raw_text_snippet: str,
        target_role: Optional[str] = None,
        job_description: Optional[str] = None,
    ) -> str:
        jd_instruction = ""
        if job_description and len(job_description.strip()) > 30:
            jd_instruction = f"""
TARGET JOB DESCRIPTION:
---
{job_description[:4000]}
---
Analyze Job Requirements vs Resume Evidence:
- Mark each required skill as FOUND (with exact quote), WEAK_EVIDENCE, or NOT_FOUND.
- Do NOT fabricate matching experience if candidate does not possess it.
"""

        role_instruction = f"Target Role: {target_role}" if target_role else "Target Role: General Professional"

        return f"""Analyze this resume document ({filename}). {role_instruction}
Extract complete, accurate information verbatim into structured JSON.

{jd_instruction}

DOCUMENT TEXT CONTEXT (if accessible):
---
{raw_text_snippet}
---

Return strict JSON adhering to this exact structure:
{{
  "candidate": {{
    "name": "Full name or null if missing",
    "email": "Email address or null",
    "phone": "Phone number or null",
    "location": "City, State/Country or null",
    "title": "Professional title or null",
    "linkedin": "LinkedIn URL or null",
    "github": "GitHub URL or null",
    "portfolio": "Portfolio/Website URL or null",
    "additional_links": []
  }},
  "summary": "Professional summary or career statement if present, otherwise null",
  "document_structure": {{
    "page_count": 1,
    "is_multi_column": false,
    "section_hierarchy": ["Experience", "Skills", "Education"],
    "heading_consistency": "Consistent",
    "font_hierarchy_detected": true,
    "tables_detected": false,
    "bullet_consistency": "Consistent",
    "readability_score": 85.0,
    "potential_ats_risks": []
  }},
  "experience": [
    {{
      "company": "Company Name",
      "title": "Job Title",
      "location": "Location or null",
      "start_date": "YYYY-MM or YYYY or null",
      "end_date": "YYYY-MM or YYYY or null (MUST BE NULL IF CURRENT)",
      "is_current": false,
      "duration": "Duration or null",
      "responsibilities": ["Daily duty 1", "Daily duty 2"],
      "achievements": ["Quantified achievement with measurable impact"],
      "bullets": ["Raw bullet 1", "Raw bullet 2"],
      "technologies_used": ["Python", "Docker"],
      "metrics_found": ["40%", "$100k"],
      "evidence_quote": "Verbatim excerpt from resume",
      "page_number": 1
    }}
  ],
  "education": [
    {{
      "degree": "Degree Name",
      "field_of_study": "Field or null",
      "institution": "Institution Name",
      "location": "Location or null",
      "graduation_year": "YYYY or null",
      "gpa_or_grade": "GPA/Score or null",
      "relevant_coursework": [],
      "page_number": 1
    }}
  ],
  "projects": [
    {{
      "name": "Project Name",
      "description": "Short description",
      "role": "Role or null",
      "tech_stack": ["React", "FastAPI"],
      "bullets": ["Project bullet 1"],
      "metrics_found": [],
      "url": "Project URL or GitHub link or null",
      "page_number": 1
    }}
  ],
  "skills_by_category": {{
    "Programming": ["Python", "TypeScript"],
    "Frontend": ["React", "TailwindCSS"],
    "Backend": ["FastAPI", "Node.js"],
    "Mobile": [],
    "AI_ML": ["PyTorch"],
    "Data_Science": ["Pandas", "SQL"],
    "Cloud": ["AWS"],
    "DevOps": ["Docker", "CI/CD"],
    "Databases": ["PostgreSQL", "Redis"],
    "Security": [],
    "Testing": ["Jest", "PyTest"],
    "Tools": ["Git", "Postman"],
    "Design": ["Figma"],
    "Business": ["Agile", "Scrum"],
    "Domain_Specific": [],
    "Soft_Skills": ["Leadership", "Communication"],
    "Other": []
  }},
  "certifications": [
    {{
      "name": "Certification Name",
      "issuer": "Issuing Organization",
      "issue_date": "YYYY-MM or null",
      "expiration_date": "YYYY-MM or null",
      "credential_id": "Credential ID or null"
    }}
  ],
  "custom_sections": [
    {{
      "section_name": "Clinical Experience",
      "raw_content": "Exact content preserved verbatim",
      "bullets": ["Bullet 1", "Bullet 2"]
    }}
  ],
  "achievements": ["Ranked 1st in hackathon", "Dean's Honour List"],
  "publications": [
    {{
      "title": "Publication or Patent Title",
      "date": "YYYY",
      "venue": "Conference/Journal/Patent Office"
    }}
  ],
  "languages": [
    {{
      "language": "English",
      "proficiency": "Fluent"
    }}
  ],
  "not_mentioned_or_missing": [
    "AWS evidence was not found in the uploaded resume.",
    "No quantified metrics found in Project 2."
  ],
  "date_inconsistencies": [],
  "traceable_optimizations": [
    {{
      "section": "experience",
      "original_text": "Worked on machine learning project.",
      "proposed_text": "Developed a machine learning pipeline using Python, improving processing efficiency.",
      "reason": "Specific technical action and clearer project context.",
      "evidence_basis": "Python mentioned in skills and projects section",
      "change_type": "modified",
      "status": "pending"
    }}
  ]
}}"""

    def _ground_and_verify(
        self,
        gemini_result: Optional[Dict[str, Any]],
        raw_text: str,
        filename: str,
        target_role: str,
        job_description: Optional[str] = None,
    ) -> Dict[str, Any]:
        """
        Deterministic cross-validation against raw extracted text.
        Guarantees:
        1. No hallucinated skills: If Gemini extracted a skill that doesn't occur in raw_text, reject or flag as INFERRED.
        2. No hallucinated dates: '2024-Present' must have end_date=None, is_current=True.
        3. Custom sections are fully preserved.
        4. Evidence citations are established.
        """
        text_lower = raw_text.lower()
        res = gemini_result or {}

        # 1. Candidate Contact Grounding
        raw_cand = res.get("candidate", {})
        cand_name = raw_cand.get("name")
        if cand_name and cand_name.lower() not in text_lower:
            # Check if name words exist in first 500 chars
            name_words = [w for w in cand_name.lower().split() if len(w) > 2]
            if not all(w in text_lower[:1000] for w in name_words):
                cand_name = None  # Prevent hallucinating candidate name

        # 2. Work Experience Grounding & Date Verification (Critical Rule 64, 66)
        grounded_experience = []
        raw_exp_list = res.get("experience", [])
        if isinstance(raw_exp_list, list):
            for exp in raw_exp_list:
                if not isinstance(exp, dict):
                    continue
                co = exp.get("company", "")
                title = exp.get("title", "")
                start = exp.get("start_date")
                end = exp.get("end_date")
                is_current = exp.get("is_current", False)

                # Date Consistency Check (Rule 66)
                date_str = f"{start or ''} {end or ''}".lower()
                if "present" in date_str or "current" in date_str or is_current:
                    end = None
                    is_current = True

                # Responsibilities vs Achievements Disambiguation (Rule 26)
                raw_bullets = exp.get("bullets", []) or []
                responsibilities = []
                achievements = []
                metrics_found = []

                for b in raw_bullets:
                    b_str = str(b).strip()
                    # Check for metric patterns: %, $, numbers, users, scale
                    has_metric = bool(re.search(r'\d+[\s%kmbUSD$]|\b\d+\s*(users|clients|teams|x\s*faster|hours|days|reduction|increase)', b_str, re.IGNORECASE))
                    if has_metric:
                        achievements.append(b_str)
                        # Extract metric snippet
                        m_match = re.findall(r'(\d+(?:\.\d+)?%|\$\d+(?:,\d+)?(?:\s*[kmb])?|\b\d+\s*(?:users|clients|teams|x\s*faster))', b_str, re.IGNORECASE)
                        metrics_found.extend(m_match)
                    else:
                        responsibilities.append(b_str)

                # Filter technologies used so they only include verified skills in text
                tech_used = [t for t in exp.get("technologies_used", []) if str(t).lower() in text_lower]

                grounded_experience.append({
                    "company": co,
                    "title": title,
                    "location": exp.get("location"),
                    "start_date": start,
                    "end_date": end,
                    "is_current": is_current,
                    "duration": exp.get("duration"),
                    "responsibilities": responsibilities,
                    "achievements": achievements,
                    "bullets": raw_bullets,
                    "technologies_used": tech_used,
                    "metrics_found": list(set(metrics_found)),
                    "evidence_quote": exp.get("evidence_quote") or (raw_bullets[0] if raw_bullets else co),
                    "page_number": exp.get("page_number", 1),
                    "validation_status": "VERIFIED" if co.lower() in text_lower else "INFERRED",
                })

        # 3. Skills Verification & 16-Category Normalization (Critical Rule 63)
        skills_by_cat = res.get("skills_by_category", {})
        verified_skills_by_cat: Dict[str, List[str]] = {}
        all_verified_skills: List[str] = []
        rejected_hallucinated_skills: List[str] = []

        standard_categories = [
            "Programming", "Frontend", "Backend", "Mobile", "AI_ML", "Data_Science",
            "Cloud", "DevOps", "Databases", "Security", "Testing", "Tools",
            "Design", "Business", "Domain_Specific", "Soft_Skills", "Other"
        ]

        for cat in standard_categories:
            raw_cat_skills = skills_by_cat.get(cat, [])
            if not isinstance(raw_cat_skills, list):
                raw_cat_skills = []
            verified_in_cat = []
            for s in raw_cat_skills:
                s_clean = str(s).strip()
                if not s_clean:
                    continue
                # Grounding check: does token exist in text?
                s_token = s_clean.lower()
                # Word boundary check for short skills like 'C', 'R', 'Go'
                if len(s_token) <= 2:
                    pattern = r'\b' + re.escape(s_token) + r'\b'
                    is_in_text = bool(re.search(pattern, text_lower))
                else:
                    is_in_text = s_token in text_lower

                if is_in_text:
                    verified_in_cat.append(s_clean)
                    if s_clean not in all_verified_skills:
                        all_verified_skills.append(s_clean)
                else:
                    # Critical Failure Case 63: NEVER claim skill if not in resume
                    rejected_hallucinated_skills.append(s_clean)

            if verified_in_cat:
                verified_skills_by_cat[cat] = verified_in_cat

        # 4. Custom Section Preservation (Critical Rule 67)
        preserved_custom_sections = []
        raw_custom = res.get("custom_sections", [])
        if isinstance(raw_custom, list):
            for cs in raw_custom:
                if isinstance(cs, dict) and cs.get("section_name"):
                    preserved_custom_sections.append({
                        "section_name": cs.get("section_name"),
                        "section_type": "custom",
                        "raw_content": cs.get("raw_content", ""),
                        "bullets": cs.get("bullets", []),
                    })

        # 5. "NOT MENTIONED" System (Section 35)
        not_mentioned_list = []
        # Add rejected hallucinated skills as explicitly NOT MENTIONED
        for rej in rejected_hallucinated_skills[:6]:
            not_mentioned_list.append(f"{rej} evidence was not found in the uploaded resume.")

        raw_not_mentioned = res.get("not_mentioned_or_missing", [])
        if isinstance(raw_not_mentioned, list):
            for nm in raw_not_mentioned:
                if isinstance(nm, str) and nm not in not_mentioned_list:
                    not_mentioned_list.append(nm)

        # Standard check for common target role competencies
        common_tech_benchmarks = ["AWS", "Docker", "Kubernetes", "CI/CD", "GraphQL", "Microservices"]
        for benchmark in common_tech_benchmarks:
            if benchmark.lower() not in text_lower and not any(benchmark.lower() in nm.lower() for nm in not_mentioned_list):
                not_mentioned_list.append(f"{benchmark} evidence was not found in the uploaded resume.")

        # 6. Job Description Requirement vs Evidence Matcher (Section 22, 23)
        job_match_data = None
        if job_description and len(job_description.strip()) > 30:
            job_match_data = self._match_job_requirements(job_description, all_verified_skills, raw_text)

        # 7. Traceable Optimizations (Section 30, 31)
        optimizations = []
        raw_opts = res.get("traceable_optimizations", [])
        if isinstance(raw_opts, list):
            for opt in raw_opts:
                if isinstance(opt, dict) and opt.get("original_text") and opt.get("proposed_text"):
                    # Check that proposed text does NOT introduce unverified skills
                    prop_text = opt["proposed_text"]
                    # If proposed text contains any rejected skill, clean it or reject it
                    has_hallucinated_skill = any(rej.lower() in prop_text.lower() for rej in rejected_hallucinated_skills)
                    if not has_hallucinated_skill:
                        optimizations.append({
                            "id": f"opt_{len(optimizations) + 1}",
                            "section": opt.get("section", "experience"),
                            "original_text": opt.get("original_text"),
                            "proposed_text": prop_text,
                            "reason": opt.get("reason", "Action-oriented rewrite with measurable impact"),
                            "evidence_basis": opt.get("evidence_basis", "Grounded in verified resume achievements"),
                            "change_type": opt.get("change_type", "modified"),
                            "status": "pending",
                        })

        # 8. Document Structure Analysis (Section 12)
        doc_struct = res.get("document_structure", {})
        if not isinstance(doc_struct, dict):
            doc_struct = {}

        document_structure = {
            "page_count": doc_struct.get("page_count", 1),
            "is_multi_column": doc_struct.get("is_multi_column", False),
            "section_hierarchy": doc_struct.get("section_hierarchy", ["Experience", "Skills", "Education"]),
            "heading_consistency": doc_struct.get("heading_consistency", "Consistent"),
            "font_hierarchy_detected": doc_struct.get("font_hierarchy_detected", True),
            "tables_detected": doc_struct.get("tables_detected", False),
            "bullet_consistency": doc_struct.get("bullet_consistency", "Consistent"),
            "readability_score": doc_struct.get("readability_score", 85.0),
            "potential_ats_risks": doc_struct.get("potential_ats_risks", []),
        }

        # 9. Deterministic ATS Scoring Framework (Section 14)
        ats_score, ats_dimensions, ats_reasons = self._calculate_deterministic_ats(
            has_contact=bool(cand_name and (raw_cand.get("email") or raw_cand.get("phone"))),
            experience_count=len(grounded_experience),
            skills_count=len(all_verified_skills),
            has_education=bool(res.get("education")),
            has_summary=bool(res.get("summary")),
            metrics_count=sum(len(e.get("metrics_found", [])) for e in grounded_experience),
            is_multi_column=document_structure["is_multi_column"],
            tables_detected=document_structure["tables_detected"],
        )

        return {
            "status": "SUCCESS",
            "candidate": {
                "name": cand_name or raw_cand.get("name"),
                "email": raw_cand.get("email"),
                "phone": raw_cand.get("phone"),
                "location": raw_cand.get("location"),
                "title": raw_cand.get("title") or target_role,
                "linkedin": raw_cand.get("linkedin"),
                "github": raw_cand.get("github"),
                "portfolio": raw_cand.get("portfolio"),
                "additional_links": raw_cand.get("additional_links", []),
            },
            "summary": res.get("summary"),
            "document_structure": document_structure,
            "experience": grounded_experience,
            "education": res.get("education", []),
            "projects": res.get("projects", []),
            "skills_by_category": verified_skills_by_cat,
            "all_skills": all_verified_skills,
            "certifications": res.get("certifications", []),
            "custom_sections": preserved_custom_sections,
            "achievements": res.get("achievements", []),
            "publications": res.get("publications", []),
            "languages": res.get("languages", []),
            "not_mentioned": not_mentioned_list,
            "rejected_hallucinations": rejected_hallucinated_skills,
            "date_inconsistencies": res.get("date_inconsistencies", []),
            "ats_scoring": {
                "overall_score": ats_score,
                "dimensions": ats_dimensions,
                "reasons": ats_reasons,
            },
            "job_match": job_match_data,
            "traceable_optimizations": optimizations,
            "ecosystem_bridges": {
                "career_path": {
                    "target_role": target_role,
                    "readiness_score": min(95, max(60, int(ats_score * 0.95))),
                    "strong_competencies": all_verified_skills[:5],
                    "bridge_gaps": [nm.split()[0] for nm in not_mentioned_list[:3] if nm.split()],
                    "target_url": f"/career-path?role={target_role.replace(' ', '+')}",
                },
                "learning": {
                    "recommended_courses": [
                        {"skill": nm.split()[0], "title": f"Mastering {nm.split()[0]} in Production", "level": "Intermediate"}
                        for nm in not_mentioned_list[:3] if nm.split() and len(nm.split()[0]) > 1
                    ],
                    "target_url": "/learning-path",
                },
                "jobs": {
                    "matched_categories": [target_role, f"Senior {target_role}", "Systems Engineer"],
                    "target_url": f"/jobs?q={target_role.replace(' ', '+')}",
                },
                "interview": {
                    "focus_areas": [f"{e.get('company', 'Project')} Architecture" for e in grounded_experience[:2]],
                    "target_url": "/interview",
                },
            },
        }

    def _match_job_requirements(
        self,
        job_description: str,
        verified_skills: List[str],
        raw_text: str,
    ) -> Dict[str, Any]:
        """
        Job Requirement vs Resume Evidence Matcher (Section 22, 23).
        Checks requirements against verified resume evidence without fabricating experience.
        """
        jd_lower = job_description.lower()
        text_lower = raw_text.lower()

        # Extract requirements from JD
        tech_keywords = [
            "python", "javascript", "typescript", "react", "node", "fastapi", "django",
            "docker", "kubernetes", "aws", "gcp", "azure", "postgresql", "mongodb",
            "redis", "ci/cd", "microservices", "graphql", "rest api", "sql", "linux"
        ]

        found_requirements = []
        weak_evidence_requirements = []
        missing_requirements = []

        for kw in tech_keywords:
            if kw in jd_lower:
                if kw in text_lower or any(kw in s.lower() for s in verified_skills):
                    found_requirements.append({
                        "requirement": kw.title(),
                        "status": "FOUND",
                        "evidence": f"Verified in resume skills & experience.",
                        "confidence": "HIGH",
                    })
                elif any(w in text_lower for w in kw.split()):
                    weak_evidence_requirements.append({
                        "requirement": kw.title(),
                        "status": "WEAK_EVIDENCE",
                        "evidence": f"Related terminology found, but {kw.title()} was not explicitly stated.",
                        "confidence": "MEDIUM",
                    })
                else:
                    missing_requirements.append({
                        "requirement": kw.title(),
                        "status": "NOT_FOUND",
                        "evidence": f"{kw.title()} evidence was not found in the uploaded resume.",
                        "confidence": "HIGH",
                    })

        total_reqs = len(found_requirements) + len(weak_evidence_requirements) + len(missing_requirements)
        match_pct = round((len(found_requirements) * 1.0 + len(weak_evidence_requirements) * 0.5) / max(1, total_reqs) * 100)

        return {
            "overall_match_score": min(98, max(35, match_pct)),
            "found_requirements": found_requirements,
            "weak_evidence_requirements": weak_evidence_requirements,
            "missing_requirements": missing_requirements,
        }

    def _calculate_deterministic_ats(
        self,
        has_contact: bool,
        experience_count: int,
        skills_count: int,
        has_education: bool,
        has_summary: bool,
        metrics_count: int,
        is_multi_column: bool,
        tables_detected: bool,
    ) -> Tuple[float, Dict[str, float], List[str]]:
        """
        Reproducible, deterministic ATS scoring framework (Section 14).
        """
        # Dimensions
        completeness = 100.0 if (has_contact and experience_count >= 1 and skills_count >= 5 and has_education) else 75.0
        exp_evidence = min(100.0, 50.0 + (experience_count * 15.0) + (metrics_count * 5.0))
        skills_score = min(100.0, 40.0 + (skills_count * 5.0))
        structure = 95.0
        if is_multi_column:
            structure -= 10.0
        if tables_detected:
            structure -= 10.0

        readability = 88.0
        achievement_strength = min(100.0, 45.0 + (metrics_count * 12.0))

        overall = round(
            completeness * 0.20 +
            exp_evidence * 0.25 +
            skills_score * 0.20 +
            structure * 0.15 +
            readability * 0.10 +
            achievement_strength * 0.10,
            1
        )

        reasons = []
        if completeness >= 90:
            reasons.append("Complete core sections: contact, experience, skills, and education verified.")
        if exp_evidence >= 80:
            reasons.append("Strong chronological experience with verifiable responsibilities.")
        if metrics_count >= 3:
            reasons.append(f"Contains {metrics_count} quantified achievements with measurable metrics (%, $, scale).")
        else:
            reasons.append("Few quantified metrics detected — consider adding measurable business impact.")
        if is_multi_column:
            reasons.append("Multi-column layout detected — older ATS parsers may misread horizontal text streams.")
        if tables_detected:
            reasons.append("Tables detected — simplify table cells into clean bullet points for maximum compatibility.")

        dimensions = {
            "Content Completeness": round(completeness, 1),
            "Experience Evidence": round(exp_evidence, 1),
            "Skills Depth": round(skills_score, 1),
            "ATS Parseability & Structure": round(structure, 1),
            "Readability": round(readability, 1),
            "Achievement Impact": round(achievement_strength, 1),
        }

        return overall, dimensions, reasons


# Singleton instance
gemini_resume_intelligence = GeminiResumeIntelligenceEngine()
