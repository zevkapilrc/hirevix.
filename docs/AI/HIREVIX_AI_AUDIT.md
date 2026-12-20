# HIREVIX — Complete AI Repository Audit (`HIREVIX_AI_AUDIT.md`)

**Audit Date:** 2026-12-06  
**Scope:** Full-stack audit of AI integrations, model IDs, security boundaries, prompt/schema management, ATS score separation, reliability, cost tracking, Admin controls, and evaluation coverage across `backend/` and `frontend/`.

---

## 1. Executive Summary

Hirevix currently runs a **partially centralized, split AI architecture** where both Google Gemini and Groq APIs are configured and reachable at ₹0 marginal dev expenditure (free-tier API keys), **but multiple backend modules and Next.js API routes bypass the central gateway** and execute unmanaged direct provider HTTP/SDK calls. Several environment and code defaults also reference retired/unavailable model IDs (`gemini-1.5-flash`, `gemini-1.5-pro`, `gemini-3.6-flash`, `llama-3.3-70b-versatile`).

Upgrading to **HIREVIX AI Core 2.0** consolidates **all** Gemini & Groq traffic through one hardened backend infrastructure (`backend/app/services/ai_core/`) while preserving deterministic ATS scoring, API contracts, database schemas, auth, and payment logic.

---

## 2. Live Configured Providers & Verified Available Models

Environment checks confirmed `GEMINI_API_KEY` and `GROQ_API_KEY` are populated in `backend/.env` and `frontend/.env.local`. Live model discovery via official REST APIs returned HTTP `200` for both providers:

### Google Gemini (`generativelanguage.googleapis.com/v1beta/models`)
- **Verified Live `generateContent` Models:**
  - `gemini-2.5-flash` (Primary multimodal / balanced reasoning & OCR)
  - `gemini-2.5-flash-lite` (Low-latency / lightweight extraction)
  - `gemini-2.5-pro` (Complex reasoning / multi-document interpretation)
  - `gemini-flash-latest`, `gemini-flash-lite-latest`, `gemini-pro-latest`
  - `gemini-3-flash-preview`, `gemini-3.1-pro-preview`, `gemini-3.1-flash-lite`
- **Stale / Invalid References Found in Code & `.env`:**
  - `backend/.env`: `GEMINI_MODEL=gemini-1.5-flash` (retired/absent from live model list)
  - `backend/app/services/parser/document_extractor.py`: defaults to `gemini-3.6-flash`
  - `frontend/app/api/analyze-resume/route.ts` & `parse-resume/route.ts` & `resume/parse/route.ts`: default to `gemini-3.6-flash`
  - `backend/app/services/admin/admin_service.py`: hardcodes display telemetry for `"Gemini-1.5-Flash"` and `"Gemini-1.5-Pro"`

### Groq (`api.groq.com/openai/v1/models`)
- **Verified Live Models:**
  - `openai/gpt-oss-120b` (High-capability structured generation & independent verifier)
  - `openai/gpt-oss-20b` (Ultra-low-latency fast inference & lightweight transforms)
  - `qwen/qwen3.8-27b` (Alternative structured reasoning / secondary verifier)
  - `meta-llama/llama-prompt-guard-2-86m`, `meta-llama/llama-prompt-guard-2-22m`, `openai/gpt-oss-safeguard-20b` (Safety / prompt-injection classification)
  - `whisper-large-v3`, `whisper-large-v3-turbo` (Speech-to-text)
- **Stale / Invalid References Found in Code & `.env`:**
  - `backend/.env`: `GROQ_MODEL=llama-3.3-70b-versatile` (absent from live Groq model list)
  - `frontend/src/lib/gemini-service/client.ts`: references `"meta-llama/llama-4-scout-17b-16e-instruct"` for Groq image fallback (absent from live Groq model list)
  - `backend/app/services/admin/admin_service.py`: hardcodes display telemetry for `"Groq-Llama-3.3-70B"`

---

## 3. Complete Inventory of Existing AI Components & Integration Gaps

### 3.1 Backend AI Infrastructure & Services

