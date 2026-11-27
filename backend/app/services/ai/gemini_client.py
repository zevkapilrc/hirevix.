"""
Google Gemini AI Client for Resume Analysis.
Handles structured JSON generation with strict timeouts, parallel multi-agent execution,
and automatic fallback to ensure zero latency bottlenecks.
"""

import json
import os
import asyncio
from typing import Dict, List, Any, Optional, Tuple

try:
    import google.generativeai as genai
    HAS_GENAI = True
except Exception:
    HAS_GENAI = False

try:
    import httpx
    HAS_HTTPX = True
except ImportError:
    HAS_HTTPX = False


class GeminiClient:
    """Production Gemini AI client with multi-agent parallel execution and strict timeouts."""

    def __init__(self):
        raw_model = os.getenv("GEMINI_MODEL", "gemini-2.5-flash")
        dead_models = {"gemini-1.5-flash", "gemini-1.5-pro", "gemini-3.6-flash", "gemini-2.0-flash"}
        safe_default = "gemini-2.5-flash" if raw_model in dead_models else raw_model
        self.model_name = safe_default
        self.flash_model = os.getenv("GEMINI_FLASH_MODEL") or safe_default
        if self.flash_model in dead_models:
            self.flash_model = "gemini-2.5-flash"
        self.pro_model = os.getenv("GEMINI_PRO_MODEL") or "gemini-2.5-pro"
        if self.pro_model in dead_models:
            self.pro_model = "gemini-2.5-pro"
        self.fallback_model = "gemini-2.5-flash-lite"

        self._configured = False

    def _get_ssl_context(self):
        try:
            import ssl
            return ssl.create_default_context()
        except Exception:
            return True

    @property
    def api_key(self) -> str:
        return os.getenv("GEMINI_API_KEY", "")

    def _ensure_configured(self):
        key = self.api_key
        if key and HAS_GENAI:
            try:
                genai.configure(api_key=key)
                self._configured = True
            except Exception as e:
                print(f"[Gemini Config Error]: {e}")

    async def generate_json(
        self,
        prompt: str,
        system_prompt: str = "",
        timeout_seconds: float = 12.0,
        model: Optional[str] = None,
    ) -> Optional[Dict]:
        """Generate structured JSON from Gemini with a strict timeout and model routing."""
        self._ensure_configured()
        key = self.api_key

        if not key:
            return None

        target_model = model or self.flash_model

        if HAS_GENAI and self._configured:
            try:
                gen_model = genai.GenerativeModel(
                    target_model,
                    system_instruction=system_prompt if system_prompt else None,
                )
                
                response = await asyncio.wait_for(
                    asyncio.to_thread(
                        gen_model.generate_content,
                        prompt,
                        generation_config=genai.GenerationConfig(
                            response_mime_type="application/json",
                            temperature=0.0,
                        ),
                    ),
                    timeout=timeout_seconds
                )
                text = response.text.strip()
                parsed = self._parse_json(text)
                if parsed:
                    return parsed
            except asyncio.TimeoutError:
                print(f"[Gemini Timeout]: {target_model} took > {timeout_seconds}s.")
                if target_model != self.fallback_model:
                    print(f"[Gemini Fallback]: Retrying with {self.fallback_model}")
                    return await self.generate_json(prompt, system_prompt, timeout_seconds=8.0, model=self.fallback_model)
            except Exception as e:
                print(f"[Gemini Exception]: {target_model} error: {e}")
                if target_model != self.fallback_model:
                    print(f"[Gemini Fallback]: Retrying with {self.fallback_model}")
                    return await self.generate_json(prompt, system_prompt, timeout_seconds=8.0, model=self.fallback_model)

        # Fallback: HTTP API
        if HAS_HTTPX and key:
            try:
                return await self._http_fallback(prompt, system_prompt, timeout_seconds, model=target_model)
            except Exception as e:
                print(f"[Gemini HTTP fallback error]: {e}")

        return None

    async def analyze_image_ocr(
        self,
        image_bytes: bytes,
        mime_type: str = "image/png",
        timeout_seconds: float = 20.0,
    ) -> str:
        """Run Gemini Flash Vision OCR on image bytes with layout preservation."""
        self._ensure_configured()
        key = self.api_key

        if not key or not image_bytes:
            return ""

        ocr_prompt = (
            "You are an expert high-fidelity resume OCR transcription system. "
            "Transcribe the complete textual contents of this resume verbatim. "
            "Preserve exact section titles, bullet points, companies, job titles, dates, "
            "and multi-column reading order. Do NOT skip or summarize any content. "
            "Return only the transcribed text."
        )

        target_model = self.flash_model

        if HAS_GENAI and self._configured:
            try:
                model = genai.GenerativeModel(target_model)
                image_part = {
                    "mime_type": mime_type,
                    "data": image_bytes,
                }
                response = await asyncio.wait_for(
                    asyncio.to_thread(
                        model.generate_content,
                        [ocr_prompt, image_part],
                        generation_config=genai.GenerationConfig(temperature=0.0),
                    ),
                    timeout=timeout_seconds,
                )
                if response and response.text:
                    return response.text.strip()
            except Exception as e:
                print(f"[Gemini Vision OCR GenAI Error]: {e}")

        # Fallback to HTTP for Vision
        if HAS_HTTPX and key:
            try:
                import base64
                b64_data = base64.b64encode(image_bytes).decode("utf-8")
                url = f"https://generativelanguage.googleapis.com/v1beta/models/{target_model}:generateContent?key={key}"
                payload = {
                    "contents": [{
                        "parts": [
                            {"text": ocr_prompt},
                            {"inline_data": {"mime_type": mime_type, "data": b64_data}}
                        ]
                    }],
                    "generationConfig": {"temperature": 0.0}
                }
                async with httpx.AsyncClient(timeout=timeout_seconds, verify=self._get_ssl_context()) as client:
                    resp = await client.post(url, json=payload)
                    if resp.status_code == 200:
                        data = resp.json()
                        parts = data.get("candidates", [{}])[0].get("content", {}).get("parts", [])
                        text = "".join([p.get("text", "") for p in parts]).strip()
                        if text:
                            return text
            except Exception as e:
                print(f"[Gemini Vision OCR HTTP Fallback Error]: {e}")

        return ""

    async def analyze_multimodal_document(
        self,
        document_bytes: bytes,
        mime_type: str = "application/pdf",
        prompt: str = "",
        system_prompt: str = "",
        timeout_seconds: float = 25.0,
        model: Optional[str] = None,
    ) -> Optional[Dict]:
        """
        Multimodal document understanding: Passes original PDF or image bytes directly to Gemini.
        Allows Gemini to reason over visual layout, headings, multi-columns, tables, and typography hierarchy
        in combination with textual content, returning structured JSON.
        """
        self._ensure_configured()
        key = self.api_key
        if not key or not document_bytes:
            return None

        target_model = model or self.flash_model

        if HAS_GENAI and self._configured:
            try:
                gen_model = genai.GenerativeModel(
                    target_model,
                    system_instruction=system_prompt if system_prompt else None,
                )
                doc_part = {
                    "mime_type": mime_type,
                    "data": document_bytes,
                }
                response = await asyncio.wait_for(
                    asyncio.to_thread(
                        gen_model.generate_content,
                        [prompt, doc_part],
                        generation_config=genai.GenerationConfig(
                            response_mime_type="application/json",
                            temperature=0.0,
                        ),
                    ),
                    timeout=timeout_seconds,
                )
                if response and response.text:
                    parsed = self._parse_json(response.text.strip())
                    if parsed:
                        return parsed
            except Exception as e:
                print(f"[Gemini Multimodal Document GenAI Error]: {e}")
                # Try fallback model if target was not fallback
                if target_model != self.fallback_model:
                    try:
                        gen_model = genai.GenerativeModel(
                            self.fallback_model,
                            system_instruction=system_prompt if system_prompt else None,
                        )
                        doc_part = {"mime_type": mime_type, "data": document_bytes}
                        response = await asyncio.wait_for(
                            asyncio.to_thread(
                                gen_model.generate_content,
                                [prompt, doc_part],
                                generation_config=genai.GenerationConfig(
                                    response_mime_type="application/json",
                                    temperature=0.0,
                                ),
                            ),
                            timeout=15.0,
                        )
                        if response and response.text:
                            parsed = self._parse_json(response.text.strip())
                            if parsed:
                                return parsed
                    except Exception as fb_err:
                        print(f"[Gemini Multimodal Fallback Error]: {fb_err}")

        # HTTP Fallback
        if HAS_HTTPX and key:
            try:
                import base64
                b64_data = base64.b64encode(document_bytes).decode("utf-8")
                url = f"https://generativelanguage.googleapis.com/v1beta/models/{target_model}:generateContent?key={key}"
                parts = []
                if system_prompt:
                    parts.append({"text": f"SYSTEM: {system_prompt}\n\n{prompt}"})
                else:
                    parts.append({"text": prompt})
                parts.append({"inline_data": {"mime_type": mime_type, "data": b64_data}})

                payload = {
                    "contents": [{"parts": parts}],
                    "generationConfig": {
                        "responseMimeType": "application/json",
                        "temperature": 0.0,
                    },
                }
                async with httpx.AsyncClient(timeout=timeout_seconds, verify=self._get_ssl_context()) as client:
                    resp = await client.post(url, json=payload)
                    if resp.status_code == 200:
                        data = resp.json()
                        parts_resp = data.get("candidates", [{}])[0].get("content", {}).get("parts", [])
                        text = "".join([p.get("text", "") for p in parts_resp]).strip()
                        return self._parse_json(text)
            except Exception as e:
                print(f"[Gemini Multimodal Document HTTP Fallback Error]: {e}")

        return None


    async def generate_parallel(self, requests: List[Dict[str, Any]], default_timeout: float = 12.0) -> Dict[str, Optional[Dict]]:
        """
        Execute multiple Gemini prompts concurrently using asyncio.gather.
        Each item in requests must be: {"name": str, "prompt": str, "system_prompt": str, "timeout": Optional[float]}
        Returns a dict mapping request name -> parsed JSON result (or None on failure).
        """
        if not self.api_key:
            return {r["name"]: None for r in requests}

        tasks = []
        for r in requests:
            name = r.get("name", "task")
            prompt = r.get("prompt", "")
            system_prompt = r.get("system_prompt", "")
            timeout = r.get("timeout", default_timeout)
            tasks.append(self._named_generate_json(name, prompt, system_prompt, timeout))

        results = await asyncio.gather(*tasks, return_exceptions=True)
        output = {}
        for r_item, res in zip(requests, results):
            name = r_item.get("name", "task")
            if isinstance(res, Exception) or res is None:
                output[name] = None
            else:
                output[name] = res
        return output

    async def _named_generate_json(self, name: str, prompt: str, system_prompt: str, timeout: float) -> Optional[Dict]:
        try:
            return await self.generate_json(prompt, system_prompt=system_prompt, timeout_seconds=timeout)
        except Exception as e:
            print(f"[Gemini Parallel Agent '{name}' Error]: {e}")
            return None

    async def generate_text(self, prompt: str, system_prompt: str = "", timeout_seconds: float = 12.0) -> str:
        """Generate plain text from Gemini with strict timeout."""
        self._ensure_configured()
        key = self.api_key

        if not key or not HAS_GENAI:
            return ""

        try:
            model = genai.GenerativeModel(
                self.model_name,
                system_instruction=system_prompt if system_prompt else None,
            )
            response = await asyncio.wait_for(
                asyncio.to_thread(
                    model.generate_content,
                    prompt,
                    generation_config=genai.GenerationConfig(temperature=0.2),
                ),
                timeout=timeout_seconds
            )
            return response.text.strip()
        except Exception as e:
            print(f"[Gemini text timeout/error]: {e}")

        # Fallback to HTTP with Windows SSL context
        if HAS_HTTPX and key:
            try:
                target_model = self.model_name
                url = f"https://generativelanguage.googleapis.com/v1beta/models/{target_model}:generateContent?key={key}"
                parts = []
                if system_prompt:
                    parts.append({"text": f"System: {system_prompt}\n\n{prompt}"})
                else:
                    parts.append({"text": prompt})
                payload = {"contents": [{"parts": parts}], "generationConfig": {"temperature": 0.2}}
                async with httpx.AsyncClient(timeout=timeout_seconds, verify=self._get_ssl_context()) as client:
                    resp = await client.post(url, json=payload)
                    if resp.status_code == 200:
                        data = resp.json()
                        cand = data.get("candidates", [{}])[0]
                        p_list = cand.get("content", {}).get("parts", [])
                        return "".join([p.get("text", "") for p in p_list]).strip()
            except Exception as e:
                print(f"[Gemini text HTTP fallback error]: {e}")

        return ""

    async def _http_fallback(self, prompt: str, system_prompt: str, timeout: float = 3.5, model: Optional[str] = None) -> Optional[Dict]:
        """Direct HTTP API fallback for Gemini."""
        key = self.api_key
        target_model = model or self.model_name
        url = f"https://generativelanguage.googleapis.com/v1beta/models/{target_model}:generateContent?key={key}"

        parts = []
        if system_prompt:
            parts.append({"text": f"System: {system_prompt}\n\n{prompt}"})
        else:
            parts.append({"text": prompt})

        payload = {
            "contents": [{"parts": parts}],
            "generationConfig": {
                "responseMimeType": "application/json",
                "temperature": 0.2,
            },
        }

        async with httpx.AsyncClient(timeout=timeout, verify=self._get_ssl_context()) as client:
            response = await client.post(url, json=payload)
            response.raise_for_status()
            data = response.json()
            text = data["candidates"][0]["content"]["parts"][0]["text"]
            return self._parse_json(text)

    def _parse_json(self, text: str) -> Optional[Dict]:
        try:
            return json.loads(text)
        except json.JSONDecodeError:
            pass

        import re
        json_match = re.search(r'```(?:json)?\s*([\s\S]*?)\s*```', text)
        if json_match:
            try:
                return json.loads(json_match.group(1))
            except json.JSONDecodeError:
                pass

        brace_start = text.find("{")
        brace_end = text.rfind("}")
        if brace_start != -1 and brace_end != -1:
            try:
                return json.loads(text[brace_start : brace_end + 1])
            except json.JSONDecodeError:
                pass

        return None


# Singleton
gemini_client = GeminiClient()
