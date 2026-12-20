# AI Provider Configuration (`AI_PROVIDER_CONFIGURATION.md`)

## Configured Providers & Endpoints

1. **Google Gemini API**
   - Endpoint: `https://generativelanguage.googleapis.com/v1beta/models/{model}:generateContent`
   - Env key: `GEMINI_API_KEY` (backend `.env`)
   - Live Verified Models:
     - `gemini-2.5-flash` (Balanced reasoning, structured JSON, PDF/Image multimodal)
     - `gemini-2.5-pro` (Complex ATS interpretation & deep resume reasoning)
     - `gemini-2.5-flash-lite` (Low-latency simple tasks & lightweight audits)
     - `gemini-flash-latest`, `gemini-3-flash-preview`
   - Normalized Retired IDs: `gemini-1.5-flash`, `gemini-1.5-pro`, `gemini-2.0-flash`, `gemini-3.6-flash`, `gemini-pro` -> mapped automatically to `gemini-2.5-flash`.

2. **Groq LPU Inference API**
   - Endpoint: `https://api.groq.com/openai/v1/chat/completions`
   - Env key: `GROQ_API_KEY` (backend `.env`)
   - Live Verified Models:
     - `openai/gpt-oss-120b` (Fast high-capability generation, fallback, & independent verifier)
     - `openai/gpt-oss-20b` (Ultra-low-latency generation, follow-ups, summaries)
     - `qwen/qwen3.8-27b` (Alternative structured generation)
     - `whisper-large-v3`, `whisper-large-v3-turbo` (Audio transcription)
   - Normalized Retired IDs: `llama-3.3-70b-versatile`, `llama-3.1-8b-instant`, `llama3-70b-8192`, `meta-llama/llama-4-scout-17b-16e-instruct` -> mapped automatically to `openai/gpt-oss-120b`.

## TLS / Windows Compatibility Requirement

All `httpx` requests must instantiate SSL via `build_ssl_context()` (`ssl.create_default_context()`), avoiding Windows Python 3.14 default `verify=True` cert-path `OSError: [Errno 22] Invalid argument`.

## Free-Tier Governance (₹0 Dev Target)

- Default daily caps in `quota_manager.py`:
  - `gemini`: `1,500` req/day, `2,000,000` tokens/day
  - `groq`: `1,500` req/day, `1,500,000` tokens/day
  - Per-user safety cap: `250` req/day
- Caps are configurable at runtime in `/admin/ai` (`POST /api/v1/admin/ai/limits`).
