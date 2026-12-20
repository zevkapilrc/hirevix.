"""
Unified AI Provider Adapters & Manager for Google Gemini and Groq APIs.
Features:
  - Verified live model ID normalization (prevents deprecated 1.5 / llama-3.3 errors)
  - Explicit Windows-safe TLS SSL context (`ssl.create_default_context()`)
  - Bounded exponential backoff with random jitter
  - Per-provider circuit breakers + runtime enable/disable controls
  - Multimodal (PDF/Image OCR & Document understanding) support via Gemini
"""

import asyncio
import base64
import os
import random
import ssl
import time
from typing import Any, Dict, List, Optional

from .quota_manager import quota_manager
from .security import redact_secrets
from .types import ProviderCallResult, ProviderName

try:
    import httpx
    HAS_HTTPX = True
except ImportError:
    HAS_HTTPX = False

try:
    import google.generativeai as genai
    HAS_GENAI = True
except Exception:
    HAS_GENAI = False


DEPRECATED_GEMINI_MODELS = {
    "gemini-1.5-flash",
    "gemini-1.5-pro",
    "gemini-2.0-flash",
    "gemini-3.6-flash",
    "gemini-pro",
}
DEPRECATED_GROQ_MODELS = {
    "llama-3.3-70b-versatile",
    "llama-3.1-8b-instant",
    "llama3-70b-8192",
    "meta-llama/llama-4-scout-17b-16e-instruct",
}

LIVE_GEMINI_MODELS = [
    "gemini-2.5-flash",
    "gemini-2.5-flash-lite",
    "gemini-2.5-pro",
    "gemini-flash-latest",
    "gemini-pro-latest",
    "gemini-3-flash-preview",
]
LIVE_GROQ_MODELS = [
    "openai/gpt-oss-120b",
    "openai/gpt-oss-20b",
    "qwen/qwen3.8-27b",
]


def build_ssl_context():
    """Return a clean default SSL context safe across Windows/Linux httpx clients."""
    try:
        return ssl.create_default_context()
    except Exception:
        return True


def normalize_gemini_model(model_name: Optional[str], fallback: str = "gemini-2.5-flash") -> str:
    clean = (model_name or "").strip()
    if not clean or clean in DEPRECATED_GEMINI_MODELS:
        return fallback
    return clean


def normalize_groq_model(model_name: Optional[str], fallback: str = "openai/gpt-oss-120b") -> str:
    clean = (model_name or "").strip()
    if not clean or clean in DEPRECATED_GROQ_MODELS:
        return fallback
    return clean


