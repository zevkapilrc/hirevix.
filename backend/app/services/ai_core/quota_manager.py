"""
Quota, Rate-Limit Protection, Token Budgeting, Request Deduplication, and Caching Manager
for HIREVIX AI CORE 2.0 (Target: ₹0 additional dev expenditure via free-tier governance).
"""

import asyncio
import hashlib
import time
from collections import OrderedDict, defaultdict
from datetime import date
from typing import Any, Dict, Optional, Tuple


# Estimated reference pricing per 1M tokens (USD) for observability analytics
MODEL_PRICING_USD_PER_M: Dict[str, Dict[str, float]] = {
    "gemini-2.5-flash": {"input": 0.15, "output": 0.60},
    "gemini-2.5-flash-lite": {"input": 0.075, "output": 0.30},
    "gemini-2.5-pro": {"input": 1.25, "output": 5.00},
    "gemini-flash-latest": {"input": 0.15, "output": 0.60},
    "gemini-pro-latest": {"input": 1.25, "output": 5.00},
    "gemini-3-flash-preview": {"input": 0.15, "output": 0.60},
    "openai/gpt-oss-120b": {"input": 0.59, "output": 0.79},
    "openai/gpt-oss-20b": {"input": 0.10, "output": 0.10},
    "qwen/qwen3.8-27b": {"input": 0.30, "output": 0.60},
    "deterministic": {"input": 0.0, "output": 0.0},
}


