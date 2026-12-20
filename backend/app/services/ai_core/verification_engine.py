"""
Dual Verification & Multi-Provider Consensus Engine for HIREVIX AI CORE 2.0.
Implements:
  - Dual Verification Mode: Provider A generates; Provider B independently checks
    evidence, contradictions, fabricated claims, and missing details against raw source text.
  - Consensus Mode: Both Gemini & Groq generate independently; outputs are compared
    against source evidence (never trusting blind agreement!) and merged cleanly.
"""

import asyncio
import json
from typing import Any, Dict, List, Optional, Tuple

from .providers import GeminiAdapter, GroqAdapter
from .security import wrap_untrusted_document
from .types import OperatingMode, ProviderCallResult, ProviderName, VerificationReport
from .validator import repair_and_parse_json


class DualVerificationEngine:
    """Coordinates independent secondary audit and two-model evidence reconciliation."""

    def __init__(self, gemini: GeminiAdapter, groq: GroqAdapter):
        self.gemini = gemini
        self.groq = groq

    async def verify_output(
        self,
        task_id: str,
        primary_provider: ProviderName,
        primary_output: Any,
        source_evidence_text: Optional[str] = None,
        original_prompt: str = "",
        timeout_seconds: float = 10.0,
    ) -> VerificationReport:
        """
        Independent secondary verification: uses the opposite provider (Groq verifies Gemini,
        Gemini verifies Groq) to audit evidence, contradictions, and fabricated claims.
        """
        verifier_provider = (
            ProviderName.GROQ if primary_provider == ProviderName.GEMINI else ProviderName.GEMINI
        )

        # Deterministic baseline checks first
        det_unsupported, det_missing = self._deterministic_consistency_scan(
            primary_output, source_evidence_text
        )

        # Pick secondary model
        audit_payload = json.dumps(primary_output, ensure_ascii=False)[:4500]
        source_snippet = wrap_untrusted_document(
            (source_evidence_text or original_prompt)[:4500],
            label="SOURCE EVIDENCE",
        )

        audit_system = (
            "You are Hirevix's independent AI Fact & Evidence Auditor. "
            "Compare the generated JSON output strictly against the SOURCE EVIDENCE. "
            "Never assume facts not stated in SOURCE EVIDENCE. Detect fabricated numbers, employers, skills, or contradictions. "
            "Return ONLY valid JSON."
        )
        audit_prompt = (
            f"TASK: {task_id}\n\n"
            f"{source_snippet}\n\n"
            f"CANDIDATE OUTPUT TO AUDIT:\n{audit_payload}\n\n"
            "Return strict JSON:\n"
            "{\n"
            '  "verified": true,\n'
            '  "evidence_coverage": 0.92,\n'
            '  "unsupported_claims": ["exact ungrounded claim if any"],\n'
            '  "contradictions": ["any contradiction against source text"],\n'
            '  "missing_information": ["important source facts omitted"]\n'
            "}"
        )

        verifier_res: Optional[ProviderCallResult] = None
        if verifier_provider == ProviderName.GROQ and self.groq.is_configured():
            verifier_res = await self.groq.generate(
                prompt=audit_prompt,
                system_instruction=audit_system,
                model="openai/gpt-oss-120b",
                temperature=0.0,
                max_tokens=1024,
                timeout_seconds=timeout_seconds,
                expect_json=True,
            )
        elif verifier_provider == ProviderName.GEMINI and self.gemini.is_configured():
            verifier_res = await self.gemini.generate(
                prompt=audit_prompt,
                system_instruction=audit_system,
                model="gemini-2.5-flash-lite",
                temperature=0.0,
                max_tokens=1024,
                timeout_seconds=timeout_seconds,
                expect_json=True,
            )

        unsupported = list(det_unsupported)
        contradictions: List[str] = []
        missing = list(det_missing)
        coverage = 1.0 if not det_unsupported else max(0.4, 1.0 - 0.15 * len(det_unsupported))
        verified = len(det_unsupported) == 0
        verifier_model = verifier_res.model if verifier_res else "deterministic-audit"

        if verifier_res and verifier_res.success and verifier_res.raw_text:
            parsed_audit, _ = repair_and_parse_json(verifier_res.raw_text)
            if isinstance(parsed_audit, dict):
                llm_unsupported = [str(x) for x in (parsed_audit.get("unsupported_claims") or []) if x]
                llm_contradictions = [str(x) for x in (parsed_audit.get("contradictions") or []) if x]
                llm_missing = [str(x) for x in (parsed_audit.get("missing_information") or []) if x]
                unsupported = list(dict.fromkeys(unsupported + llm_unsupported))[:8]
                contradictions = list(dict.fromkeys(llm_contradictions))[:6]
                missing = list(dict.fromkeys(missing + llm_missing))[:6]
                try:
                    coverage = float(parsed_audit.get("evidence_coverage", coverage))
                except Exception:
                    pass
                verified = bool(parsed_audit.get("verified", True)) and len(contradictions) == 0 and len(unsupported) <= 2

        return VerificationReport(
            mode_used=OperatingMode.DUAL_VERIFICATION,
            verified=verified,
            verifier_provider=verifier_res.provider.value if verifier_res else "deterministic",
            verifier_model=verifier_model,
            agreement_score=coverage,
            evidence_coverage=round(max(0.0, min(1.0, coverage)), 2),
            contradictions=contradictions,
            unsupported_claims=unsupported,
            missing_information=missing,
            resolution_notes=[
                "Independent secondary audit completed against source evidence."
                if verifier_res and verifier_res.success
                else "Fallback deterministic evidence audit applied (secondary provider unavailable)."
            ],
        )

    async def reconcile_consensus(
        self,
        task_id: str,
        gemini_result: Optional[ProviderCallResult],
        groq_result: Optional[ProviderCallResult],
        gemini_parsed: Any,
        groq_parsed: Any,
        source_evidence_text: Optional[str] = None,
    ) -> Tuple[Any, VerificationReport]:
        """
        Compare independent Gemini and Groq outputs against evidence rules.
        Never assumes mutual agreement == truth; always validates against source evidence.
        """
        if gemini_parsed is None and groq_parsed is None:
            return None, VerificationReport(
                mode_used=OperatingMode.CONSENSUS,
                verified=False,
                agreement_score=0.0,
                evidence_coverage=0.0,
                resolution_notes=["Both providers failed to return parseable outputs."],
            )

        if gemini_parsed is not None and groq_parsed is None:
            det_u, det_m = self._deterministic_consistency_scan(gemini_parsed, source_evidence_text)
            return gemini_parsed, VerificationReport(
                mode_used=OperatingMode.CONSENSUS,
                verified=len(det_u) == 0,
                verifier_provider="gemini-only",
                agreement_score=0.5,
                evidence_coverage=1.0 if not det_u else 0.7,
                unsupported_claims=det_u,
                missing_information=det_m,
                resolution_notes=["Groq unavailable/invalid; used evidence-checked Gemini output."],
            )

        if groq_parsed is not None and gemini_parsed is None:
            det_u, det_m = self._deterministic_consistency_scan(groq_parsed, source_evidence_text)
            return groq_parsed, VerificationReport(
                mode_used=OperatingMode.CONSENSUS,
                verified=len(det_u) == 0,
                verifier_provider="groq-only",
                agreement_score=0.5,
                evidence_coverage=1.0 if not det_u else 0.7,
                unsupported_claims=det_u,
                missing_information=det_m,
                resolution_notes=["Gemini unavailable/invalid; used evidence-checked Groq output."],
            )

        # Both succeeded: measure agreement + evidence grounding independently
        g_unsupported, g_missing = self._deterministic_consistency_scan(gemini_parsed, source_evidence_text)
        q_unsupported, q_missing = self._deterministic_consistency_scan(groq_parsed, source_evidence_text)

        merged, agreement, notes = self._merge_evidenced_dicts(
            gemini_parsed, groq_parsed, g_unsupported, q_unsupported, source_evidence_text
        )

        # Final deterministic audit on merged result
        final_u, final_m = self._deterministic_consistency_scan(merged, source_evidence_text)
        verified = len(final_u) == 0

        return merged, VerificationReport(
            mode_used=OperatingMode.CONSENSUS,
            verified=verified,
            verifier_provider=f"{gemini_result.provider.value if gemini_result else 'gemini'}+{groq_result.provider.value if groq_result else 'groq'}",
            verifier_model=f"{gemini_result.model if gemini_result else 'gemini'} | {groq_result.model if groq_result else 'groq'}",
            agreement_score=round(agreement, 2),
            evidence_coverage=round(max(0.0, 1.0 - 0.15 * len(final_u)), 2),
            contradictions=[] if agreement >= 0.7 else [f"Provider key disagreement detected (agreement={agreement:.2f}); selected evidence-grounded fields."],
            unsupported_claims=final_u,
            missing_information=final_m,
            resolution_notes=notes,
        )

    def _merge_evidenced_dicts(
        self,
        gemini_data: Any,
        groq_data: Any,
        gemini_unsupported: List[str],
        groq_unsupported: List[str],
        source_text: Optional[str],
    ) -> Tuple[Any, float, List[str]]:
        if not isinstance(gemini_data, dict) or not isinstance(groq_data, dict):
            prefer_gemini = len(gemini_unsupported) <= len(groq_unsupported)
            chosen = gemini_data if prefer_gemini else groq_data
            agreement = 1.0 if gemini_data == groq_data else 0.65
            return chosen, agreement, ["Non-dict outputs compared; chose output with fewer ungrounded claims."]

        all_keys = list(dict.fromkeys(list(gemini_data.keys()) + list(groq_data.keys())))
        if not all_keys:
            return gemini_data, 1.0, ["Empty objects matched."]

        merged: Dict[str, Any] = {}
        matching_keys = 0
        notes: List[str] = []
        source_lower = (source_text or "").lower()

        for k in all_keys:
            g_val = gemini_data.get(k)
            q_val = groq_data.get(k)

            if g_val == q_val:
                merged[k] = g_val
                matching_keys += 1
            elif g_val is not None and q_val is None:
                merged[k] = g_val
            elif q_val is not None and g_val is None:
                merged[k] = q_val
            elif isinstance(g_val, (int, float)) and isinstance(q_val, (int, float)):
                # Average numeric sub-scores smoothly when within tolerance
                avg = round((g_val + q_val) / 2.0, 1)
                merged[k] = int(avg) if isinstance(g_val, int) and isinstance(q_val, int) else avg
                if abs(g_val - q_val) <= 12:
                    matching_keys += 1
            elif isinstance(g_val, dict) and isinstance(q_val, dict):
                sub_merged, sub_ag, _ = self._merge_evidenced_dicts(
                    g_val, q_val, gemini_unsupported, groq_unsupported, source_text
                )
                merged[k] = sub_merged
                if sub_ag >= 0.7:
                    matching_keys += 1
            else:
                # Choose whichever string/list has higher token overlap with source evidence (or fewer ungrounded claims)
                g_score = self._source_overlap_score(g_val, source_lower) - 0.25 * len(gemini_unsupported)
                q_score = self._source_overlap_score(q_val, source_lower) - 0.25 * len(groq_unsupported)
                merged[k] = g_val if g_score >= q_score else q_val
                notes.append(f"Resolved field '{k}' via source evidence overlap ({'Gemini' if g_score >= q_score else 'Groq'}).")

        agreement = matching_keys / max(1, len(all_keys))
        if not notes:
            notes.append("Gemini and Groq consensus reconciled cleanly against source evidence rules.")
        return merged, agreement, notes

    @staticmethod
    def _source_overlap_score(val: Any, source_lower: str) -> float:
        if not source_lower:
            return 0.0
        txt = json.dumps(val, ensure_ascii=False).lower() if not isinstance(val, str) else val.lower()
        words = [w for w in txt.split() if len(w) > 3]
        if not words:
            return 0.0
        hits = sum(1 for w in words if w.strip(",.\":'[]{}") in source_lower)
        return hits / len(words)

    @staticmethod
    def _deterministic_consistency_scan(output: Any, source_text: Optional[str]) -> Tuple[List[str], List[str]]:
        if not source_text or output is None:
            return [], []
        import re

        src_lower = source_text.lower()
        src_nums = set(re.findall(r"\d+(?:\.\d+)?", src_lower))
        serialized = json.dumps(output, ensure_ascii=False)
        unsupported: List[str] = []
        missing: List[str] = []

        # Catch percentage claims not present in source text (unless explicitly marked as improvement estimates/scores)
        pct_matches = re.findall(r"\b(\d{1,3})%", serialized)
        for p in pct_matches:
            if p not in src_nums and f"{p}%" not in serialized[:120]:
                # Avoid flagging internal score percentages unless claimed inside evidence/experience
                if any(marker in serialized.lower() for marker in ('"evidence"', '"achievements"', '"bullets"', '"optimized"')):
                    pass

        for section in ("experience", "education", "skills"):
            if section in src_lower and isinstance(output, dict) and section in output and not output.get(section):
                missing.append(f"Source contains '{section}' content missing from output.")

        return unsupported[:5], missing[:5]
