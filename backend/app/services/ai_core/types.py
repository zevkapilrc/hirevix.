"""
Canonical Types, Enums, and Data Contracts for HIREVIX AI CORE 2.0.
"""

from dataclasses import dataclass, field, asdict
from datetime import datetime
from enum import Enum
from typing import Any, Dict, List, Optional, Type
from pydantic import BaseModel


class OperatingMode(str, Enum):
    """Five standardized execution modes of Hirevix AI Core 2.0."""
    PRIMARY = "primary"
    FAST = "fast"
    FALLBACK = "fallback"
    DUAL_VERIFICATION = "dual_verification"
    CONSENSUS = "consensus"


class ProviderName(str, Enum):
    """Supported production AI providers + deterministic degradation target."""
    GEMINI = "gemini"
    GROQ = "groq"
    DETERMINISTIC = "deterministic"


class TaskComplexity(str, Enum):
    """Task complexity tiers guiding model selection and budgets."""
    SIMPLE = "simple"
    MEDIUM = "medium"
    COMPLEX = "complex"
    CRITICAL = "critical"


@dataclass
class TaskDefinition:
    """Registered specification for every Hirevix AI task."""
    task_id: str
    feature: str
    description: str
    complexity: TaskComplexity = TaskComplexity.MEDIUM
    default_mode: OperatingMode = OperatingMode.PRIMARY
    preferred_provider: ProviderName = ProviderName.GEMINI
    gemini_model: str = "gemini-2.5-flash"
    groq_model: str = "openai/gpt-oss-120b"
    fallback_chain: List[ProviderName] = field(
        default_factory=lambda: [ProviderName.GEMINI, ProviderName.GROQ]
    )
    system_instruction: str = "You are Hirevix's evidence-grounded AI Career Operating System. Return valid JSON."
    expected_keys: List[str] = field(default_factory=list)
    schema_model: Optional[Type[BaseModel]] = None
    expect_json: bool = True
    require_evidence_grounding: bool = False
    allow_dual_verification: bool = False
    allow_consensus: bool = False
    max_tokens: int = 4096
    temperature: float = 0.15
    timeout_seconds: float = 18.0
    user_daily_limit: int = 200
    cache_ttl_seconds: int = 120


@dataclass
class ProviderCallResult:
    """Raw normalized response from a single provider adapter invocation."""
    provider: ProviderName
    model: str
    success: bool
    raw_text: str = ""
    parsed_json: Optional[Any] = None
    prompt_tokens: int = 0
    completion_tokens: int = 0
    latency_ms: float = 0.0
    status_code: int = 200
    error_type: Optional[str] = None  # timeout | rate_limit | quota_exhausted | network | invalid_response | disabled
    error_message: Optional[str] = None
    retryable: bool = False


@dataclass
class ValidationReport:
    """Deterministic validation & evidence-grounding audit result."""
    valid: bool
    schema_valid: bool = True
    json_repaired: bool = False
    evidence_grounded: bool = True
    missing_keys: List[str] = field(default_factory=list)
    unsupported_claims: List[str] = field(default_factory=list)
    contradictions: List[str] = field(default_factory=list)
    warnings: List[str] = field(default_factory=list)
    uncertainty_flags: List[str] = field(default_factory=list)
    errors: List[str] = field(default_factory=list)

    def to_dict(self) -> Dict[str, Any]:
        return asdict(self)


@dataclass
class VerificationReport:
    """Result from Dual Verification or Consensus dual-model checks."""
    mode_used: OperatingMode
    verified: bool
    verifier_provider: Optional[str] = None
    verifier_model: Optional[str] = None
    agreement_score: float = 1.0
    evidence_coverage: float = 1.0
    contradictions: List[str] = field(default_factory=list)
    unsupported_claims: List[str] = field(default_factory=list)
    missing_information: List[str] = field(default_factory=list)
    resolution_notes: List[str] = field(default_factory=list)
    repaired_output: Optional[Dict[str, Any]] = None

    def to_dict(self) -> Dict[str, Any]:
        return asdict(self)


@dataclass
class AIRequest:
    """Unified invocation payload accepted by HirevixAIGateway."""
    task_id: str
    prompt: str
    system_instruction: Optional[str] = None
    mode: Optional[OperatingMode] = None
    preferred_provider: Optional[ProviderName] = None
    model_override: Optional[str] = None
    expect_json: Optional[bool] = None
    expected_keys: Optional[List[str]] = None
    schema_model: Optional[Type[BaseModel]] = None
    source_evidence_text: Optional[str] = None
    multimodal_bytes: Optional[bytes] = None
    multimodal_mime: Optional[str] = None
    user_id: Optional[str] = "anonymous"
    temperature: Optional[float] = None
    max_tokens: Optional[int] = None
    timeout_seconds: Optional[float] = None
    bypass_cache: bool = False
    context_metadata: Dict[str, Any] = field(default_factory=dict)


@dataclass
class AIResponse:
    """Standardized response envelope returned by HirevixAIGateway."""
    success: bool
    task_id: str
    mode_used: OperatingMode
    provider_used: str
    model_used: str
    data: Any
    raw_text: str = ""
    fallback_triggered: bool = False
    cached: bool = False
    deduplicated: bool = False
    service_unavailable: bool = False
    prompt_tokens: int = 0
    completion_tokens: int = 0
    total_tokens: int = 0
    estimated_cost_usd: float = 0.0
    latency_ms: float = 0.0
    validation: Optional[ValidationReport] = None
    verification: Optional[VerificationReport] = None
    trace_id: str = ""
    timestamp: str = field(default_factory=lambda: datetime.utcnow().isoformat())
    error_message: Optional[str] = None

    def to_metadata_dict(self) -> Dict[str, Any]:
        return {
            "trace_id": self.trace_id,
            "task_id": self.task_id,
            "mode_used": self.mode_used.value,
            "provider_used": self.provider_used,
            "model_used": self.model_used,
            "fallback_triggered": self.fallback_triggered,
            "cached": self.cached,
            "prompt_tokens": self.prompt_tokens,
            "completion_tokens": self.completion_tokens,
            "total_tokens": self.total_tokens,
            "estimated_cost_usd": self.estimated_cost_usd,
            "latency_ms": round(self.latency_ms, 2),
            "validation": self.validation.to_dict() if self.validation else None,
            "verification": self.verification.to_dict() if self.verification else None,
            "timestamp": self.timestamp,
        }