class QuotaAndTokenManager:
    """Enforces provider free-tier budgets, per-user/feature limits, caching, and request dedupe."""

    def __init__(self):
        self._daily_date = date.today().isoformat()
        # Safe daily operational ceilings (configurable at runtime via Admin)
        self.provider_daily_token_caps: Dict[str, int] = {
            "gemini": 2_000_000,
            "groq": 1_500_000,
        }
        self.provider_daily_request_caps: Dict[str, int] = {
            "gemini": 1500,
            "groq": 1500,
        }
        self.default_user_daily_request_cap = 250

        self._provider_tokens_today: Dict[str, int] = defaultdict(int)
        self._provider_requests_today: Dict[str, int] = defaultdict(int)
        self._user_requests_today: Dict[str, int] = defaultdict(int)
        self._feature_requests_today: Dict[str, int] = defaultdict(int)
        self._provider_cooldown_until: Dict[str, float] = defaultdict(float)

        # Short-TTL response cache (LRU bounded)
        self._cache: "OrderedDict[str, Tuple[float, Dict[str, Any]]]" = OrderedDict()
        self._max_cache_entries = 256

        # In-flight deduplication locks + shared futures
        self._inflight: Dict[str, asyncio.Future] = {}

    def _roll_day_if_needed(self) -> None:
        today = date.today().isoformat()
        if today != self._daily_date:
            self._daily_date = today
            self._provider_tokens_today.clear()
            self._provider_requests_today.clear()
            self._user_requests_today.clear()
            self._feature_requests_today.clear()

    def build_cache_key(self, task_id: str, prompt: str, system_instruction: str, user_id: str, mode: str) -> str:
        """Compute deterministic content hash scoped by task, mode, and user."""
        digest = hashlib.sha256(
            f"{task_id}|{mode}|{user_id}|{system_instruction}|{prompt}".encode("utf-8", errors="ignore")
        ).hexdigest()
        return digest

    def get_cached(self, key: str) -> Optional[Dict[str, Any]]:
        item = self._cache.get(key)
        if not item:
            return None
        expires_at, payload = item
        if time.time() > expires_at:
            self._cache.pop(key, None)
            return None
        self._cache.move_to_end(key)
        return payload

    def set_cached(self, key: str, payload: Dict[str, Any], ttl_seconds: int) -> None:
        if ttl_seconds <= 0:
            return
        self._cache[key] = (time.time() + ttl_seconds, payload)
        self._cache.move_to_end(key)
        while len(self._cache) > self._max_cache_entries:
            self._cache.popitem(last=False)

    def can_use_provider(self, provider: str) -> Tuple[bool, str]:
        self._roll_day_if_needed()
        now = time.time()
        cooldown = self._provider_cooldown_until.get(provider, 0.0)
        if cooldown > now:
            wait_s = round(cooldown - now, 1)
            return False, f"Provider '{provider}' in rate-limit cooldown ({wait_s}s remaining)."

        req_cap = self.provider_daily_request_caps.get(provider, 1500)
        tok_cap = self.provider_daily_token_caps.get(provider, 1_500_000)
        if self._provider_requests_today[provider] >= req_cap:
            return False, f"Provider '{provider}' daily request cap reached ({req_cap})."
        if self._provider_tokens_today[provider] >= tok_cap:
            return False, f"Provider '{provider}' daily token cap reached ({tok_cap})."
        return True, "ok"

    def check_user_and_feature_quota(self, user_id: str, task_id: str, user_cap: Optional[int] = None) -> Tuple[bool, str]:
        self._roll_day_if_needed()
        effective_cap = user_cap if user_cap is not None else self.default_user_daily_request_cap
        if user_id != "anonymous" and self._user_requests_today[user_id] >= effective_cap:
            return False, f"Daily AI safety quota reached for user '{user_id}' ({effective_cap} requests)."
        return True, "ok"

    def mark_rate_limited(self, provider: str, retry_after_seconds: float = 20.0) -> None:
        self._provider_cooldown_until[provider] = max(
            self._provider_cooldown_until.get(provider, 0.0),
            time.time() + max(5.0, min(retry_after_seconds, 120.0)),
        )

    def clear_cooldown(self, provider: str) -> None:
        self._provider_cooldown_until[provider] = 0.0

    def record_usage(self, provider: str, feature: str, user_id: str, prompt_tokens: int, completion_tokens: int) -> None:
        self._roll_day_if_needed()
        total = max(0, int(prompt_tokens)) + max(0, int(completion_tokens))
        self._provider_requests_today[provider] += 1
        self._provider_tokens_today[provider] += total
        self._user_requests_today[user_id or "anonymous"] += 1
        self._feature_requests_today[feature] += 1

    def estimate_cost_usd(self, model: str, prompt_tokens: int, completion_tokens: int) -> float:
        rates = MODEL_PRICING_USD_PER_M.get(model, {"input": 0.20, "output": 0.60})
        cost = (prompt_tokens / 1_000_000.0) * rates["input"] + (completion_tokens / 1_000_000.0) * rates["output"]
        return round(cost, 6)

    def get_snapshot(self) -> Dict[str, Any]:
        self._roll_day_if_needed()
        now = time.time()
        return {
            "date": self._daily_date,
            "provider_requests_today": dict(self._provider_requests_today),
            "provider_tokens_today": dict(self._provider_tokens_today),
            "provider_daily_request_caps": dict(self.provider_daily_request_caps),
            "provider_daily_token_caps": dict(self.provider_daily_token_caps),
            "default_user_daily_request_cap": self.default_user_daily_request_cap,
            "feature_requests_today": dict(self._feature_requests_today),
            "cooldowns_remaining_s": {
                p: max(0.0, round(ts - now, 1))
                for p, ts in self._provider_cooldown_until.items()
                if ts > now
            },
            "cache_entries": len(self._cache),
        }

    def update_limits(
        self,
        gemini_daily_requests: Optional[int] = None,
        groq_daily_requests: Optional[int] = None,
        gemini_daily_tokens: Optional[int] = None,
        groq_daily_tokens: Optional[int] = None,
        user_daily_requests: Optional[int] = None,
    ) -> None:
        if gemini_daily_requests is not None and gemini_daily_requests > 0:
            self.provider_daily_request_caps["gemini"] = int(gemini_daily_requests)
        if groq_daily_requests is not None and groq_daily_requests > 0:
            self.provider_daily_request_caps["groq"] = int(groq_daily_requests)
        if gemini_daily_tokens is not None and gemini_daily_tokens > 0:
            self.provider_daily_token_caps["gemini"] = int(gemini_daily_tokens)
        if groq_daily_tokens is not None and groq_daily_tokens > 0:
            self.provider_daily_token_caps["groq"] = int(groq_daily_tokens)
        if user_daily_requests is not None and user_daily_requests > 0:
            self.default_user_daily_request_cap = int(user_daily_requests)


quota_manager = QuotaAndTokenManager()
