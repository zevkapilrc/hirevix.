"""
Comprehensive Unit & Integration Tests for the Free Resume Intelligence Engine.
Tests DocumentIntakeService, DoclingResumeParser, RapidOCR fallback, ResumeNLPService,
ExperienceCalculator, ResumeProfile schema, 6-dimension scorer, JD Matcher, and FastAPI routes.
"""

from __future__ import annotations

import io
import os
import sys

import fitz
import pytest
from docx import Document
from fastapi.testclient import TestClient
from PIL import Image, ImageDraw, ImageFont

BACKEND_DIR = os.path.abspath(os.path.join(os.path.dirname(__file__), ".."))
if BACKEND_DIR not in sys.path:
    sys.path.insert(0, BACKEND_DIR)

from app.core.exceptions import (  # noqa: E402
    CorruptedFileError,
    FileTooLargeError,
    FileValidationError,
    UnsupportedFileTypeError,
)
from app.main import create_app  # noqa: E402
from app.services.analyzer.dimension_scorer import (  # noqa: E402
    compute_six_dimension_estimates,
    evaluate_job_match_intelligence,
)
from app.services.parser.docling_parser import docling_resume_parser  # noqa: E402
from app.services.parser.document_intake import (  # noqa: E402
    MAX_FILE_SIZE_BYTES,
    document_intake,
    sanitize_filename,
    secure_temp_file,
)
from app.services.parser.experience_calculator import experience_calculator  # noqa: E402
from app.services.parser.nlp_service import resume_nlp_service  # noqa: E402
from app.services.parser.resume_profile_schema import (  # noqa: E402
    ExperienceRecord,
    ProjectRecord,
    ResumeProfile,
)
from app.services.parser.triple_parser import triple_parser  # noqa: E402
from app.services.ai_core.quota_manager import quota_manager  # noqa: E402
from app.core.entitlements import reset_daily_usage_for_testing  # noqa: E402


@pytest.fixture(autouse=True)
def _clear_ai_provider_cooldowns():
    """Ensure live API rate limits and free-tier test scans do not leak across test cases."""
    reset_daily_usage_for_testing()
    yield
    quota_manager.clear_cooldown("gemini")
    quota_manager.clear_cooldown("groq")
    reset_daily_usage_for_testing()


def _build_pdf(lines: list[str], pages: int = 1) -> bytes:
    doc = fitz.open()
    for p_idx in range(pages):
        page = doc.new_page(width=595, height=842)
        y = 50
        src_lines = lines if p_idx == 0 else [f"Page {p_idx + 1} continuation"]
        for line in src_lines:
            page.insert_text((48, y), line, fontsize=10.5)
            y += 16
    out = doc.tobytes()
    doc.close()
    return out


def _build_docx(paragraphs: list[str], table_rows: list[list[str]] | None = None) -> bytes:
    doc = Document()
    for p in paragraphs:
        doc.add_paragraph(p)
    if table_rows:
        tbl = doc.add_table(rows=len(table_rows), cols=len(table_rows[0]))
        for r_i, row in enumerate(table_rows):
            for c_i, val in enumerate(row):
                tbl.cell(r_i, c_i).text = val
    bio = io.BytesIO()
    doc.save(bio)
    return bio.getvalue()


def _build_png(lines: list[str]) -> bytes:
    img = Image.new("RGB", (1100, 900), color="white")
    draw = ImageDraw.Draw(img)
    try:
        font = ImageFont.truetype("C:/Windows/Fonts/arial.ttf", 22)
    except Exception:
        font = ImageFont.load_default()
    y = 45
    for ln in lines:
        draw.text((48, y), ln, fill="black", font=font)
        y += 38
    bio = io.BytesIO()
    img.save(bio, format="PNG")
    return bio.getvalue()


# ── 1. Document Intake Validation & Temp File Lifecycle ─────────────────────


