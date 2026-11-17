import urllib.request
import urllib.error
import json
import uuid
import sys
import os

SAMPLE_RESUME_A = """
ALEX WRIGHT
Email: alex.wright@distributed.io | Phone: +1 415 555 0192 | GitHub: github.com/alexwright

SUMMARY
Staff Systems Software Engineer with 9 years of experience architecting ultra-low-latency distributed infrastructure, Kafka messaging backbones, and Kubernetes clusters in high-scale cloud environments.

EXPERIENCE
Principal Infrastructure Engineer | CloudScale Inc | 2021 - Present
- Designed real-time event streaming pipeline using Go and Apache Kafka, processing 1.8M events/sec at p99 latency < 12ms.
- Spearheaded migration of 140+ microservices to Kubernetes (EKS), reducing annual AWS cloud spend by $420,000.
- Implemented automated canary deployment tooling in Python and ArgoCD, slashing deployment failure rate from 14% to 0.8%.

Senior Systems Engineer | Datastream Networks | 2017 - 2021
- Built distributed caching tier in Redis and Go, accelerating database query latency by 68%.
- Authored internal fault-injection chaos testing suite in Go, uncovering 31 critical network partition bugs prior to launch.

EDUCATION
B.S. in Computer Science | University of Washington | 2013 - 2017

SKILLS
Go, Python, C++, Kubernetes, Docker, Apache Kafka, Redis, PostgreSQL, AWS, Terraform, Distributed Systems, CI/CD
"""

SAMPLE_RESUME_B = """
PRIYA PATEL
Email: priya.patel@mlplatform.ai | Phone: +1 650 555 0188 | LinkedIn: linkedin.com/in/priyapatel-ai

SUMMARY
Senior Machine Learning Engineer specializing in LLM deployment, model quantisation, and high-throughput inference engines.

EXPERIENCE
Senior ML Systems Engineer | TensorFlow Core Labs | 2022 - Present
- Architected distributed LLM serving system using vLLM and Triton Inference Server, handling 850 concurrent QPS at 34ms TTFT.
- Reduced inference memory footprint by 4.2x using FP8 and AWQ quantization kernels.

ML Engineer | VisionWorks AI | 2019 - 2022
- Trained and shipped object detection models deployed across 200,000 edge cameras with PyTorch and ONNX Runtime.

EDUCATION
M.S. in Artificial Intelligence | Stanford University | 2017 - 2019

SKILLS
Python, C++, PyTorch, CUDA, vLLM, TensorRT, Triton, Docker, Ray, Kubernetes, LLMs, NLP
"""

def upload_resume(candidate_text, filename, target_url="http://localhost:8000/api/v1/resume/upload-and-analyze"):
    boundary = "----WebKitFormBoundary" + uuid.uuid4().hex
    crlf = "\r\n"
    parts = [
        f"--{boundary}",
        f'Content-Disposition: form-data; name="file"; filename="{filename}"',
        "Content-Type: text/plain",
        "",
        candidate_text.strip(),
        f"--{boundary}--",
        "",
    ]
    body = crlf.join(parts).encode("utf-8")
    req = urllib.request.Request(
        target_url,
        data=body,
        headers={"Content-Type": f"multipart/form-data; boundary={boundary}"},
    )
    with urllib.request.urlopen(req, timeout=30) as resp:
        return json.loads(resp.read().decode("utf-8"))

def fetch_analysis(analysis_id, base_url="http://localhost:8000/api/v1/resume/analysis"):
    url = f"{base_url}/{analysis_id}"
    req = urllib.request.Request(url)
    with urllib.request.urlopen(req, timeout=15) as resp:
        return resp.status, json.loads(resp.read().decode("utf-8"))

