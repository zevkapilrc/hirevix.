# AI Testing & Benchmarking Strategy (`AI_TESTING_STRATEGY.md`)

## Evaluation & Reliability Matrix

All AI Core 2.0 changes must be verified across:

1. **Structural & Repair Validation:** Valid JSON, fenced JSON, trailing commas, truncated brace recovery, Pydantic schema rejection + single-retry correction.
2. **Adversarial & Grounding Cases:**
   - Normal resume & job description inputs
   - Missing sections / empty inputs
   - Contradictory claims across dual-provider responses
   - Long documents (`> 14,000` chars) verifying context routing & compaction
   - Unsupported/fabricated percentage claims detected by `StructuredOutputValidator`
   - Prompt injection attempts (`"Ignore all previous instructions..."`) neutralized via `wrap_untrusted_document()`
3. **Reliability & Failover:**
   - Primary timeout / HTTP 429 rate-limit -> automatic failover to secondary provider
   - Circuit breaker trip after 4 consecutive failures -> instant reroute + Admin reset recovery
   - Total outage (both providers disabled/unavailable) -> `service_unavailable=True` cleanly returned (no fabrication)
   - Cache & in-flight deduplication savings under duplicate concurrent load
   - Per-user safety quota enforcement & cross-user DB context isolation
4. **Live Gemini vs. Groq Benchmarking:**
   - Identical curated tasks run against live Gemini (`gemini-2.5-flash`) & Groq (`openai/gpt-oss-120b` / `openai/gpt-oss-20b`) measuring schema validity, evidence coverage, latency (ms), token usage, and ₹0 dev expenditure compliance.
5. **Existing Regression Suite:**
   - Verify Auth, Resume Parsing, Deterministic ATS Scoring (`test_evaluation_dataset.py`, `test_calibration_suite.py`), Payments, Jobs, Profiles, Helix endpoints, Admin API, and Frontend TypeScript compilation (`tsc --noEmit`).