class GeminiAdapter:
    """Production adapter for Google Gemini REST API (+ google.generativeai secondary)."""

    name = ProviderName.GEMINI

    def get_api_key(self) -> str:
        return (os.getenv("GEMINI_API_KEY") or "").strip()

    def is_configured(self) -> bool:
        return len(self.get_api_key()) >= 10

    def default_model(self) -> str:
        return normalize_gemini_model(os.getenv("GEMINI_MODEL"), "gemini-2.5-flash")

    async def generate(
        self,
        prompt: str,
        system_instruction: str = "",
        model: Optional[str] = None,
        temperature: float = 0.15,
        max_tokens: int = 4096,
        timeout_seconds: float = 18.0,
        expect_json: bool = True,
        multimodal_bytes: Optional[bytes] = None,
        multimodal_mime: Optional[str] = None,
    ) -> ProviderCallResult:
        key = self.get_api_key()
        target_model = normalize_gemini_model(model or self.default_model(), "gemini-2.5-flash")

        if not key:
            return ProviderCallResult(
                provider=ProviderName.GEMINI,
                model=target_model,
                success=False,
                error_type="disabled",
                error_message="GEMINI_API_KEY is not configured.",
            )

        start = time.time()
        parts: List[Dict[str, Any]] = [{"text": prompt}]
        if multimodal_bytes and multimodal_mime:
            b64_data = base64.b64encode(multimodal_bytes).decode("utf-8")
            parts.append({"inline_data": {"mime_type": multimodal_mime, "data": b64_data}})

        gen_cfg: Dict[str, Any] = {
            "temperature": temperature,
            "maxOutputTokens": max_tokens,
        }
        if expect_json:
            gen_cfg["responseMimeType"] = "application/json"

        payload: Dict[str, Any] = {
            "contents": [{"role": "user", "parts": parts}],
            "generationConfig": gen_cfg,
        }
        if system_instruction:
            payload["systemInstruction"] = {"parts": [{"text": system_instruction}]}

        url = f"https://generativelanguage.googleapis.com/v1beta/models/{target_model}:generateContent?key={key}"

        if HAS_HTTPX:
            ssl_ctx = build_ssl_context()
            last_err: Optional[ProviderCallResult] = None
            for attempt in range(2):
                try:
                    async with httpx.AsyncClient(verify=ssl_ctx, timeout=timeout_seconds) as client:
                        resp = await client.post(url, json=payload)

                    elapsed = (time.time() - start) * 1000.0
                    if resp.status_code == 200:
                        data = resp.json()
                        candidates = data.get("candidates") or []
                        if candidates and "content" in candidates[0]:
                            resp_parts = candidates[0]["content"].get("parts", [])
                            raw_text = "".join(p.get("text", "") for p in resp_parts).strip()
                            if raw_text:
                                usage = data.get("usageMetadata", {})
                                p_toks = int(usage.get("promptTokenCount") or max(1, len(prompt.split()) * 2))
                                c_toks = int(usage.get("candidatesTokenCount") or max(1, len(raw_text.split()) * 2))
                                return ProviderCallResult(
                                    provider=ProviderName.GEMINI,
                                    model=target_model,
                                    success=True,
                                    raw_text=raw_text,
                                    prompt_tokens=p_toks,
                                    completion_tokens=c_toks,
                                    latency_ms=elapsed,
                                    status_code=200,
                                )
                        last_err = ProviderCallResult(
                            provider=ProviderName.GEMINI,
                            model=target_model,
                            success=False,
                            latency_ms=elapsed,
                            status_code=502,
                            error_type="invalid_response",
                            error_message="Gemini returned empty candidates payload.",
                        )
                        break

                    if resp.status_code == 429:
                        quota_manager.mark_rate_limited("gemini", retry_after_seconds=18.0)
                        last_err = ProviderCallResult(
                            provider=ProviderName.GEMINI,
                            model=target_model,
                            success=False,
                            latency_ms=elapsed,
                            status_code=429,
                            error_type="rate_limit",
                            error_message=redact_secrets(resp.text[:240]),
                            retryable=True,
                        )
                        if attempt == 0:
                            await asyncio.sleep(0.45 + random.uniform(0.05, 0.25))
                            continue
                        return last_err

                    if resp.status_code in (500, 502, 503, 504):
                        last_err = ProviderCallResult(
                            provider=ProviderName.GEMINI,
                            model=target_model,
                            success=False,
                            latency_ms=elapsed,
                            status_code=resp.status_code,
                            error_type="network",
                            error_message=redact_secrets(resp.text[:240]),
                            retryable=True,
                        )
                        if attempt == 0:
                            await asyncio.sleep(0.4 + random.uniform(0.05, 0.2))
                            continue
                        return last_err

                    if resp.status_code == 404 and target_model != "gemini-2.5-flash" and attempt == 0:
                        target_model = "gemini-2.5-flash"
                        url = f"https://generativelanguage.googleapis.com/v1beta/models/{target_model}:generateContent?key={key}"
                        continue

                    return ProviderCallResult(
                        provider=ProviderName.GEMINI,
                        model=target_model,
                        success=False,
                        latency_ms=elapsed,
                        status_code=resp.status_code,
                        error_type="invalid_response",
                        error_message=redact_secrets(resp.text[:240]),
                        retryable=False,
                    )
                except asyncio.TimeoutError:
                    return ProviderCallResult(
                        provider=ProviderName.GEMINI,
                        model=target_model,
                        success=False,
                        latency_ms=(time.time() - start) * 1000.0,
                        status_code=504,
                        error_type="timeout",
                        error_message=f"Gemini request exceeded {timeout_seconds}s timeout.",
                        retryable=True,
                    )
                except Exception as exc:
                    err_str = redact_secrets(str(exc))
                    last_err = ProviderCallResult(
                        provider=ProviderName.GEMINI,
                        model=target_model,
                        success=False,
                        latency_ms=(time.time() - start) * 1000.0,
                        status_code=502,
                        error_type="network",
                        error_message=err_str[:240],
                        retryable=attempt == 0,
                    )
                    if attempt == 0:
                        await asyncio.sleep(0.35 + random.uniform(0.05, 0.2))
                        continue
            if last_err:
                return last_err

        # Secondary SDK fallback if httpx missing
        if HAS_GENAI and not multimodal_bytes:
            try:
                genai.configure(api_key=key)
                gen_model = genai.GenerativeModel(
                    target_model,
                    system_instruction=system_instruction or None,
                    generation_config=genai.GenerationConfig(
                        response_mime_type="application/json" if expect_json else "text/plain",
                        temperature=temperature,
                        max_output_tokens=max_tokens,
                    ),
                )
                resp = await asyncio.wait_for(asyncio.to_thread(gen_model.generate_content, prompt), timeout=timeout_seconds)
                raw_text = (getattr(resp, "text", "") or "").strip()
                if raw_text:
                    return ProviderCallResult(
                        provider=ProviderName.GEMINI,
                        model=target_model,
                        success=True,
                        raw_text=raw_text,
                        prompt_tokens=len(prompt.split()) * 2,
                        completion_tokens=len(raw_text.split()) * 2,
                        latency_ms=(time.time() - start) * 1000.0,
                        status_code=200,
                    )
            except Exception as exc:
                return ProviderCallResult(
                    provider=ProviderName.GEMINI,
                    model=target_model,
                    success=False,
                    latency_ms=(time.time() - start) * 1000.0,
                    status_code=502,
                    error_type="network",
                    error_message=redact_secrets(str(exc))[:240],
                )

        return ProviderCallResult(
            provider=ProviderName.GEMINI,
            model=target_model,
            success=False,
            latency_ms=(time.time() - start) * 1000.0,
            status_code=503,
            error_type="network",
            error_message="Gemini HTTP client unavailable.",
        )


