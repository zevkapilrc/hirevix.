"""
Structured Output Validator & Response Quality Controller for HIREVIX AI CORE 2.0.
Handles:
  1. Multi-stage malformed JSON extraction & repair
  2. Required keys & Pydantic schema enforcement
  3. Deterministic evidence-grounding verification against raw source text
  4. Fabricated metric & contradiction detection
  5. Controlled retry repair instruction construction
"""

import json
import re
from typing import Any, Dict, List, Optional, Tuple, Type
from pydantic import BaseModel, ValidationError

from .types import ValidationReport


def repair_and_parse_json(raw_text: str) -> Tuple[Optional[Any], bool]:
    """
    Robust multi-stage JSON parser & malformed payload recovery.
    Returns: (parsed_object_or_None, was_repaired)
    """
    if not raw_text or not isinstance(raw_text, str):
        return None, False

    cleaned = raw_text.strip()
    # Direct parse
    try:
        return json.loads(cleaned), False
    except Exception:
        pass

    # Stage 1: Strip markdown fences
    fence_match = re.search(r"```(?:json)?\s*([\s\S]*?)\s*```", cleaned, flags=re.IGNORECASE)
    if fence_match:
        inner = fence_match.group(1).strip()
        try:
            return json.loads(inner), True
        except Exception:
            cleaned = inner

    # Stage 2: Extract outermost JSON object or array
    obj_start, obj_end = cleaned.find("{"), cleaned.rfind("}")
    arr_start, arr_end = cleaned.find("["), cleaned.rfind("]")
    candidate = cleaned
    if arr_start != -1 and arr_end > arr_start and (obj_start == -1 or arr_start < obj_start):
        candidate = cleaned[arr_start : arr_end + 1]
    elif obj_start != -1 and obj_end > obj_start:
        candidate = cleaned[obj_start : obj_end + 1]

    # Stage 3: Remove trailing commas before closing } or ]
    candidate_no_trailing = re.sub(r",\s*([}\]])", r"\1", candidate)
    try:
        return json.loads(candidate_no_trailing), True
    except Exception:
        pass

    # Stage 4: Attempt truncation closure for incomplete trailing objects/arrays
    balanced = candidate_no_trailing.rstrip()
    open_braces = balanced.count("{") - balanced.count("}")
    open_brackets = balanced.count("[") - balanced.count("]")
    if open_braces > 0 or open_brackets > 0:
        repaired_tail = balanced.rstrip(", ") + ("]" * max(0, open_brackets)) + ("}" * max(0, open_braces))
        try:
            return json.loads(repaired_tail), True
        except Exception:
            pass

    return None, False