| Component / File | Current State | Issues & Audit Findings |
|---|---|---|
| `backend/app/services/ai/ai_gateway.py` | Existing gateway (Gemini -> Groq -> Mistral -> HF -> Deterministic) | Only supports single sequential fallback; lacks Fast/Primary/Dual-Verification/Consensus modes, task registry, structured repair retries, request deduplication, quota budgets, and runtime policy overrides. |
| `backend/app/services/ai/gemini_client.py` | Parallel `GeminiClient` singleton | **Bypasses `ai_gateway`**; executes raw `genai` & `httpx` calls with zero telemetry (`cost_tracker`), zero Groq fallback, and zero dual verification. |
| `backend/app/services/ai/cost_tracker.py` | Tracks requests in-memory + `UsageRecord` | Only called by `ai_gateway`, missing all `gemini_client` & Next.js route calls; lacks daily RPM/TPM free-tier guards and quality metrics. |
| `backend/app/services/ai/prompt_registry.py` | Versioned prompt registry (6 templates) | Incomplete: many routes (`cover_letter`, `tailoring`, `linkedin`, `interview_engine`, `job_explainer`, `orchestrator`) embed inline ad-hoc prompts. |
| `backend/app/services/ai/cross_validator.py` & `evidence_verifier.py` | Verifies resume claims, strengths, weaknesses, and bullet rewrites against raw text | Deterministic verification is strong, but not wired universally as a gateway post-processor for all AI outputs and lacks cross-model LLM contradiction checks. |
| `backend/app/services/ai/helix_orchestrator.py` | Central Helix orchestrator | Calls `ai_gateway.generate`; loads user-isolated DB context, classifies intents, validates tool args via Pydantic, and logs to `HelixConversation`/`HelixToolAudit`. Needs integration with unified AI Core ContextManager & Selective Dual Verification. |
| `backend/app/services/orchestrator.py` | Resume pipeline orchestrator | Preserves deterministic ATS engine, **but** calls `gemini_client.generate_parallel`, `gemini_client.generate_json`, `gemini_client.generate_text` alongside `ai_gateway.optimize_bullets`. |
| `backend/app/services/ai/gemini_resume_intelligence.py` | Multimodal PDF/Image/Text resume extraction | Calls `gemini_client.analyze_multimodal_document` & `generate_json` directly without gateway fallback, telemetry, or deduplication. |
| `backend/app/services/parser/document_extractor.py` | Document & Vision OCR extractor | `_gemini_vision_ocr()` calls `generativelanguage.googleapis.com` directly using default `"gemini-3.6-flash"` bypassing `ai_gateway`. |
| `backend/app/services/parser/resume_parser.py` | Resume parser OCR hook | Calls `gemini_client.analyze_image_ocr()` directly. |
| `backend/app/services/gemini_agents/*` | `ats_agent`, `career_agent`, `interview_agent`, `job_agent`, `interpretation_agent`, `recruiter_agent` | All call injected `gemini_client.generate_json` instead of central AI Core (plus `validation_agent`, `optimizer_agent`, `project_agent` return static fixtures). |
| `backend/app/services/interview_engine.py` | Interview evaluation & live turns | Deterministic rubric math is well-separated, **but** LLM semantic concept extraction (`evaluate_answer`, `generate_live_turn`, `adapt_questions`) calls `gemini_client` directly without Groq fallback/routing. |
| `backend/app/services/interview/follow_up_engine.py` | Follow-up question generator | **Runtime bug:** Line 252 calls `ai_gateway.execute(...)` which does not exist on `AIGateway`, causing silent exception fallback. |
| `backend/app/services/jobs/job_explainer.py` | Personalized job match explainer | Calls `gemini_client` directly; `app/routes/jobs.py` also calls `.explain_match(...)` whereas class implements `explain_job_fit(...)`. |
| `backend/app/services/ai_client.py` | Legacy OpenAI `gpt-4o-mini` placeholder | Unused / misaligned with Gemini × Groq stack; should delegate to AI Core. |
| `backend/app/routes/admin.py` & `admin_service.py` | Admin `/api/v1/admin/ai/telemetry` | Returns static mock lists (`Gemini-1.5-Flash`, `Groq-Llama-3.3-70B`); no runtime routing/verification policy controls or live AI Core telemetry. |

### 3.2 Frontend Direct Provider Bypasses (Security & Governance Gap)

The Next.js app currently executes **unmanaged direct calls** to Gemini & Groq from Next.js API routes and server helpers, reading `GEMINI_API_KEY` / `GROQ_API_KEY` from `frontend/.env.local` and bypassing backend routing, token caps, validation, and observability:

1. `frontend/app/api/groq/route.ts` — Direct Groq + Gemini REST calls for Helix fallback
2. `frontend/app/api/ai/generate-summary-objective/route.ts` — Direct Groq + Gemini REST calls
3. `frontend/app/api/analyze-resume/route.ts` — Direct Gemini REST calls (`gemini-3.6-flash` default!)
4. `frontend/app/api/interview/hr-session/route.ts` — Direct Groq REST calls (`openai/gpt-oss-120b`)
5. `frontend/app/api/parse-resume/route.ts` — Direct Gemini REST calls (`gemini-3.6-flash` default!)
6. `frontend/app/api/resume/parse/route.ts` — Direct Gemini Vision OCR (`gemini-3.6-flash` default!)
7. `frontend/app/api/ai/analyze/route.ts` & `frontend/app/api/ai/predict/route.ts` -> call `frontend/src/lib/gemini.ts` (direct Gemini REST)
8. `frontend/src/lib/gemini-service/client.ts` & `frontend/src/utils/aiOrchestrator.ts` — Direct `@google/generative-ai` + Groq REST