class GroqAdapter:
    """Production adapter for Groq LPU Inference API."""

    name = ProviderName.GROQ
    ENDPOINT = "https://api.groq.com/openai/v1/chat/completions"

    def get_api_key(self) -> str:
        return (os.getenv("GROQ_API_KEY") or "").strip()

    def is_configured(self) -> bool:
        return len(self.get_api_key()) >= 10

    def default_model(self) -> str:
        return normalize_groq_model(os.getenv("GROQ_MODEL"), "openai/gpt-oss-120b")

    async def generate(
        self,
        prompt: str,
        system_instruction: str = "",
        model: Optional[str] = None,
        temperature: float = 0.15,
        max_tokens: int = 4096,
        timeout_seconds: float = 14.0,
        expect_json: bool = True,
    ) -> ProviderCallResult:
        key = self.get_api_key()
        target_model = normalize_groq_model(model or self.default_model(), "openai/gpt-oss-120b")

        if not key:
            return ProviderCallResult(
                provider=ProviderName.GROQ,
                model=target_model,
                success=False,
                error_type="disabled",
                error_message="GROQ_API_KEY is not configured.",
            )
        if not HAS_HTTPX:
            return ProviderCallResult(
                provider=ProviderName.GROQ,
                model=target_model,
                success=False,
                error_type="network",
                error_message="httpx not available.",
            )

        start = time.time()
        headers = {
            "Authorization": f"Bearer {key}",
            "Content-Type": "application/json",
        }
        sys_text = system_instruction or "You are an evidence-grounded AI career analyst. Return valid JSON."
        if expect_json and "json" not in sys_text.lower() and "json" not in (prompt or "").lower():
            sys_text = f"{sys_text.rstrip()} Return valid JSON."

        payload: Dict[str, Any] = {
            "model": target_model,
            "messages": [
                {
                    "role": "system",
                    "content": sys_text,
                },
                {"role": "user", "content": prompt},
            ],
            "temperature": temperature,
            "max_tokens": max_tokens,
        }
        if expect_json:
            payload["response_format"] = {"type": "json_object"}

        ssl_ctx = build_ssl_context()
        last_err: Optional[ProviderCallResult] = None
        for attempt in range(2):
            try:
                async with httpx.AsyncClient(verify=ssl_ctx, timeout=timeout_seconds) as client:
                    resp = await client.post(self.ENDPOINT, json=payload, headers=headers)

                elapsed = (time.time() - start) * 1000.0
                if resp.status_code == 200:
                    data = resp.json()
                    choices = data.get("choices") or []
                    content = ((choices[0].get("message") or {}).get("content") or "").strip() if choices else ""
                    if content:
                        usage = data.get("usage", {})
                        p_toks = int(usage.get("prompt_tokens") or max(1, len(prompt.split()) * 2))
                        c_toks = int(usage.get("completion_tokens") or max(1, len(content.split()) * 2))
                        return ProviderCallResult(
                            provider=ProviderName.GROQ,
                            model=target_model,
                            success=True,
                            raw_text=content,
                            prompt_tokens=p_toks,
                            completion_tokens=c_toks,
                            latency_ms=elapsed,
                            status_code=200,
                        )
                    return ProviderCallResult(
                        provider=ProviderName.GROQ,
                        model=target_model,
                        success=False,
                        latency_ms=elapsed,
                        status_code=502,
                        error_type="invalid_response",
                        error_message="Groq returned empty choice content.",
                    )

                if resp.status_code == 429:
                    quota_manager.mark_rate_limited("groq", retry_after_seconds=15.0)
                    last_err = ProviderCallResult(
                        provider=ProviderName.GROQ,
                        model=target_model,
                        success=False,
                        latency_ms=elapsed,
                        status_code=429,
                        error_type="rate_limit",
                        error_message=redact_secrets(resp.text[:240]),
                        retryable=True,
                    )
                    if attempt == 0:
                        await asyncio.sleep(0.35 + random.uniform(0.05, 0.2))
                        continue
                    return last_err

                if resp.status_code in (500, 502, 503, 504):
                    last_err = ProviderCallResult(
                        provider=ProviderName.GROQ,
                        model=target_model,
                        success=False,
                        latency_ms=elapsed,
                        status_code=resp.status_code,
                        error_type="network",
                        error_message=redact_secrets(resp.text[:240]),
                        retryable=True,
                    )
                    if attempt == 0:
                        await asyncio.sleep(0.35 + random.uniform(0.05, 0.2))
                        continue
                    return last_err

                return ProviderCallResult(
                    provider=ProviderName.GROQ,
                    model=target_model,
                    success=False,
                    latency_ms=elapsed,
                    status_code=resp.status_code,
                    error_type="invalid_response",
                    error_message=redact_secrets(resp.text[:240]),
                    retryable=False,
                )
            except asyncio.TimeoutError:
                return ProviderCallResult(
                    provider=ProviderName.GROQ,
                    model=target_model,
                    success=False,
                    latency_ms=(time.time() - start) * 1000.0,
                    status_code=504,
                    error_type="timeout",
                    error_message=f"Groq request exceeded {timeout_seconds}s timeout.",
                    retryable=True,
                )
            except Exception as exc:
                last_err = ProviderCallResult(
                    provider=ProviderName.GROQ,
                    model=target_model,
                    success=False,
                    latency_ms=(time.time() - start) * 1000.0,
                    status_code=502,
                    error_type="network",
                    error_message=redact_secrets(str(exc))[:240],
                    retryable=attempt == 0,
                )
                if attempt == 0:
                    await asyncio.sleep(0.3 + random.uniform(0.05, 0.15))
                    continue

        return last_err or ProviderCallResult(
            provider=ProviderName.GROQ,
            model=target_model,
            success=False,
            status_code=503,
            error_type="network",
            error_message="Groq request failed.",
        )


