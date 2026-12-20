"""
AI Monitoring, Observability, Quality Telemetry, and User Feedback Registry
for HIREVIX AI CORE 2.0.
"""

from collections import defaultdict
from dataclasses import dataclass, asdict
from datetime import datetime
from typing import Any, Dict, List, Optional

from ..ai.cost_tracker import cost_tracker


@dataclass
class AITraceEvent:
    trace_id: str
    timestamp: str
    task_id: str
    feature: str
    mode_used: str
    provider: str
    model: str
    status: str  # success | fallback | cached | failed | unavailable
    prompt_tokens: int
    completion_tokens: int
    total_tokens: int
    estimated_cost_usd: float
    latency_ms: float
    validation_passed: bool
    verification_used: bool
    verification_passed: Optional[bool]
    agreement_score: Optional[float]
    user_id: str
    error_message: Optional[str] = None


@dataclass
class AIUserFeedback:
    trace_id: str
    task_id: str
    rating: int  # 1 to 5 or -1/1
    comment: str
    user_id: str
    timestamp: str


class AIMonitoringRegistry:
    """Centralized live telemetry, quality metrics, benchmarks, and failure log."""

    def __init__(self, max_events: int = 2000):
        self._max_events = max_events
        self.events: List[AITraceEvent] = []
        self.failures: List[Dict[str, Any]] = []
        self.feedback: List[AIUserFeedback] = []
        self.benchmark_results: List[Dict[str, Any]] = []

    def record_event(self, event: AITraceEvent) -> None:
        self.events.append(event)
        if len(self.events) > self._max_events:
            self.events.pop(0)

        if event.status in ("failed", "unavailable") or not event.validation_passed:
            self.failures.append({
                "id": event.trace_id,
                "timestamp": event.timestamp,
                "task_id": event.task_id,
                "feature": event.feature,
                "provider": event.provider,
                "model": event.model,
                "status": event.status.upper(),
                "error": event.error_message or "Validation or provider error",
                "user_id": event.user_id,
            })
            if len(self.failures) > 200:
                self.failures.pop(0)

        # Keep legacy cost_tracker in sync so UsageRecord DB rows and existing summaries stay accurate
        if not event.status == "cached":
            try:
                cost_tracker.track_request(
                    feature=event.feature,
                    model=event.model,
                    provider=event.provider,
                    prompt_tokens=event.prompt_tokens,
                    completion_tokens=event.completion_tokens,
                    latency_ms=event.latency_ms,
                    status="success" if event.status == "success" else ("fallback" if event.status == "fallback" else "failed"),
                    error_message=event.error_message,
                    user_id=event.user_id,
                )
            except Exception:
                pass

    def record_feedback(self, trace_id: str, task_id: str, rating: int, comment: str = "", user_id: str = "anonymous") -> Dict[str, Any]:
        entry = AIUserFeedback(
            trace_id=trace_id,
            task_id=task_id,
            rating=int(rating),
            comment=(comment or "")[:500],
            user_id=str(user_id or "anonymous"),
            timestamp=datetime.utcnow().isoformat(),
        )
        self.feedback.append(entry)
        if len(self.feedback) > 500:
            self.feedback.pop(0)
        return asdict(entry)

    def record_benchmark(self, benchmark_summary: Dict[str, Any]) -> None:
        self.benchmark_results.append({
            "timestamp": datetime.utcnow().isoformat(),
            **benchmark_summary,
        })
        if len(self.benchmark_results) > 50:
            self.benchmark_results.pop(0)

    def get_dashboard_telemetry(self) -> Dict[str, Any]:
        total = len(self.events)
        if total == 0:
            return {
                "total_requests": 0,
                "provider_breakdown": {},
                "model_breakdown": {},
                "task_breakdown": {},
                "mode_breakdown": {},
                "total_tokens": 0,
                "estimated_cost_usd": 0.0,
                "estimated_cost_inr": 0.0,
                "avg_latency_ms": 0.0,
                "error_rate_pct": 0.0,
                "fallback_count": 0,
                "dual_verification_count": 0,
                "consensus_count": 0,
                "validation_success_rate_pct": 100.0,
                "verification_pass_rate_pct": 100.0,
                "recent_failures": list(reversed(self.failures[-15:])),
                "feedback_summary": {
                    "count": len(self.feedback),
                    "recent": [asdict(f) for f in reversed(self.feedback[-10:])],
                },
                "benchmarks": list(reversed(self.benchmark_results[-5:])),
            }

        by_provider: Dict[str, Dict[str, Any]] = defaultdict(
            lambda: {"requests": 0, "tokens": 0, "errors": 0, "latency_sum": 0.0, "cost_usd": 0.0}
        )
        by_model: Dict[str, Dict[str, Any]] = defaultdict(
            lambda: {"requests": 0, "tokens": 0, "errors": 0, "latency_sum": 0.0, "cost_usd": 0.0}
        )
        by_task: Dict[str, Dict[str, Any]] = defaultdict(
            lambda: {"requests": 0, "tokens": 0, "errors": 0, "latency_sum": 0.0}
        )
        by_mode: Dict[str, int] = defaultdict(int)

        total_tokens = 0
        total_cost = 0.0
        total_latency = 0.0
        error_count = 0
        fallback_count = 0
        dual_count = 0
        consensus_count = 0
        validation_ok = 0
        verification_total = 0
        verification_ok = 0

        for ev in self.events:
            total_tokens += ev.total_tokens
            total_cost += ev.estimated_cost_usd
            total_latency += ev.latency_ms
            by_mode[ev.mode_used] += 1

            is_err = ev.status in ("failed", "unavailable")
            if is_err:
                error_count += 1
            if ev.status == "fallback":
                fallback_count += 1
            if ev.mode_used == "dual_verification":
                dual_count += 1
            if ev.mode_used == "consensus":
                consensus_count += 1
            if ev.validation_passed:
                validation_ok += 1
            if ev.verification_used:
                verification_total += 1
                if ev.verification_passed:
                    verification_ok += 1

            p_bucket = by_provider[ev.provider]
            p_bucket["requests"] += 1
            p_bucket["tokens"] += ev.total_tokens
            p_bucket["cost_usd"] += ev.estimated_cost_usd
            p_bucket["latency_sum"] += ev.latency_ms
            if is_err:
                p_bucket["errors"] += 1

            m_bucket = by_model[ev.model]
            m_bucket["requests"] += 1
            m_bucket["tokens"] += ev.total_tokens
            m_bucket["cost_usd"] += ev.estimated_cost_usd
            m_bucket["latency_sum"] += ev.latency_ms
            if is_err:
                m_bucket["errors"] += 1

            t_bucket = by_task[ev.task_id]
            t_bucket["requests"] += 1
            t_bucket["tokens"] += ev.total_tokens
            t_bucket["latency_sum"] += ev.latency_ms
            if is_err:
                t_bucket["errors"] += 1

        formatted_providers = {
            k: {
                "requests": v["requests"],
                "tokens": v["tokens"],
                "errors": v["errors"],
                "cost_usd": round(v["cost_usd"], 5),
                "avg_latency_ms": round(v["latency_sum"] / max(1, v["requests"]), 1),
                "success_rate_pct": round(((v["requests"] - v["errors"]) / max(1, v["requests"])) * 100.0, 1),
            }
            for k, v in by_provider.items()
        }
        formatted_models = {
            k: {
                "requests": v["requests"],
                "tokens": v["tokens"],
                "errors": v["errors"],
                "cost_usd": round(v["cost_usd"], 5),
                "avg_latency_ms": round(v["latency_sum"] / max(1, v["requests"]), 1),
                "success_rate_pct": round(((v["requests"] - v["errors"]) / max(1, v["requests"])) * 100.0, 1),
            }
            for k, v in by_model.items()
        }
        formatted_tasks = {
            k: {
                "requests": v["requests"],
                "tokens": v["tokens"],
                "errors": v["errors"],
                "avg_latency_ms": round(v["latency_sum"] / max(1, v["requests"]), 1),
                "error_rate_pct": round((v["errors"] / max(1, v["requests"])) * 100.0, 1),
            }
            for k, v in by_task.items()
        }

        return {
            "total_requests": total,
            "provider_breakdown": formatted_providers,
            "model_breakdown": formatted_models,
            "task_breakdown": formatted_tasks,
            "mode_breakdown": dict(by_mode),
            "total_tokens": total_tokens,
            "estimated_cost_usd": round(total_cost, 4),
            "estimated_cost_inr": round(total_cost * 85.0, 2),
            "avg_latency_ms": round(total_latency / total, 1),
            "error_rate_pct": round((error_count / total) * 100.0, 2),
            "fallback_count": fallback_count,
            "dual_verification_count": dual_count,
            "consensus_count": consensus_count,
            "validation_success_rate_pct": round((validation_ok / total) * 100.0, 1),
            "verification_pass_rate_pct": round((verification_ok / verification_total) * 100.0, 1) if verification_total else 100.0,
            "recent_failures": list(reversed(self.failures[-15:])),
            "feedback_summary": {
                "count": len(self.feedback),
                "avg_rating": round(sum(f.rating for f in self.feedback) / len(self.feedback), 2) if self.feedback else None,
                "recent": [asdict(f) for f in reversed(self.feedback[-10:])],
            },
            "benchmarks": list(reversed(self.benchmark_results[-5:])),
        }


ai_monitoring = AIMonitoringRegistry()
