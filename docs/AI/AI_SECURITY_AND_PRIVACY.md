# AI Security & Privacy Policy (`AI_SECURITY_AND_PRIVACY.md`)

1. **Key Custody:** `GEMINI_API_KEY` and `GROQ_API_KEY` reside strictly in server-side backend environment configuration (`backend/.env`). Browser components never hold keys or contact provider domains directly; Next.js server routes delegate to `/api/v1/ai/*`.
2. **Log & Error Redaction (`security.py`):** `redact_secrets()` strips Google (`AIza...`), Groq (`gsk_...`), generic (`sk-...`), and Bearer tokens from exceptions, traces, and Admin UI failure logs.
3. **Prompt-Injection Defense:**
   - All untrusted user documents and job descriptions pass through `wrap_untrusted_document()`, stripping fake XML/system tags and adding explicit literal-data boundaries.
   - `detect_prompt_injection()` flags override attempts cleanly.
4. **Strict User & Tenant Isolation (`context_manager.py`):**
   - `ContextManager.build_user_context()` scopes all DB queries strictly by authenticated `User.id` (`filter(Model.user_id == uid)`). Anonymous sessions never access authenticated records.
5. **PII Minimization:** `minimize_context_pii()` removes credentials, tokens, and sensitive payment/ID fields before constructing external prompts.
6. **Admin RBAC Protection:** `/api/v1/admin/ai/*` endpoints require `ai.usage.read` or `ai.routing.manage` permissions and append immutable `AdminAuditLog` records. Complete API keys are never exposed.
