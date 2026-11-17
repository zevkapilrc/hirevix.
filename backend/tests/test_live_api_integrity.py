"""
Hirevix API Integrity & Zero-Leakage End-to-End Test Suite.
Uses FastAPI TestClient to test:
1. POST /api/v1/resume/analyze
2. GET /api/v1/resume/analysis/{id}
3. Differentiation between multiple distinct resumes
4. 404 behavior on non-existent IDs (Zero silent fallback)
"""

import sys
import os
import json
from fastapi.testclient import TestClient

sys.path.insert(0, os.path.abspath(os.path.join(os.path.dirname(__file__), "..")))

from app.main import create_app
from app.database import init_db

init_db()
app = create_app()
client = TestClient(app)

VIKRAM_DEVOPS_RESUME = """VIKRAM MALHOTRA
Senior Cloud & DevOps Architect
Email: vikram.malhotra@cloudops.dev | Phone: +91 98765 43210
Bengaluru, India | LinkedIn: linkedin.com/in/vikram-devops | GitHub: github.com/vikram-ops

PROFESSIONAL SUMMARY
Results-driven DevOps Architect with 7+ years of experience designing high-availability multi-cloud infrastructure on AWS and GCP. Specialized in Kubernetes cluster management, Terraform Infrastructure-as-Code, and zero-downtime CI/CD deployment pipelines.

WORK EXPERIENCE
Lead Infrastructure Engineer | FinScale Technologies | 2022 - Present
• Engineered multi-region Kubernetes (EKS) clusters handling 28,000 requests/sec with 99.99% uptime.
• Automated infrastructure provisioning using Terraform and Ansible, reducing environment spin-up time from 3 days to 18 minutes.
• Implemented GitOps deployment workflows via ArgoCD and Helm charts across 120 microservices.
• Reduced AWS compute costs by 34% by architecting Karpenter-driven auto-scaling spot instance policies.

DevOps Engineer | CloudGrid Systems | 2019 - 2022
• Designed automated CI/CD pipelines in GitLab CI and Docker for 40+ engineering repositories.
• Configured Prometheus, Grafana, and Datadog observability stacks reducing Mean-Time-To-Resolution (MTTR) by 45%.

EDUCATION
B.Tech in Information Technology | National Institute of Technology Karnataka | 2015 - 2019
CGPA: 8.6 / 10.0

PROJECTS
KubeGuard — Automated Kubernetes Security Compliance Scanner
• Built open-source CLI scanner in Go and Rego validating CIS benchmarks against live cluster manifests.
• Achieved 1,200+ GitHub stars and integration into 15 enterprise deployment pipelines.

TECHNICAL SKILLS
Cloud & Virtualization: AWS (EKS, EC2, S3, IAM, CloudFront), GCP, Docker, Kubernetes, Helm.
IaC & Configuration: Terraform, Terragrunt, Ansible, CloudFormation.
CI/CD & GitOps: ArgoCD, GitLab CI, GitHub Actions, Jenkins.
Observability: Prometheus, Grafana, Datadog, OpenTelemetry, ELK Stack.
Scripting: Python, Go, Bash, Shell.
"""

PRIYA_DATA_RESUME = """PRIYA SUNDARAM
Lead Data Analyst & Business Intelligence Specialist
Email: priya.sundaram@analytics.org | Phone: +91 91234 56789
Chennai, India | LinkedIn: linkedin.com/in/priya-analytics | GitHub: github.com/priyadata

PROFESSIONAL SUMMARY
Senior Data Analyst with 5+ years of experience in SQL warehousing, Tableau dashboards, and predictive churn modeling.

WORK EXPERIENCE
Senior Business Analyst | RetailMetrics Global | 2021 - Present
• Automated weekly ETL pipelines in Python and PostgreSQL processing 15M records, cutting query latency by 50%.
• Built C-suite executive dashboards in Tableau tracking $30M in revenue.

EDUCATION
B.Sc in Statistics | University of Madras | 2016 - 2020

TECHNICAL SKILLS
Languages & DB: SQL, Python, PostgreSQL, Snowflake, BigQuery.
Analytics & BI: Tableau, Power BI, Excel, Pandas, NumPy, ETL.
"""


