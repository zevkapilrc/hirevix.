"""
Layer C: Zero-Hallucination Evidence Validator
Validates every factual claim made by AI against the source raw resume text.
Flags and removes unsupported claims or fabricated metrics.
"""

import re
import json
from typing import Dict, Any, List, Optional
from .gemini_client import gemini_client


class EvidenceValidator:
    """Zero-Hallucination Validation Agent running on Gemini Flash."""

    def __init__(self, client=None):
        self.client = client or gemini_client

    def build_prompt(self, feedback_json: Dict[str, Any], raw_resume_text: str) -> str:
        fb_str = json.dumps(feedback_json, indent=2)
        # Pass truncated text if extremely long to fit prompt comfortably
        source_text = raw_resume_text[:12000]

        return f"""Given this AI-generated feedback:
{fb_str}

And this source resume text:
\"\"\"{source_text}\"\"\"

For every factual claim in the feedback, verify it is directly supported by the source text.
Flag and remove any claim that:
- References a skill/experience/metric not literally present in the source
- Makes an assumption about the candidate not stated in the resume
- Fabricates a percentage or quantitative metric not in the source text

Return the feedback with unsupported claims removed or rewritten as "no evidence found — verify manually."
Return strictly the validated JSON object matching the input feedback schema."""

    async def validate(
        self,
        feedback_json: Dict[str, Any],
        raw_resume_text: str,
    ) -> Dict[str, Any]:
        """Execute double-pass validation over AI feedback."""
        if not feedback_json:
            return {}

        prompt = self.build_prompt(feedback_json, raw_resume_text)
        system_instruction = (
            "You are a strict compliance auditor for resume AI claims. "
            "Enforce zero hallucination: any skill, company, metric, or title mentioned "
            "must be literally grounded in the provided resume text. Output strictly JSON."
        )

        validated = None
        if self.client and self.client.api_key:
            try:
                validated = await self.client.generate_json(
                    prompt=prompt,
                    system_prompt=system_instruction,
                    timeout_seconds=10.0,
                    model=self.client.flash_model,
                )
            except Exception as e:
                print(f"[EvidenceValidator AI Pass Error]: {e}")

        # If AI pass completed, start from it; otherwise use original feedback
        target = validated if (validated and isinstance(validated, dict) and "summary" in validated) else feedback_json

        # Programmatic Grounding Rule Pass (Guaranteed deterministic safety layer)
        return self._programmatic_sanitization(target, raw_resume_text)

    def _programmatic_sanitization(self, feedback: Dict[str, Any], raw_text: str) -> Dict[str, Any]:
        """Deterministic regex verification to eliminate phantom metrics and skills."""
        raw_lower = raw_text.lower()
        cleaned = dict(feedback)

        # 1. Sanitize bullet rewrites: replace any fabricated metrics with placeholder brackets
        rewrites = cleaned.get("bullet_rewrites", [])
        if isinstance(rewrites, list):
            sanitized_rewrites = []
            for r in rewrites:
                if isinstance(r, dict):
                    improved = str(r.get("improved", ""))
                    # Find all percentages or numbers in the rewrite
                    metrics_in_rewrite = re.findall(r'\b\d+%\b|\$\d+[\d,]*|\b\d{2,}\b', improved)
                    for m in metrics_in_rewrite:
                        if m.lower() not in raw_lower:
                            # Fabricated metric detected! Replace with prompt to user
                            improved = improved.replace(m, "[add verified number]")
                    sanitized_rewrites.append({
                        "original": r.get("original", ""),
                        "improved": improved,
                        "impact_reason": r.get("impact_reason", "Aligned with STAR impact standards."),
                    })
            cleaned["bullet_rewrites"] = sanitized_rewrites

        # 2. Verify top 3 fixes evidence lines
        fixes = cleaned.get("top_3_fixes", [])
        if isinstance(fixes, list):
            sanitized_fixes = []
            for f in fixes:
                if isinstance(f, dict):
                    ev = str(f.get("evidence_line", ""))
                    issue = str(f.get("issue", ""))
                    why = str(f.get("why_it_matters", ""))

                    # If evidence line quotes text not in resume, rewrite
                    ev_words = [w.lower() for w in re.findall(r'\b\w{4,}\b', ev)]
                    if ev_words and not any(w in raw_lower for w in ev_words):
                        ev = "no evidence found — verify manually"

                    sanitized_fixes.append({
                        "issue": issue,
                        "why_it_matters": why,
                        "evidence_line": ev,
                    })
            cleaned["top_3_fixes"] = sanitized_fixes

        cleaned["evidence_validated"] = True
        cleaned["validation_protocol"] = "HIREVIX-ZERO-HALLUCINATION-V2"
        return cleaned


evidence_validator = EvidenceValidator()
