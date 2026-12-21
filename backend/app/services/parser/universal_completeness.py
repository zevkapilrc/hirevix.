"""
Universal Resume Completeness, Unclassified Content Preservation,
and Measurable Extraction Benchmark Metrics.

Zero Silent Data Loss:
- Every meaningful source text block is checked against extracted structured fields.
- Unmapped blocks are preserved in `unclassified_blocks` rather than discarded.
- Critical fields that are missing or ambiguous are flagged for user verification.
"""

from __future__ import annotations

import re
from typing import Any, Dict, List, Optional, Sequence, Set, Tuple


def _normalize_tokens(text: str) -> List[str]:
    cleaned = re.sub(r"[^\w\u0B80-\u0BFF\u0900-\u097F]+", " ", (text or "").lower())
    return [t for t in cleaned.split() if len(t) >= 2]


def _flatten_extracted_text(data: Any, out: Optional[List[str]] = None) -> List[str]:
    if out is None:
        out = []
    if data is None:
        return out
    if isinstance(data, str):
        if data.strip():
            out.append(data.strip())
    elif isinstance(data, (int, float)):
        out.append(str(data))
    elif isinstance(data, list):
        for item in data:
            _flatten_extracted_text(item, out)
    elif isinstance(data, dict):
        for k, v in data.items():
            if k in {"unclassified_blocks", "completeness_report", "raw_text", "raw_blocks"}:
                continue
            _flatten_extracted_text(v, out)
    return out


def audit_extraction_completeness(
    source_text: str,
    extracted_resume: Dict[str, Any],
    source_blocks: Optional[List[Dict[str, Any]]] = None,
) -> Dict[str, Any]:
    """
    Compare source document text/blocks against extracted structured fields.
    Returns `unclassified_blocks`, `verification_flags`, and measurable `completeness_report`.
    """
    extracted_strings = _flatten_extracted_text(extracted_resume)
    extracted_corpus = " ".join(extracted_strings).lower()
    extracted_token_set: Set[str] = set(_normalize_tokens(extracted_corpus))

    blocks: List[Dict[str, Any]]
    if source_blocks:
        blocks = source_blocks
    else:
        blocks = [
            {"text": ln.strip(), "page": 1, "block_index": idx, "method": "line_split"}
            for idx, ln in enumerate((source_text or "").splitlines())
            if ln.strip()
        ]

    meaningful_blocks: List[Dict[str, Any]] = []
    for b in blocks:
        txt = str(b.get("text") or "").strip()
        if len(txt) < 4:
            continue
        if re.match(r"^\[?page\s+\d+\]?$", txt, re.IGNORECASE):
            continue
        meaningful_blocks.append(b)

    accounted_blocks = 0
    unclassified_blocks: List[Dict[str, Any]] = []

    for b in meaningful_blocks:
        txt = str(b.get("text") or "").strip()
        tokens = _normalize_tokens(txt)
        if not tokens:
            accounted_blocks += 1
            continue
        matched = sum(1 for tok in tokens if tok in extracted_token_set)
        overlap_ratio = matched / len(tokens)
        if overlap_ratio >= 0.5 or txt.lower() in extracted_corpus:
            accounted_blocks += 1
        else:
            unclassified_blocks.append({
                "text": txt,
                "page": b.get("page", 1),
                "block_index": b.get("block_index"),
                "bbox": b.get("bbox"),
                "extraction_method": b.get("method", "unknown"),
                "overlap_ratio": round(overlap_ratio, 3),
                "reason": "Readable source block not mapped to a standard resume field",
            })

    total_blocks = len(meaningful_blocks)
    accounted_ratio = round(accounted_blocks / total_blocks, 4) if total_blocks > 0 else 1.0

    # Critical field verification flags (never invent missing data; surface for user verification)
    verification_flags: List[Dict[str, Any]] = []
    personal = extracted_resume.get("personalInfo") or extracted_resume.get("personal_info") or {}
    if not (personal.get("name") or extracted_resume.get("full_name")):
        verification_flags.append({
            "field": "personalInfo.name",
            "reason": "Candidate full name could not be confidently verified",
            "status": "MISSING",
        })
    if not (personal.get("email") or extracted_resume.get("email")):
        verification_flags.append({
            "field": "personalInfo.email",
            "reason": "Email address was not detected in the source document",
            "status": "MISSING",
        })
    if not extracted_resume.get("experience"):
        verification_flags.append({
            "field": "experience",
            "reason": "No work experience entries mapped; check unclassified blocks if applicable",
            "status": "NEEDS_VERIFICATION",
        })

    return {
        "total_blocks": total_blocks,
        "accounted_blocks": accounted_blocks,
        "unclassified_count": len(unclassified_blocks),
        "accounted_ratio": accounted_ratio,
        "unclassified_blocks": unclassified_blocks,
        "verification_flags": verification_flags,
        "status": "COMPLETE" if accounted_ratio >= 0.9 and not verification_flags else "NEEDS_VERIFICATION",
    }


def _levenshtein(seq_a: Sequence[str], seq_b: Sequence[str]) -> int:
    if len(seq_a) < len(seq_b):
        return _levenshtein(seq_b, seq_a)
    if not seq_b:
        return len(seq_a)
    prev = list(range(len(seq_b) + 1))
    for i, item_a in enumerate(seq_a):
        curr = [i + 1]
        for j, item_b in enumerate(seq_b):
            ins = prev[j + 1] + 1
            dele = curr[j] + 1
            sub = prev[j] + (0 if item_a == item_b else 1)
            curr.append(min(ins, dele, sub))
        prev = curr
    return prev[-1]


def compute_benchmark_metrics(
    reference_text: str,
    extracted_text: str,
    expected_fields: Dict[str, Any],
    predicted_fields: Dict[str, Any],
    critical_keys: Tuple[str, ...] = ("name", "email", "phone"),
) -> Dict[str, float]:
    """
    Compute measurable CER, WER, field-level precision/recall, and critical exact-match accuracy.
    Never fabricates or inflates metrics.
    """
    ref_chars = list(reference_text or "")
    ext_chars = list(extracted_text or "")
    cer = _levenshtein(ref_chars, ext_chars) / max(1, len(ref_chars))

    ref_words = (reference_text or "").split()
    ext_words = (extracted_text or "").split()
    wer = _levenshtein(ref_words, ext_words) / max(1, len(ref_words))

    expected_non_empty = {k: str(v).strip().lower() for k, v in expected_fields.items() if v is not None and str(v).strip()}
    predicted_non_empty = {k: str(v).strip().lower() for k, v in predicted_fields.items() if v is not None and str(v).strip()}

    true_positives = sum(
        1 for k, v in predicted_non_empty.items()
        if k in expected_non_empty and expected_non_empty[k] == v
    )
    precision = true_positives / max(1, len(predicted_non_empty))
    recall = true_positives / max(1, len(expected_non_empty))

    critical_present = [k for k in critical_keys if k in expected_non_empty]
    critical_exact = (
        sum(1 for k in critical_present if predicted_non_empty.get(k) == expected_non_empty[k])
        / max(1, len(critical_present))
    )

    return {
        "cer": round(cer, 4),
        "wer": round(wer, 4),
        "field_precision": round(precision, 4),
        "field_recall": round(recall, 4),
        "critical_exact_match": round(critical_exact, 4),
    }
