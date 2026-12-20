"""
Hirevix Free Resume Intelligence Engine — Synthetic Accuracy Benchmark Suite.

Generates 10 legally clean, synthetic test resumes dynamically (PDF single-col, PDF two-col,
DOCX structured + tables, scanned PNG, scanned PDF via RapidOCR, overlapping employment +
internship/project separation, skill alias + disambiguation cases) plus corrupt/spoofed upload checks.
Outputs actual measured Precision, Recall, F1, Experience Months Accuracy, Section Accuracy,
OCR Text Fidelity, Processing Latency (ms), Peak Memory (MB), and Rejection Accuracy.
"""

from __future__ import annotations

import io
import os
import sys
import time
import tracemalloc
from typing import Any, Dict, List, Set

import fitz
from docx import Document
from PIL import Image, ImageDraw, ImageFont

# Ensure backend package importability
BACKEND_DIR = os.path.abspath(os.path.join(os.path.dirname(__file__), ".."))
if BACKEND_DIR not in sys.path:
    sys.path.insert(0, BACKEND_DIR)

from app.services.analyzer.dimension_scorer import (  # noqa: E402
    compute_six_dimension_estimates,
    evaluate_job_match_intelligence,
)
from app.services.parser.triple_parser import triple_parser  # noqa: E402


def _make_pdf_single_col(lines: List[str]) -> bytes:
    doc = fitz.open()
    page = doc.new_page(width=595, height=842)
    y = 48
    for line in lines:
        if y > 790:
            page = doc.new_page(width=595, height=842)
            y = 48
        page.insert_text((48, y), line, fontsize=10.5)
        y += 16
    buf = doc.tobytes()
    doc.close()
    return buf


def _make_pdf_two_col(left_lines: List[str], right_lines: List[str]) -> bytes:
    doc = fitz.open()
    page = doc.new_page(width=595, height=842)
    y_left = 54
    for line in left_lines:
        page.insert_text((36, y_left), line, fontsize=10)
        y_left += 15
    y_right = 54
    for line in right_lines:
        page.insert_text((250, y_right), line, fontsize=10)
        y_right += 15
    buf = doc.tobytes()
    doc.close()
    return buf


def _make_docx_with_table(paragraphs: List[str], table_rows: List[List[str]]) -> bytes:
    doc = Document()
    for p in paragraphs:
        doc.add_paragraph(p)
    if table_rows:
        tbl = doc.add_table(rows=len(table_rows), cols=len(table_rows[0]))
        for r_idx, row in enumerate(table_rows):
            for c_idx, val in enumerate(row):
                tbl.cell(r_idx, c_idx).text = val
    bio = io.BytesIO()
    doc.save(bio)
    return bio.getvalue()


def _render_resume_image(lines: List[str]) -> bytes:
    img = Image.new("RGB", (1200, 1400), color="white")
    draw = ImageDraw.Draw(img)
    try:
        font = ImageFont.truetype("C:/Windows/Fonts/arial.ttf", 22)
    except Exception:
        font = ImageFont.load_default()
    y = 50
    for line in lines:
        draw.text((55, y), line, fill="black", font=font)
        y += 38
    bio = io.BytesIO()
    img.save(bio, format="PNG")
    return bio.getvalue()


def _make_scanned_pdf_from_png(png_bytes: bytes) -> bytes:
    doc = fitz.open()
    page = doc.new_page(width=595, height=842)
    page.insert_image(fitz.Rect(20, 20, 575, 810), stream=png_bytes)
    buf = doc.tobytes()
    doc.close()
    return buf


