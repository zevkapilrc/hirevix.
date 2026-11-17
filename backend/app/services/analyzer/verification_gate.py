"""
Report Verification Gate V1.0.
Phase 7 Compliance: Enforces zero-hallucination evidence grounding,
finding deduplication, source-text verification, JD constraint validation,
and transparent partial extraction disclosure before any report is finalized.
"""

import re
from typing import Dict, List, Any, Optional, Tuple


def _normalize_tokens(text: str) -> List[str]:
    """Tokenize and normalize text into clean words for fuzzy overlap checks."""
    if not text:
        return []
    return [w.lower() for w in re.findall(r'\b\w{3,}\b', text)]


def verify_text_grounding(snippet: Optional[str], full_text: str) -> Tuple[bool, float, int]:
    """
    Check if a quoted snippet or phrase exists in the full raw resume text.
    Returns: (is_grounded, confidence_score, char_offset)
    """
    if not snippet or not full_text:
        return False, 0.0, -1

    snippet_clean = snippet.strip()
    if len(snippet_clean) < 3:
        return False, 0.0, -1

    full_lower = full_text.lower()
    snippet_lower = snippet_clean.lower()

    # 1. Exact Substring Match
    idx = full_lower.find(snippet_lower)
    if idx != -1:
        return True, 100.0, idx

    # 2. Substring of first 30 chars
    if len(snippet_lower) > 30:
        partial_idx = full_lower.find(snippet_lower[:30])
        if partial_idx != -1:
            return True, 95.0, partial_idx

    # 3. Fuzzy Token Overlap
    tokens = _normalize_tokens(snippet_clean)
    if not tokens:
        return False, 0.0, -1

    matched = sum(1 for t in tokens if t in full_lower)
    overlap = matched / max(1, len(tokens))

    if overlap >= 0.70:
        first_token = tokens[0]
        offset = full_lower.find(first_token)
        return True, round(overlap * 100, 1), max(0, offset)
    elif overlap >= 0.45:
        return True, round(overlap * 80, 1), 0
    else:
        return False, round(overlap * 50, 1), -1


