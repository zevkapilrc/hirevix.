# AI Quality Standards (`AI_QUALITY_STANDARDS.md`)

## Core Truthfulness & Grounding Guarantees

1. **Zero Fabrication Mandate:** AI outputs must never invent work history, certifications, degrees, employers, job postings, or percentage metrics absent from candidate evidence.
2. **Deterministic Validation (`validator.py`):**
   - Multi-stage JSON repair strips fences, isolates outermost JSON blocks, fixes trailing commas, and repairs truncated braces cleanly.
   - Required top-level keys (`expected_keys`) and optional Pydantic models (`schema_model`) are verified automatically.
   - One-shot controlled repair retry runs automatically if validation fails.
   - Numeric/percentage claims absent from `source_evidence_text` are scanned and flagged (`NUMERIC_EVIDENCE_UNVERIFIED`); when `require_evidence_grounding=True`, any unverified fabricated metric marks `evidence_grounded=False`.
3. **Deterministic ATS Score Protection:**
   - Resume ATS scoring (`ats_engine.py`, `evidence_scorer.py`) and Interview Rubric weighting (`interview_engine._calculate_deterministic_score`) execute strictly in deterministic Python code. LLMs explain, classify, and summarize only.
4. **Dual Verification & Consensus (`verification_engine.py`):**
   - **Dual Verification:** Opposite provider cross-audits generated claims against source text for unsupported claims, contradictions, and missing facts.
   - **Consensus:** Compares independent Gemini and Groq responses; disagreements resolve using source-evidence token overlap rather than majority assumption.
5. **Graceful Degradation:**
   - If both Gemini and Groq fail or exceed quota, AI Core returns `service_unavailable=True` cleanly instead of hallucinating responses. Feature endpoints use explicit labeled deterministic rule-based scaffolds where safe.