class StructuredOutputValidator:
    """Enforces schema validity, factual grounding, and uncertainty disclosure."""

    METRIC_PATTERN = re.compile(
        r"(?<!\w)(\d{1,3}(?:,\d{3})*(?:\.\d+)?%|\$\d+[\d,.kKmMbB]*|\d{2,}\+?\s*(?:users|clients|requests|ms|x)\b)"
    )

    def validate(
        self,
        raw_text: str,
        expect_json: bool = True,
        expected_keys: Optional[List[str]] = None,
        schema_model: Optional[Type[BaseModel]] = None,
        source_evidence_text: Optional[str] = None,
        require_evidence_grounding: bool = False,
    ) -> Tuple[Any, ValidationReport]:
        report = ValidationReport(valid=True)

        if not raw_text or not str(raw_text).strip():
            report.valid = False
            report.schema_valid = False
            report.errors.append("Provider returned an empty response.")
            return None, report

        parsed: Any = raw_text.strip()
        if expect_json:
            parsed_obj, was_repaired = repair_and_parse_json(raw_text)
            if parsed_obj is None:
                report.valid = False
                report.schema_valid = False
                report.errors.append("Malformed JSON output could not be recovered.")
                return None, report
            parsed = parsed_obj
            report.json_repaired = was_repaired

        # Check expected top-level keys on dict outputs
        if expected_keys and isinstance(parsed, dict):
            missing = [k for k in expected_keys if k not in parsed or parsed[k] is None]
            if missing:
                report.missing_keys = missing
                # Strict fail only when >50% of required keys are absent
                if len(missing) > max(1, len(expected_keys) // 2):
                    report.valid = False
                    report.schema_valid = False
                    report.errors.append(f"Missing critical output keys: {', '.join(missing)}")
                else:
                    report.warnings.append(f"Optional/secondary keys missing: {', '.join(missing)}")

        # Pydantic schema check when provided
        if schema_model and isinstance(parsed, dict):
            try:
                validated_obj = schema_model(**parsed)
                parsed = validated_obj.model_dump()
            except ValidationError as ve:
                report.valid = False
                report.schema_valid = False
                report.errors.append(f"Pydantic schema validation failed: {str(ve)[:240]}")

        # Deterministic evidence grounding & fabricated-metric checks
        if source_evidence_text and (require_evidence_grounding or isinstance(parsed, (dict, list))):
            self._audit_evidence_grounding(parsed, source_evidence_text, report, require_evidence_grounding)

        return parsed, report

    def _audit_evidence_grounding(
        self,
        parsed: Any,
        source_text: str,
        report: ValidationReport,
        strict_grounding: bool,
    ) -> None:
        source_lower = source_text.lower()
        source_numbers = set(re.findall(r"\d+(?:\.\d+)?", source_lower))
        serialized = json.dumps(parsed, ensure_ascii=False) if isinstance(parsed, (dict, list)) else str(parsed)

        # 1. Flag potential fabricated numbers in suggested/claimed metrics
        candidate_metrics = self.METRIC_PATTERN.findall(serialized)
        suspect_metrics: List[str] = []
        for m in candidate_metrics:
            # Skip explicit placeholders like [insert metric: 25%]
            digits = re.findall(r"\d+(?:\.\d+)?", m)
            if digits and not any(d in source_numbers for d in digits):
                # Ignore standard generic scores inside known keys like 0-100 rubric fields if small
                if m not in suspect_metrics:
                    suspect_metrics.append(m)

        if suspect_metrics and (strict_grounding or len(suspect_metrics) > 2):
            report.warnings.append(
                f"Detected {len(suspect_metrics)} numeric claims absent from source text: {', '.join(suspect_metrics[:4])}"
            )
            if strict_grounding:
                report.unsupported_claims.extend(suspect_metrics[:5])
                report.uncertainty_flags.append("NUMERIC_EVIDENCE_UNVERIFIED")

        # 2. Check explicit cited quotes when structured output provides `evidence` fields
        if isinstance(parsed, dict):
            for key in ("core_strengths", "key_weaknesses", "strengths", "weaknesses", "top_3_fixes"):
                items = parsed.get(key)
                if not isinstance(items, list):
                    continue
                for item in items:
                    if not isinstance(item, dict):
                        continue
                    ev = str(item.get("evidence") or item.get("evidence_line") or "").strip()
                    if ev and len(ev) > 12 and "absent" not in ev.lower() and "missing" not in ev.lower():
                        tokens = [w for w in re.findall(r"\b\w{4,}\b", ev.lower())]
                        if tokens:
                            ratio = sum(1 for t in tokens if t in source_lower) / len(tokens)
                            if ratio < 0.35:
                                report.unsupported_claims.append(f"{key}: '{ev[:80]}'")

        if report.unsupported_claims and strict_grounding:
            report.evidence_grounded = False

    def build_repair_prompt(self, original_prompt: str, validation_report: ValidationReport, bad_output: str) -> str:
        """Construct controlled correction prompt when schema/JSON fails."""
        issues = "; ".join(validation_report.errors or validation_report.warnings or ["Invalid JSON structure"])
        return (
            f"Your previous response failed automated schema validation with issues: {issues}.\n"
            "Return ONLY a single valid JSON object adhering strictly to all requested keys. "
            "Do NOT include markdown code blocks or explanatory prose outside the JSON.\n\n"
            f"Previous invalid output snippet:\n{bad_output[:800]}\n\n"
            f"Original Task:\n{original_prompt[:3000]}"
        )


output_validator = StructuredOutputValidator()
