"""
Intelligent Model Router for HIREVIX AI CORE 2.0.
Selects Gemini vs Groq and specific models using:
  - Task complexity & reasoning needs
  - Multimodal document requirements (Gemini native PDF/Image support)
  - Latency & OperatingMode (Fast, Primary, Fallback, Dual Verification, Consensus)
  - Live provider health, circuit breakers, and remaining quota
  - Runtime Admin policy overrides
"""

from dataclasses import dataclass
from typing import Any, Dict, List, Optional

from .providers import AIProviderManager, normalize_gemini_model, normalize_groq_model
from .types import AIRequest, OperatingMode, ProviderName, TaskComplexity, TaskDefinition


@dataclass
class RoutingDecision:
    mode: OperatingMode
    provider_chain: List[ProviderName]
    gemini_model: str
    groq_model: str
    max_tokens: int
    temperature: float
    timeout_seconds: float
    reason: str


class IntelligentModelRouter:
    """Computes optimal provider + model selection per request."""

    def __init__(self, provider_manager: AIProviderManager):
        self.providers = provider_manager
        self.default_provider_override: Optional[ProviderName] = None
        self.fallback_priority_override: Optional[List[ProviderName]] = None
        self.dual_verification_enabled: bool = True
        self.consensus_enabled: bool = True

    def configure_policies(
        self,
        default_provider: Optional[str] = None,
        fallback_priority: Optional[List[str]] = None,
        dual_verification_enabled: Optional[bool] = None,
        consensus_enabled: Optional[bool] = None,
    ) -> Dict[str, Any]:
        if default_provider:
            clean = default_provider.strip().lower()
            self.default_provider_override = ProviderName(clean) if clean in ("gemini", "groq") else None
        if fallback_priority:
            parsed_chain = [ProviderName(p.strip().lower()) for p in fallback_priority if p.strip().lower() in ("gemini", "groq")]
            if parsed_chain:
                self.fallback_priority_override = parsed_chain
        if dual_verification_enabled is not None:
            self.dual_verification_enabled = bool(dual_verification_enabled)
        if consensus_enabled is not None:
            self.consensus_enabled = bool(consensus_enabled)
        return self.get_policy_state()

    def get_policy_state(self) -> Dict[str, Any]:
        return {
            "default_provider_override": self.default_provider_override.value if self.default_provider_override else "auto",
            "fallback_priority": [p.value for p in (self.fallback_priority_override or [ProviderName.GEMINI, ProviderName.GROQ])],
            "dual_verification_enabled": self.dual_verification_enabled,
            "consensus_enabled": self.consensus_enabled,
        }

    def decide(self, request: AIRequest, task: TaskDefinition) -> RoutingDecision:
        has_multimodal = bool(request.multimodal_bytes)
        mode = request.mode or task.default_mode

        # Downgrade dual/consensus if disabled globally via Admin Control Center
        if mode == OperatingMode.DUAL_VERIFICATION and not self.dual_verification_enabled:
            mode = OperatingMode.FALLBACK
        if mode == OperatingMode.CONSENSUS and not self.consensus_enabled:
            mode = OperatingMode.DUAL_VERIFICATION if self.dual_verification_enabled else OperatingMode.FALLBACK

        # Select baseline models
        gemini_model = normalize_gemini_model(
            request.model_override if request.model_override and "gemini" in request.model_override else task.gemini_model,
            "gemini-2.5-flash",
        )
        groq_model = normalize_groq_model(
            request.model_override if request.model_override and ("gpt-oss" in request.model_override or "qwen" in request.model_override) else task.groq_model,
            "openai/gpt-oss-120b",
        )

        # Long context optimization: very large inputs prefer Gemini's large context window
        prompt_len = len(request.prompt or "")
        long_context = prompt_len > 14000

        if mode == OperatingMode.FAST:
            # Lowest-latency model selection
            if has_multimodal:
                chain = [ProviderName.GEMINI]
                gemini_model = "gemini-2.5-flash-lite" if task.complexity == TaskComplexity.SIMPLE else "gemini-2.5-flash"
                reason = "Fast multimodal routed to Gemini Flash."
            else:
                chain = [ProviderName.GROQ, ProviderName.GEMINI]
                if task.complexity == TaskComplexity.SIMPLE:
                    groq_model = "openai/gpt-oss-20b"
                    gemini_model = "gemini-2.5-flash-lite"
                reason = f"Fast mode selected Groq ({groq_model}) for ultra-low latency."
        else:
            preferred = request.preferred_provider or self.default_provider_override or task.preferred_provider
            if has_multimodal:
                preferred = ProviderName.GEMINI
                chain = [ProviderName.GEMINI]
                reason = "Multimodal document requires native Gemini Vision/PDF support."
            elif long_context:
                preferred = ProviderName.GEMINI
                chain = [ProviderName.GEMINI, ProviderName.GROQ]
                reason = "Long context input routed first to Gemini."
            elif self.fallback_priority_override:
                chain = list(self.fallback_priority_override)
                if preferred in chain:
                    chain = [preferred] + [p for p in chain if p != preferred]
                reason = f"Admin policy routed via {[p.value for p in chain]}."
            else:
                other = ProviderName.GROQ if preferred == ProviderName.GEMINI else ProviderName.GEMINI
                chain = [preferred] if mode == OperatingMode.PRIMARY else [preferred, other]
                reason = f"Task '{task.task_id}' ({task.complexity.value}) routed via {preferred.value}."

        # Filter availability unless in fallback inspection (keep unavailable at end only if none ready)
        available_chain = [p for p in chain if self.providers.is_available(p)]
        if not available_chain:
            # Look for any alternate enabled & configured provider
            for cand in (ProviderName.GEMINI, ProviderName.GROQ):
                if cand not in chain and self.providers.is_available(cand) and not has_multimodal:
                    available_chain.append(cand)
            if not available_chain:
                available_chain = chain  # Gateway will report graceful service unavailability

        return RoutingDecision(
            mode=mode,
            provider_chain=available_chain,
            gemini_model=gemini_model,
            groq_model=groq_model,
            max_tokens=request.max_tokens or task.max_tokens,
            temperature=request.temperature if request.temperature is not None else task.temperature,
            timeout_seconds=request.timeout_seconds or task.timeout_seconds,
            reason=reason,
        )