class AIProviderManager:
    """Manages provider adapters, circuit breakers, and runtime Admin enable/disable state."""

    def __init__(self):
        self.gemini = GeminiAdapter()
        self.groq = GroqAdapter()
        self.enabled: Dict[str, bool] = {"gemini": True, "groq": True}
        self._circuit_threshold = 4
        self._circuit_reset_seconds = 60
        self._circuit_state: Dict[str, Dict[str, Any]] = {
            "gemini": {"failures": 0, "last_failure": 0.0, "open": False},
            "groq": {"failures": 0, "last_failure": 0.0, "open": False},
        }

    def is_available(self, provider: ProviderName) -> bool:
        key = provider.value
        if not self.enabled.get(key, True):
            return False
        if provider == ProviderName.GEMINI and not self.gemini.is_configured():
            return False
        if provider == ProviderName.GROQ and not self.groq.is_configured():
            return False
        quota_ok, _ = quota_manager.can_use_provider(key)
        if not quota_ok:
            return False
        cb = self._circuit_state.get(key)
        if cb and cb["open"]:
            if time.time() - cb["last_failure"] > self._circuit_reset_seconds:
                cb["open"] = False
                cb["failures"] = 0
                return True
            return False
        return True

    def record_success(self, provider: ProviderName) -> None:
        cb = self._circuit_state.get(provider.value)
        if cb:
            cb["failures"] = 0
            cb["open"] = False

    def record_failure(self, provider: ProviderName) -> None:
        cb = self._circuit_state.get(provider.value)
        if cb:
            cb["failures"] += 1
            cb["last_failure"] = time.time()
            if cb["failures"] >= self._circuit_threshold:
                cb["open"] = True

    def set_provider_enabled(self, provider: str, enabled: bool) -> Dict[str, Any]:
        clean = provider.strip().lower()
        if clean not in self.enabled:
            raise ValueError(f"Unknown AI provider '{provider}'")
        self.enabled[clean] = bool(enabled)
        if enabled and clean in self._circuit_state:
            self._circuit_state[clean] = {"failures": 0, "last_failure": 0.0, "open": False}
            quota_manager.clear_cooldown(clean)
        return self.get_health_summary()

    def reset_circuit(self, provider: str) -> None:
        clean = provider.strip().lower()
        if clean in self._circuit_state:
            self._circuit_state[clean] = {"failures": 0, "last_failure": 0.0, "open": False}
        quota_manager.clear_cooldown(clean)

    def get_health_summary(self) -> Dict[str, Any]:
        gemini_model = self.gemini.default_model()
        groq_model = self.groq.default_model()
        return {
            "gemini": {
                "provider": "Google Gemini API",
                "configured": self.gemini.is_configured(),
                "enabled": self.enabled["gemini"],
                "available": self.is_available(ProviderName.GEMINI),
                "model": gemini_model,
                "default_model": gemini_model,
                "available_models": LIVE_GEMINI_MODELS,
                "circuit_open": self._circuit_state["gemini"]["open"],
                "failures": self._circuit_state["gemini"]["failures"],
            },
            "groq": {
                "provider": "Groq LPU Inference",
                "configured": self.groq.is_configured(),
                "enabled": self.enabled["groq"],
                "available": self.is_available(ProviderName.GROQ),
                "model": groq_model,
                "default_model": groq_model,
                "available_models": LIVE_GROQ_MODELS,
                "circuit_open": self._circuit_state["groq"]["open"],
                "failures": self._circuit_state["groq"]["failures"],
            },
        }


provider_manager = AIProviderManager()
