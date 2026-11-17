import requests
import io
import json
import sys

NEXT_BASE = "http://localhost:3000"
FASTAPI_BASE = "http://localhost:8000"

SAMPLE_RESUME_TEXT = """
Sarah Connor
Senior Software Engineer
sarah.connor@example.com | (555) 234-5678 | San Francisco, CA | linkedin.com/in/sarahconnor | github.com/sarahconnor

Summary:
Results-driven software architect with 6 years of experience engineering high-throughput distributed systems in TypeScript, Python, Go, and React.

Experience:
Lead Backend Engineer - Cyberdyne Systems (2021 - Present)
- Architected distributed event pipelines using Kafka and Go, handling 15M transactions daily with 99.99% uptime.
- Reduced API p99 latency from 450ms to 65ms by implementing multi-tier Redis caching and database indexing.
- Supervised team of 8 engineers and introduced automated integration testing, increasing test coverage to 92%.

Full Stack Developer - Skynet Solutions (2018 - 2021)
- Developed customer analytics dashboards using React, Next.js, TypeScript, and GraphQL.
- Built automated microservices using FastAPI and PostgreSQL, containerized with Docker on Kubernetes.
- Optimized frontend asset bundles, decreasing initial page load time by 48%.

Education:
B.S. in Computer Science - Stanford University (2014 - 2018) | GPA: 3.85 / 4.0

Technical Skills:
Languages: TypeScript, JavaScript, Python, Go, SQL, HTML, CSS
Frameworks: React, Next.js, FastAPI, Node.js, Express, TailwindCSS
Databases & Cloud: PostgreSQL, MongoDB, Redis, Docker, Kubernetes, AWS, Kafka, Git, CI/CD
"""

def test_scenario_1_valid_analysis():
    print("\n--- Scenario 1: Valid Resume Upload & Analysis ---")
    url = f"{NEXT_BASE}/api/analyze-resume"
    payload = {
        "resumeText": SAMPLE_RESUME_TEXT,
        "fileName": "sarah_connor_resume.pdf",
        "jobDescription": "Full Stack Senior Engineer with React, Next.js, TypeScript and Python"
    }
    resp = requests.post(url, json=payload, timeout=20)
    assert resp.status_code == 200, f"Expected 200, got {resp.status_code}: {resp.text}"
    data = resp.json()
    assert data.get("success") is True, "Expected success true"
    assert "analysisId" in data and len(data["analysisId"]) > 5, "Missing analysisId"
    assert "overallScore" in data, "Missing overallScore"
    assert "checks28" in data and len(data["checks28"]) > 0, "Missing checks28"
    assert "candidateName" in data, "Missing candidateName"
    print(f"PASS: Analysis succeeded. AnalysisId={data['analysisId']}, OverallScore={data['overallScore']}, Checks={len(data['checks28'])}, Candidate={data.get('candidateName')}")
    return data["analysisId"]

def test_scenario_2_text_parse():
    print("\n--- Scenario 2: Parse Valid Document Stream ---")
    url = f"{NEXT_BASE}/api/resume/parse"
    files = {
        "file": ("sarah_connor.txt", io.BytesIO(SAMPLE_RESUME_TEXT.encode("utf-8")), "text/plain")
    }
    resp = requests.post(url, files=files, timeout=10)
    assert resp.status_code == 200, f"Expected 200, got {resp.status_code}"
    data = resp.json()
    assert data.get("text") and len(data["text"]) > 100, "Extracted text is empty"
    assert data.get("textHash"), "Missing textHash"
    print(f"PASS: Document parsed successfully. Length={data.get('fileLength')} chars, Hash={data.get('textHash')[:12]}")

def test_scenario_3_unsupported_file():
    print("\n--- Scenario 3: Unsupported File Validation ---")
    # In frontend client validation, unsupported extensions (.exe) are rejected.
    # In backend, unsupported file raises UnsupportedFileTypeError
    url = f"{FASTAPI_BASE}/api/v1/resume/upload-and-analyze"
    files = {
        "file": ("malicious.exe", io.BytesIO(b"MZfakebinarycontenthere1234567890"), "application/octet-stream")
    }
    resp = requests.post(url, files=files, timeout=10)
    assert resp.status_code in [400, 422], f"Expected 400/422, got {resp.status_code}: {resp.text}"
    print(f"PASS: Unsupported file rejected with status {resp.status_code}")

def test_scenario_4_empty_file():
    print("\n--- Scenario 4: Empty / Unreadable File ---")
    url = f"{NEXT_BASE}/api/analyze-resume"
    payload = {"resumeText": "    ", "fileName": "empty.pdf"}
    resp = requests.post(url, json=payload, timeout=10)
    assert resp.status_code == 400, f"Expected 400 for empty text, got {resp.status_code}"
    print(f"PASS: Empty file correctly rejected with status 400")

def test_scenario_7_invalid_analysis_id():
    print("\n--- Scenario 7: Missing / Invalid Analysis ID Handling ---")
    url = f"{NEXT_BASE}/api/resume/analysis/nonexistent-invalid-id-xyz-999"
    resp = requests.get(url, timeout=10)
    assert resp.status_code == 404, f"Expected 404 for invalid ID, got {resp.status_code}: {resp.text}"
    print(f"PASS: Invalid analysis ID returned controlled 404 error, not a crash")

def test_scenario_9_unauthorized_access():
    print("\n--- Scenario 9: Unauthorized Report Access Isolation ---")
    # In DB, analysis_a_secret_token_123 belongs to user 1.
    # Accessing without valid auth must return 401.
    url = f"{NEXT_BASE}/api/resume/analysis/analysis_a_secret_token_123"
    resp = requests.get(url, timeout=10)
    assert resp.status_code in [401, 403], f"Expected 401/403, got {resp.status_code}: {resp.text}"
    print(f"PASS: Unauthorized request to protected analysis was denied with status {resp.status_code}")

if __name__ == "__main__":
    print("==================================================")
    print("HIREVIX RESUME UPLOAD -> ANALYSIS VERIFICATION")
    print("==================================================")
    try:
        test_scenario_1_valid_analysis()
        test_scenario_2_text_parse()
        test_scenario_3_unsupported_file()
        test_scenario_4_empty_file()
        test_scenario_7_invalid_analysis_id()
        test_scenario_9_unauthorized_access()
        print("\n==================================================")
        print("ALL SCENARIO TESTS PASSED SUCCESSFULLY!")
        print("==================================================")
    except AssertionError as ae:
        print(f"\nTEST FAILED: {ae}")
        sys.exit(1)
    except Exception as e:
        print(f"\nUNEXPECTED ERROR: {e}")
        sys.exit(1)
