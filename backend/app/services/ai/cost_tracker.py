"""
Hirevix AI Cost & Telemetry Tracker.
Records token usage, latency, provider costs, and error rates per user, organization, and feature.
"""

import time
import os
from typing import Dict, List, Any, Optional
from datetime import datetime, date
from dataclasses import dataclass, field, asdict

# Approximate provider pricing per 1M tokens (USD)
PROVIDER_PRICING = {
    "gemini-2.5-flash": {"input_per_m": 0.15, "output_per_m": 0.60},
    "gemini-2.5-pro": {"input_per_m": 1.25, "output_per_m": 5.00},
    "gemini-2.5-flash-lite": {"input_per_m": 0.075, "output_per_m": 0.30},
    "openai/gpt-oss-120b": {"input_per_m": 0.59, "output_per_m": 0.79},
    "openai/gpt-oss-20b": {"input_per_m": 0.10, "output_per_m": 0.10},
    "qwen/qwen3.8-27b": {"input_per_m": 0.30, "output_per_m": 0.60},
    "local-deterministic": {"input_per_m": 0.00, "output_per_m": 0.00},
}


@dataclass
class AIRequestRecord:
    timestamp: str
    feature: str
    model: str
    provider: str
    prompt_tokens: int
    completion_tokens: int
    total_tokens: int
    latency_ms: float
    estimated_cost_usd: float
    status: str  # success, fallback, failed
    error_message: Optional[str] = None
    user_id: Optional[str] = "anonymous"
    organization_id: Optional[str] = "default"


class AICostTracker:
    """In-memory and persistent telemetry engine for AI usage & cost control."""

    def __init__(self):
        self.records: List[AIRequestRecord] = []
        self._max_in_memory_records = 5000

    def calculate_cost(self, model: str, prompt_tokens: int, completion_tokens: int) -> float:
        """Calculate estimated cost in USD based on model pricing."""
        rates = PROVIDER_PRICING.get(model, {"input_per_m": 0.20, "output_per_m": 0.60})
        input_cost = (prompt_tokens / 1_000_000.0) * rates["input_per_m"]
        output_cost = (completion_tokens / 1_000_000.0) * rates["output_per_m"]
        return round(input_cost + output_cost, 6)

    def track_request(
        self,
        feature: str,
        model: str,
        provider: str,
        prompt_tokens: int,
        completion_tokens: int,
        latency_ms: float,
        status: str = "success",
        error_message: Optional[str] = None,
        user_id: Optional[str] = "anonymous",
        organization_id: Optional[str] = "default",
    ) -> AIRequestRecord:
        """Log a completed AI generation record."""
        total_tokens = prompt_tokens + completion_tokens
        cost = self.calculate_cost(model, prompt_tokens, completion_tokens)
        record = AIRequestRecord(
            timestamp=datetime.utcnow().isoformat(),
            feature=feature,
            model=model,
            provider=provider,
            prompt_tokens=prompt_tokens,
            completion_tokens=completion_tokens,
            total_tokens=total_tokens,
            latency_ms=round(latency_ms, 2),
            estimated_cost_usd=cost,
            status=status,
            error_message=error_message,
            user_id=user_id or "anonymous",
            organization_id=organization_id or "default",
        )
        self.records.append(record)
        if len(self.records) > self._max_in_memory_records:
            self.records.pop(0)

        # Persist usage telemetry to UsageRecord DB table safely
        try:
            from ...database import SessionLocal
            from ...models.organization import UsageRecord

            uid = int(user_id) if user_id and str(user_id).isdigit() else None
            db = SessionLocal()
            try:
                db.add(
                    UsageRecord(
                        user_id=uid,
                        feature=feature,
                        provider=provider,
                        model=model,
                        tokens_used=total_tokens,
                        cost_usd=cost,
                        latency_ms=round(latency_ms, 2),
                    )
                )
                db.commit()
            finally:
                db.close()
        except Exception:
            pass

        return record

    def get_summary_metrics(self) -> Dict[str, Any]:
        """Aggregate total usage, cost, latency, and success rates."""
        if not self.records:
            return {
                "total_requests": 0,
                "total_tokens": 0,
                "total_cost_usd": 0.0,
                "avg_latency_ms": 0.0,
                "success_rate_percent": 100.0,
                "by_feature": {},
                "by_model": {},
                "recent_records": [],
            }

        total_requests = len(self.records)
        total_tokens = sum(r.total_tokens for r in self.records)
        total_cost = sum(r.estimated_cost_usd for r in self.records)
        avg_latency = sum(r.latency_ms for r in self.records) / total_requests
        successful = sum(1 for r in self.records if r.status == "success")
        success_rate = (successful / total_requests) * 100.0

        by_feature: Dict[str, Dict[str, Any]] = {}
        for r in self.records:
            if r.feature not in by_feature:
                by_feature[r.feature] = {"requests": 0, "tokens": 0, "cost": 0.0}
            by_feature[r.feature]["requests"] += 1
            by_feature[r.feature]["tokens"] += r.total_tokens
            by_feature[r.feature]["cost"] = round(by_feature[r.feature]["cost"] + r.estimated_cost_usd, 5)

        by_model: Dict[str, Dict[str, Any]] = {}
        for r in self.records:
            if r.model not in by_model:
                by_model[r.model] = {"requests": 0, "tokens": 0, "cost": 0.0}
            by_model[r.model]["requests"] += 1
            by_model[r.model]["tokens"] += r.total_tokens
            by_model[r.model]["cost"] = round(by_model[r.model]["cost"] + r.estimated_cost_usd, 5)

        return {
            "total_requests": total_requests,
            "total_tokens": total_tokens,
            "total_cost_usd": round(total_cost, 4),
            "avg_latency_ms": round(avg_latency, 1),
            "success_rate_percent": round(success_rate, 1),
            "by_feature": by_feature,
            "by_model": by_model,
            "recent_records": [asdict(r) for r in reversed(self.records[-15:])],
        }


# Global singleton instance
cost_tracker = AICostTracker()
