"""
Centralized Hirevix AI Gateway (HIREVIX AI CORE 2.0).
Coordinates ALL AI execution across the entire platform:
  - Intelligent routing (Gemini & Groq)
  - 5 operating modes (Primary, Fast, Fallback, Dual Verification, Consensus)
  - Prompt injection defense & untrusted document isolation
  - Quota protection, caching & in-flight deduplication
  - Multi-stage malformed JSON repair & controlled validation retry
  - Observability & cost accounting
  - Graceful SERVICE_UNAVAILABLE handling when all providers fail
"""

import asyncio
import time
import uuid
from typing import Any, Dict, List, Optional, Tuple

from .context_manager import context_manager
from .observability import AITraceEvent, ai_monitoring
from .providers import AIProviderManager, provider_manager
from .quota_manager import quota_manager
from .router import IntelligentModelRouter, RoutingDecision
from .security import sanitize_user_text, wrap_untrusted_document
from .task_registry import task_registry
from .types import (
    AIRequest,
    AIResponse,
    OperatingMode,
    ProviderCallResult,
    ProviderName,
    TaskDefinition,
    ValidationReport,
    VerificationReport,
)
from .validator import output_validator
from .verification_engine import DualVerificationEngine


class HirevixAIGateway:
    """Single authoritative AI gateway for all Hirevix features."""

    def __init__(self, pm: Optional[AIProviderManager] = None):
        self.providers = pm or provider_manager
        self.router = IntelligentModelRouter(self.providers)
        self.verifier = DualVerificationEngine(self.providers.gemini, self.providers.groq)
        self.tasks = task_registry
        self.quota = quota_manager
        self.observability = ai_monitoring
        self.context = context_manager

    async def execute(self, request: AIRequest) -> AIResponse:
        """
        Execute an AIRequest through the centralized Hirevix AI Core 2.0 pipeline.
        """
        start_time = time.time()
        trace_id = f"ai_{uuid.uuid4().hex[:12]}"
        task: TaskDefinition = self.tasks.get(request.task_id)
        user_id = str(request.user_id or "anonymous")

        # 1. Input Sanitization & Prompt Preparation
        safe_prompt = sanitize_user_text(request.prompt)
        sys_instruction = request.system_instruction or task.system_instruction
        expect_json = request.expect_json if request.expect_json is not None else task.expect_json
        expected_keys = request.expected_keys if request.expected_keys is not None else task.expected_keys
        schema_model = request.schema_model or task.schema_model

        # 2. Per-User & Feature Safety Quota Check
        user_allowed, user_reason = self.quota.check_user_and_feature_quota(
            user_id=user_id, task_id=task.task_id, user_cap=task.user_daily_limit
        )
        if not user_allowed:
            return self._unavailable_response(
                trace_id=trace_id,
                request=request,
                mode=request.mode or task.default_mode,
                reason=user_reason,
                elapsed_ms=(time.time() - start_time) * 1000.0,
            )

        decision: RoutingDecision = self.router.decide(request, task)
        cache_ttl = 0 if (request.bypass_cache or request.multimodal_bytes) else task.cache_ttl_seconds
        cache_key = self.quota.build_cache_key(
            task_id=task.task_id,
            prompt=safe_prompt,
            system_instruction=sys_instruction,
            user_id=user_id,
            mode=decision.mode.value,
        )

        # 3. Short-TTL Response Cache Hit
        if cache_ttl > 0:
            cached_payload = self.quota.get_cached(cache_key)
            if cached_payload is not None:
                elapsed_ms = (time.time() - start_time) * 1000.0
                self.observability.record_event(
                    AITraceEvent(
                        trace_id=trace_id,
                        timestamp=cached_payload["timestamp"],
                        task_id=task.task_id,
                        feature=task.feature,
                        mode_used=decision.mode.value,
                        provider=cached_payload["provider_used"],
                        model=cached_payload["model_used"],
                        status="cached",
                        prompt_tokens=0,
                        completion_tokens=0,
                        total_tokens=0,
                        estimated_cost_usd=0.0,
                        latency_ms=elapsed_ms,
                        validation_passed=True,
                        verification_used=False,
                        verification_passed=None,
                        agreement_score=None,
                        user_id=user_id,
                    )
                )
                return AIResponse(
                    success=True,
                    task_id=task.task_id,
                    mode_used=decision.mode,
                    provider_used=cached_payload["provider_used"],
                    model_used=cached_payload["model_used"],
                    data=cached_payload["data"],
                    raw_text=cached_payload["raw_text"],
                    cached=True,
                    latency_ms=elapsed_ms,
                    validation=ValidationReport(valid=True),
                    trace_id=trace_id,
                )

        # 4. In-Flight Duplicate Request Protection (coalesce identical simultaneous calls)
        inflight_key = cache_key if not request.multimodal_bytes else ""
        if inflight_key and inflight_key in self.quota._inflight:
            try:
                shared_res: AIResponse = await asyncio.shield(self.quota._inflight[inflight_key])
                return AIResponse(
                    **{**shared_res.__dict__, "deduplicated": True, "trace_id": trace_id}
                )
            except Exception:
                pass

        loop = asyncio.get_running_loop()
        shared_future: Optional[asyncio.Future] = None
        if inflight_key:
            shared_future = loop.create_future()
            self.quota._inflight[inflight_key] = shared_future

        try:
            if decision.mode == OperatingMode.CONSENSUS and not request.multimodal_bytes:
                response = await self._execute_consensus(
                    trace_id=trace_id,
                    request=request,
                    task=task,
                    decision=decision,
                    prompt=safe_prompt,
                    system_instruction=sys_instruction,
                    expect_json=expect_json,
                    expected_keys=expected_keys,
                    schema_model=schema_model,
                    start_time=start_time,
                )
            else:
                response = await self._execute_sequential_or_dual(
                    trace_id=trace_id,
                    request=request,
                    task=task,
                    decision=decision,
                    prompt=safe_prompt,
                    system_instruction=sys_instruction,
                    expect_json=expect_json,
                    expected_keys=expected_keys,
                    schema_model=schema_model,
                    start_time=start_time,
                )

            if response.success and cache_ttl > 0:
                self.quota.set_cached(
                    cache_key,
                    {
                        "data": response.data,
                        "raw_text": response.raw_text,
                        "provider_used": response.provider_used,
                        "model_used": response.model_used,
                        "timestamp": response.timestamp,
                    },
                    ttl_seconds=cache_ttl,
                )

            if shared_future and not shared_future.done():
                shared_future.set_result(response)
            return response
        except Exception as exc:
            err_resp = self._unavailable_response(
                trace_id=trace_id,
                request=request,
                mode=decision.mode,
                reason=f"Unhandled gateway exception: {str(exc)[:180]}",
                elapsed_ms=(time.time() - start_time) * 1000.0,
            )
            if shared_future and not shared_future.done():
                shared_future.set_result(err_resp)
            return err_resp
        finally:
            if inflight_key:
                self.quota._inflight.pop(inflight_key, None)

    async def _invoke_provider(
        self,
        provider: ProviderName,
        decision: RoutingDecision,
        prompt: str,
        system_instruction: str,
        expect_json: bool,
        request: AIRequest,
    ) -> ProviderCallResult:
        if provider == ProviderName.GEMINI:
            res = await self.providers.gemini.generate(
                prompt=prompt,
                system_instruction=system_instruction,
                model=decision.gemini_model,
                temperature=decision.temperature,
                max_tokens=decision.max_tokens,
                timeout_seconds=decision.timeout_seconds,
                expect_json=expect_json,
                multimodal_bytes=request.multimodal_bytes,
                multimodal_mime=request.multimodal_mime,
            )
        elif provider == ProviderName.GROQ:
            res = await self.providers.groq.generate(
                prompt=prompt,
                system_instruction=system_instruction,
                model=decision.groq_model,
                temperature=decision.temperature,
                max_tokens=decision.max_tokens,
                timeout_seconds=decision.timeout_seconds,
                expect_json=expect_json,
            )
        else:
            res = ProviderCallResult(
                provider=provider,
                model="none",
                success=False,
                error_type="disabled",
                error_message="Unsupported provider",
            )

        if res.success:
            self.providers.record_success(provider)
            self.quota.record_usage(
                provider=provider.value,
                feature=request.task_id,
                user_id=str(request.user_id or "anonymous"),
                prompt_tokens=res.prompt_tokens,
                completion_tokens=res.completion_tokens,
            )
        elif res.error_type in ("network", "timeout", "rate_limit"):
            self.providers.record_failure(provider)

        return res

    async def _execute_with_validation_and_repair(
        self,
        provider: ProviderName,
        decision: RoutingDecision,
        prompt: str,
        system_instruction: str,
        expect_json: bool,
        expected_keys: Optional[List[str]],
        schema_model: Any,
        task: TaskDefinition,
        request: AIRequest,
    ) -> Tuple[Optional[ProviderCallResult], Any, ValidationReport]:
        res = await self._invoke_provider(
            provider=provider,
            decision=decision,
            prompt=prompt,
            system_instruction=system_instruction,
            expect_json=expect_json,
            request=request,
        )
        if not res.success:
            return res, None, ValidationReport(valid=False, schema_valid=False, errors=[res.error_message or "Provider failed"])

        parsed, vreport = output_validator.validate(
            raw_text=res.raw_text,
            expect_json=expect_json,
            expected_keys=expected_keys,
            schema_model=schema_model,
            source_evidence_text=request.source_evidence_text,
            require_evidence_grounding=task.require_evidence_grounding,
        )
        if vreport.valid:
            res.parsed_json = parsed
            return res, parsed, vreport

        # Controlled single correction retry on validation/JSON failure
        repair_prompt = output_validator.build_repair_prompt(prompt, vreport, res.raw_text)
        retry_res = await self._invoke_provider(
            provider=provider,
            decision=decision,
            prompt=repair_prompt,
            system_instruction=system_instruction,
            expect_json=expect_json,
            request=request,
        )
        if retry_res.success:
            reparsed, retry_report = output_validator.validate(
                raw_text=retry_res.raw_text,
                expect_json=expect_json,
                expected_keys=expected_keys,
                schema_model=schema_model,
                source_evidence_text=request.source_evidence_text,
                require_evidence_grounding=task.require_evidence_grounding,
            )
            retry_res.prompt_tokens += res.prompt_tokens
            retry_res.completion_tokens += res.completion_tokens
            retry_res.latency_ms += res.latency_ms
            retry_res.parsed_json = reparsed
            return retry_res, reparsed, retry_report

        return res, parsed, vreport

    async def _execute_sequential_or_dual(
        self,
        trace_id: str,
        request: AIRequest,
        task: TaskDefinition,
        decision: RoutingDecision,
        prompt: str,
        system_instruction: str,
        expect_json: bool,
        expected_keys: Optional[List[str]],
        schema_model: Any,
        start_time: float,
    ) -> AIResponse:
        user_id = str(request.user_id or "anonymous")
        fallback_used = False
        last_error = "No available AI providers configured or enabled."
        chosen_res: Optional[ProviderCallResult] = None
        chosen_data: Any = None
        chosen_vreport = ValidationReport(valid=False)

        for idx, provider in enumerate(decision.provider_chain):
            if not self.providers.is_available(provider):
                last_error = f"Provider '{provider.value}' is unavailable or circuit-open."
                continue

            res, parsed, vreport = await self._execute_with_validation_and_repair(
                provider=provider,
                decision=decision,
                prompt=prompt,
                system_instruction=system_instruction,
                expect_json=expect_json,
                expected_keys=expected_keys,
                schema_model=schema_model,
                task=task,
                request=request,
            )
            if res and res.success and vreport.valid:
                chosen_res = res
                chosen_data = parsed
                chosen_vreport = vreport
                fallback_used = idx > 0
                break

            last_error = (res.error_message if res else None) or "; ".join(vreport.errors) or "Execution failed"
            if decision.mode == OperatingMode.PRIMARY:
                break

        if not chosen_res or not chosen_res.success or not chosen_vreport.valid:
            return self._unavailable_response(
                trace_id=trace_id,
                request=request,
                mode=decision.mode,
                reason=last_error,
                elapsed_ms=(time.time() - start_time) * 1000.0,
            )

        # Dual Verification Pass when mode == DUAL_VERIFICATION and structured data exists
        verification_report: Optional[VerificationReport] = None
        if decision.mode == OperatingMode.DUAL_VERIFICATION and isinstance(chosen_data, (dict, list)):
            verification_report = await self.verifier.verify_output(
                task_id=task.task_id,
                primary_provider=chosen_res.provider,
                primary_output=chosen_data,
                source_evidence_text=request.source_evidence_text,
                original_prompt=prompt,
            )

        total_tokens = chosen_res.prompt_tokens + chosen_res.completion_tokens
        cost_usd = self.quota.estimate_cost_usd(
            chosen_res.model, chosen_res.prompt_tokens, chosen_res.completion_tokens
        )
        elapsed_ms = (time.time() - start_time) * 1000.0

        self.observability.record_event(
            AITraceEvent(
                trace_id=trace_id,
                timestamp=AIResponse(
                    success=True,
                    task_id=task.task_id,
                    mode_used=decision.mode,
                    provider_used=chosen_res.provider.value,
                    model_used=chosen_res.model,
                    data=None,
                ).timestamp,
                task_id=task.task_id,
                feature=task.feature,
                mode_used=decision.mode.value,
                provider=chosen_res.provider.value,
                model=chosen_res.model,
                status="fallback" if fallback_used else "success",
                prompt_tokens=chosen_res.prompt_tokens,
                completion_tokens=chosen_res.completion_tokens,
                total_tokens=total_tokens,
                estimated_cost_usd=cost_usd,
                latency_ms=elapsed_ms,
                validation_passed=chosen_vreport.valid,
                verification_used=verification_report is not None,
                verification_passed=verification_report.verified if verification_report else None,
                agreement_score=verification_report.agreement_score if verification_report else None,
                user_id=user_id,
            )
        )

        return AIResponse(
            success=True,
            task_id=task.task_id,
            mode_used=decision.mode,
            provider_used=chosen_res.provider.value,
            model_used=chosen_res.model,
            data=chosen_data,
            raw_text=chosen_res.raw_text,
            fallback_triggered=fallback_used,
            prompt_tokens=chosen_res.prompt_tokens,
            completion_tokens=chosen_res.completion_tokens,
            total_tokens=total_tokens,
            estimated_cost_usd=cost_usd,
            latency_ms=elapsed_ms,
            validation=chosen_vreport,
            verification=verification_report,
            trace_id=trace_id,
        )

    async def _execute_consensus(
        self,
        trace_id: str,
        request: AIRequest,
        task: TaskDefinition,
        decision: RoutingDecision,
        prompt: str,
        system_instruction: str,
        expect_json: bool,
        expected_keys: Optional[List[str]],
        schema_model: Any,
        start_time: float,
    ) -> AIResponse:
        user_id = str(request.user_id or "anonymous")
        gemini_available = self.providers.is_available(ProviderName.GEMINI)
        groq_available = self.providers.is_available(ProviderName.GROQ)

        if not gemini_available and not groq_available:
            return self._unavailable_response(
                trace_id=trace_id,
                request=request,
                mode=OperatingMode.CONSENSUS,
                reason="Both Gemini and Groq are unavailable for consensus mode.",
                elapsed_ms=(time.time() - start_time) * 1000.0,
            )

        async def _noop():
            return None, None, ValidationReport(valid=False, errors=["Provider skipped"])

        g_task = (
            self._execute_with_validation_and_repair(
                ProviderName.GEMINI, decision, prompt, system_instruction, expect_json, expected_keys, schema_model, task, request
            )
            if gemini_available
            else _noop()
        )
        q_task = (
            self._execute_with_validation_and_repair(
                ProviderName.GROQ, decision, prompt, system_instruction, expect_json, expected_keys, schema_model, task, request
            )
            if groq_available
            else _noop()
        )

        (g_res, g_parsed, g_val), (q_res, q_parsed, q_val) = await asyncio.gather(g_task, q_task)
        g_valid_data = g_parsed if (g_res and g_res.success and g_val.valid) else None
        q_valid_data = q_parsed if (q_res and q_res.success and q_val.valid) else None

        merged_data, ver_report = await self.verifier.reconcile_consensus(
            task_id=task.task_id,
            gemini_result=g_res,
            groq_result=q_res,
            gemini_parsed=g_valid_data,
            groq_parsed=q_valid_data,
            source_evidence_text=request.source_evidence_text,
        )

        if merged_data is None:
            return self._unavailable_response(
                trace_id=trace_id,
                request=request,
                mode=OperatingMode.CONSENSUS,
                reason="Consensus failed: neither Gemini nor Groq produced valid output.",
                elapsed_ms=(time.time() - start_time) * 1000.0,
            )

        p_toks = (g_res.prompt_tokens if g_res else 0) + (q_res.prompt_tokens if q_res else 0)
        c_toks = (g_res.completion_tokens if g_res else 0) + (q_res.completion_tokens if q_res else 0)
        total_toks = p_toks + c_toks
        cost_usd = 0.0
        if g_res:
            cost_usd += self.quota.estimate_cost_usd(g_res.model, g_res.prompt_tokens, g_res.completion_tokens)
        if q_res:
            cost_usd += self.quota.estimate_cost_usd(q_res.model, q_res.prompt_tokens, q_res.completion_tokens)

        providers_label = (
            "gemini+groq"
            if (g_valid_data is not None and q_valid_data is not None)
            else ("gemini" if g_valid_data is not None else "groq")
        )
        models_label = (
            f"{g_res.model if g_res else ''}+{q_res.model if q_res else ''}".strip("+")
        )
        elapsed_ms = (time.time() - start_time) * 1000.0

        self.observability.record_event(
            AITraceEvent(
                trace_id=trace_id,
                timestamp=AIResponse(
                    success=True,
                    task_id=task.task_id,
                    mode_used=OperatingMode.CONSENSUS,
                    provider_used=providers_label,
                    model_used=models_label,
                    data=None,
                ).timestamp,
                task_id=task.task_id,
                feature=task.feature,
                mode_used=OperatingMode.CONSENSUS.value,
                provider=providers_label,
                model=models_label,
                status="fallback" if "+" not in providers_label else "success",
                prompt_tokens=p_toks,
                completion_tokens=c_toks,
                total_tokens=total_toks,
                estimated_cost_usd=round(cost_usd, 6),
                latency_ms=elapsed_ms,
                validation_passed=True,
                verification_used=True,
                verification_passed=ver_report.verified,
                agreement_score=ver_report.agreement_score,
                user_id=user_id,
            )
        )

        return AIResponse(
            success=True,
            task_id=task.task_id,
            mode_used=OperatingMode.CONSENSUS,
            provider_used=providers_label,
            model_used=models_label,
            data=merged_data,
            raw_text="",
            fallback_triggered="+" not in providers_label,
            prompt_tokens=p_toks,
            completion_tokens=c_toks,
            total_tokens=total_toks,
            estimated_cost_usd=round(cost_usd, 6),
            latency_ms=elapsed_ms,
            validation=ValidationReport(valid=True),
            verification=ver_report,
            trace_id=trace_id,
        )

    def _unavailable_response(
        self,
        trace_id: str,
        request: AIRequest,
        mode: OperatingMode,
        reason: str,
        elapsed_ms: float,
    ) -> AIResponse:
        task = self.tasks.get(request.task_id)
        self.observability.record_event(
            AITraceEvent(
                trace_id=trace_id,
                timestamp=AIResponse(
                    success=False,
                    task_id=task.task_id,
                    mode_used=mode,
                    provider_used="none",
                    model_used="unavailable",
                    data=None,
                ).timestamp,
                task_id=task.task_id,
                feature=task.feature,
                mode_used=mode.value,
                provider="none",
                model="unavailable",
                status="unavailable",
                prompt_tokens=0,
                completion_tokens=0,
                total_tokens=0,
                estimated_cost_usd=0.0,
                latency_ms=elapsed_ms,
                validation_passed=False,
                verification_used=False,
                verification_passed=None,
                agreement_score=None,
                user_id=str(request.user_id or "anonymous"),
                error_message=reason[:300],
            )
        )
        return AIResponse(
            success=False,
            task_id=task.task_id,
            mode_used=mode,
            provider_used="none",
            model_used="unavailable",
            data=None,
            service_unavailable=True,
            latency_ms=elapsed_ms,
            validation=ValidationReport(valid=False, errors=[reason]),
            trace_id=trace_id,
            error_message=reason,
        )

    async def generate_legacy(
        self,
        prompt: str,
        system_instruction: str = "",
        feature: str = "general",
        expected_keys: Optional[List[str]] = None,
        user_id: Optional[str] = "anonymous",
        temperature: Optional[float] = None,
        max_tokens: Optional[int] = None,
        timeout: Optional[float] = None,
        expect_json: bool = True,
        mode: Optional[OperatingMode] = None,
        source_evidence_text: Optional[str] = None,
        multimodal_bytes: Optional[bytes] = None,
        multimodal_mime: Optional[str] = None,
        model_override: Optional[str] = None,
    ) -> Any:
        """Clean helper returning parsed data directly (or deterministic payload / None) for callers."""
        res = await self.execute(
            AIRequest(
                task_id=feature,
                prompt=prompt,
                system_instruction=system_instruction,
                mode=mode,
                model_override=model_override,
                expect_json=expect_json,
                expected_keys=expected_keys,
                source_evidence_text=source_evidence_text,
                multimodal_bytes=multimodal_bytes,
                multimodal_mime=multimodal_mime,
                user_id=user_id,
                temperature=temperature,
                max_tokens=max_tokens,
                timeout_seconds=timeout,
            )
        )
        if res.success:
            return res.data
        return None


ai_core_gateway = HirevixAIGateway()