def test_intake_rejects_empty_and_oversized_and_spoofed():
    with pytest.raises(FileValidationError):
        document_intake.validate_and_prepare(b"", "empty.pdf")

    oversized = b"%PDF-1.4\n" + b"0" * (MAX_FILE_SIZE_BYTES + 10)
    with pytest.raises(FileTooLargeError):
        document_intake.validate_and_prepare(oversized, "huge.pdf")

    spoofed_exe = b"MZ\x90\x00\x03\x00\x00\x00PE_HEADER" + b"\x00" * 150
    with pytest.raises((CorruptedFileError, FileValidationError)):
        document_intake.validate_and_prepare(spoofed_exe, "resume.pdf")

    with pytest.raises(UnsupportedFileTypeError):
        document_intake.validate_and_prepare(b"binarydata" * 20, "script.sh")

    with pytest.raises(CorruptedFileError):
        document_intake.validate_and_prepare(b"NOT_A_ZIP_CONTAINER" * 10, "broken.docx")


def test_intake_rejects_excessive_pdf_pages_and_sanitizes_paths():
    assert sanitize_filename("../../etc/passwd\x00resume.pdf") == "passwd_resume.pdf"
    huge_pages_pdf = _build_pdf(["Header line"], pages=26)
    res = document_intake.validate_and_prepare(huge_pages_pdf, "26pages.pdf")
    assert res.page_count == 25
    assert any("capped at 25 pages" in w for w in res.warnings)


def test_secure_temp_file_cleans_up_even_on_error():
    created_path = ""
    with pytest.raises(RuntimeError):
        with secure_temp_file(b"hello world", ".txt") as tmp_path:
            created_path = tmp_path
            assert os.path.exists(created_path)
            raise RuntimeError("boom")
    assert created_path and not os.path.exists(created_path)


# ── 2. Docling DOCX/PDF & RapidOCR Scanned Fallback ─────────────────────────


def test_docling_docx_with_tables_and_clean_pdf():
    docx_bytes = _build_docx(
        paragraphs=[
            "SITA NARAYAN",
            "EXPERIENCE",
            "Backend Developer | ByteCraft | Jan 2023 - Dec 2024",
            "- Engineered Python APIs with FastAPI and Redis.",
        ],
        table_rows=[["Category", "Skills"], ["Backend", "Python, FastAPI, PostgreSQL"]],
    )
    res_docx = docling_resume_parser.parse(docx_bytes, "sita.docx")
    assert "SITA NARAYAN" in res_docx["text"]
    assert "PostgreSQL" in res_docx["text"]
    assert res_docx["quality"]["word_count"] >= 15

    pdf_bytes = _build_pdf([
        "RAVI SHANKAR",
        "ravi@example.org",
        "EXPERIENCE",
        "Cloud Engineer | SkyOps | Jan 2022 - Jan 2024",
        "- Managed Kubernetes clusters on AWS with Terraform.",
    ])
    res_pdf = docling_resume_parser.parse(pdf_bytes, "ravi.pdf")
    assert res_pdf["ocr_used"] is False
    assert "Terraform" in res_pdf["text"]


def test_rapidocr_reads_scanned_png_and_scanned_pdf():
    png_bytes = _build_png([
        "DIVYA KRISHNAN",
        "divya@example.org",
        "EXPERIENCE",
        "Data Engineer | StreamFlow | Jan 2022 - Dec 2024",
        "- Built Python and Apache Spark ETL pipelines on AWS.",
        "SKILLS",
        "Python, SQL, Docker, AWS, Snowflake",
    ])
    res_png = docling_resume_parser.parse(png_bytes, "divya.png")
    assert res_png["ocr_used"] is True
    assert "PYTHON" in res_png["text"].upper()
    assert "DOCKER" in res_png["text"].upper()

    # Wrap image inside PDF with zero text layer -> should auto-trigger OCR fallback
    doc = fitz.open()
    page = doc.new_page(width=595, height=842)
    page.insert_image(fitz.Rect(20, 20, 560, 780), stream=png_bytes)
    scanned_pdf = doc.tobytes()
    doc.close()

    res_scanned_pdf = docling_resume_parser.parse(scanned_pdf, "divya_scan.pdf")
    assert res_scanned_pdf["ocr_used"] is True
    assert "STREAMFLOW" in res_scanned_pdf["text"].upper() or "PYTHON" in res_scanned_pdf["text"].upper()


# ── 3. NLP Normalization, Disambiguation & Evidence Tracking ────────────────


