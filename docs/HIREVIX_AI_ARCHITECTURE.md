# HIREVIX — Enterprise AI System Architecture (`HIREVIX_AI_ARCHITECTURE.md`)

## 1. Centralized AI Orchestration Topology

All Hirevix AI capabilities route strictly through `backend/app/services/ai_core/gateway.py` (`ai_core_gateway`) and authorized server-side proxies (`frontend/src/lib/ai/aiCoreClient.ts` -> `/api/v1/ai/execute`, `/api/v1/ai/ocr`). Direct provider calls from Next.js API routes, client components, or unmanaged SDK wrappers are prohibited.

```text
Authenticated User & Master Profile (UserMasterProfile / UserSkill / UserExperience)
  │
  ▼
Context Manager (`backend/app/services/ai_core/context_manager.py`)
  │  • Strict user_id isolation + get_feature_projection(db, user, scope)
  │  • PII minimization (`minimize_context_pii`) + Token budgeting (`compact_to_budget`)
  ▼
Hirevix AI Core Gateway (`backend/app/services/ai_core/gateway.py`)
  │  • TaskRegistry (`task_registry.py`) & PromptRegistry (`prompt_registry.py`)
  │  • IntelligentRouter (`router.py`) -> Gemini 2.5 (Flash/Pro/Lite) x Groq (gpt-oss-120b/20b, qwen3.8-27b)
  │  • Security Defense (`security.py`) -> Prompt injection scanning, document fencing, key redaction
  │  • Structured Validator (`validator.py`) & Dual Verification (`verification_engine.py`)
  │  • Observability & Evaluation (`observability.py`, `evaluation.py`)
  ▼
Domain Intelligence Engines
  ├── Resume Intelligence & Deterministic ATS (`orchestrator.py`, `resume_parser.py`, `ats_engine.py`, `job_match_engine.py`)
  ├── Helix AI Copilot (`helix_orchestrator.py`, `/api/v1/chatbot/*`)
  ├── Career Digital Twin & Missions (`career_intelligence_service.py`)
  ├── Personalized Job Intelligence (`personalized_job_matcher.py`, `job_explainer.py`)
  ├── Interview Arena & Rubric Evaluator (`interview/session_manager.py`, `interview/follow_up_engine.py`)
  └── Learning Intelligence Assistant (`routes/learning_path.py`, `learning/catalog_service.py`)
```

## 2. Authoritative Entry Points

- **Python Core Gateway:** `ai_core_gateway.execute(AIRequest(...))`
- **Compatibility Facade:** `ai_gateway.generate(...)` & `ai_gateway.get_last_response_meta()` in `backend/app/services/ai/ai_gateway.py`
- **Health & Evaluation Routes:**
  - `GET /api/v1/ai/health` — Live Gemini & Groq model health, circuit breakers, quota snapshot
  - `GET /api/v1/ai/evaluate` — Runs deterministic quality gates across security, grounding, PII minimization, and 18-resume ATS calibration
  - `GET /api/v1/chatbot/health` — Helix Copilot & provider availability check
