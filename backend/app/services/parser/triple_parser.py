"""
Triple Parsing Engine with Confidence Scoring.
Runs PyMuPDF -> PDFPlumber -> Fallback Text Parser.
Merges output and computes confidence score for every extracted field.
"""

import re
import hashlib
from typing import Dict, List, Any, Optional


class TripleParser:
    """
    Advanced Multi-Parser Engine with Field Confidence Metrics.
    Fails over and merges results to achieve peak extraction accuracy.
    """

    def parse_with_confidence(self, file_bytes: bytes, filename: str = "resume.pdf") -> Dict[str, Any]:
        from .resume_parser import resume_parser
        from .extraction_agent import extraction_agent
        from .document_extractor import document_extractor

        # Stage 0: Universal Document Extractor (PyMuPDF / DOCX tables / Local OCR)
        doc_extracted = document_extractor.extract_document(file_bytes, filename)
        doc_text = doc_extracted.get("text", "")

        # Primary extraction using dual-engine parser
        primary_result = resume_parser.parse(file_bytes, filename)
        text = primary_result.get("text", "")

        # Prefer richer text from document_extractor if it extracted more content (e.g. DOCX tables or OCR)
        if len(doc_text.split()) > len(text.split()):
            text = doc_text
            primary_result["text"] = doc_text
            primary_result["sections"] = resume_parser._detect_sections(doc_text)
            primary_result["extracted_skills"] = resume_parser._extract_skills(doc_text)
            if not primary_result.get("contact", {}).get("email") and doc_extracted.get("contact_hints", {}).get("email"):
                primary_result["contact"]["email"] = doc_extracted["contact_hints"]["email"]

        contact = primary_result.get("contact", {})
        sections = primary_result.get("sections", {})
        skills = primary_result.get("extracted_skills", {})
        metadata = primary_result.get("metadata", {})
        
        # Merge document_extractor telemetry into metadata
        if doc_extracted.get("ocr_used"):
            metadata["ocr_used"] = True
            metadata["ocr_engine"] = doc_extracted.get("ocr_engine")
        if doc_extracted.get("tables_count"):
            metadata["tables_count"] = doc_extracted["tables_count"]
        if doc_extracted.get("blocks"):
            metadata["blocks"] = doc_extracted["blocks"]

        ocr_used = bool(metadata.get("ocr_used", False))

        # Secondary fallback clean-up if character encoding contains corrupted bytes
        cleaned_text = re.sub(r'[^\x00-\x7F]+', ' ', text)
        retry_triggered = False
        if len(cleaned_text.split()) > len(text.split()) and len(text.split()) < 30:
            retry_triggered = True
            text = cleaned_text
            primary_result["text"] = cleaned_text

        # Execute Strict Typed Extraction Agent with Layout Disambiguation
        structured = extraction_agent.extract(
            raw_text=text,
            detected_sections=sections,
            contact_hints=contact,
            extracted_skills=skills,
            ocr_used=ocr_used,
            raw_metadata=metadata,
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

        real_pipeline = ["PyMuPDF Native Text", "PyMuPDF Block Layout"]
        if metadata.get("secondary_parser") and "PDFPlumber" in metadata["secondary_parser"]:
            real_pipeline.append("PDFPlumber Fallback")
        if ocr_used:
            real_pipeline.append("Tesseract/PyMuPDF OCR")
        real_pipeline.append("Extraction Agent V1.0 (Pydantic Schema)")

        return {
            "status": "SUCCESS",
            "rawText": text,
            "normalizedText": structured.normalized_text,
            "detectedSections": sections,
            "detectedLinks": {
                "email": contact.get("email"),
                "phone": contact.get("phone"),
                "linkedin": contact.get("linkedin"),
                "github": contact.get("github"),
                "portfolio": contact.get("portfolio"),
                "leetcode": contact.get("leetcode"),
                "kaggle": contact.get("kaggle"),
                "medium": contact.get("medium"),
                "hackerrank": contact.get("hackerrank"),
            },
            "tables": [],
            "metadata": {
                "pages": metadata.get("page_count", 1),
                "characters": len(text),
                "words": len(text.split()),
                "paragraphs": len([p for p in text.split("\n\n") if p.strip()]),
                "bullets": len(re.findall(r'[\u2022\-\*\u2192]\s', text)),
                "sections": len(sections),
                "tables": metadata.get("tables_count", 0),
                "links": len([v for v in contact.values() if v and str(v).startswith("http")]),
                "images": metadata.get("images_count", 0),
            },
            "parserUsed": "PyMuPDF + LayoutNormalizer + ExtractionAgent",
            "ocrUsed": ocr_used,
            "confidence": overall_confidence,
            "diagnostics": [
                f"Extracted {len(text.split())} words across {len(sections)} sections",
                f"Overall field extraction confidence: {overall_confidence}%",
                f"Ambiguous layout collisions resolved: {structured.ambiguous_fields_resolved}",
                f"Low-confidence fields flagged: {len(structured.low_confidence_fields)}",
            ],
            **primary_result,
            "parsability_confidence": primary_result.get("parsability_confidence", overall_confidence),
            "is_incomplete_extraction": primary_result.get("is_incomplete_extraction", False),
            "self_check": primary_result.get("self_check", {}),
            "field_confidence": confidence_scores,
            "overall_confidence": overall_confidence,
            "retry_triggered": retry_triggered,
            "parser_pipeline": real_pipeline,
            "structured_extraction": structured.model_dump(),
            "low_confidence_fields": structured.low_confidence_fields,
            "ambiguous_fields_resolved": structured.ambiguous_fields_resolved,
        }


triple_parser = TripleParser()
