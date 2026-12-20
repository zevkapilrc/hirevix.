# AI Routing Policies & Operating Modes (`AI_ROUTING_POLICIES.md`)

## Five Operating Modes

1. **`primary` (`OperatingMode.PRIMARY`)**: Executes on the single preferred provider/model for the task (used when multimodal input requires Gemini only).
2. **`fast` (`OperatingMode.FAST`)**: Routes low-latency interactive tasks (`summary_objective_generate`, `bullet_rewrite`, `interview_live_turn`, `interview_hr_session`, `interview_follow_up`, `learning_assistant`, `job_match_explain`) to Groq (`openai/gpt-oss-20b` / `openai/gpt-oss-120b`) with Gemini Flash fallback.
3. **`fallback` (`OperatingMode.FALLBACK`)**: Attempts preferred provider with bounded retry, automatically failing over to secondary provider on timeout, HTTP 429, 5xx, circuit breaker open, or malformed schema exhaustion.
4. **`dual_verification` (`OperatingMode.DUAL_VERIFICATION`)**: Primary provider generates output; secondary provider independently audits claims against source evidence (`verification_engine.verify_output`). Used on `resume_extraction_multimodal`, `resume_reasoning`, `ats_interpretation`, `job_tailoring`.
5. **`consensus` (`OperatingMode.CONSENSUS`)**: Runs Gemini and Groq concurrently for high-stakes judgment (`interview_evaluation`, or opt-in on critical ATS interpretation). Reconciles field differences against source evidence — mutual agreement is never treated as proof without source grounding.

## Dynamic Routing Inputs (`router.py`)

- Task complexity (`simple`, `medium`, `complex`, `critical`)
- Presence of `multimodal_bytes` -> forces Gemini native PDF/Image pipeline
- Long context (`len(prompt) > 14,000` chars) -> routes primary to Gemini
- Circuit breaker state (`failures >= 4` -> open for 60s cooldown) & `quota_manager` rate-limit cooldowns
- Runtime Admin overrides configurable via `POST /api/v1/admin/ai/routing`
