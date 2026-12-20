# AI Integration Guidelines (`AI_INTEGRATION_GUIDELINES.md`)

All existing and future Hirevix AI features MUST follow this checklist:

1. **Register a Task (`backend/app/services/ai_core/task_registry.py`):**
   Add a `TaskDefinition` specifying `task_id`, `feature`, `complexity`, `default_mode`, `preferred_provider`, `gemini_model`, `groq_model`, `expected_keys`, `require_evidence_grounding`, `timeout_seconds`, and `cache_ttl_seconds`.
2. **Sanitize Untrusted Inputs (`security.py`):**
   Wrap user resumes, job descriptions, or uploaded files with `wrap_untrusted_document(text, label="...")`.
3. **Invoke via `ai_core_gateway` (`gateway.py`):**
   - **Backend:** `await ai_core_gateway.execute(AIRequest(task_id="...", prompt=..., source_evidence_text=...))`
   - **Frontend Server Route:** `await callBackendAICore({ task_id: "...", prompt, ... })` via `frontend/src/lib/ai/aiCoreClient.ts`.
4. **Preserve Deterministic Boundaries:**
   Never ask LLMs to compute or overwrite canonical ATS scores or rubric math.
5. **Handle `service_unavailable`:**
   Check `res.success` and `res.service_unavailable`; degrade cleanly without crashing UI or inventing fake claims.
6. **Add Verification Tests:**
   Add adversarial, validation, and fallback tests under `backend/tests/` covering the new `task_id`.
