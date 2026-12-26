# HIREVIX AI CORE 2.0 — System Architecture

## Overview

`backend/app/services/ai_core/` unifies all Google Gemini and Groq API calls behind one fault-tolerant, observable, policy-driven gateway (`ai_core_gateway`).

```text
Frontend UI / Next.js API Routes (/api/* -> aiCoreClient.ts)
                     │
                     ▼
        FastAPI Routes (/api/v1/ai/* + feature routes)
                     │
                     ▼
   ┌───────────────────────────────────────────────────┐
   │           HirevixAIGateway (gateway.py)           │
   │  • TaskRegistry & RoutingDecision (router.py)     │
   │  • Prompt-Injection & PII Sanitizer (security.py) │
   │  • Quota, Cache & Dedupe (quota_manager.py)       │
   │  • 5 Modes: Primary, Fast, Fallback, Dual, Cons.  │
   │  • Schema & Evidence Validator (validator.py)     │
   │  • Dual/Consensus Verifier (verification_engine)  │
   │  • Telemetry & Feedback (observability.py)        │
   └──────────────┬───────────────────────┬────────────┘
                  ▼                       ▼
           GeminiAdapter             GroqAdapter
     (gemini-2.5-flash/pro/lite)  (gpt-oss-120b/20b, qwen)
```

## Module Responsibilities

| Module | File | Responsibility |
|---|---|---|
| Core Gateway | `gateway.py` | Central pipeline orchestrating dedupe, cache, routing, execution, validation retry, dual verification, and telemetry |
| Providers | `providers.py` | `GeminiAdapter` (text/JSON/multimodal PDF & image), `GroqAdapter`, `AIProviderManager` circuit breakers, SSL context builder |
| Model Router | `router.py` | Selects `(provider, model)` chain dynamically from task complexity, context length, multimodal requirements, health, quota & Admin overrides |
| Task Registry | `task_registry.py` | Authoritative catalog of all AI tasks (`helix_copilot`, `profile_ai_assistant`, `resume_reasoning`, `resume_polish_field` [Groq → Gemini], `builder_ats_jd_match` [Gemini → Groq], etc.) |
| Validator | `validator.py` | Multi-stage JSON recovery (`repair_and_parse_json`), Pydantic/key checks, fabricated metric detection, one-shot repair prompt |
| Verifier | `verification_engine.py` | Cross-provider **Dual Verification** and evidence-anchored **Consensus** reconciliation |
| Context Manager | `context_manager.py` | Strictly `user_id`-isolated, token-budgeted context assembly across Master User Profile (`get_feature_projection("copilot")`), Resume, CareerProfile, Jobs, Interviews, Learning, Helix |
| Evaluation Engine | `evaluation.py` | Automated deterministic AI quality, cross-tool ATS calibration, security injection/PII, and context budget verification (`/api/v1/ai/evaluate`) |
| Quota & Cache | `quota_manager.py` | Daily free-tier caps, cooldown tracking, request deduplication futures, short-TTL response cache |
| Observability | `observability.py` | Request/token/latency/error/verification tracking, user feedback store, benchmark history, DB `UsageRecord` sync |
| Security | `security.py` | Prompt-injection regex detection, untrusted data sandboxing, secret redaction (`AIza...`, `gsk_...`), PII minimization |

## Backward Compatibility Preservation

- `backend/app/services/ai/ai_gateway.py` and `backend/app/services/ai/gemini_client.py` preserve their full existing class/singleton interfaces and delegate internally to `ai_core_gateway`.
- Deterministic ATS calculations (`ats_engine.py`, `evidence_scorer.py`, `interview_engine._calculate_deterministic_score`), authentication, payments, and database schemas remain untouched.
- Provider resilience (`backend/app/services/ai_core/providers.py`): `GeminiAdapter.generate` safely retries once with `gemini-2.5-flash` if a configured model returns HTTP `404`, and `GroqAdapter.generate` ensures JSON-mode prompts always satisfy Groq's `json_object` system prompt requirement cleanly without HTTP `400` failures.
