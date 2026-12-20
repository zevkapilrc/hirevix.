"""
HIREVIX AI CORE 2.0 — Live Gemini vs. Groq Micro-Benchmark Script.
Measures live response latency, schema validity, evidence coverage, and token count
across Gemini & Groq on identical Career OS tasks (uses tiny prompts -> ~₹0 dev cost).
"""

import asyncio
import json
import os
import sys
from pathlib import Path

BACKEND_DIR = Path(__file__).resolve().parents[1]
if str(BACKEND_DIR) not in sys.path:
    sys.path.insert(0, str(BACKEND_DIR))

from dotenv import load_dotenv
load_dotenv(BACKEND_DIR / ".env")

from app.services.ai_core import (
    AIRequest,
    OperatingMode,
    ProviderName,
    ai_core_gateway,
)


SAMPLE_RESUME = (
    "Priya Nair | Backend Engineer | Skills: Python, FastAPI, PostgreSQL, Docker, Redis | "
    "Built REST microservices handling 1,200 req/min cleanly."
)
SAMPLE_JD = "Hiring Backend Engineer with FastAPI, PostgreSQL, Docker, and Kubernetes experience."


async def run_benchmarks():
    print("=" * 72)
    print("HIREVIX AI CORE 2.0 — LIVE GEMINI x GROQ BENCHMARK")
    print("=" * 72)
    health = ai_core_gateway.providers.get_health_summary()
    print("Provider Availability:", json.dumps({
        k: {"configured": v["configured"], "model": v["default_model"]}
        for k, v in health.items()
    }))

    prompt = (
        f"Resume: {SAMPLE_RESUME}\n"
        f"Job Description: {SAMPLE_JD}\n\n"
        "Identify matched skills and missing skills strictly from the text. Return ONLY JSON:\n"
        '{"answer": "2 concise sentences", "strengths_for_role": ["..."], "critical_skill_gaps": ["..."]}'
    )

    results = []
    for label, mode, prov in [
        ("Gemini Primary (gemini-2.5-flash)", OperatingMode.PRIMARY, ProviderName.GEMINI),
        ("Groq Fast (openai/gpt-oss-120b)", OperatingMode.PRIMARY, ProviderName.GROQ),
        ("Dual Verification (Gemini + Groq Audit)", OperatingMode.DUAL_VERIFICATION, ProviderName.GEMINI),
        ("Consensus (Gemini + Groq Parallel)", OperatingMode.CONSENSUS, None),
    ]:
        resp = await ai_core_gateway.execute(
            AIRequest(
                task_id="job_match_explain",
                prompt=prompt,
                system_instruction="Strict JSON only. Never invent skills not listed.",
                mode=mode,
                preferred_provider=prov,
                expected_keys=["answer", "strengths_for_role", "critical_skill_gaps"],
                source_evidence_text=f"{SAMPLE_RESUME} {SAMPLE_JD}",
                temperature=0.1,
                max_tokens=512,
                timeout_seconds=25.0,
                bypass_cache=True,
            )
        )
        row = {
            "benchmark": label,
            "success": resp.success,
            "provider_used": resp.provider_used,
            "model_used": resp.model_used,
            "latency_ms": round(resp.latency_ms, 1),
            "tokens": resp.total_tokens,
            "cost_usd": resp.estimated_cost_usd,
            "schema_valid": resp.validation.schema_valid if resp.validation else False,
            "verified": resp.verification.verified if resp.verification else None,
            "agreement_score": resp.verification.agreement_score if resp.verification else None,
            "error": resp.error_message,
        }
        results.append(row)
        print(f"\n[{label}]")
        print(json.dumps(row, indent=2))

    ai_core_gateway.observability.record_benchmark({"runs": results})
    print("\n" + "=" * 72)
    print("Telemetry Snapshot:", json.dumps(ai_core_gateway.observability.get_dashboard_telemetry(), indent=2))


if __name__ == "__main__":
    asyncio.run(run_benchmarks())
