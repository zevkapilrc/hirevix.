"""
Hirevix ElevenLabs Conversational AI & Voice Intelligence Service

Secures server-side credentials, generates short-lived signed URLs for ElevenLabs
Conversational AI WebSockets, enforces user authentication, and provides structured
diagnostic errors when keys/agents are unconfigured or unauthorized.
Reference: https://elevenlabs.io/docs/eleven-agents/libraries/web-sockets
"""

import os
import logging
from typing import Dict, Any, Optional
import httpx

logger = logging.getLogger("elevenlabs_service")

# ElevenLabs Conversational AI signed-url endpoint
ELEVENLABS_API_URL = "https://api.elevenlabs.io/v1"
CONVAI_SIGNED_URL_ENDPOINT = f"{ELEVENLABS_API_URL}/convai/conversation/get_signed_url"


class ElevenLabsService:
    """
    Server-side ElevenLabs Conversational AI manager.
    Strictly safeguards API keys — never returns raw secrets to client code.
    """

    def __init__(self):
        self.default_voice_id = "21m00Tcm4TlvDq8ikWAM"  # Rachel (professional interviewer)
        self.audio_cache: Dict[str, bytes] = {}

    def get_api_key(self) -> Optional[str]:
        """Reads server-side ELEVENLABS_API_KEY without leaking."""
        key = os.getenv("ELEVENLABS_API_KEY", "").strip()
        return key if key else None

    def get_agent_id(self) -> Optional[str]:
        """Reads configured ELEVENLABS_AGENT_ID from environment."""
        agent_id = os.getenv("ELEVENLABS_AGENT_ID", "").strip()
        return agent_id if agent_id else None

    async def get_conversational_signed_url(
        self,
        agent_id: Optional[str] = None,
        user_identifier: Optional[str] = None
    ) -> Dict[str, Any]:
        """
        Requests a short-lived signed URL from ElevenLabs Conversational AI.
        Used by the browser to establish an authenticated, bidirectional WebSocket session
        without exposing the master ELEVENLABS_API_KEY.
        """
        api_key = self.get_api_key()
        effective_agent_id = agent_id or self.get_agent_id()

        setup_guide = {
            "title": "ElevenLabs Conversational AI Setup Required",
            "steps": [
                "1. Sign in to your ElevenLabs Console at https://elevenlabs.io",
                "2. Navigate to 'Conversational AI' -> 'Agents' and create a new interviewer agent.",
                "3. Copy your Agent ID and set ELEVENLABS_AGENT_ID in your server environment.",
                "4. Generate a valid API key from Profile -> API Keys and set ELEVENLABS_API_KEY in your server environment.",
                "5. Restart the server to activate real-time bidirectional voice."
            ],
            "fallback_notice": "Interactive speech recognition and text interview fallback is fully operational right now."
        }

        # Check for missing API Key
        if not api_key:
            logger.warning("[ElevenLabs ConvAI]: ELEVENLABS_API_KEY is not set.")
            return {
                "status": "setup_required",
                "configured": False,
                "code": "ELEVENLABS_NOT_CONFIGURED",
                "message": "ElevenLabs API key is not configured in the server environment.",
                "setup_guide": setup_guide,
                "fallback_available": True,
            }

        # Check for missing Agent ID
        if not effective_agent_id:
            logger.info("[ElevenLabs ConvAI]: ELEVENLABS_AGENT_ID not configured.")
            return {
                "status": "setup_required",
                "configured": False,
                "code": "AGENT_ID_MISSING",
                "message": "ElevenLabs Conversational Agent ID is not specified. Create an agent in ElevenLabs Console and set ELEVENLABS_AGENT_ID.",
                "setup_guide": setup_guide,
                "fallback_available": True,
            }

        url = f"{CONVAI_SIGNED_URL_ENDPOINT}?agent_id={effective_agent_id}"
        headers = {
            "xi-api-key": api_key,
            "Accept": "application/json",
        }

        try:
            async with httpx.AsyncClient(timeout=10.0) as client:
                res = await client.get(url, headers=headers)

                if res.status_code == 200:
                    data = res.json()
                    signed_url = data.get("signed_url")
                    if signed_url:
                        logger.info(f"[ElevenLabs ConvAI]: Signed URL successfully generated for user {user_identifier}")
                        return {
                            "status": "success",
                            "configured": True,
                            "signed_url": signed_url,
                            "agent_id": effective_agent_id,
                            "fallback_available": True,
                        }
                    else:
                        return {
                            "status": "error",
                            "configured": False,
                            "code": "INVALID_PROVIDER_RESPONSE",
                            "message": "ElevenLabs did not return a valid signed_url.",
                            "setup_guide": setup_guide,
                            "fallback_available": True,
                        }

                elif res.status_code == 401:
                    logger.warning("[ElevenLabs ConvAI]: 401 Unauthorized from ElevenLabs API.")
                    return {
                        "status": "setup_required",
                        "configured": False,
                        "code": "ELEVENLABS_UNAUTHORIZED",
                        "message": "The configured ELEVENLABS_API_KEY was rejected by ElevenLabs (HTTP 401 Unauthorized). Please check your key.",
                        "setup_guide": setup_guide,
                        "fallback_available": True,
                    }

                elif res.status_code == 404:
                    logger.warning(f"[ElevenLabs ConvAI]: Agent ID {effective_agent_id} not found (HTTP 404).")
                    return {
                        "status": "setup_required",
                        "configured": False,
                        "code": "AGENT_NOT_FOUND",
                        "message": f"Agent ID '{effective_agent_id}' was not found in your ElevenLabs account.",
                        "setup_guide": setup_guide,
                        "fallback_available": True,
                    }

                else:
                    logger.error(f"[ElevenLabs ConvAI Error]: HTTP {res.status_code} - {res.text[:200]}")
                    return {
                        "status": "error",
                        "configured": False,
                        "code": f"PROVIDER_HTTP_{res.status_code}",
                        "message": f"ElevenLabs API returned HTTP {res.status_code}.",
                        "setup_guide": setup_guide,
                        "fallback_available": True,
                    }

        except Exception as e:
            logger.error(f"[ElevenLabs ConvAI Exception]: {str(e)}")
            return {
                "status": "error",
                "configured": False,
                "code": "CONNECTION_FAILURE",
                "message": f"Unable to reach ElevenLabs API: {str(e)}",
                "setup_guide": setup_guide,
                "fallback_available": True,
            }

    async def synthesize_speech(
        self,
        text: str,
        voice_id: Optional[str] = None
    ) -> Optional[bytes]:
        """
        Synthesizes text to speech with server-side caching.
        Returns MP3 audio bytes or None if synthesis fails.
        """
        api_key = self.get_api_key()
        if not api_key:
            return None

        clean_text = text.strip()
        if not clean_text:
            return None

        v_id = voice_id or self.default_voice_id
        cache_key = f"{v_id}:{clean_text}"

        if cache_key in self.audio_cache:
            return self.audio_cache[cache_key]

        tts_url = f"{ELEVENLABS_API_URL}/text-to-speech/{v_id}"
        headers = {
            "xi-api-key": api_key,
            "Content-Type": "application/json",
            "Accept": "audio/mpeg",
        }
        payload = {
            "text": clean_text,
            "model_id": "eleven_monolingual_v1",
            "voice_settings": {
                "stability": 0.5,
                "similarity_boost": 0.75,
            }
        }

        try:
            async with httpx.AsyncClient(timeout=15.0) as client:
                res = await client.post(tts_url, json=payload, headers=headers)
                if res.status_code == 200:
                    audio_bytes = res.content
                    self.audio_cache[cache_key] = audio_bytes
                    return audio_bytes
                else:
                    logger.warning(f"[ElevenLabs TTS]: Synthesis returned HTTP {res.status_code}")
                    return None
        except Exception as e:
            logger.warning(f"[ElevenLabs TTS Exception]: {e}")
            return None


elevenlabs_service = ElevenLabsService()
