"""
Legacy `ai_client` module — now routes cleanly through HIREVIX AI CORE 2.0.
"""

from .ai_core import ai_core_gateway
from .ai_core.types import AIRequest, OperatingMode


async def simple_chat_completion(prompt: str) -> str:
    """
    Executes a general plain-text completion through the centralized Hirevix AI Core.
    Gracefully returns an informative message if both Gemini & Groq are unavailable.
    """
    res = await ai_core_gateway.execute(
        AIRequest(
            task_id="helix_copilot",
            prompt=prompt,
            mode=OperatingMode.FAST,
            expect_json=False,
        )
    )
    if res.success and res.data:
        return str(res.data)
    return "AI service temporarily unavailable. Please verify provider keys or retry shortly."
