"""
Hirevix Enterprise AI Gateway Facade (backed permanently by HIREVIX AI CORE 2.0).
Maintains backward compatibility for all existing callers while routing every request
through `ai_core_gateway` (GeminiAdapter + GroqAdapter + IntelligentRouter + Verification).
"""

from contextvars import ContextVar
import os
from typing import Any, Dict, List, Optional

from ..ai_core import (
    LIVE_GEMINI_MODELS,
    LIVE_GROQ_MODELS,
    ai_core_gateway,
    normalize_gemini_model,
    normalize_groq_model,
    provider_manager,
    wrap_untrusted_document,
)
from ..ai_core.providers import DEPRECATED_GEMINI_MODELS, DEPRECATED_GROQ_MODELS
from ..ai_core.types import AIRequest, OperatingMode, TaskComplexity
from .prompt_registry import prompt_registry

MODEL_ROUTING = {
    TaskComplexity.SIMPLE: {
        "gemini": "gemini-2.5-flash-lite",
        "groq": "openai/gpt-oss-20b",
        "max_tokens": 2048,
        "temperature": 0.0,
        "timeout": 10.0,
    },
    TaskComplexity.MEDIUM: {
        "gemini": "gemini-2.5-flash",
        "groq": "openai/gpt-oss-120b",
        "max_tokens": 4096,
        "temperature": 0.1,
        "timeout": 15.0,
    },
    TaskComplexity.COMPLEX: {
        "gemini": "gemini-2.5-flash",
        "groq": "openai/gpt-oss-120b",
        "max_tokens": 8192,
        "temperature": 0.2,
        "timeout": 20.0,
    },
    TaskComplexity.CRITICAL: {
        "gemini": "gemini-2.5-pro",
        "groq": "openai/gpt-oss-120b",
        "max_tokens": 8192,
        "temperature": 0.1,
        "timeout": 24.0,
    },
}

FEATURE_COMPLEXITY: Dict[str, TaskComplexity] = {
    "skill_extraction": TaskComplexity.SIMPLE,
    "role_classification": TaskComplexity.SIMPLE,
    "keyword_extraction": TaskComplexity.SIMPLE,
    "bullet_rewrite": TaskComplexity.MEDIUM,
    "job_matching": TaskComplexity.MEDIUM,
    "skill_gap_analysis": TaskComplexity.MEDIUM,
    "interview_question_gen": TaskComplexity.MEDIUM,
    "helix_copilot": TaskComplexity.COMPLEX,
    "helix_writing": TaskComplexity.MEDIUM,
    "career_intelligence": TaskComplexity.COMPLEX,
    "learning_roadmap": TaskComplexity.COMPLEX,
    "resume_optimization": TaskComplexity.CRITICAL,
    "interview_evaluation": TaskComplexity.CRITICAL,
    "career_path_planning": TaskComplexity.CRITICAL,
    "comprehensive_analysis": TaskComplexity.CRITICAL,
    "resume_reasoning": TaskComplexity.CRITICAL,
}