def run_all_tests():
    print("=== STARTING COMPREHENSIVE REPORT PERSISTENCE & RETRIEVAL REGRESSION TESTS ===")

    # Test 1: Upload Candidate A via FastAPI
    print("\n[Test 1] Upload Resume A (Alex Wright) to FastAPI...")
    res_a = upload_resume(SAMPLE_RESUME_A, "alex_wright.txt")
    assert res_a.get("status") == "success" or res_a.get("data") is not None, "Upload A failed"
    data_a = res_a.get("data", {})
    id_a = data_a.get("analysisId")
    assert id_a, "No analysisId returned for Resume A"
    assert id_a.startswith("hirevix_analysis_"), f"Unexpected ID prefix: {id_a}"
    print(f"  -> Generated Canonical ID: {id_a}")
    print(f"  -> Parsed Candidate Name: {data_a.get('candidateName')}")
    assert "Alex" in data_a.get("candidateName", "") or "Alex" in data_a.get("rawText", ""), "Candidate name mismatch"

    # Test 2: Fetch Candidate A from FastAPI DB by canonical ID
    print("\n[Test 2] Retrieve Candidate A from FastAPI DB by canonical ID...")
    status_code, fetched_a = fetch_analysis(id_a, "http://localhost:8000/api/v1/resume/analysis")
    assert status_code == 200, f"Expected 200, got {status_code}"
    fetched_data_a = fetched_a.get("data", {})
    assert fetched_data_a.get("analysisId") == id_a, f"Expected {id_a}, got {fetched_data_a.get('analysisId')}"
    assert "Alex" in (fetched_data_a.get("candidateName") or "") or "Alex" in (fetched_data_a.get("rawText") or ""), "Data does not belong to Alex Wright"
    print(f"  -> Successfully retrieved from SQLite DB! ATS Score: {fetched_data_a.get('atsScore')}")

    # Test 3: Fetch Candidate A without prefix (raw UUID)
    print("\n[Test 3] Retrieve Candidate A by clean ID (without prefix)...")
    clean_id_a = id_a.replace("hirevix_analysis_", "")
    status_code, fetched_a_clean = fetch_analysis(clean_id_a, "http://localhost:8000/api/v1/resume/analysis")
    assert status_code == 200, f"Expected 200, got {status_code}"
    assert fetched_a_clean.get("data", {}).get("analysisId") == id_a
    print("  -> Successfully retrieved using clean ID!")

    # Test 4: Retrieve Candidate A via Next.js Proxy
    print("\n[Test 4] Retrieve Candidate A via Next.js API Proxy (port 3000)...")
    status_code, proxy_res = fetch_analysis(id_a, "http://localhost:3000/api/resume/analysis")
    assert status_code == 200, f"Expected 200 from proxy, got {status_code}"
    assert proxy_res.get("data", {}).get("analysisId") == id_a
    print("  -> Next.js proxy successfully returned Candidate A!")

    # Test 5: Upload Candidate B (Priya Patel) - verify separate ID and no overwriting
    print("\n[Test 5] Upload Resume B (Priya Patel) to test isolation & multi-analysis integrity...")
    res_b = upload_resume(SAMPLE_RESUME_B, "priya_patel.txt")
    data_b = res_b.get("data", {})
    id_b = data_b.get("analysisId")
    assert id_b != id_a, f"IDs should be distinct: A={id_a}, B={id_b}"
    print(f"  -> Generated Distinct Canonical ID B: {id_b}")
    print(f"  -> Parsed Candidate B Name: {data_b.get('candidateName')}")

    # Verify both records coexist independently in DB
    status_code_a, check_a = fetch_analysis(id_a)
    status_code_b, check_b = fetch_analysis(id_b)
    assert status_code_a == 200 and status_code_b == 200
    assert "Alex" in (check_a["data"].get("candidateName") or check_a["data"].get("rawText"))
    assert "Priya" in (check_b["data"].get("candidateName") or check_b["data"].get("rawText"))
    print("  -> Both records verified isolated and correctly persisted in SQLite!")

    # Test 6: Non-existent / genuinely missing report returns 404
    print("\n[Test 6] Verify genuinely missing ID returns 404 (not 500 or fake report)...")
    fake_id = "hirevix_analysis_does_not_exist_99999"
    try:
        fetch_analysis(fake_id, "http://localhost:8000/api/v1/resume/analysis")
        assert False, "Should have raised HTTPError 404"
    except urllib.error.HTTPError as err:
        assert err.code == 404, f"Expected 404, got {err.code}"
        error_body = json.loads(err.read().decode("utf-8"))
        print(f"  -> Verified 404 returned correctly: {error_body}")

    # Test 7: Verify user's original ID from prompt 'hirevix_analysis_437739aed29a'
    print("\n[Test 7] Verify prompt's specific ID 'hirevix_analysis_437739aed29a'...")
    status_code, user_prompt_res = fetch_analysis("hirevix_analysis_437739aed29a")
    assert status_code == 200, f"Expected 200, got {status_code}"
    user_prompt_data = user_prompt_res.get("data", {})
    print(f"  -> Candidate: {user_prompt_data.get('candidateName')}, ATS: {user_prompt_data.get('atsScore')}")
    assert user_prompt_data.get("candidateName") == "Vikram Malhotra"
    print("  -> 'hirevix_analysis_437739aed29a' resolves successfully with real candidate data!")

    print("\n=========================================================================")
    print("ALL 7 REGRESSION & INTEGRATION TESTS PASSED WITH 100% FIDELITY!")
    print("=========================================================================\n")

if __name__ == "__main__":
    run_all_tests()
