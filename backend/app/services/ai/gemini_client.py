"""
Centralized GeminiClient Facade (delegates ALL calls through HIREVIX AI CORE 2.0).
Ensures legacy callers across orchestrator, gemini_agents, interview_engine, parsers,
and job_explainer automatically receive Groq fallback, schema repair, quota control,
security sandboxing, and Admin telemetry without changing existing caller contracts.
"""

import asyncio
import os
from typing import Any, Dict, List, Optional

from ..ai_core import ai_core_gateway, normalize_gemini_model, provider_manager
from ..ai_core.types import AIRequest, OperatingMode, ProviderName


class GeminiClient:
    """Backward-compatible client facade backed by Hirevix AI Core 2.0."""

    def __init__(self):
        self.model_name = normalize_gemini_model(os.getenv("GEMINI_MODEL"), "gemini-2.5-flash")
        self.flash_model = normalize_gemini_model(os.getenv("GEMINI_FLASH_MODEL") or self.model_name, "gemini-2.5-flash")
        self.pro_model = normalize_gemini_model(os.getenv("GEMINI_PRO_MODEL") or "gemini-2.5-pro", "gemini-2.5-pro")
        self.fallback_model = "gemini-2.5-flash-lite"

    @property
    def api_key(self) -> str:
        # Expose availability truth when either Gemini or Groq is configured in AI Core
        if provider_manager.gemini.is_configured():
            return provider_manager.gemini.get_api_key()
        if provider_manager.groq.is_configured():
            return provider_manager.groq.get_api_key()
        return ""

    async def generate_json(
        self,
        prompt: str,
        system_prompt: str = "",
        timeout_seconds: float = 14.0,
        model: Optional[str] = None,
        task_id: str = "general",
        mode: Optional[OperatingMode] = None,
        source_evidence_text: Optional[str] = None,
    ) -> Optional[Dict[str, Any]]:
        """Generate structured JSON through Hirevix AI Core 2.0 with automatic fallback & repair."""
        res = await ai_core_gateway.execute(
            AIRequest(
                task_id=task_id,
                prompt=prompt,
                system_instruction=system_prompt or None,
                mode=mode or OperatingMode.FALLBACK,
                preferred_provider=ProviderName.GEMINI,
                model_override=normalize_gemini_model(model, self.flash_model) if model else None,
                expect_json=True,
                source_evidence_text=source_evidence_text,
                timeout_seconds=timeout_seconds,
            )
        )
        if res.success and isinstance(res.data, dict):
            return res.data
        return None

    async def analyze_image_ocr(
        self,
        image_bytes: bytes,
        mime_type: str = "image/png",
        timeout_seconds: float = 22.0,
    ) -> str:
        """Run multimodal Vision OCR via Hirevix AI Core 2.0 (`resume_parsing_ocr`)."""
        if not image_bytes:
            return ""
        ocr_prompt = (
            "You are an expert high-fidelity resume OCR transcription system. "
            "Transcribe the complete textual contents of this resume verbatim. "
            "Preserve exact section titles, bullet points, companies, job titles, dates, "
            "and multi-column reading order. Do NOT skip or summarize any content. "
            "Return only the transcribed text."
        )
        res = await ai_core_gateway.execute(
            AIRequest(
                task_id="resume_parsing_ocr",
                prompt=ocr_prompt,
                expect_json=False,
                multimodal_bytes=image_bytes,
                multimodal_mime=mime_type,
                timeout_seconds=timeout_seconds,
            )
        )
        return str(res.data).strip() if res.success and res.data else ""

    async def analyze_multimodal_document(
        self,
        document_bytes: bytes,
        mime_type: str = "application/pdf",
        prompt: str = "",
        system_prompt: str = "",
        timeout_seconds: float = 24.0,
        model: Optional[str] = None,
    ) -> Optional[Dict[str, Any]]:
        """Multimodal document extraction via Hirevix AI Core 2.0."""
        if not document_bytes:
            return None
        res = await ai_core_gateway.execute(
            AIRequest(
                task_id="resume_extraction_multimodal",
                prompt=prompt,
                system_instruction=system_prompt or None,
                mode=OperatingMode.DUAL_VERIFICATION,
                preferred_provider=ProviderName.GEMINI,
                model_override=normalize_gemini_model(model, self.flash_model) if model else None,
                expect_json=True,
                multimodal_bytes=document_bytes,
                multimodal_mime=mime_type,
                timeout_seconds=timeout_seconds,
            )
        )
        return res.data if res.success and isinstance(res.data, dict) else None

    async def generate_parallel(
        self,
        requests: List[Dict[str, Any]],
        default_timeout: float = 12.0,
    ) -> Dict[str, Optional[Dict[str, Any]]]:
        """Execute multiple AI Core tasks concurrently via asyncio.gather."""
        task_map = {
            "strengths_weaknesses": "resume_strengths_weaknesses",
            "bullet_rewrites": "bullet_rewrite",
            "career_narrative": "career_narrative",
        }
        coros = [
            self.generate_json(
                prompt=r.get("prompt", ""),
                system_prompt=r.get("system_prompt", ""),
                timeout_seconds=r.get("timeout", default_timeout),
                task_id=task_map.get(r.get("name", ""), "resume_reasoning"),
            )
            for r in requests
        ]
        results = await asyncio.gather(*coros, return_exceptions=True)
        return {
            r.get("name", f"task_{i}"): (None if isinstance(res, Exception) else res)
            for i, (r, res) in enumerate(zip(requests, results))
        }

    async def generate_text(
        self,
        prompt: str,
        system_prompt: str = "",
        timeout_seconds: float = 12.0,
        task_id: str = "resume_chat",
    ) -> str:
        """Generate grounded plain text through Hirevix AI Core 2.0."""
        res = await ai_core_gateway.execute(
            AIRequest(
                task_id=task_id,
                prompt=prompt,
                system_instruction=system_prompt or None,
                mode=OperatingMode.FALLBACK,
                expect_json=False,
                timeout_seconds=timeout_seconds,
            )
        )
        return str(res.data).strip() if res.success and res.data else ""


gemini_client = GeminiClient()