def _build_benchmark_cases() -> List[Dict[str, Any]]:
    cases: List[Dict[str, Any]] = []

    # 1. Clean single-col Backend PDF
    cases.append({
        "name": "01_clean_backend_pdf",
        "filename": "arjun_backend.pdf",
        "bytes": _make_pdf_single_col([
            "ARJUN MEHTA",
            "arjun.mehta@example.org | +91 9876543210 | Bengaluru, India",
            "SUMMARY",
            "Backend Software Engineer specializing in distributed APIs and cloud data stores.",
            "EXPERIENCE",
            "Senior Backend Engineer | CloudPulse Inc | Jan 2022 - Dec 2024",
            "- Engineered FastAPI microservices in Python serving 15M monthly requests.",
            "- Tuned PostgreSQL queries and Redis caches reducing p95 latency by 38%.",
            "- Deployed Docker workloads on Kubernetes clusters across AWS.",
            "SKILLS",
            "Python, FastAPI, PostgreSQL, Redis, Docker, Kubernetes, AWS",
            "EDUCATION",
            "B.Tech Computer Science, NIT Trichy (2017 - 2021)",
        ]),
        "expected_skills": {"Python", "FastAPI", "PostgreSQL", "Redis", "Docker", "Kubernetes", "AWS"},
        "forbidden_skills": {"Java", "Ruby"},
        "expected_sections": {"summary", "experience", "skills", "education"},
        "expected_prof_months": 36,
        "expected_intern_months": 0,
    })

    # 2. Two-column Full Stack PDF (left sidebar + right main flow)
    cases.append({
        "name": "02_two_column_fullstack_pdf",
        "filename": "priya_two_col.pdf",
        "bytes": _make_pdf_two_col(
            left_lines=[
                "PRIYA NAIR",
                "priya.nair@example.com",
                "+91 9123456789",
                "SKILLS",
                "TypeScript",
                "React",
                "Next.js",
                "Node.js",
                "PostgreSQL",
                "Tailwind CSS",
                "EDUCATION",
                "B.E. CSE 2018-2022",
            ],
            right_lines=[
                "SUMMARY",
                "Product-focused Full Stack Developer shipping accessible React web apps.",
                "EXPERIENCE",
                "Full Stack Engineer | FinLedger | Jun 2022 - Jun 2024",
                "- Built TypeScript and Next.js billing workflows used by 40,000 teams.",
                "- Migrated REST endpoints to Node.js and PostgreSQL improving throughput 2.1x.",
                "PROJECTS",
                "OpenMetrics UI",
                "- Interactive telemetry charts in React and Tailwind CSS.",
            ],
        ),
        "expected_skills": {"TypeScript", "React", "Next.js", "Node.js", "PostgreSQL", "Tailwind CSS"},
        "forbidden_skills": {"Java", "PHP"},
        "expected_sections": {"summary", "experience", "skills", "education", "projects"},
        "expected_prof_months": 25,
        "expected_intern_months": 0,
    })

    # 3. DOCX with embedded skills/experience table
    cases.append({
        "name": "03_docx_with_tables",
        "filename": "kiran_data_scientist.docx",
        "bytes": _make_docx_with_table(
            paragraphs=[
                "KIRAN RAO",
                "kiran.rao@example.net | Hyderabad",
                "SUMMARY",
                "Applied ML & Data Scientist building forecasting pipelines.",
                "EXPERIENCE",
                "Data Scientist | QuantGrid | Jan 2023 - Dec 2024",
                "- Trained PyTorch and Scikit-learn demand models improving forecast accuracy 19%.",
                "- Authored ETL workflows in Python and SQL.",
                "EDUCATION",
                "M.Sc Data Science (2020 - 2022)",
            ],
            table_rows=[
                ["Skill Category", "Tools"],
                ["Machine Learning", "Python, PyTorch, Scikit-learn, Pandas"],
                ["Data & Cloud", "SQL, Docker, GCP"],
            ],
        ),
        "expected_skills": {"Python", "PyTorch", "Scikit-learn", "Pandas", "SQL", "Docker", "GCP"},
        "forbidden_skills": {"Java", "React"},
        "expected_sections": {"summary", "experience", "education"},
        "expected_prof_months": 24,
        "expected_intern_months": 0,
    })

    # 4. Scanned PNG resume (OCR path)
    png_lines = [
        "MEERA SUNDARAM",
        "meera.sundaram@example.org",
        "EXPERIENCE",
        "DevOps Engineer | ScaleOps | Jan 2022 - Dec 2023",
        "- Automated AWS infrastructure with Terraform and Docker.",
        "- Managed GitHub Actions CI/CD pipelines across 12 services.",
        "SKILLS",
        "AWS, Terraform, Docker, Kubernetes, Linux, GitHub Actions, Python",
        "EDUCATION",
        "B.E. Information Technology 2017 - 2021",
    ]
    scanned_png = _render_resume_image(png_lines)
    cases.append({
        "name": "04_scanned_png_ocr",
        "filename": "meera_scanned.png",
        "bytes": scanned_png,
        "expected_skills": {"AWS", "Terraform", "Docker", "Kubernetes", "Linux", "GitHub Actions", "Python"},
        "forbidden_skills": {"Java", "Angular"},
        "expected_sections": {"experience", "skills", "education"},
        "expected_prof_months": 24,
        "expected_intern_months": 0,
        "is_ocr": True,
        "ocr_truth_tokens": {"MEERA", "DevOps", "Terraform", "Docker", "Kubernetes"},
    })

    # 5. Scanned PDF (image-only PDF -> RapidOCR fallback)
    cases.append({
        "name": "05_scanned_pdf_ocr",
        "filename": "rohit_scanned.pdf",
        "bytes": _make_scanned_pdf_from_png(_render_resume_image([
            "ROHIT VERMA",
            "rohit.verma@example.org",
            "EXPERIENCE",
            "Cloud Engineer | OrbitNet | Mar 2021 - Feb 2024",
            "- Operated Kubernetes and Prometheus observability on Azure.",
            "- Automated Python deployment scripts reducing release time by 45%.",
            "SKILLS",
            "Azure, Kubernetes, Docker, Python, Prometheus, Terraform",
            "EDUCATION",
            "B.Tech ECE 2016 - 2020",
        ])),
        "expected_skills": {"Azure", "Kubernetes", "Docker", "Python", "Prometheus", "Terraform"},
        "forbidden_skills": {"Java", "Rust"},
        "expected_sections": {"experience", "skills", "education"},
        "expected_prof_months": 36,
        "expected_intern_months": 0,
        "is_ocr": True,
        "ocr_truth_tokens": {"ROHIT", "OrbitNet", "Kubernetes", "Azure", "Python"},
    })

    # 6. Overlapping employment + Internship separation + Project exclusion
    cases.append({
        "name": "06_overlap_and_intern_separation",
        "filename": "ananya_overlap.pdf",
        "bytes": _make_pdf_single_col([
            "ANANYA DESAI",
            "ananya.desai@example.com",
            "EXPERIENCE",
            "Software Engineer | AlphaTech | Jan 2022 - Dec 2023",
            "- Built Java Spring Boot billing services and REST APIs.",
            "Platform Consultant | BetaCloud | Jul 2022 - Jun 2023",
            "- Concurrent part-time advisory optimizing MySQL indexing.",
            "INTERNSHIPS",
            "Software Engineering Intern | DevStart | May 2021 - Aug 2021",
            "- Implemented unit tests with pytest in Python.",
            "PROJECTS",
            "Distributed KV Store (Jan 2021 - Apr 2021)",
            "- Academic Go consensus prototype.",
            "SKILLS",
            "Java, Spring Boot, MySQL, Python, Go, Docker",
            "EDUCATION",
            "B.Tech Computer Science 2018 - 2022",
        ]),
        "expected_skills": {"Java", "Spring Boot", "MySQL", "Python", "Go", "Docker"},
        "forbidden_skills": {"JavaScript", "Ruby"},
        "expected_sections": {"experience", "internships", "projects", "skills", "education"},
        # Jan 2022 - Dec 2023 (24 mo) covers Jul 2022 - Jun 2023 completely -> deduplicated = 24 months (NOT 36!)
        "expected_prof_months": 24,
        "expected_intern_months": 4,
    })

    # 7. Alias Normalization & Disambiguation (JS/TS/ML/Postgres MUST NOT match Java)
    cases.append({
        "name": "07_alias_and_disambiguation",
        "filename": "dev_aliases.pdf",
        "bytes": _make_pdf_single_col([
            "DEVIKA MENON",
            "devika.menon@example.org",
            "EXPERIENCE",
            "AI Application Developer | SynapAI | Feb 2023 - Jan 2025",
            "- Built JS and TS web interfaces alongside Postgres vector storage.",
            "- Integrated ML retrieval pipelines using FastAPI and K8s.",
            "SKILLS",
            "JS, TS, ReactJS, Postgres, FastAPI, K8s",
            "EDUCATION",
            "B.E. CS 2019 - 2023",
        ]),
        "expected_skills": {"JavaScript", "TypeScript", "React", "PostgreSQL", "FastAPI", "Kubernetes", "Machine Learning"},
        "forbidden_skills": {"Java", "Angular", "Rust"},
        "expected_sections": {"experience", "skills", "education"},
        "expected_prof_months": 24,
        "expected_intern_months": 0,
    })

    # 8. Fresher resume (Projects + Internship only, zero full-time employment)
    cases.append({
        "name": "08_fresher_projects_only",
        "filename": "vikram_fresher.pdf",
        "bytes": _make_pdf_single_col([
            "VIKRAM JOSHI",
            "vikram.joshi@example.in",
            "SUMMARY",
            "2025 Computer Science graduate experienced in web backends and NLP.",
            "INTERNSHIPS",
            "Backend Intern | AppMint | Jun 2024 - Aug 2024",
            "- Built Express.js and MongoDB REST endpoints in Node.js.",
            "PROJECTS",
            "Resume Scanner CLI",
            "- Extracted PDF text using Python, spaCy, and SQLite.",
            "SKILLS",
            "Node.js, Express, MongoDB, Python, spaCy, Git",
            "EDUCATION",
            "B.Tech CSE, VIT Vellore (2021 - 2025)",
        ]),
        "expected_skills": {"Node.js", "Express", "MongoDB", "Python", "spaCy", "Git"},
        "forbidden_skills": {"Java", "Kubernetes"},
        "expected_sections": {"summary", "internships", "projects", "skills", "education"},
        "expected_prof_months": 0,
        "expected_intern_months": 3,
    })

    # 9. Security & Cloud DOCX without tables
    cases.append({
        "name": "09_security_architect_docx",
        "filename": "sneha_security.docx",
        "bytes": _make_docx_with_table(
            paragraphs=[
                "SNEHA KULKARNI",
                "sneha.kulkarni@example.com | Pune",
                "SUMMARY",
                "Cloud Security Engineer focused on IAM, Kubernetes hardening, and CI/CD security.",
                "EXPERIENCE",
                "Cloud Security Engineer | ShieldStack | Jan 2021 - Jun 2024",
                "- Hardened AWS EKS Kubernetes clusters with OAuth2 and RBAC policies.",
                "- Automated vulnerability scans in GitHub Actions using Python and Terraform.",
                "SKILLS",
                "AWS, Kubernetes, Terraform, Python, Linux, Docker, GitHub Actions, OAuth",
                "EDUCATION",
                "B.E. Electronics & Telecom 2016 - 2020",
            ],
            table_rows=[],
        ),
        "expected_skills": {"AWS", "Kubernetes", "Terraform", "Python", "Linux", "Docker", "GitHub Actions", "OAuth"},
        "forbidden_skills": {"Java", "React"},
        "expected_sections": {"summary", "experience", "skills", "education"},
        "expected_prof_months": 42,
        "expected_intern_months": 0,
    })

    # 10. Senior ML Systems Engineer Multi-Role PDF
    cases.append({
        "name": "10_senior_ml_systems_pdf",
        "filename": "karthik_ml_systems.pdf",
        "bytes": _make_pdf_single_col([
            "KARTHIK SUBRAMANIAN",
            "karthik.s@example.org",
            "EXPERIENCE",
            "Staff ML Engineer | VectorScale | Jan 2022 - Dec 2024",
            "- Scaled PyTorch inference services with FastAPI, Redis, and Docker on GCP.",
            "Machine Learning Engineer | DataWave | Jan 2020 - Dec 2021",
            "- Built Scikit-learn NLP classifiers with PostgreSQL pipelines and GitLab CI.",
            "SKILLS",
            "Python, PyTorch, Scikit-learn, FastAPI, Redis, Docker, PostgreSQL, GCP, NLP",
            "EDUCATION",
            "M.Tech AI, IISc Bengaluru (2018 - 2020)",
        ]),
        "expected_skills": {"Python", "PyTorch", "Scikit-learn", "FastAPI", "Redis", "Docker", "PostgreSQL", "GCP", "NLP"},
        "forbidden_skills": {"Java", "Vue.js"},
        "expected_sections": {"experience", "skills", "education"},
        "expected_prof_months": 60,
        "expected_intern_months": 0,
    })

    return cases