def test_nlp_alias_normalization_and_false_positive_guards():
    sample = (
        "EXPERIENCE\n"
        "- Built JS and TS micro-frontends in ReactJS connected to a Postgres API.\n"
        "- Trained ML classifiers with Scikit-learn and deployed containers on K8s.\n"
        "SKILLS\n"
        "JS, TS, ReactJS, Postgres, K8s\n"
    )
    sections = {
        "experience": "- Built JS and TS micro-frontends in ReactJS connected to a Postgres API.\n- Trained ML classifiers with Scikit-learn and deployed containers on K8s.",
        "skills": "JS, TS, ReactJS, Postgres, K8s",
    }
    skills = resume_nlp_service.extract_skills_with_evidence(sample, sections=sections)
    names = {s.normalized_name: s for s in skills}

    assert "JavaScript" in names
    assert "TypeScript" in names
    assert "React" in names
    assert "PostgreSQL" in names
    assert "Kubernetes" in names
    assert "Machine Learning" in names
    # Disambiguation guarantee: JavaScript MUST NOT trigger false-positive "Java"!
    assert "Java" not in names

    assert names["React"].validation_status == "demonstrated"
    assert names["React"].evidence_sentence is not None


# ── 4. Experience Interval Deduplication & Project Separation ───────────────


def test_experience_deduplicates_overlaps_and_separates_internships_and_projects():
    records = [
        ExperienceRecord(
            organization="OrgA",
            job_title="Software Engineer",
            start_date="Jan 2022",
            end_date="Dec 2023",
            entry_type="professional",
            supporting_evidence="Jan 2022 - Dec 2023",
        ),
        ExperienceRecord(
            organization="OrgB",
            job_title="Part-time Advisor",
            start_date="Jul 2022",
            end_date="Jun 2023",
            entry_type="professional",
            supporting_evidence="Jul 2022 - Jun 2023",
        ),
        ExperienceRecord(
            organization="InternCo",
            job_title="Software Engineering Intern",
            start_date="May 2021",
            end_date="Aug 2021",
            entry_type="internship",
            supporting_evidence="May 2021 - Aug 2021",
        ),
        ExperienceRecord(
            organization="BadDateCorp",
            job_title="Developer",
            start_date="Dec 2024",
            end_date="Jan 2023",
            entry_type="professional",
            supporting_evidence="Dec 2024 - Jan 2023",
        ),
    ]
    projects = [ProjectRecord(project_title="Distributed Cache", duration_text="Jan 2020 - Dec 2020")]
    metrics = experience_calculator.compute_metrics(records, project_count=len(projects))

    # OrgA (24 months) completely covers OrgB -> 24 deduplicated months, NOT 36!
    # InternCo (4 months) stays separate in internship_months, projects never added!
    assert metrics.total_professional_months == 24
    assert metrics.internship_months == 4
    assert metrics.project_count == 1
    assert len(metrics.overlapping_periods) >= 1
    assert len(metrics.invalid_date_flags) >= 1


# ── 5. Zero-Fabrication Schema, 6-Dim Estimates & JD Matcher ────────────────


def test_zero_fabrication_profile_and_jd_anti_stuffing():
    minimal_pdf = _build_pdf([
        "MINIMAL CANDIDATE",
        "minimal@example.org",
        "SKILLS",
        "Python, Docker, Redis, Kubernetes",
    ])
    parsed = triple_parser.parse_with_confidence(minimal_pdf, "minimal.pdf")
    profile: ResumeProfile = parsed["resumeProfileObj"]

    # Zero invention of missing links/phone
    assert profile.contact.phone is None
    assert profile.contact.linkedin is None
    assert profile.contact.github is None

    jd_res = evaluate_job_match_intelligence(
        profile,
        parsed["rawText"],
        "Required: Python, Docker, PostgreSQL.\nPreferred: Kubernetes.",
    )
    assert "PostgreSQL" in jd_res["missing_required_skills"]
    # Listed-only skill with no experience bullets should classify as weak_evidence rather than strong full match
    assert len(jd_res["weak_evidence_skills"]) >= 1 or len(jd_res["exact_matches"]) >= 1

    dims = compute_six_dimension_estimates(
        resume_profile=profile,
        ats_result={"overall_score": 68.0},
        scoring_result={"scores": {"contentImpact": 52.0}},
        grammar_result={"grammar_score": 80.0},
        formatting_result={"formatting_score": 84.0},
        job_match_intel=jd_res,
    )
    assert dims["is_estimate"] is True
    assert "third-party ATS" in dims["disclaimer"]
    assert set(dims["dimensions"].keys()) == {
        "ats_compatibility",
        "content_quality",
        "skills_relevance",
        "experience_quality",
        "project_quality",
        "job_specific_match",
    }


