"""
HIREVIX AI CORE 2.0 — Centralized Gemini x Groq Intelligence Architecture.
"""

from .context_manager import context_manager, ContextManager
from .evaluation import ai_evaluation_suite, AIEvaluationSuite
from .gateway import ai_core_gateway, HirevixAIGateway
from .observability import ai_monitoring, AIMonitoringRegistry
from .providers import (
    provider_manager,
    AIProviderManager,
    GeminiAdapter,
    GroqAdapter,
    normalize_gemini_model,
    normalize_groq_model,
    LIVE_GEMINI_MODELS,
    LIVE_GROQ_MODELS,
)
from .quota_manager import quota_manager, QuotaAndTokenManager
from .router import IntelligentModelRouter
from .security import (
    detect_prompt_injection,
    minimize_context_pii,
    redact_secrets,
    sanitize_user_text,
    wrap_untrusted_document,
)
from .task_registry import task_registry, TaskRegistry
from .types import (
    AIRequest,
    AIResponse,
    OperatingMode,
    ProviderCallResult,
    ProviderName,
    TaskComplexity,
    TaskDefinition,
    ValidationReport,
    VerificationReport,
)
from .validator import output_validator, repair_and_parse_json, StructuredOutputValidator
from .verification_engine import DualVerificationEngine

__all__ = [
    "ai_core_gateway",
    "HirevixAIGateway",
    "provider_manager",
    "AIProviderManager",
    "GeminiAdapter",
    "GroqAdapter",
    "normalize_gemini_model",
    "normalize_groq_model",
    "LIVE_GEMINI_MODELS",
    "LIVE_GROQ_MODELS",
    "task_registry",
    "TaskRegistry",
    "quota_manager",
    "QuotaAndTokenManager",
    "ai_monitoring",
    "AIMonitoringRegistry",
    "ai_evaluation_suite",
    "AIEvaluationSuite",
    "context_manager",
    "ContextManager",
    "IntelligentModelRouter",
    "StructuredOutputValidator",
    "output_validator",
    "repair_and_parse_json",
    "DualVerificationEngine",
    "AIRequest",
    "AIResponse",
    "OperatingMode",
    "ProviderName",
    "TaskComplexity",
    "TaskDefinition",
    "ProviderCallResult",
    "ValidationReport",
    "VerificationReport",
    "detect_prompt_injection",
    "minimize_context_pii",
    "redact_secrets",
    "sanitize_user_text",
    "wrap_untrusted_document",
]