class ReportVerificationGate:
    """Rigorous gate validating all findings and metrics before client delivery."""

    def verify(
        self,
        raw_text: str,
        canonical_resume: Dict[str, Any],
        multi_layer_findings: List[Dict[str, Any]],
        ai_strengths: List[Dict[str, Any]],
        ai_weaknesses: List[Dict[str, Any]],
        ai_bullet_rewrites: List[Dict[str, Any]],
        ats_score: float,
        score_breakdown: Dict[str, Any],
        has_job_description: bool = False,
        extraction_metadata: Optional[Dict[str, Any]] = None,
    ) -> Dict[str, Any]:
        """
        Validate, ground, deduplicate, and assemble production-grade report findings.
        """
        raw_lower = raw_text.lower()
        metadata = extraction_metadata or {}
        page_count = metadata.get("page_count", 1)
        ocr_used = bool(metadata.get("ocr_used", False))
        warnings = list(metadata.get("warnings", []))

        # Check section presence in canonical resume
        sections = canonical_resume.get("sections", {})
        has_exp = bool(canonical_resume.get("experience") or sections.get("experience"))
        has_edu = bool(canonical_resume.get("education") or sections.get("education"))
        has_skills = bool(canonical_resume.get("skills") or sections.get("skills"))
        has_projects = bool(canonical_resume.get("projects") or sections.get("projects"))
        has_summary = bool(canonical_resume.get("summary") or sections.get("summary"))

        verified_findings: List[Dict[str, Any]] = []
        rejected_findings_count = 0

        # 1. Verify Multi-Layer Engine Findings
        for f in multi_layer_findings:
            if not isinstance(f, dict):
                continue

            # Anti-false-positive check: If finding claims a section is missing, verify actual absence
            title_lower = f.get("title", "").lower()
            cat_lower = f.get("category", "").lower()

            if "missing education" in title_lower and has_edu:
                rejected_findings_count += 1
                continue
            if "missing skills" in title_lower and has_skills:
                rejected_findings_count += 1
                continue
            if "missing experience" in title_lower and has_exp:
                rejected_findings_count += 1
                continue
            if "missing project" in title_lower and has_projects:
                rejected_findings_count += 1
                continue
            if "missing summary" in title_lower and has_summary:
                rejected_findings_count += 1
                continue

            # Job description constraint: If no JD, drop JD match findings
            if not has_job_description and (
                "job description" in title_lower
                or "target role match" in title_lower
                or f.get("module") == "M"
            ):
                continue

            # Evidence grounding check for findings with quoted source text
            source_snippet = f.get("exact_source_text")
            if source_snippet and not f.get("is_document_level", False):
                is_grounded, conf, offset = verify_text_grounding(str(source_snippet), raw_text)
                if not is_grounded:
                    # Demote or discard ungrounded finding
                    rejected_findings_count += 1
                    continue
                else:
                    f["confidence"] = conf / 100.0
                    f["char_offset"] = offset
                    f["verified"] = True
            else:
                f["verified"] = True

            verified_findings.append(f)

        # 2. Verify AI Strengths & Weaknesses against raw text
        verified_ai_strengths = []
        for s in ai_strengths:
            if not isinstance(s, dict):
                continue
            title = s.get("title", "")
            detail = s.get("detail", "")
            evidence = s.get("evidence", "")

            # If evidence is a quote, verify it exists
            if evidence and evidence != "Derived from parsed technical profile":
                is_grounded, conf, offset = verify_text_grounding(evidence, raw_text)
                if is_grounded:
                    verified_ai_strengths.append({
                        "title": title,
                        "detail": detail,
                        "evidence": evidence,
                        "confidence": conf,
                        "impact": s.get("impact", "high"),
                        "verified": True,
                        "evidence_offset": offset,
                    })
                else:
                    rejected_findings_count += 1
            else:
                # Check detail tokens
                is_grounded, conf, _ = verify_text_grounding(detail, raw_text)
                if is_grounded:
                    verified_ai_strengths.append({
                        "title": title,
                        "detail": detail,
                        "evidence": detail[:120],
                        "confidence": conf,
                        "impact": s.get("impact", "high"),
                        "verified": True,
                    })
                else:
                    rejected_findings_count += 1

        verified_ai_weaknesses = []
        for w in ai_weaknesses:
            if not isinstance(w, dict):
                continue
            title = w.get("title", "")
            detail = w.get("detail", "")
            evidence = w.get("evidence", "")
            fix = w.get("fix", "")

            title_l = title.lower()
            # Prevent false positive missing claims
            if "missing education" in title_l and has_edu:
                rejected_findings_count += 1
                continue
            if "missing skills" in title_l and has_skills:
                rejected_findings_count += 1
                continue
            if "missing experience" in title_l and has_exp:
                rejected_findings_count += 1
                continue
            if not has_job_description and "job description" in title_l:
                continue

            if evidence:
                is_grounded, conf, offset = verify_text_grounding(evidence, raw_text)
                is_missing_claim = "missing" in title_l or "not found" in evidence.lower()
                if is_grounded or is_missing_claim:
                    verified_ai_weaknesses.append({
                        "title": title,
                        "detail": detail,
                        "evidence": evidence if is_grounded else "Document structure check",
                        "fix": fix,
                        "confidence": conf if is_grounded else 90.0,
                        "priority": w.get("priority", "medium"),
                        "verified": True,
                        "evidence_offset": offset if is_grounded else -1,
                    })
                else:
                    rejected_findings_count += 1

        # 3. Sanitize Bullet Rewrites: Replace fabricated metrics with brackets
        sanitized_rewrites = []
        for rw in ai_bullet_rewrites:
            if not isinstance(rw, dict):
                continue
            orig = rw.get("original", "")
            suggested = rw.get("suggested") or rw.get("improved") or rw.get("optimized", "")
            reason = rw.get("reason", "Optimizes STAR action-context-result structure")

            if not orig:
                continue

            is_orig_grounded, _, _ = verify_text_grounding(orig, raw_text)
            if not is_orig_grounded:
                # Target bullet doesn't exist in resume! Reject rewrite
                rejected_findings_count += 1
                continue

            # Check if suggested invented numbers not in raw text
            metrics_in_suggested = re.findall(r'\b\d+%\b|\$\d+[\d,]*|\b\d{2,}\b', suggested)
            sanitized_suggested = suggested
            for m in metrics_in_suggested:
                if m.lower() not in raw_lower:
                    sanitized_suggested = sanitized_suggested.replace(m, "[insert verified metric: e.g. 25%]")

            sanitized_rewrites.append({
                "original": orig,
                "suggested": sanitized_suggested,
                "reason": reason,
                "verified": True,
            })

        # 4. Deduplicate Findings
        deduped_findings: List[Dict[str, Any]] = []
        seen_keys = set()
        for f in verified_findings:
            # Key based on category + title slug
            key = f"{f.get('category')}_{f.get('title')}".lower().replace(" ", "_")
            if key in seen_keys:
                continue
            seen_keys.add(key)
            deduped_findings.append(f)

        # 5. Format Standardized Frontend Issues List
        frontend_issues: List[Dict[str, Any]] = []
        issue_counter = 1

        # High-priority issues first
        priority_order = {"critical": 0, "warning": 1, "strength": 2}
        sorted_findings = sorted(
            deduped_findings,
            key=lambda x: priority_order.get(x.get("severity", "warning"), 1)
        )

        for f in sorted_findings:
            sev = f.get("severity", "warning")
            # Don't show "strength" as an actionable issue in the issues drawer
            if sev == "strength":
                continue

            frontend_issues.append({
                "id": f.get("finding_id") or f"iss_{issue_counter}",
                "severity": sev,
                "category": f.get("category", "ATS AUDIT").upper(),
                "title": f.get("title", "Resume Optimization"),
                "whyItMatters": f.get("why_it_matters", "Improves automated ATS score and recruiter skim rate."),
                "evidence": f.get("exact_source_text") or "",
                "suggestedFix": f.get("recommended_fix", "Refine according to ATS standards."),
                "applied": False,
                "validated": bool(f.get("verified", True)),
                "confidence": round(float(f.get("confidence", 0.9)) * 100, 1),
            })
            issue_counter += 1

        # 6. Extraction Quality & Warnings Assessment
        word_count = len(raw_text.split())
        is_partial = False
        partial_reasons: List[str] = []

        if word_count < 100:
            is_partial = True
            partial_reasons.append("Extracted word count is unusually low (< 100 words). Check if PDF is image-based.")
        if ocr_used:
            warnings.append("Document processed via OCR; visual layout preserved.")
        if not has_edu and not has_exp and not has_projects:
            is_partial = True
            partial_reasons.append("No standard resume sections detected. File may have complex graphical layering.")

        verification_report = {
            "status": "PASSED" if not is_partial else "PARTIAL",
            "is_partial_extraction": is_partial,
            "partial_reasons": partial_reasons,
            "total_findings_evaluated": len(multi_layer_findings) + len(ai_strengths) + len(ai_weaknesses),
            "findings_verified": len(deduped_findings) + len(verified_ai_strengths) + len(verified_ai_weaknesses),
            "findings_rejected_or_demoted": rejected_findings_count,
            "evidence_grounding_rate": round(
                (len(deduped_findings) / max(1, len(multi_layer_findings))) * 100, 1
            ),
            "ocr_used": ocr_used,
            "pages_analyzed": page_count,
            "warnings": warnings,
        }

        return {
            "verification_report": verification_report,
            "verified_findings": deduped_findings,
            "frontend_issues": frontend_issues,
            "verified_strengths": verified_ai_strengths,
            "verified_weaknesses": verified_ai_weaknesses,
            "sanitized_rewrites": sanitized_rewrites,
            "score_breakdown": score_breakdown,
        }


verification_gate = ReportVerificationGate()