# ── 6. FastAPI Endpoint Integration & App Startup Smoke Check ───────────────


def test_fastapi_resume_analyze_and_job_match_and_invalid_upload():
    app = create_app()
    client = TestClient(app)

    # 1. Invalid spoofed executable rejected with HTTP 4xx (not 500!)
    bad_resp = client.post(
        "/api/v1/resume/analyze",
        files={"file": ("malware.pdf", b"MZ\x90\x00" + b"\x00" * 150, "application/pdf")},
    )
    assert 400 <= bad_resp.status_code < 500

    # 2. Valid synthetic PDF returns unified ResumeProfile + 6-dim estimates + experience metrics
    good_pdf = _build_pdf([
        "NITHYA BALASUBRAMANIAN",
        "nithya.b@example.org | +91 9876501234",
        "SUMMARY",
        "Senior Backend Engineer focused on Python, FastAPI, and PostgreSQL infrastructure.",
        "EXPERIENCE",
        "Senior Software Engineer | CoreData | Jan 2022 - Dec 2024",
        "- Designed FastAPI microservices in Python cutting p95 API latency by 35%.",
        "- Scaled PostgreSQL databases and Docker workloads on AWS.",
        "SKILLS",
        "Python, FastAPI, PostgreSQL, Docker, AWS, Redis",
        "EDUCATION",
        "B.Tech Computer Science (2017 - 2021)",
    ])
    resp = client.post(
        "/api/v1/resume/analyze",
        files={"file": ("nithya_resume.pdf", good_pdf, "application/pdf")},
        data={"job_description": "Required: Python, FastAPI, PostgreSQL. Preferred: Terraform."},
    )
    assert resp.status_code == 200, resp.text
    envelope = resp.json()
    body = envelope.get("data", envelope)
    assert "resumeProfile" in body
    assert body["experienceMetrics"]["total_professional_months"] == 36
    assert body["dimensionScores"]["is_estimate"] is True
    assert "Terraform" in body["jobMatchIntelligence"]["missing_preferred_skills"]

    # 3. Direct /job-match endpoint uses NLP & JD matcher
    jm_resp = client.post(
        "/api/v1/resume/demo_123/job-match",
        data={
            "job_description": "Required: Python, Docker, FastAPI.",
            "resume_text": "Built FastAPI services in Python deployed with Docker.",
        },
    )
    assert jm_resp.status_code == 200
    jm_json = jm_resp.json()
    assert jm_json["jobMatchIntelligence"]["provided"] is True
    matched_names = {m["skill"] for m in jm_json["jobMatchIntelligence"]["exact_matches"]}
    assert {"Python", "FastAPI", "Docker"}.issubset(matched_names)