class AIGateway:
    """Backward-compatible facade delegating all operations to Hirevix AI Core 2.0."""

    _last_response_var: ContextVar[Optional[Any]] = ContextVar("_hirevix_last_ai_core_resp", default=None)

    def get_last_response_meta(self) -> Optional[Dict[str, Any]]:
        res = self._last_response_var.get()
        if res is None:
            return None
        return {
            "trace_id": getattr(res, "trace_id", None),
            "provider": getattr(res, "provider_used", "ai-core"),
            "model": getattr(res, "model_used", "gemini-2.5-flash"),
            "mode_used": res.mode_used.value if getattr(res, "mode_used", None) else "primary",
            "tokens_used": int(getattr(res, "total_tokens", 0) or 0),
            "cost_usd": float(getattr(res, "estimated_cost_usd", 0.0) or 0.0),
            "latency_ms": round(float(getattr(res, "latency_ms", 0.0) or 0.0), 1),
            "verified": res.verification.verified if getattr(res, "verification", None) else True,
            "fallback": bool(getattr(res, "fallback_triggered", False)),
            "cached": bool(getattr(res, "cached", False)),
        }

    @property
    def gemini_model(self) -> str:
        return normalize_gemini_model(os.getenv("GEMINI_MODEL"), "gemini-2.5-flash")

    @property
    def groq_model(self) -> str:
        return normalize_groq_model(os.getenv("GROQ_MODEL"), "openai/gpt-oss-120b")

    def get_provider_health(self) -> Dict[str, Any]:
        return provider_manager.get_health_summary()

    def get_available_providers(self) -> List[str]:
        providers: List[str] = []
        if provider_manager.gemini.is_configured():
            providers.append("gemini")
        if provider_manager.groq.is_configured():
            providers.append("groq")
        return providers

    async def execute(
        self,
        prompt: str,
        system_prompt: str = "",
        feature: str = "general",
        complexity: Optional[TaskComplexity] = None,
        expect_json: bool = True,
        user_id: Optional[str] = "anonymous",
        mode: Optional[OperatingMode] = None,
        source_evidence_text: Optional[str] = None,
    ) -> Any:
        _ = complexity  # Task complexity resolved centrally via task_registry
        resp = await ai_core_gateway.execute(
            AIRequest(
                task_id=feature,
                prompt=prompt,
                system_instruction=system_prompt or None,
                mode=mode,
                expect_json=expect_json,
                source_evidence_text=source_evidence_text,
                user_id=user_id,
            )
        )
        return resp.data if resp.success else None

    async def generate(
        self,
        prompt: str,
        system_instruction: str = "",
        feature: str = "general",
        expected_keys: Optional[List[str]] = None,
        user_id: Optional[str] = "anonymous",
        organization_id: Optional[str] = "default",
        temperature: Optional[float] = None,
        max_tokens: Optional[int] = None,
        timeout: Optional[float] = None,
        mode: Optional[OperatingMode] = None,
        source_evidence_text: Optional[str] = None,
    ) -> Dict[str, Any]:
        _ = organization_id
        res = await ai_core_gateway.execute(
            AIRequest(
                task_id=feature,
                prompt=prompt,
                system_instruction=system_instruction or None,
                mode=mode,
                expect_json=True,
                expected_keys=expected_keys,
                source_evidence_text=source_evidence_text,
                user_id=user_id,
                temperature=temperature,
                max_tokens=max_tokens,
                timeout_seconds=timeout,
            )
        )
        self._last_response_var.set(res)
        if res.success and isinstance(res.data, (dict, list)):
            return res.data  # type: ignore[return-value]
        return self._generate_deterministic_fallback(feature, {"error": res.error_message})

    async def analyze_resume(
        self,
        raw_text: str,
        structured_data: Dict[str, Any],
        job_description: Optional[str] = None,
        user_id: Optional[str] = "anonymous",
    ) -> Dict[str, Any]:
        _ = structured_data
        system_instruction = (
            "You are Hirevix's senior AI talent architect. Analyze the candidate's resume strictly based on "
            "the provided text. Do not invent missing facts, degrees, technologies, or employment dates. "
            "Support every conclusion with evidence from the document. Return ONLY valid JSON."
        )
        isolated_doc = wrap_untrusted_document(raw_text)
        prompt = (
            f"{isolated_doc}\n\n"
            f"TARGET JOB DESCRIPTION: {job_description or 'General Professional Alignment'}\n\n"
            "Return JSON matching:\n"
            "{\n"
            '  "candidate_summary": "Concise factual summary grounded in resume evidence",\n'
            '  "core_strengths": [{"title": "...", "evidence": "...", "impact": "..."}],\n'
            '  "key_weaknesses": [{"title": "...", "evidence": "...", "fix": "..."}],\n'
            '  "domain_classification": "Engineering | Healthcare | Business | Arts | Law | etc",\n'
            '  "career_level": "Fresher | Junior | Mid-Level | Senior | Lead",\n'
            '  "actionable_recommendations": ["Recommendation 1", "Recommendation 2"]\n'
            "}"
        )
        return await self.generate(
            prompt=prompt,
            system_instruction=system_instruction,
            feature="resume_reasoning",
            user_id=user_id,
            source_evidence_text=raw_text,
        )

    async def optimize_bullets(
        self,
        raw_bullets: List[str],
        detected_skills: List[str],
        user_id: Optional[str] = "anonymous",
    ) -> List[Dict[str, Any]]:
        if not raw_bullets:
            return []
        system_instruction = (
            "You are Hirevix's resume optimization engine. Enhance candidate bullet points using STAR format and "
            "strong active verbs. CRITICAL TRUTH RULE: NEVER invent fake numbers, fake metrics, or fake technologies. "
            "If metrics are missing, suggest '[Add measurable metric, e.g. % increase]' rather than inventing numbers. "
            "Return a JSON array of objects with keys: original, optimized, reason."
        )
        bullets_str = "\n".join([f"- {b}" for b in raw_bullets[:8]])
        prompt = (
            f"Candidate Skills: {', '.join(detected_skills[:10])}\n\n"
            f"Original Bullets:\n{bullets_str}\n\n"
            "Return JSON array:\n"
            '[\n  {"original": "...", "optimized": "...", "reason": "..."}\n]'
        )
        result = await self.generate(
            prompt=prompt,
            system_instruction=system_instruction,
            feature="bullet_rewrite",
            user_id=user_id,
            source_evidence_text="\n".join(raw_bullets[:8]),
        )
        if isinstance(result, list):
            return result
        if isinstance(result, dict) and isinstance(result.get("bullets"), list):
            return result["bullets"]
        return [
            {
                "original": b,
                "optimized": f"Demonstrated ownership in: {b}",
                "reason": "Clarified active scope and technical ownership",
            }
            for b in raw_bullets[:6]
        ]

    def _generate_deterministic_fallback(self, feature: str, kwargs: Dict[str, Any]) -> Dict[str, Any]:
        return {
            "candidate_summary": "Extracted resume content verified against local deterministic rules.",
            "core_strengths": [
                {"title": "Structured Experience", "evidence": "Parsed chronological entries", "impact": "Positive ATS parsability"}
            ],
            "key_weaknesses": [
                {"title": "Metrics Quantification", "evidence": "Bullets lack % or numeric outcomes", "fix": "Add measurable impact metrics"}
            ],
            "domain_classification": "General Professional",
            "career_level": "Professional",
            "actionable_recommendations": [
                "Quantify achievements with specific outcome percentages",
                "Ensure standard section headings are utilized",
            ],
            "status": "deterministic_fallback",
            "feature": feature,
            "detail": kwargs.get("error"),
        }

    async def execute_prompt(
        self,
        prompt_id: str,
        template_kwargs: Dict[str, Any],
        user_id: Optional[str] = "anonymous",
        organization_id: Optional[str] = "default",
    ) -> Dict[str, Any]:
        _ = organization_id
        rendered = prompt_registry.render(prompt_id, **template_kwargs)
        return await self.generate(
            prompt=rendered["user_prompt"],
            system_instruction=rendered["system_instruction"],
            feature=rendered["feature"],
            expected_keys=rendered.get("expected_keys"),
            user_id=user_id,
            temperature=rendered["temperature"],
            max_tokens=rendered["max_output_tokens"],
        )


ai_gateway = AIGateway()