def run_benchmark() -> Dict[str, Any]:
    cases = _build_benchmark_cases()
    tracemalloc.start()

    total_tp = 0
    total_fp = 0
    total_fn = 0
    forbidden_hits = 0

    section_hits = 0
    section_expected = 0

    exp_exact_hits = 0
    exp_abs_errors: List[int] = []
    intern_exact_hits = 0

    ocr_token_hits = 0
    ocr_token_total = 0

    latencies_ms: List[float] = []
    failures: List[str] = []

    print(f"Running Hirevix Free Resume Intelligence Benchmark across {len(cases)} synthetic resumes...\n")

    for case in cases:
        t0 = time.perf_counter()
        try:
            parsed = triple_parser.parse_with_confidence(case["bytes"], case["filename"])
            profile = parsed["resumeProfileObj"]
        except Exception as exc:
            failures.append(f"{case['name']}: {exc}")
            continue
        dt_ms = round((time.perf_counter() - t0) * 1000.0, 1)
        latencies_ms.append(dt_ms)

        predicted_skills: Set[str] = {s.normalized_name for s in profile.skills}
        expected_skills: Set[str] = case["expected_skills"]
        forbidden_skills: Set[str] = case["forbidden_skills"]

        # Measure Precision/Recall strictly against the expected + forbidden test ground-truth envelope
        tp = len(predicted_skills & expected_skills)
        fn = len(expected_skills - predicted_skills)
        # Count unexpected extras relative to ground truth (allowing legitimate parent-domain detections unless forbidden)
        fp_strict = len(predicted_skills - expected_skills)
        forb = len(predicted_skills & forbidden_skills)

        total_tp += tp
        total_fn += fn
        total_fp += fp_strict
        forbidden_hits += forb

        # Sections
        present_secs = set(profile.sections.keys())
        exp_secs = case["expected_sections"]
        section_hits += len(present_secs & exp_secs)
        section_expected += len(exp_secs)

        # Experience & Internship months
        prof_m = profile.experience_metrics.total_professional_months
        int_m = profile.experience_metrics.internship_months
        exp_err = abs(prof_m - case["expected_prof_months"])
        exp_abs_errors.append(exp_err)
        if exp_err == 0:
            exp_exact_hits += 1
        if int_m == case["expected_intern_months"]:
            intern_exact_hits += 1

        # OCR fidelity check on image/scanned cases
        if case.get("is_ocr"):
            raw_up = parsed.get("rawText", "").upper()
            tokens = case.get("ocr_truth_tokens", set())
            ocr_token_total += len(tokens)
            ocr_token_hits += sum(1 for tok in tokens if tok.upper() in raw_up)

        # Smoke-check dimension scorer & JD matcher consistency
        jd_res = evaluate_job_match_intelligence(
            profile,
            parsed.get("rawText", ""),
            "Required: Python, Docker, PostgreSQL. Preferred: Kubernetes.",
        )
        dims = compute_six_dimension_estimates(
            resume_profile=profile,
            ats_result={"overall_score": 80.0},
            scoring_result={"scores": {"contentImpact": 80.0}},
            grammar_result={"grammar_score": 85.0},
            formatting_result={"formatting_score": 88.0},
            job_match_intel=jd_res,
        )
        assert dims["is_estimate"] is True

        print(
            f"- {case['name']}: latency={dt_ms}ms | tp={tp}/{len(expected_skills)} fp={fp_strict} "
            f"forb={forb} | prof_mo={prof_m} (exp={case['expected_prof_months']}) "
            f"intern_mo={int_m} (exp={case['expected_intern_months']}) | pipeline={profile.extraction_metadata.parser_pipeline}"
        )

    # Corrupt/spoofed rejection test
    intake_tests_passed = 0
    for label, bad_name, bad_bytes in [
        ("empty_file", "empty.pdf", b""),
        ("exe_spoofed_pdf", "malware.pdf", b"MZ\x90\x00\x03\x00\x00\x00PE_HEADER_NOT_PDF" + b"\x00" * 120),
        ("corrupt_docx", "broken.docx", b"NOT_A_ZIP_CONTAINER" + b"X" * 150),
    ]:
        try:
            triple_parser.parse_with_confidence(bad_bytes, bad_name)
        except Exception:
            intake_tests_passed += 1

    _, peak_bytes = tracemalloc.get_traced_memory()
    tracemalloc.stop()

    precision = total_tp / max(1, total_tp + total_fp)
    recall = total_tp / max(1, total_tp + total_fn)
    f1 = (2 * precision * recall / (precision + recall)) if (precision + recall) > 0 else 0.0
    section_acc = section_hits / max(1, section_expected)
    ocr_acc = ocr_token_hits / max(1, ocr_token_total) if ocr_token_total else 1.0
    avg_latency = sum(latencies_ms) / max(1, len(latencies_ms))
    max_latency = max(latencies_ms) if latencies_ms else 0.0
    mean_exp_mae = sum(exp_abs_errors) / max(1, len(exp_abs_errors))

    summary = {
        "cases_total": len(cases),
        "cases_succeeded": len(latencies_ms),
        "failure_rate_pct": round((len(failures) / len(cases)) * 100.0, 2),
        "skill_precision": round(precision, 4),
        "skill_recall": round(recall, 4),
        "skill_f1": round(f1, 4),
        "forbidden_false_positives": forbidden_hits,
        "section_accuracy": round(section_acc, 4),
        "experience_exact_match_rate": round(exp_exact_hits / len(cases), 4),
        "experience_mae_months": round(mean_exp_mae, 2),
        "internship_separation_exact_rate": round(intern_exact_hits / len(cases), 4),
        "ocr_keyword_accuracy": round(ocr_acc, 4),
        "malformed_intake_rejections": f"{intake_tests_passed}/3",
        "avg_latency_ms": round(avg_latency, 1),
        "max_latency_ms": round(max_latency, 1),
        "peak_traced_memory_mb": round(peak_bytes / (1024 * 1024), 2),
    }

    print("\n=== BENCHMARK SUMMARY ===")
    for k, v in summary.items():
        print(f"  {k}: {v}")
    if failures:
        print("  FAILURES:", failures)
    return summary


if __name__ == "__main__":
    run_benchmark()