def test_fastapi_async_jobs_pdf_docx_scanned_and_cancel():
    import time

    app = create_app()
    with TestClient(app) as client:
        # A. Empty & spoofed files return structured FILE_VALIDATION_ERROR
        bad_empty = client.post(
            "/api/v1/resume/jobs/start",
            files={"file": ("empty.pdf", b"", "application/pdf")},
        )
        assert bad_empty.status_code == 422
        assert bad_empty.json().get("error_code") == "FILE_VALIDATION_ERROR"

        # B. Real PDF background job -> poll to completion -> verify saved in DB
        real_pdf = _build_pdf([
            "RAMESH KUMAR",
            "ramesh.k@example.org | +91 9840012345",
            "SUMMARY",
            "Platform Engineer specializing in Python, FastAPI, PostgreSQL, and Kubernetes.",
            "EXPERIENCE",
            "Platform Engineer | CloudWave | Jan 2022 - Dec 2024",
            "- Operated Kubernetes clusters on AWS and optimized FastAPI services cutting latency 30%.",
            "SKILLS",
            "Python, FastAPI, PostgreSQL, Kubernetes, AWS, Docker",
            "EDUCATION",
            "B.E. Computer Science (2017 - 2021)",
        ])
        start_pdf = client.post(
            "/api/v1/resume/jobs/start",
            files={"file": ("ramesh_resume.pdf", real_pdf, "application/pdf")},
        )
        assert start_pdf.status_code == 200, start_pdf.text
        pdf_job = start_pdf.json()
        assert len(pdf_job["stages"]) == 8
        job_id = pdf_job["jobId"]

        final_status = None
        for _ in range(180):
            st_resp = client.get(f"/api/v1/resume/jobs/{job_id}/status")
            assert st_resp.status_code == 200, st_resp.text
            st = st_resp.json()
            if st["status"] in ("completed", "failed", "cancelled"):
                final_status = st
                break
            time.sleep(0.35)

        assert final_status is not None and final_status["status"] == "completed", final_status
        pdf_payload = final_status["result"]["data"]
        assert pdf_payload["atsScore"] > 0
        assert pdf_payload["experienceMetrics"]["total_professional_months"] == 36
        # Verify report persisted in DB and readable
        saved_res = client.get(f"/api/v1/resume/analysis/{final_status['analysisId']}")
        assert saved_res.status_code == 200
        assert saved_res.json()["data"]["analysisId"] == final_status["analysisId"]

        # C. Real DOCX via /upload-and-analyze
        real_docx = _build_docx(
            paragraphs=[
                "ANJALI SHARMA",
                "anjali.sharma@example.org",
                "EXPERIENCE",
                "Data Analyst | MetricLabs | Jan 2023 - Dec 2024",
                "- Built Python and SQL analytics pipelines with Power BI dashboards.",
                "EDUCATION",
                "B.Sc Statistics 2019 - 2022",
            ],
            table_rows=[["Category", "Tools"], ["Analytics", "Python, SQL, Power BI, Pandas"]],
        )
        docx_res = client.post(
            "/api/v1/resume/upload-and-analyze",
            files={
                "file": (
                    "anjali_resume.docx",
                    real_docx,
                    "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
                )
            },
        )
        assert docx_res.status_code == 200, docx_res.text
        docx_body = docx_res.json()["data"]
        assert docx_body["experienceMetrics"]["total_professional_months"] == 24
        assert "Python" in docx_body["extractedSkills"]

        # D. Scanned PDF (image-only PDF -> RapidOCR) via background job
        scan_png = _build_png([
            "KARTHIK IYER",
            "karthik@example.org",
            "EXPERIENCE",
            "Backend Developer | PixelCloud | Jan 2021 - Dec 2023",
            "- Engineered Python Django APIs deployed on Docker and AWS.",
            "SKILLS",
            "Python, Django, Docker, AWS, PostgreSQL, Linux",
            "EDUCATION",
            "B.Tech IT 2016 - 2020",
        ])
        doc = fitz.open()
        page = doc.new_page(width=595, height=842)
        page.insert_image(fitz.Rect(20, 20, 560, 780), stream=scan_png)
        scanned_pdf_bytes = doc.tobytes()
        doc.close()

        start_scan = client.post(
            "/api/v1/resume/jobs/start",
            files={"file": ("karthik_scanned.pdf", scanned_pdf_bytes, "application/pdf")},
        )
        assert start_scan.status_code == 200
        scan_job_id = start_scan.json()["jobId"]
        scan_final = None
        for _ in range(240):
            st_resp = client.get(f"/api/v1/resume/jobs/{scan_job_id}/status")
            assert st_resp.status_code == 200, st_resp.text
            st = st_resp.json()
            if st["status"] in ("completed", "failed", "cancelled"):
                scan_final = st
                break
            time.sleep(0.35)

        assert scan_final is not None and scan_final["status"] == "completed", scan_final
        assert scan_final["result"]["data"]["extractionQuality"]["ocr_used"] is True

        # E. Job cancel returns USER_CANCELLED cleanly
        reset_daily_usage_for_testing()
        cancel_start = client.post(
            "/api/v1/resume/jobs/start",
            files={"file": ("cancel_test.pdf", real_pdf, "application/pdf")},
        )
        assert cancel_start.status_code == 200, cancel_start.text
        cid = cancel_start.json()["jobId"]
        cancel_resp = client.post(f"/api/v1/resume/jobs/{cid}/cancel")
        assert cancel_resp.status_code == 200
        assert cancel_resp.json()["errorCode"] == "USER_CANCELLED"