def test_analyze_and_retrieve_devops_resume():
    print("\n--- 1. Testing POST /api/v1/resume/analyze with Vikram Malhotra (DevOps) ---")
    files = {
        "file": ("Vikram_Malhotra_DevOps.txt", VIKRAM_DEVOPS_RESUME.encode("utf-8"), "text/plain"),
    }
    data = {
        "job_description": "Senior DevOps Engineer with Kubernetes, Terraform, AWS, and Prometheus expertise.",
    }

    res = client.post("/api/v1/resume/analyze", files=files, data=data)
    assert res.status_code == 200, f"Expected 200, got {res.status_code}: {res.text}"

    resp_json = res.json()
    assert resp_json.get("success") is True, "API reported failure"
    analysis_data = resp_json.get("data", {})

    analysis_id = resp_json.get("analysisId") or analysis_data.get("analysisId")
    assert analysis_id, "No analysisId returned"

    # Verify candidate extraction
    candidate_name = analysis_data.get("candidateName") or analysis_data.get("candidate", {}).get("name")
    print(f"Extracted candidate name: '{candidate_name}'")
    assert "Vikram" in candidate_name, f"Expected Vikram, got {candidate_name}"
    assert "Arjun" not in candidate_name, "LEAK: Found Arjun Sharma in Vikram's report!"

    # Verify role
    target_role = analysis_data.get("targetRole") or analysis_data.get("candidate", {}).get("targetRole")
    print(f"Extracted target role: '{target_role}'")
    assert "DevOps" in str(target_role) or "Cloud" in str(target_role), f"Expected DevOps role, got {target_role}"

    # Verify 28 checks presence
    checks = analysis_data.get("checks28") or analysis_data.get("checks", [])
    print(f"Number of deterministic checks: {len(checks)}")
    assert len(checks) >= 25, f"Expected at least 25 checks, got {len(checks)}"

    # Verify extracted skills
    skills = analysis_data.get("extractedSkills") or []
    print(f"Sample extracted skills: {skills[:8]}")
    assert any("Kubernetes" in s or "Docker" in s or "Terraform" in s or "AWS" in s for s in skills), "DevOps skills not detected"

    # Verify score is non-zero and within valid range
    ats_score = analysis_data.get("atsScore") or analysis_data.get("overallScore")
    print(f"Evaluated ATS score: {ats_score}")
    assert 40 <= ats_score <= 100, f"Unreasonable score: {ats_score}"

    print("--- 2. Testing GET /api/v1/resume/analysis/{analysisId} ---")
    get_res = client.get(f"/api/v1/resume/analysis/{analysis_id}")
    assert get_res.status_code == 200, f"Retrieval failed with status {get_res.status_code}"
    get_json = get_res.json()
    get_data = get_json.get("data", {})

    assert get_data.get("analysisId") == analysis_id, "Retrieved wrong analysis ID"
    assert "Vikram" in (get_data.get("candidateName") or get_data.get("candidate", {}).get("name", "")), "Retrieved wrong candidate"
    assert "Arjun" not in (get_data.get("candidateName") or ""), "LEAK in retrieved report!"
    print("-> PASS: Resume persisted and retrieved accurately with zero leakage.")


def test_differentiation_two_resumes():
    print("\n--- 3. Testing Differentiation: Vikram (DevOps) vs Priya (Data) ---")
    files_devops = {
        "file": ("Vikram_Malhotra.txt", VIKRAM_DEVOPS_RESUME.encode("utf-8"), "text/plain"),
    }
    files_data = {
        "file": ("Priya_Sundaram.txt", PRIYA_DATA_RESUME.encode("utf-8"), "text/plain"),
    }

    res1 = client.post("/api/v1/resume/analyze", files=files_devops)
    res2 = client.post("/api/v1/resume/analyze", files=files_data)

    assert res1.status_code == 200 and res2.status_code == 200

    data1 = res1.json().get("data", {})
    data2 = res2.json().get("data", {})

    id1 = res1.json().get("analysisId")
    id2 = res2.json().get("analysisId")

    name1 = data1.get("candidateName") or data1.get("candidate", {}).get("name")
    name2 = data2.get("candidateName") or data2.get("candidate", {}).get("name")

    print(f"Resume 1: ID={id1}, Name='{name1}'")
    print(f"Resume 2: ID={id2}, Name='{name2}'")

    assert id1 != id2, "Both analyses received the exact same ID!"
    assert name1 != name2, "Both analyses received the exact same candidate name!"
    assert "Vikram" in name1 and "Priya" in name2, "Candidate names swapped or generic"

    skills1 = set(data1.get("extractedSkills") or [])
    skills2 = set(data2.get("extractedSkills") or [])
    print(f"Skills 1 (DevOps): {list(skills1)[:5]}")
    print(f"Skills 2 (Data):   {list(skills2)[:5]}")
    assert skills1 != skills2, "Both candidates received identical skill extractions!"
    print("-> PASS: Two distinct resumes produce completely distinct analyses and IDs.")


def test_non_existent_id_returns_404():
    print("\n--- 4. Testing Non-Existent Analysis ID (Zero Silent Fallback) ---")
    res = client.get("/api/v1/resume/analysis/non_existent_random_id_999999")
    print(f"Status code for non-existent ID: {res.status_code}")
    assert res.status_code == 404, f"Expected 404, got {res.status_code}"
    print("-> PASS: Non-existent ID returns clean 404, never a fake sample report.")


if __name__ == "__main__":
    test_analyze_and_retrieve_devops_resume()
    test_differentiation_two_resumes()
    test_non_existent_id_returns_404()
    print("\n" + "=" * 60)
    print("ALL API INTEGRITY & LEAKAGE TESTS PASSED 100% CLEANLY!")
    print("=" * 60)