---

## 4. Infrastructure & Reliability Risks Identified

1. **Windows SSL Context Bug in `httpx`**: Calling `httpx.get(...)` / `httpx.AsyncClient()` without an explicit `ssl.create_default_context()` raises `OSError: [Errno 22] Invalid argument` in this Python 3.14 Windows environment. All provider adapters must initialize TLS via `_build_ssl_context()`.
2. **Broken & Deprecated Env Defaults**: `.env` specifies `gemini-1.5-flash` and `llama-3.3-70b-versatile`. Central config normalization must map deprecated models to verified live equivalents (`gemini-2.5-flash` / `openai/gpt-oss-120b`).
3. **Zero Cross-Provider Consensus / Verification**: High-stakes tasks (`resume_reasoning`, `interpretation`, `interview_evaluation`, `jd_match`) currently trust a single model output after regex checks; no second-model verification or conflict resolution exists.
4. **Static Mock Telemetry in Admin**: `/admin/ai` displays fabricated token numbers instead of real per-provider/per-task gateway metrics, error rates, latency, fallback counts, and live policy toggles.
5. **Frontend Key Exposure Risk / Split Configuration**: Duplicate API keys maintained in `frontend/.env.local` for Next.js API routes instead of proxying uniformly to the FastAPI AI Core backend.

---

## 5. Permanent AI Core 2.0 Implementation Strategy

1. **Central Package (`backend/app/services/ai_core/`)**:
   - Unified `GeminiAdapter` + `GroqAdapter` managed by `AIProviderManager` with explicit `ssl.create_default_context()`, exponential backoff + jitter, rate-limit cooldowns, and circuit breakers.
   - `TaskRegistry` registering every Hirevix AI task with complexity, schemas, prompts, expected keys, token budgets, grounding requirements, and operating mode.
   - `IntelligentModelRouter` selecting Gemini vs. Groq dynamically by task type, reasoning complexity, multimodal flags, context length, circuit health, quota headroom, and Admin runtime overrides.
   - **Five Operating Modes**: `primary`, `fast`, `fallback`, `dual_verification`, and `consensus`.
   - `StructuredOutputValidator` + `DualVerificationEngine`: multi-stage JSON repair, Pydantic schema validation, deterministic evidence & metric hallucination scanning, one-shot repair retry, and selective cross-provider verification.
   - `QuotaAndTokenManager`: free-tier RPM/TPM/RPD safety limits, per-user & per-feature caps, request deduplication, short-TTL prompt cache, and ₹0 dev expenditure accounting.
   - `ContextManager`: strictly `user_id`-isolated retrieval across Resume, CareerProfile, JobApplications, Interview, and Learning records with token budgeting.
   - `AIMonitoringRegistry`: live metrics per provider, model, task, mode, latency, validation pass rate, verification disagreements, fallbacks, failures, and user feedback.
2. **Preserve Contracts & Deterministic ATS Engine**:
   - Keep `ai_gateway` (`backend/app/services/ai/ai_gateway.py`) and `gemini_client` (`backend/app/services/ai/gemini_client.py`) as backward-compatible facades backed by `ai_core_gateway` so existing service calls, ATS scoring algorithms/weights, auth, payments, and DB schemas remain 100% intact.
3. **Unify Backend & Frontend Callers**:
   - Add `/api/v1/ai/*` endpoints (`backend/app/routes/ai_core.py`) exposing centralized gateway execution, structured career helpers, and health checks.
   - Route all Next.js `/api/*` AI endpoints through the backend `/api/v1/ai/*` Core (with safe deterministic local degradation only if backend is unreachable in isolated offline mode — never unmanaged direct Gemini/Groq calls).
4. **Upgrade Admin AI Control Center**:
   - Wire live AI Core telemetry, quality scores, provider comparisons, and mutable routing/toggle/limit controls into `/api/v1/admin/ai/*` and `frontend/app/admin/ai/page.tsx`.
5. **Governance & Verification**:
   - Create root `AGENTS.md` + complete `docs/AI/*.md` suite.
   - Build automated evaluation, reliability, consensus, security/prompt-injection, and regression suites (including live Gemini vs. Groq benchmarks).