def test_phase5_6_document_matrix_concurrent_jobs_and_isolation():
    import time
    from app.authentication import create_access_token
    from app.database import SessionLocal, init_db
    from app.models.user import User

    init_db()
    with SessionLocal() as db:
        ua = db.query(User).filter_by(email="iso_user_a@hirevix-test.internal").first()
        if not ua:
            ua = User(name="Iso User A", email="iso_user_a@hirevix-test.internal", hashed_password="x", role="user")
            db.add(ua)
            db.commit()
            db.refresh(ua)
        ub = db.query(User).filter_by(email="iso_user_b@hirevix-test.internal").first()
        if not ub:
            ub = User(name="Iso User B", email="iso_user_b@hirevix-test.internal", hashed_password="y", role="user")
            db.add(ub)
            db.commit()
            db.refresh(ub)
        token_a = create_access_token(subject=str(ua.id))
        token_b = create_access_token(subject=str(ub.id))

    app = create_app()
    with TestClient(app) as client:
        # 1. Unsupported format -> UNSUPPORTED_FILE_ERROR (4xx)
        unsup = client.post(
            "/api/v1/resume/jobs/start",
            files={"file": ("malware.zip", b"PK\x03\x04dummy", "application/zip")},
        )
        assert 400 <= unsup.status_code < 500
        assert unsup.json().get("error_code") == "UNSUPPORTED_FILE_ERROR"

        # 2. Malformed PDF -> 4xx TEXT_EXTRACTION_ERROR / FILE_VALIDATION_ERROR, never fake scores
        bad_pdf = client.post(
            "/api/v1/resume/upload-and-analyze",
            files={"file": ("corrupt.pdf", b"%PDF-1.4\n%%%CORRUPT_STREAMS%%%", "application/pdf")},
        )
        assert 400 <= bad_pdf.status_code < 500
        assert bad_pdf.json().get("error_code") in {"FILE_VALIDATION_ERROR", "TEXT_EXTRACTION_ERROR", "OCR_PROCESSING_ERROR"}

        # 3. Multi-page PDF (2 pages) & Large PDF (5 pages) started concurrently
        doc_multi = fitz.open()
        p1 = doc_multi.new_page(width=595, height=842)
        p1_lines = [
            "DIVYA NAIR",
            "divya.nair@example.org | +91 9845011223",
            "SUMMARY",
            "Full Stack Engineer experienced in React, TypeScript, Python, FastAPI, and PostgreSQL.",
            "EXPERIENCE",
            "Software Engineer | NimbusTech | Jan 2021 - Dec 2024",
            "- Built FastAPI services and React portals serving 50,000 monthly active learners.",
        ]
        y = 50
        for ln in p1_lines:
            p1.insert_text((48, y), ln, fontsize=10.5)
            y += 18
        p2 = doc_multi.new_page(width=595, height=842)
        p2_lines = [
            "SKILLS",
            "Python, FastAPI, React, TypeScript, PostgreSQL, Docker, AWS",
            "PROJECTS",
            "Distributed Task Runner | Built Redis-backed async job worker in Python.",
            "EDUCATION",
            "B.Tech Computer Science | Anna University | 2016 - 2020",
        ]
        y = 50
        for ln in p2_lines:
            p2.insert_text((48, y), ln, fontsize=10.5)
            y += 18
        multi_pdf_bytes = doc_multi.tobytes()
        doc_multi.close()

        # Realistic 5-page PDF (>15 words per page so text extraction runs without redundant OCR)
        doc_large = fitz.open()
        for pno in range(1, 6):
            pg = doc_large.new_page(width=595, height=842)
            pg_lines = (
                [
                    "ARJUN MENON",
                    "arjun.m@example.org | +91 9840098765",
                    "SUMMARY",
                    "Principal DevOps and Cloud Infrastructure Engineer managing Kubernetes and Terraform platforms.",
                    "EXPERIENCE",
                    "DevOps Engineer | ScaleGrid | Jan 2020 - Dec 2024",
                    "- Managed Kubernetes clusters on AWS EKS and Terraform IaC modules across 40 microservices.",
                    "SKILLS",
                    "Kubernetes, Docker, Terraform, AWS, Python, Linux, Prometheus, Grafana",
                    "EDUCATION",
                    "B.E. Information Technology | 2015 - 2019",
                ]
                if pno == 1
                else [
                    f"SELECTED INFRASTRUCTURE PROJECTS — PART {pno}",
                    f"- Automated multi-region AWS EKS rollout pipeline phase {pno} using Terraform and Python.",
                    f"- Built Prometheus and Grafana observability dashboards reducing MTTR by 42% in cluster {pno}.",
                    f"- Hardened Linux container base images and Docker CI stages for production workloads.",
                ]
            )
            yy = 50
            for ln in pg_lines:
                pg.insert_text((48, yy), ln, fontsize=10.5)
                yy += 18
        large_pdf_bytes = doc_large.tobytes()
        doc_large.close()

        # 4. Direct image-based PNG resume
        img_png = _build_png([
            "PRIYA SUNDARAM",
            "priya.s@example.org",
            "EXPERIENCE",
            "QA Automation Engineer | VerifySoft | Jan 2022 - Dec 2024",
            "- Automated Playwright and Pytest CI pipelines in Python and TypeScript.",
            "SKILLS",
            "Python, Pytest, Playwright, TypeScript, Docker",
            "EDUCATION",
            "B.Tech ECE | 2017 - 2021",
        ])

        reset_daily_usage_for_testing()
        # Concurrent jobs: User A owns Job 1 (multi-page PDF) + Guest owns Job 2 (large 5-page PDF) + Job 3 (PNG)
        j1 = client.post(
            "/api/v1/resume/jobs/start",
            headers={"Authorization": f"Bearer {token_a}"},
            files={"file": ("divya_multipage.pdf", multi_pdf_bytes, "application/pdf")},
        )
        j2 = client.post(
            "/api/v1/resume/jobs/start",
            files={"file": ("arjun_5page.pdf", large_pdf_bytes, "application/pdf")},
        )
        j3 = client.post(
            "/api/v1/resume/jobs/start",
            files={"file": ("priya_photo.png", img_png, "image/png")},
        )
        assert j1.status_code == 200, j1.text
        assert j2.status_code == 200, j2.text
        assert j3.status_code == 200, j3.text

        jid1 = j1.json()["jobId"]
        jid2 = j2.json()["jobId"]
        jid3 = j3.json()["jobId"]

        # Verify strict cross-user job isolation while job 1 is active
        assert client.get(f"/api/v1/resume/jobs/{jid1}/status").status_code == 401
        assert client.get(
            f"/api/v1/resume/jobs/{jid1}/status",
            headers={"Authorization": f"Bearer {token_b}"},
        ).status_code == 403
        assert client.post(
            f"/api/v1/resume/jobs/{jid1}/cancel",
            headers={"Authorization": f"Bearer {token_b}"},
        ).status_code == 403

        def _poll(jid: str, auth_header: dict | None = None):
            for _ in range(240):
                r = client.get(f"/api/v1/resume/jobs/{jid}/status", headers=auth_header or {})
                assert r.status_code == 200, r.text
                data = r.json()
                if data["status"] in ("completed", "failed", "cancelled"):
                    return data
                time.sleep(0.35)
            return None

        r1 = _poll(jid1, {"Authorization": f"Bearer {token_a}"})
        r2 = _poll(jid2)
        r3 = _poll(jid3)

        assert r1 and r1["status"] == "completed", r1
        assert r2 and r2["status"] == "completed", r2
        assert r3 and r3["status"] == "completed", r3

        d1 = r1["result"]["data"]
        d2 = r2["result"]["data"]
        d3 = r3["result"]["data"]
        assert d1["extractionQuality"]["page_count"] == 2
        assert d2["extractionQuality"]["page_count"] == 5
        assert d3["extractionQuality"]["ocr_used"] is True
        assert d1["atsScore"] > 0 and d2["atsScore"] > 0 and d3["atsScore"] > 0

        # Verify persisted analysis isolation between User A and User B
        aid1 = r1["analysisId"]
        assert client.get(f"/api/v1/resume/analysis/{aid1}").status_code == 401
        assert client.get(
            f"/api/v1/resume/analysis/{aid1}",
            headers={"Authorization": f"Bearer {token_b}"},
        ).status_code == 403
        ok_a = client.get(
            f"/api/v1/resume/analysis/{aid1}",
            headers={"Authorization": f"Bearer {token_a}"},
        )
        assert ok_a.status_code == 200
        a_payload = ok_a.json()["data"]
        assert a_payload["analysisId"] == aid1

        # Verify Ultra Resume Intelligence optimization, 12 analytical sections, original-file stream & versions
        assert a_payload.get("optimizedResume") is not None
        assert a_payload.get("originalResumeStructured") is not None
        sections12 = a_payload.get("detailedSections12") or []
        assert len(sections12) == 12
        opt_val = a_payload.get("optimizationValidation") or {}
        assert opt_val.get("validated") is True
        assert opt_val.get("facts_preserved") is True
        assert opt_val.get("dates_preserved") is True
        assert opt_val.get("no_fabricated_metrics") is True
        assert opt_val.get("no_unverified_skills") is True
        assert (opt_val.get("optimized_ats_score") or 0) < 100
        assert len(opt_val.get("checks") or []) >= 5

        # Verify fresher fairness & honest Unavailable state (never invent fallback numbers)
        from app.services.analyzer.evidence_scorer import compute_all_scores
        from app.services.analyzer.optimization_engine import resume_optimization_engine

        fresher_scores = compute_all_scores(
            contact={"name": "Ananya Student", "email": "ananya@edu.org", "phone": "9876543210"},
            sections={"summary": "B.Tech student with Python and React projects", "education": "B.Tech CSE 2026", "projects": "Built student portal using React and FastAPI."},
            skills_result={"all_detected": ["Python", "React", "FastAPI"], "by_category": {"Programming": ["Python"], "Frameworks": ["React", "FastAPI"]}, "total_count": 3},
            text="Ananya Student B.Tech CSE 2026 expected graduation bachelor college semester cgpa Python React FastAPI",
            ats_score=80,
            grammar_score=85,
            formatting_score=84,
        )
        assert fresher_scores["scores"]["fresherExperienceWaived"] is True
        fresher_12 = resume_optimization_engine.build_detailed_12_sections(
            ats_result={"overall_score": 80, "checks28": [{"id": "c1", "name": "Header", "status": "PASS"}]},
            scoring_result={"scores": fresher_scores["scores"]},
            grammar_result={"grammar_score": 85, "weak_words": []},
            formatting_result={"formatting_score": 84},
            original_structured={"summary": "B.Tech student", "experience": [], "projects": [], "education": [{"degree": "B.Tech", "institution": "IIT", "endDate": "2026"}]},
            detected_skills=["Python", "React"],
            experience_metrics={},
            job_description=None,
            changes=[],
        )
        exp_sec = next(s for s in fresher_12 if s["id"] == "experience_quality")
        proj_sec = next(s for s in fresher_12 if s["id"] == "project_quality")
        assert exp_sec["score"] is None
        assert proj_sec["score"] is None

        # Original uploaded binary file strictly isolated per user
        assert client.get(f"/api/v1/resume/analysis/{aid1}/original-file").status_code == 401
        assert client.get(
            f"/api/v1/resume/analysis/{aid1}/original-file",
            headers={"Authorization": f"Bearer {token_b}"},
        ).status_code == 403
        orig_file_resp = client.get(
            f"/api/v1/resume/analysis/{aid1}/original-file",
            headers={"Authorization": f"Bearer {token_a}"},
        )
        assert orig_file_resp.status_code == 200
        assert orig_file_resp.content.startswith(b"%PDF-")

        # Version history preserves Original Upload + AI Optimized Draft + allows saving User Edited Draft
        vers_resp = client.get(
            f"/api/v1/resume/analysis/{aid1}/versions",
            headers={"Authorization": f"Bearer {token_a}"},
        )
        assert vers_resp.status_code == 200
        labels = [v["label"] for v in vers_resp.json()["versions"]]
        assert "Original Upload" in labels
        assert "AI Optimized Draft" in labels

        save_ver_resp = client.post(
            f"/api/v1/resume/analysis/{aid1}/versions",
            headers={"Authorization": f"Bearer {token_a}"},
            json={"label": "User Edited Draft", "resume_data": a_payload["optimizedResume"]},
        )
        assert save_ver_resp.status_code == 200
        assert save_ver_resp.json()["version"]["version_number"] >= 3
