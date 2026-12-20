"""
Unified Resume Parsing Engine V2.0 (Intake + Docling + OCR Fallback + spaCy/Taxonomy NLP + ResumeProfile).

Preserves 100% of existing TripleParser contract while enriching every parse with:
- Secure DocumentIntakeService (signature, MIME, corruption, size, page-cap validation)
- DoclingResumeParser (Docling MsWordDocumentBackend + PyMuPDF layout reading order + pdfplumber tables)
- Selective Quality-Gated OCR (PaddleOCR when runtime allows, else local RapidOCR PP-OCR ONNX)
- ResumeNLPService (14-category taxonomy with alias normalization & false-positive disambiguation)
- ExperienceCalculator (interval deduplication separating employment vs internships & projects)
- Validated Pydantic `ResumeProfile`
"""

from __future__ import annotations

import hashlib
import re
from typing import Any, Dict, List, Optional

from .document_intake import document_intake
from .docling_parser import docling_resume_parser
from .experience_calculator import experience_calculator, extract_date_range
from .nlp_service import resume_nlp_service
from .resume_profile_schema import (
    CandidateIdentity,
    ContactProfile,
    EducationRecord,
    ExperienceRecord,
    ExtractionMetadata,
    ProjectRecord,
    ResumeProfile,
    SectionEvidenceRecord,
)


def _extract_contact_links_clean(text: str, contact_hints: Dict[str, Any]) -> ContactProfile:
    email = contact_hints.get("email")
    if not email:
        m = re.search(r"\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}\b", text or "")
        email = m.group(0) if m else None

    phone = contact_hints.get("phone")
    if not phone:
        m = re.search(r"(?:\+?\d{1,3}[\s.-]?)?(?:\(?\d{3,5}\)?[\s.-]?)?\d{3,5}[\s.-]?\d{4}\b", text or "")
        phone = m.group(0).strip() if m and len(re.sub(r"\D", "", m.group(0))) >= 10 else None

    linkedin = contact_hints.get("linkedin")
    if not linkedin:
        m = re.search(r"(?:https?://)?(?:www\.)?linkedin\.com/in/[A-Za-z0-9\-_%]+/?", text or "", re.IGNORECASE)
        linkedin = m.group(0) if m else None

    github = contact_hints.get("github")
    if not github:
        m = re.search(r"(?:https?://)?(?:www\.)?github\.com/[A-Za-z0-9\-_]+/?", text or "", re.IGNORECASE)
        github = m.group(0) if m else None

    return ContactProfile(
        email=email,
        phone=phone,
        location=contact_hints.get("address") or contact_hints.get("location"),
        linkedin=linkedin,
        github=github,
        portfolio=contact_hints.get("portfolio"),
        other_links=[
            v for k, v in (contact_hints or {}).items()
            if k in {"leetcode", "kaggle", "medium", "hackerrank"} and isinstance(v, str) and v.strip()
        ],
    )


def _split_list_items(raw: Optional[str]) -> List[str]:
    if not raw or not isinstance(raw, str):
        return []
    items = [re.sub(r"^[•\-\*\u2022]+\s*", "", ln).strip() for ln in raw.splitlines()]
    return [i for i in items if i]


class TripleParser:
    """
    Production Multi-Stage Parser integrating Document Intake, Docling, OCR Fallback,
    Contextual NLP, Experience Deduplication, and Legacy ExtractionAgent Compatibility.
    """

    def parse_with_confidence(
        self,
        file_bytes: bytes,
        filename: str = "resume.pdf",
        content_type: Optional[str] = None,
    ) -> Dict[str, Any]:
        from .resume_parser import resume_parser
        from .extraction_agent import extraction_agent
        from .document_extractor import document_extractor
        from ..analyzer.structured_section_parser import get_structured_sections

        # 0. Strict Document Intake Validation (raises domain validation errors on empty/malformed/executable files)
        intake_res = document_intake.validate_and_prepare(
            file_bytes=file_bytes,
            filename=filename,
            content_type=content_type,
        )

        # 1. Docling + Layout-Aware PDF/DOCX + Selective Quality-Gated Neural OCR
        docling_res = docling_resume_parser.parse(file_bytes, intake_res.safe_filename, intake=intake_res)
        docling_text = docling_res.get("text", "")

        # 2. Legacy Extractors (for cross-check & compatibility hints; preserve safe fallback)
        doc_extracted = document_extractor.extract_document(file_bytes, intake_res.safe_filename)
        primary_result = resume_parser.parse(file_bytes, intake_res.safe_filename)

        # Select richest clean extracted text (never replace clean Docling/layout text with raw PDF stream garbage)
        legacy_text = primary_result.get("text", "")
        legacy_has_pdf_garbage = any(tok in legacy_text for tok in ("endobj", "/FlateDecode", "/Type /Page", "xref"))
        if docling_text.strip() and (
            legacy_has_pdf_garbage
            or len(docling_text.split()) >= max(5, int(len(legacy_text.split()) * 0.8))
        ):
            text = docling_text
        elif legacy_text.strip() and not legacy_has_pdf_garbage:
            text = legacy_text
        else:
            text = docling_text or doc_extracted.get("text", "")

        primary_result["text"] = text
        merged_sections = dict(primary_result.get("sections", {}))
        for sec_k, sec_v in docling_res.get("sections", {}).items():
            if sec_v and (sec_k not in merged_sections or len(str(sec_v)) > len(str(merged_sections.get(sec_k, "")))):
                merged_sections[sec_k] = sec_v
        primary_result["sections"] = merged_sections

        contact = dict(primary_result.get("contact", {}))
        if not contact.get("email") and doc_extracted.get("contact_hints", {}).get("email"):
            contact["email"] = doc_extracted["contact_hints"]["email"]
        # Prevent binary PDF object tokens (e.g. 'Endobj' or stream digits) from leaking via legacy regex fallbacks
        clean_digits = re.sub(r"\D", "", text)
        if contact.get("phone") and re.sub(r"\D", "", str(contact["phone"])) not in clean_digits:
            contact["phone"] = None
        if contact.get("name") and str(contact["name"]).strip().lower() in {"endobj", "obj", "stream", "endstream", "xref"}:
            contact["name"] = None
        if contact.get("name") and str(contact["name"]).strip().lower() not in text.lower():
            contact["name"] = None

        metadata = dict(primary_result.get("metadata", {}))
        metadata["page_count"] = docling_res.get("page_count") or intake_res.page_count
        metadata["tables_count"] = max(len(docling_res.get("tables", [])), metadata.get("tables_count", 0))
        metadata["docling_used"] = bool(docling_res.get("docling_used"))
        metadata["quality_score"] = docling_res.get("quality", {}).get("quality_score", 1.0)
        metadata["ocr_used"] = bool(docling_res.get("ocr_used") or metadata.get("ocr_used"))
        metadata["ocr_engine"] = docling_res.get("ocr_engine") or metadata.get("ocr_engine")
        metadata["ocr_pages"] = docling_res.get("ocr_pages", [])
        metadata["ocr_confidence"] = docling_res.get("ocr_confidence")

        ocr_used = bool(metadata["ocr_used"])

        # 3. Strict Typed Extraction Agent (spans + character offsets)
        structured = extraction_agent.extract(
            raw_text=text,
            detected_sections=merged_sections,
            contact_hints=contact,
            extracted_skills=primary_result.get("extracted_skills", {}),
            ocr_used=ocr_used,
            raw_metadata=metadata,
        )

        # 4. Contextual NLP Skills with Provenance + Entities
        ocr_conf = docling_res.get("ocr_confidence") if ocr_used else None
        nlp_skills = resume_nlp_service.extract_skills_with_evidence(
            full_text=text,
            sections=merged_sections,
            ocr_confidence=ocr_conf,
        )
        entities = resume_nlp_service.extract_entities(full_text=text, sections=merged_sections)

        # Sync canonical normalized skills back into legacy primary_result["extracted_skills"]
        organized_by_cat: Dict[str, List[str]] = {}
        for sk in nlp_skills:
            organized_by_cat.setdefault(sk.category, []).append(sk.normalized_name)
        existing_skills = primary_result.get("extracted_skills") or {}
        if isinstance(existing_skills, dict):
            existing_all = list(existing_skills.get("all_detected") or [])
            for sk in nlp_skills:
                if sk.normalized_name not in existing_all:
                    existing_all.append(sk.normalized_name)
            existing_skills["all_detected"] = existing_all
            existing_skills["taxonomy_categories"] = organized_by_cat
            primary_result["extracted_skills"] = existing_skills

        # 5. Structured Sections -> Typed ResumeProfile + Accurate Experience Metrics
        struct_sec = get_structured_sections(merged_sections)
        exp_records: List[ExperienceRecord] = []
        exp_calc_inputs: List[Dict[str, Any]] = []

        for raw_exp in struct_sec.get("experience", {}).get("entries", []):
            title = raw_exp.get("role") or raw_exp.get("title")
            org = raw_exp.get("company")
            dur = raw_exp.get("duration") or raw_exp.get("date_range") or raw_exp.get("raw_header") or ""
            dr = extract_date_range(dur)
            bullets = raw_exp.get("bullets") or []
            bullets_blob = " ".join(bullets)
            entry_skills = [
                sk.normalized_name for sk in nlp_skills
                if sk.normalized_name.lower() in bullets_blob.lower() or sk.original_text.lower() in bullets_blob.lower()
            ]
            entry_type = experience_calculator.classify_entry_type(title, "experience", dur)
            exp_records.append(
                ExperienceRecord(
                    organization=org or None,
                    job_title=title or None,
                    start_date=dr.start_date,
                    end_date=dr.end_date,
                    is_current=dr.is_current,
                    duration_months=dr.duration_months,
                    entry_type=entry_type,  # type: ignore[arg-type]
                    responsibilities=bullets,
                    achievements=[b for b in bullets if re.search(r"\d+%|\$\d+|\b\d+x\b|\b\d+\s*(?:ms|users|clients|requests)\b", b, re.I)],
                    technologies=entry_skills,
                    supporting_evidence=f"{title or ''} | {org or ''} | {dur}".strip(" |"),
                    date_info=dr,
                )
            )
            exp_calc_inputs.append({
                "job_title": title,
                "organization": org,
                "section": "experience",
                "date_raw": dur,
            })

        # Include internships separately so experience_calculator separates them properly
        for intern_line in _split_list_items(merged_sections.get("internships")):
            dr = extract_date_range(intern_line)
            if dr.raw_text or len(intern_line.split()) >= 4:
                exp_calc_inputs.append({
                    "job_title": intern_line[:80],
                    "section": "internships",
                    "date_raw": intern_line,
                })

        proj_records: List[ProjectRecord] = []
        for raw_proj in struct_sec.get("projects", {}).get("entries", []):
            p_title = raw_proj.get("title") or raw_proj.get("name")
            p_bullets = raw_proj.get("bullets") or []
            p_desc = raw_proj.get("description") or (" ".join(p_bullets) if p_bullets else None)
            p_blob = f"{p_title or ''} {p_desc or ''}"
            p_tech = raw_proj.get("technologies") or [
                sk.normalized_name for sk in nlp_skills
                if sk.normalized_name.lower() in p_blob.lower() or sk.original_text.lower() in p_blob.lower()
            ]
            proj_records.append(
                ProjectRecord(
                    project_title=p_title or None,
                    description=p_desc,
                    technologies=list(dict.fromkeys(p_tech)),
                    contributions=p_bullets,
                    outcomes=[b for b in p_bullets if re.search(r"\d+%|\$\d+|\b\d+x\b|\b\d+\s*(?:ms|users|requests)\b", b, re.I)],
                    supporting_evidence=p_blob[:240] if p_blob.strip() else None,
                )
            )

        edu_records: List[EducationRecord] = []
        for raw_edu in struct_sec.get("education", {}).get("entries", []):
            edu_records.append(
                EducationRecord(
                    institution=raw_edu.get("institution") or None,
                    degree=raw_edu.get("degree") or raw_edu.get("title") or None,
                    field_of_study=raw_edu.get("field") or None,
                    end_date=raw_edu.get("year") or raw_edu.get("duration") or None,
                    grade_or_gpa=raw_edu.get("gpa") or None,
                    supporting_evidence=raw_edu.get("raw") or raw_edu.get("title") or None,
                )
            )

        exp_metrics = experience_calculator.compute_metrics(exp_calc_inputs, project_count=len(proj_records))

        # Section Evidence map
        sec_evidence_map: Dict[str, SectionEvidenceRecord] = {}
        for se in docling_res.get("section_evidence", []):
            cname = se["canonical_name"]
            if cname not in sec_evidence_map:
                sec_evidence_map[cname] = SectionEvidenceRecord(**se)
        for cname, cbody in merged_sections.items():
            if cbody and isinstance(cbody, str) and cname not in sec_evidence_map:
                sec_evidence_map[cname] = SectionEvidenceRecord(
                    canonical_name=cname,
                    heading_text=cname.title(),
                    page=1,
                    content=cbody,
                    word_count=len(cbody.split()),
                )

        # Validation warnings (missing sections / OCR confidence / invalid dates / runtime fallback notices)
        val_warnings = list(docling_res.get("warnings", []))
        val_warnings.extend(exp_metrics.invalid_date_flags)
        contact_prof = _extract_contact_links_clean(text, contact)
        if not contact_prof.email:
            val_warnings.append("No verified email address found in resume header/contact section.")
        if not merged_sections.get("skills"):
            val_warnings.append("Dedicated Skills section heading was not explicitly detected.")

        env_notes = list(docling_res.get("environment_notes", []))
        if entities.get("nlp_note"):
            env_notes.append(entities["nlp_note"])

        candidate_name = contact.get("name") or structured.contact.name.value or (entities.get("persons") or [None])[0]
        candidate_headline = contact.get("title") or (entities.get("job_titles") or [None])[0]

        resume_profile = ResumeProfile(
            candidate=CandidateIdentity(
                full_name=candidate_name,
                headline=candidate_headline,
                location=contact_prof.location,
            ),
            contact=contact_prof,
            professional_summary=merged_sections.get("summary") or (structured.summary.value if structured.summary else None),
            skills=nlp_skills,
            experience=exp_records,
            education=edu_records,
            projects=proj_records,
            certifications=_split_list_items(merged_sections.get("certifications")),
            achievements=_split_list_items(merged_sections.get("achievements")),
            languages=_split_list_items(merged_sections.get("languages")),
            publications=_split_list_items(merged_sections.get("publications")),
            sections=sec_evidence_map,
            experience_metrics=exp_metrics,
            extraction_metadata=ExtractionMetadata(
                file_name=intake_res.safe_filename,
                file_format=docling_res.get("file_format") or intake_res.detected_format,
                file_hash=intake_res.file_hash,
                page_count=int(metadata.get("page_count", 1)),
                word_count=len(text.split()),
                character_count=len(text),
                parser_pipeline=docling_res.get("pipeline_steps", []),
                docling_used=bool(docling_res.get("docling_used")),
                spacy_model_loaded=bool(entities.get("spacy_model_loaded")),
                ocr_used=ocr_used,
                ocr_engine=metadata.get("ocr_engine"),
                ocr_pages=docling_res.get("ocr_pages", []),
                ocr_confidence=docling_res.get("ocr_confidence"),
                quality_score=float(docling_res.get("quality", {}).get("quality_score", 1.0)),
                tables_extracted=len(docling_res.get("tables", [])),
                processing_ms=float(docling_res.get("processing_ms", 0.0)),
                environment_notes=env_notes,
            ),
            validation_warnings=val_warnings,
        )

        # Calibrated Confidence Scores from Extraction Agent
        confidence_scores = {
            "name": round(structured.contact.name.confidence * 100, 1),
            "email": round(structured.contact.email.confidence * 100, 1),
            "phone": round(structured.contact.phone.confidence * 100, 1),
            "location": round(structured.contact.location.confidence * 100, 1),
            "linkedin": round(structured.contact.linkedin.confidence * 100, 1),
            "github": round(structured.contact.github.confidence * 100, 1),
            "summary": round((structured.summary.confidence * 100) if structured.summary else 0.0, 1),
            "experience": round((sum(e.title.confidence for e in structured.work_experience) / max(1, len(structured.work_experience))) * 100, 1) if structured.work_experience else 0.0,
            "education": round((sum(e.degree.confidence for e in structured.education) / max(1, len(structured.education))) * 100, 1) if structured.education else 0.0,
            "skills": round((sum(s.confidence for s in structured.skills) / max(1, len(structured.skills))) * 100, 1) if structured.skills else 0.0,
            "projects": round((sum(p.name.confidence for p in structured.projects) / max(1, len(structured.projects))) * 100, 1) if structured.projects else 0.0,
        }
        overall_confidence = round(structured.overall_extraction_confidence * 100, 1)

        real_pipeline = list(docling_res.get("pipeline_steps", [])) + [
            "ResumeNLP Taxonomy",
            "Experience Interval Deduplication",
            "Extraction Agent V1.0 (Pydantic Schema)",
        ]

        return {
            **primary_result,
            "status": "SUCCESS",
            "rawText": text,
            "normalizedText": structured.normalized_text,
            "detectedSections": merged_sections,
            "detectedLinks": {
                "email": contact_prof.email,
                "phone": contact_prof.phone,
                "linkedin": contact_prof.linkedin,
                "github": contact_prof.github,
                "portfolio": contact_prof.portfolio,
                "leetcode": contact.get("leetcode"),
                "kaggle": contact.get("kaggle"),
                "medium": contact.get("medium"),
                "hackerrank": contact.get("hackerrank"),
            },
            "tables": docling_res.get("tables", []),
            "metadata": {
                **(primary_result.get("metadata") or {}),
                "pages": metadata.get("page_count", 1),
                "page_count": metadata.get("page_count", 1),
                "characters": len(text),
                "character_count": len(text),
                "words": len(text.split()),
                "word_count": len(text.split()),
                "paragraphs": len([p for p in text.split("\n\n") if p.strip()]),
                "bullets": len(re.findall(r"[\u2022\-\*\u2192]\s", text)),
                "sections": len(merged_sections),
                "tables": metadata.get("tables_count", 0),
                "tables_count": metadata.get("tables_count", 0),
                "links": len([v for v in contact.values() if v and str(v).startswith("http")]),
                "images": metadata.get("images_count", 0),
                "docling_used": bool(docling_res.get("docling_used")),
                "ocr_used": ocr_used,
                "ocr_engine": metadata.get("ocr_engine"),
                "ocr_pages": docling_res.get("ocr_pages", []),
                "ocr_confidence": docling_res.get("ocr_confidence"),
                "quality_score": docling_res.get("quality", {}).get("quality_score", 1.0),
            },
            "parserUsed": " + ".join(real_pipeline),
            "ocrUsed": ocr_used,
            "confidence": overall_confidence,
            "diagnostics": [
                f"Extracted {len(text.split())} words across {len(merged_sections)} sections",
                f"Overall field extraction confidence: {overall_confidence}%",
                f"Verified non-overlapping experience: {exp_metrics.total_professional_months} months",
                f"Detected {len(nlp_skills)} evidence-tracked skills",
            ],
            "parsability_confidence": overall_confidence if ocr_used else primary_result.get("parsability_confidence", overall_confidence),
            "is_incomplete_extraction": False if (ocr_used and len(text.split()) >= 15) else primary_result.get("is_incomplete_extraction", False),
            "self_check": primary_result.get("self_check", {}),
            "field_confidence": confidence_scores,
            "overall_confidence": overall_confidence,
            "retry_triggered": False,
            "parser_pipeline": real_pipeline,
            "structured_extraction": structured.model_dump(),
            "resume_profile": resume_profile.model_dump(),
            "resumeProfileObj": resume_profile,
            "nlp_entities": entities,
            "low_confidence_fields": structured.low_confidence_fields,
            "ambiguous_fields_resolved": structured.ambiguous_fields_resolved,
        }


triple_parser = TripleParser()
