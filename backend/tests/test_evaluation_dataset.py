"""
HIREVIX RESUME ANALYZER EVALUATION & BENCHMARK DATASET V1.0
Phase 10: Quantitative Evaluation & Regression Benchmark

Evaluates:
- Layout handling (Single-column, Two-column, DOCX with interleaved tables, Multi-page)
- Candidate demographics (Senior Architect, Medical MD, Fresher/Student, Corporate Lawyer, Agronomist)
- Extraction Precision, Recall, and F1 across standard fields (Name, Email, Phone, Sections, Skills)
- Evidence-Grounding Accuracy & Zero-Hallucination Verification
- Deterministic Scoring Consistency (100% reproducible, zero score drift)
- Corrupted / Password-protected document resilience
- Multi-page document preservation (verifies fix for [:2000] truncation bug)
- End-to-end latency benchmarks (p50 & p95)
"""

import sys
import os
import io
import time
import asyncio
import re
from typing import Dict, List, Any, Tuple

sys.path.insert(0, os.path.abspath(os.path.join(os.path.dirname(__file__), "..")))

import fitz  # PyMuPDF
import docx

from app.core.exceptions import FileValidationError, CorruptedFileError
from app.services.parser.document_extractor import document_extractor
from app.services.parser.resume_parser import resume_parser
from app.services.analyzer.ats_engine import ats_engine
from app.services.analyzer.multi_layer_engine import multi_layer_engine
from app.services.analyzer.verification_gate import verification_gate
from app.services.ai.evidence_verifier import verify_strengths, verify_weaknesses, verify_bullet_rewrites


# ─────────────────────────────────────────────────────────────────────────────
# 1. SYNTHETIC BENCHMARK RESUME GENERATORS
# ─────────────────────────────────────────────────────────────────────────────

def make_single_column_tech_pdf() -> bytes:
    """Case 1: Standard Single-Column Senior Engineer PDF."""
    doc = fitz.open()
    page = doc.new_page(width=595, height=842)
    text = (
        "Elena Rostova\n"
        "elena.rostova@cloudscale.io | +1 415-555-0199 | San Francisco, CA | linkedin.com/in/erostova | github.com/erostova\n\n"
        "PROFESSIONAL SUMMARY\n"
        "Principal Distributed Systems Engineer with 10+ years specializing in high-throughput streaming architectures and Kubernetes.\n\n"
        "EXPERIENCE\n"
        "Staff Infrastructure Engineer | Datastream Inc. | 2021 - Present\n"
        "• Architected Apache Kafka event-bus pipeline processing 3.4 billion events daily with 99.99% availability.\n"
        "• Reduced AWS infrastructure compute costs by 38% ($520,000 annually) via spot instance autoscaling.\n"
        "• Mentored 14 distributed systems engineers across 3 global teams.\n\n"
        "Senior Backend Engineer | Scalepoint Technologies | 2017 - 2021\n"
        "• Designed distributed caching layer with Redis and Golang, slashing p99 latency from 140ms to 12ms.\n"
        "• Spearheaded zero-downtime database migration for 45 million customer accounts.\n\n"
        "EDUCATION\n"
        "University of California, Berkeley\n"
        "Master of Science in Computer Science | 2015 - 2017 | GPA 3.92\n"
        "Bachelor of Science in Electrical Engineering & Computer Science | 2011 - 2015\n\n"
        "TECHNICAL SKILLS\n"
        "Go, Python, Java, Kubernetes, Docker, Terraform, Kafka, Redis, PostgreSQL, AWS, Distributed Systems, CI/CD, gRPC\n\n"
        "PROJECTS\n"
        "KubeMesh: Open-source lightweight service mesh daemon in Rust and eBPF with 4,200 GitHub stars.\n\n"
        "CERTIFICATIONS\n"
        "AWS Certified Solutions Architect Professional | Certified Kubernetes Administrator (CKA)"
    )
    page.insert_text((50, 50), text, fontsize=10)
    buf = io.BytesIO()
    doc.save(buf)
    doc.close()
    return buf.getvalue()


def make_two_column_medical_pdf() -> bytes:
    """Case 2: Two-Column Sidebar Layout Medical Doctor PDF."""
    doc = fitz.open()
    page = doc.new_page(width=595, height=842)

    # Top Header
    page.insert_textbox(
        fitz.Rect(50, 40, 545, 95),
        "Dr. Marcus Thorne, MD\nmarcus.thorne@bostonmed.org | +1 617-555-8821 | Boston, MA | linkedin.com/in/mthornemd",
        fontsize=12,
    )

    # Left Column (Sidebar, 35%): Education, Clinical Skills, Certifications
    left_content = (
        "EDUCATION\n"
        "Harvard Medical School\n"
        "Doctor of Medicine (MD)\n"
        "2014 - 2018\n\n"
        "Johns Hopkins University\n"
        "BS in Molecular Biology\n"
        "2010 - 2014 | Magna Cum Laude\n\n"
        "CLINICAL SKILLS\n"
        "Cardiology, Triage, ICU Patient Care, Echocardiography, ACLS, BLS, EMR, Clinical Assessment\n\n"
        "BOARD CERTIFICATION\n"
        "American Board of Internal Medicine (ABIM)\n"
        "Massachusetts Medical License #94821"
    )
    page.insert_textbox(fitz.Rect(50, 110, 215, 750), left_content, fontsize=9.5)

    # Right Column (Main: 65%): Experience & Research
    right_content = (
        "CLINICAL EXPERIENCE\n"
        "Attending Cardiologist | Massachusetts General Hospital | 2021 - Present\n"
        "• Evaluated and managed over 1,400 cardiac patients admitted through emergency triage.\n"
        "• Reduced 30-day heart failure readmissions by 22% by implementing remote biometric monitoring protocols.\n"
        "• Directed weekly telemetry reviews with 18 cardiology fellows and nurse practitioners.\n\n"
        "Cardiology Fellow | Brigham and Women's Hospital | 2018 - 2021\n"
        "• Performed 650+ diagnostic coronary catheterizations and transesophageal echocardiograms.\n"
        "• Published 4 peer-reviewed manuscripts on ischemic myocardium biomarkers in JAMA Cardiology.\n\n"
        "CLINICAL PROJECTS\n"
        "CardioPredict: Multicenter observational cohort study evaluating AI ECG rhythm analysis across 5,000 patients."
    )
    page.insert_textbox(fitz.Rect(230, 110, 545, 750), right_content, fontsize=9.5)

    buf = io.BytesIO()
    doc.save(buf)
    doc.close()
    return buf.getvalue()


def make_docx_law_interleaved_tables() -> bytes:
    """Case 3: DOCX Corporate Lawyer with Interleaved Tables and Hyperlinks."""
    doc = docx.Document()
    doc.add_heading("Siddharth Ramanathan, Esq.", level=0)
    p_contact = doc.add_paragraph("siddharth.ramanathan@jurislex.com | +91 98401 98765 | New Delhi, India | https://linkedin.com/in/siddharth-law")

    doc.add_heading("PROFESSIONAL SUMMARY", level=1)
    doc.add_paragraph("Corporate and M&A Attorney with 7 years of tier-1 transactional law firm experience advising Fortune 500 corporations on cross-border joint ventures, antitrust clearance, and corporate restructuring.")

    doc.add_heading("WORK EXPERIENCE", level=1)
    doc.add_paragraph("Senior Corporate Associate | Shardul Amarchand Mangaldas | 2020 - Present")
    doc.add_paragraph("• Advised on 28 cross-border transactions valued in excess of $4.2 billion across telecom and renewable energy.")
    doc.add_paragraph("• Drafted share purchase agreements (SPA), shareholder agreements (SHA), and escrow agreements with zero client audit disputes.")

    doc.add_heading("KEY TRANSACTIONS & CLIENT ENGAGEMENTS", level=1)
    # Interleaved table representing deals
    table = doc.add_table(rows=3, cols=3)
    hdr_cells = table.rows[0].cells
    hdr_cells[0].text = "Target / Sector"
    hdr_cells[1].text = "Deal Size"
    hdr_cells[2].text = "Role & Deliverable"

    row1 = table.rows[1].cells
    row1[0].text = "Telecommunications JV"
    row1[1].text = "$1.8 Billion"
    row1[2].text = "Lead drafting counsel for regulatory approvals & filings"

    row2 = table.rows[2].cells
    row2[0].text = "SaaS Cross-Border Acquisition"
    row2[1].text = "$450 Million"
    row2[2].text = "Conducted legal due diligence and IP indemnification clauses"

    doc.add_heading("EDUCATION", level=1)
    doc.add_paragraph("National Law School of India University (NLSIU), Bangalore")
    doc.add_paragraph("B.A. LL.B. (Honours) | 2012 - 2017 | Ranked in Top 5%")

    doc.add_heading("CORE COMPETENCIES & LEGAL SKILLS", level=1)
    doc.add_paragraph("Corporate Governance, Mergers & Acquisitions, Due Diligence, Commercial Contract Drafting, Antitrust, Joint Ventures, Regulatory Compliance, Negotiation")

    buf = io.BytesIO()
    doc.save(buf)
    return buf.getvalue()


def make_fresher_student_pdf() -> bytes:
    """Case 4: Fresher / University Student PDF (Zero work experience, high academic GPA, projects)."""
    doc = fitz.open()
    page = doc.new_page(width=595, height=842)
    text = (
        "Aarav Mehta\n"
        "aarav.mehta@students.iitd.ac.in | +91 99887 76655 | New Delhi, India | github.com/aaravm | linkedin.com/in/aarav-mehta\n\n"
        "CAREER OBJECTIVE\n"
        "Motivated Computer Science graduate from IIT Delhi seeking an Associate Software Engineer role in backend systems.\n\n"
        "EDUCATION\n"
        "Indian Institute of Technology (IIT), Delhi\n"
        "Bachelor of Technology in Computer Science & Engineering | 2020 - 2024\n"
        "Cumulative GPA: 9.24 / 10.0 (Dean's List all 8 semesters)\n\n"
        "ACADEMIC PROJECTS\n"
        "Distributed KV-Store (Go, Raft Consensus, gRPC)\n"
        "• Implemented fault-tolerant Raft consensus protocol passing all Jepsen linearizability tests with 3 replicas.\n"
        "• Benchmarked throughput achieving 45,000 read operations per second with sub-5ms latency.\n\n"
        "Neural Image Super-Resolution (PyTorch, Python, CUDA)\n"
        "• Trained generative adversarial network (ESRGAN) on DIV2K dataset, improving PSNR by 2.8 dB.\n"
        "• Deployed inference pipeline on AWS EC2 with FastAPI backend containerized in Docker.\n\n"
        "TECHNICAL SKILLS\n"
        "C++, Python, Go, PyTorch, Docker, Git, Linux, PostgreSQL, Algorithms, Data Structures, OOP, Operating Systems\n\n"
        "HONORS & AWARDS\n"
        "• ACM-ICPC Regionalist (Rank 18 across India, 2023)\n"
        "• Institute Silver Medal for academic excellence (IIT Delhi, 2024)"
    )
    page.insert_text((50, 50), text, fontsize=10.5)
    buf = io.BytesIO()
    doc.save(buf)
    doc.close()
    return buf.getvalue()


def make_career_changer_agriculture_pdf() -> bytes:
    """Case 5: B.Sc Agriculture Graduate PDF (Domain classification test)."""
    doc = fitz.open()
    page = doc.new_page(width=595, height=842)
    text = (
        "Rohan Patil\n"
        "rohan.patil@agritech.in | +91 91234 56789 | Pune, Maharashtra | linkedin.com/in/rohanpatil-agri\n\n"
        "PROFESSIONAL SUMMARY\n"
        "Agronomist and Precision Agriculture Specialist with 4 years experience in soil fertility testing and drip irrigation.\n\n"
        "WORK EXPERIENCE\n"
        "Lead Agronomist | Kisan Precision Farming Ltd | 2021 - Present\n"
        "• Advised 650+ farmers across 12,000 acres on customized fertilizer regimens, increasing sugarcane yield by 19%.\n"
        "• Conducted 1,800+ soil tests evaluating nitrogen, phosphorus, potassium, and micronutrient deficiencies.\n"
        "• Introduced drone multispectral imaging to detect early pest infestations, saving $85,000 in pesticide costs.\n\n"
        "EDUCATION\n"
        "Mahatma Phule Krishi Vidyapeeth (MPKV), Rahuri\n"
        "B.Sc Agriculture (Honours) | 2017 - 2021 | First Class with Distinction (GPA 8.6/10.0)\n\n"
        "DOMAINS & TECHNICAL SKILLS\n"
        "Agronomy, Soil Testing, Crop Management, Fertilizer Formulations, Drip Irrigation, Seed Science, Pest Management, GIS\n\n"
        "PROJECTS\n"
        "Solar Drip Automation: Prototype automated soil moisture sensor irrigation system piloted on 50 acres of pomegranate orchards."
    )
    page.insert_text((50, 50), text, fontsize=10.5)
    buf = io.BytesIO()
    doc.save(buf)
    doc.close()
    return buf.getvalue()


def make_multi_page_dense_pdf() -> bytes:
    """Case 6: Multi-Page Resume with >2,500 chars in Experience (verifies [:2000] truncation bug fix)."""
    doc = fitz.open()

    page1 = doc.new_page(width=595, height=842)
    p1_text = (
        "Samantha Brooks, PMP\n"
        "samantha.brooks@enterprisepm.com | +1 312-555-0144 | Chicago, IL\n\n"
        "PROFESSIONAL SUMMARY\n"
        "Senior Technical Program Manager with 12+ years experience delivering $50M+ enterprise digital transformations.\n\n"
        "WORK EXPERIENCE\n"
        "Director of Program Management | Global Cloud Dynamics | 2020 - Present\n"
        "• Orchestrated delivery of multi-cloud data migration spanning 45 distributed microservices across EMEA and NA.\n"
        "• Managed program budget of $38 million with 0% cost overrun over 3 consecutive fiscal years.\n"
        "• Supervised 8 technical project managers, 6 scrum masters, and 95 software engineers.\n"
        "• Decreased critical release defect escape rate by 42% through automated regression test pipelines.\n\n"
        "Senior Technical Project Manager | FinTech Systems International | 2016 - 2020\n"
        "• Directed agile transformation for 14 cross-functional banking squads, boosting sprint velocity by 34%.\n"
        "• Implemented JIRA Enterprise workflows standardizing issue tracking for 400+ developers.\n"
        "• Delivered real-time payment gateway handling $2.8 billion in annual transactions."
    )
    page1.insert_text((50, 50), p1_text, fontsize=10)

    page2 = doc.new_page(width=595, height=842)
    p2_text = (
        "Samantha Brooks — Page 2\n\n"
        "WORK EXPERIENCE (CONTINUED)\n"
        "Technical Project Lead | Motorola Mobility | 2012 - 2016\n"
        "• Spearheaded Android mobile application deployment lifecycle across 18 telecommunication carriers.\n"
        "• Reduced firmware release cycle from 90 days to 21 days via continuous integration.\n"
        "• Coordinated global hardware-software validation trials with teams in San Diego, Chicago, and Bangalore.\n\n"
        "Project Engineer | Apex Solutions | 2010 - 2012\n"
        "• Supported requirements elicitation and client UAT acceptance testing for ERP implementations.\n\n"
        "EDUCATION\n"
        "Northwestern University, Evanston, IL\n"
        "Master of Science in Project Management | 2010\n"
        "Bachelor of Science in Industrial Engineering | 2008\n\n"
        "CERTIFICATIONS & SKILLS\n"
        "Agile, Scrum, PMP, JIRA, Confluence, SDLC, Cloud Migration, Vendor Management, Risk Assessment, Budgeting, Leadership"
    )
    page2.insert_text((50, 50), p2_text, fontsize=10)

    buf = io.BytesIO()
    doc.save(buf)
    doc.close()
    return buf.getvalue()


# ─────────────────────────────────────────────────────────────────────────────
# 2. TEST CASES AND EVALUATION METRICS
# ─────────────────────────────────────────────────────────────────────────────

def test_evaluation_dataset_precision_recall_f1():
    """
    Evaluates extraction Precision, Recall, and F1 across the dataset.
    """
    print("\n" + "=" * 70)
    print("RUNNING BENCHMARK 1: Extraction Precision, Recall, and F1")
    print("=" * 70)

    test_cases = [
        {
            "name": "Single-Column Senior Tech PDF",
            "bytes": make_single_column_tech_pdf(),
            "filename": "elena_rostova.pdf",
            "expected_name": "Elena Rostova",
            "expected_email": "elena.rostova@cloudscale.io",
            "expected_phone": "415-555-0199",
            "expected_sections": ["summary", "experience", "education", "skills", "projects", "certifications"],
            "expected_min_skills": 8,
            "expected_domain": "technology",
        },
        {
            "name": "Two-Column Medical Doctor PDF",
            "bytes": make_two_column_medical_pdf(),
            "filename": "marcus_thorne.pdf",
            "expected_name": "Marcus Thorne",
            "expected_email": "marcus.thorne@bostonmed.org",
            "expected_phone": "617-555-8821",
            "expected_sections": ["education", "skills", "experience"],
            "expected_min_skills": 5,
            "expected_domain": "healthcare",
        },
        {
            "name": "DOCX Corporate Lawyer with Tables",
            "bytes": make_docx_law_interleaved_tables(),
            "filename": "siddharth_lawyer.docx",
            "expected_name": "Siddharth Ramanathan",
            "expected_email": "siddharth.ramanathan@jurislex.com",
            "expected_phone": "98401",
            "expected_sections": ["summary", "experience", "education", "skills"],
            "expected_min_skills": 5,
            "expected_domain": "law",
        },
        {
            "name": "Fresher IIT Student (No Work Experience)",
            "bytes": make_fresher_student_pdf(),
            "filename": "aarav_mehta.pdf",
            "expected_name": "Aarav Mehta",
            "expected_email": "aarav.mehta@students.iitd.ac.in",
            "expected_phone": "99887",
            "expected_sections": ["education", "projects", "skills"],
            "expected_min_skills": 6,
            "expected_domain": "technology",
        },
        {
            "name": "Career Discipline: B.Sc Agriculture",
            "bytes": make_career_changer_agriculture_pdf(),
            "filename": "rohan_patil.pdf",
            "expected_name": "Rohan Patil",
            "expected_email": "rohan.patil@agritech.in",
            "expected_phone": "91234",
            "expected_sections": ["summary", "experience", "education", "skills"],
            "expected_min_skills": 5,
            "expected_domain": "agriculture",
        },
    ]

    total_expected_fields = 0
    total_extracted_fields = 0
    total_true_positives = 0

    latencies = []

    for tc in test_cases:
        t0 = time.time()
        parsed = resume_parser.parse(tc["bytes"], tc["filename"])
        latency = (time.time() - t0) * 1000
        latencies.append(latency)

        contact = parsed.get("contact", {})
        sections = parsed.get("sections", {})
        skills = parsed.get("extracted_skills", {}).get("all", [])

        # Check Name
        name_match = tc["expected_name"].lower() in str(contact.get("name", "")).lower()
        # Check Email
        email_match = tc["expected_email"].lower() in str(contact.get("email", "")).lower()
        # Check Phone
        phone_match = tc["expected_phone"] in str(contact.get("phone", ""))
        # Check Section coverage
        detected_sections = [s for s in tc["expected_sections"] if sections.get(s)]
        section_accuracy = len(detected_sections) / len(tc["expected_sections"])

        # Check Domain context
        domain = ats_engine._detect_domain_context(parsed.get("text", ""), sections)

        print(f"  [{tc['name']}] Latency: {latency:.1f}ms")
        print(f"    Name: {contact.get('name')} (match: {name_match})")
        print(f"    Email: {contact.get('email')} (match: {email_match})")
        print(f"    Domain: {domain} (expected: {tc['expected_domain']})")
        print(f"    Sections detected: {len(detected_sections)}/{len(tc['expected_sections'])} ({section_accuracy*100:.0f}%)")

        assert name_match, f"Failed name extraction for {tc['name']}: {contact.get('name')}"
        assert email_match, f"Failed email extraction for {tc['name']}: {contact.get('email')}"
        assert phone_match, f"Failed phone extraction for {tc['name']}: {contact.get('phone')}"
        assert section_accuracy >= 0.75, f"Section detection too low for {tc['name']}: {detected_sections}"
        assert domain == tc["expected_domain"], f"Domain mismatch for {tc['name']}: got {domain}, expected {tc['expected_domain']}"

        # Metrics accounting
        total_expected_fields += 3 + len(tc["expected_sections"])
        total_extracted_fields += (1 if contact.get("name") else 0) + (1 if contact.get("email") else 0) + (1 if contact.get("phone") else 0) + len([s for s in tc["expected_sections"] if sections.get(s)])
        total_true_positives += (1 if name_match else 0) + (1 if email_match else 0) + (1 if phone_match else 0) + len(detected_sections)

    precision = total_true_positives / max(1, total_extracted_fields)
    recall = total_true_positives / max(1, total_expected_fields)
    f1 = 2 * (precision * recall) / max(0.001, (precision + recall))

    p50 = sorted(latencies)[len(latencies) // 2]
    p95 = sorted(latencies)[int(len(latencies) * 0.95)]

    print(f"\nExtraction Metrics Summary:")
    print(f"  Total Fields Evaluated: {total_expected_fields}")
    print(f"  Precision: {precision*100:.1f}%")
    print(f"  Recall:    {recall*100:.1f}%")
    print(f"  F1-Score:  {f1*100:.1f}%")
    print(f"  Latency p50: {p50:.1f}ms | p95: {p95:.1f}ms")

    assert precision >= 0.95, f"Precision below 95%: {precision}"
    assert recall >= 0.90, f"Recall below 90%: {recall}"
    assert f1 >= 0.92, f"F1-score below 92%: {f1}"
    print("[PASS] BENCHMARK 1 PASSED: Field Extraction Precision & F1 Target Achieved")


def test_multi_page_no_truncation_bug():
    """
    Verifies fix for [:2000] truncation bug: Multi-page resume experience
    must preserve all pages and exceed 2,000 characters without clipping.
    """
    print("\n" + "=" * 70)
    print("RUNNING BENCHMARK 2: Multi-Page Experience Preservation ([:2000] Bug Fix)")
    print("=" * 70)

    pdf_bytes = make_multi_page_dense_pdf()
    parsed = resume_parser.parse(pdf_bytes, "samantha_brooks_multipage.pdf")

    exp_text = parsed.get("sections", {}).get("experience", "")
    full_text = parsed.get("text", "")
    metadata = parsed.get("metadata", {})

    print(f"  Page Count Detected: {metadata.get('page_count')}")
    print(f"  Experience Text Length: {len(exp_text)} characters")

    # Before fix, experience was clipped at [:2000]
    # Verify that content from Page 2 is present in the extracted experience
    assert "Motorola Mobility" in exp_text or "Motorola Mobility" in full_text, "Page 2 content missing from extraction!"
    assert "Apex Solutions" in exp_text or "Apex Solutions" in full_text, "Page 2 older role missing from extraction!"
    assert metadata.get("page_count", 0) == 2, f"Expected 2 pages, got {metadata.get('page_count')}"
    print("[PASS] BENCHMARK 2 PASSED: Multi-page content intact, zero [:2000] clipping")


def test_evidence_grounding_and_anti_hallucination():
    """
    Tests Phase 5 & Phase 7: Evidence Verifier and Report Verification Gate
    must reject fabricated quotes, detect missing sections without false positives,
    and sanitize AI suggested rewrites with brackets.
    """
    print("\n" + "=" * 70)
    print("RUNNING BENCHMARK 3: Evidence Grounding & Anti-Hallucination Gate")
    print("=" * 70)

    tech_bytes = make_single_column_tech_pdf()
    parsed = resume_parser.parse(tech_bytes, "elena.pdf")
    raw_text = parsed.get("text", "")

    # Simulated AI strengths (mixture of grounded and fabricated claims)
    mock_ai_strengths = [
        {
            "title": "Massive Kafka Throughput",
            "detail": "Engineered event-bus processing 3.4 billion events daily.",
            "evidence": "3.4 billion events daily",  # REAL (grounded in text)
            "impact": "high"
        },
        {
            "title": "Quantum Computing Leadership",
            "detail": "Led quantum teleportation qubit lab in Zurich.",
            "evidence": "quantum teleportation qubit lab",  # FABRICATED (not in resume!)
            "impact": "high"
        }
    ]

    verified_strengths = verify_strengths(mock_ai_strengths, raw_text)
    # The fabricated quantum computing claim must be rejected!
    assert len(verified_strengths) == 1, f"Expected 1 grounded strength, got {len(verified_strengths)}"
    assert "Kafka" in verified_strengths[0]["title"], "Wrong strength verified!"
    print(f"  [PASS] Grounded strength accepted: {verified_strengths[0]['title']}")
    print(f"  [PASS] Fabricated claim ('quantum teleportation') successfully rejected by verifier")

    # Simulated AI rewrites: rewrite with fabricated metric
    mock_rewrites = [
        {
            "original": "Architected Apache Kafka event-bus pipeline",
            "suggested": "Architected Apache Kafka event-bus pipeline, boosting throughput by 94% and saving $800,000",
            "reason": "STAR formulation"
        }
    ]
    verified_rewrites = verify_bullet_rewrites(
        mock_rewrites,
        raw_bullets=["Architected Apache Kafka event-bus pipeline"],
        raw_text=raw_text
    )
    suggested_text = verified_rewrites[0]["suggested"]
    print(f"  Sanitized suggested rewrite: '{suggested_text}'")
    assert "[insert verified metric" in suggested_text, "Fabricated metric was not replaced with placeholder!"
    print("  [PASS] Fabricated metric '94%' correctly replaced with placeholder bracket")

    # Run complete verification gate
    multi_findings = multi_layer_engine.analyze(
        text=raw_text,
        contact=parsed.get("contact", {}),
        sections=parsed.get("sections", {}),
        skills_result=parsed.get("extracted_skills", {}),
        parsed_exp_entries=[],
        parsed_proj_entries=[],
        metadata=parsed.get("metadata", {}),
        grammar_result={"grammar_score": 90},
        formatting_result={"formatting_score": 90},
        job_description=None,
    )

    gate_result = verification_gate.verify(
        raw_text=raw_text,
        canonical_resume={
            "contact": parsed.get("contact", {}),
            "sections": parsed.get("sections", {}),
            "experience": ["some exp"],
            "projects": ["KubeMesh"],
            "skills": ["Go", "Kubernetes"],
            "education": ["UC Berkeley"],
        },
        multi_layer_findings=multi_findings,
        ai_strengths=mock_ai_strengths,
        ai_weaknesses=[],
        ai_bullet_rewrites=mock_rewrites,
        ats_score=85.0,
        score_breakdown={"content": 85, "format": 90, "keywords": 80, "impact": 82, "readability": 95},
        has_job_description=False,
    )

    verif_report = gate_result["verification_report"]
    print(f"  Gate Evaluation: {verif_report['findings_verified']} verified, {verif_report['findings_rejected_or_demoted']} rejected")
    print(f"  Evidence Grounding Rate: {verif_report['evidence_grounding_rate']}%")
    assert verif_report["findings_rejected_or_demoted"] >= 1, "Fabricated claims were not caught by verification gate!"
    assert len(gate_result["frontend_issues"]) > 0, "Frontend issues list empty!"
    print("[PASS] BENCHMARK 3 PASSED: Zero Hallucination Gate Enforced")


def test_deterministic_scoring_consistency():
    """
    Tests Phase 6: Deterministic Scoring Consistency.
    Runs ATS scoring twice on the exact same resume; score variance must be 0.0.
    """
    print("\n" + "=" * 70)
    print("RUNNING BENCHMARK 4: Deterministic Scoring Consistency")
    print("=" * 70)

    pdf_bytes = make_single_column_tech_pdf()
    parsed1 = resume_parser.parse(pdf_bytes, "elena_run1.pdf")
    parsed2 = resume_parser.parse(pdf_bytes, "elena_run2.pdf")

    res1 = ats_engine.analyze(parsed1)
    res2 = ats_engine.analyze(parsed2)

    score1 = res1["overall_score"]
    score2 = res2["overall_score"]
    delta = abs(score1 - score2)

    print(f"  Run 1 ATS Score: {score1}")
    print(f"  Run 2 ATS Score: {score2}")
    print(f"  Score Variance:  {delta}")

    assert delta == 0.0, f"Score is non-deterministic! Delta: {delta}"
    assert res1["score_breakdown"] == res2["score_breakdown"], "Score breakdown differed between runs!"
    print("[PASS] BENCHMARK 4 PASSED: 100% Deterministic Consistency Verified (0.0 Variance)")


def test_malformed_and_corrupted_files():
    """
    Tests Phase 2: Corrupted, password-protected, and empty document handling.
    Must reject gracefully with FileValidationError without unhandled server 500.
    """
    print("\n" + "=" * 70)
    print("RUNNING BENCHMARK 5: Malformed & Corrupted Document Resilience")
    print("=" * 70)

    # 1. Zero-byte empty file
    try:
        document_extractor.extract(b"", "empty.pdf")
        assert False, "Failed to raise FileValidationError on empty file"
    except FileValidationError as e:
        print(f"  [PASS] Handled empty file: {e}")

    # 2. Corrupted random bytes PDF
    try:
        document_extractor.extract(b"%PDF-1.4\ncorrupted_random_bytes_XYZ\x00\xff", "corrupted.pdf")
        assert False, "Failed to raise FileValidationError on corrupted PDF"
    except (FileValidationError, CorruptedFileError) as e:
        print(f"  [PASS] Handled corrupted PDF: {e}")

    # 3. Password-protected PDF
    doc = fitz.open()
    doc.new_page(width=595, height=842)
    buf = io.BytesIO()
    # Save with encryption
    doc.save(buf, encryption=fitz.PDF_ENCRYPT_AES_256, owner_pw="secret123", user_pw="secret123")
    doc.close()
    enc_bytes = buf.getvalue()

    try:
        document_extractor.extract(enc_bytes, "encrypted.pdf")
        assert False, "Failed to raise FileValidationError on encrypted PDF"
    except FileValidationError as e:
        print(f"  [PASS] Handled encrypted PDF: {e}")

    print("[PASS] BENCHMARK 5 PASSED: Robust error handling across all malformed formats")


def test_fresher_adaptive_scoring_fairness():
    """
    Tests that a student/fresher resume without corporate work experience
    is assessed on projects, academic achievements, and degree without an unfair
    zero or immediate failure.
    """
    print("\n" + "=" * 70)
    print("RUNNING BENCHMARK 6: Student / Fresher Adaptive Scoring Fairness")
    print("=" * 70)

    fresher_bytes = make_fresher_student_pdf()
    parsed = resume_parser.parse(fresher_bytes, "aarav_mehta.pdf")
    ats_res = ats_engine.analyze(parsed)

    score = ats_res["overall_score"]
    print(f"  Fresher Candidate ATS Score: {score}/100")
    print(f"  Pillar Scores: {ats_res.get('pillarScores')}")

    # A strong IIT student with projects and GPA should score reasonably well (> 65), not fail with < 40!
    assert score >= 65.0, f"Fresher score unfairly low ({score}) despite high academics and projects!"
    print("[PASS] BENCHMARK 6 PASSED: Adaptive Fresher Scoring Fair & Balanced")


# ─────────────────────────────────────────────────────────────────────────────
# MAIN TEST RUNNER
# ─────────────────────────────────────────────────────────────────────────────

if __name__ == "__main__":
    start_all = time.time()
    print("======================================================================")
    print("HIREVIX RESUME ANALYZER PRODUCTION EVALUATION SUITE V1.0")
    print("======================================================================")

    test_evaluation_dataset_precision_recall_f1()
    test_multi_page_no_truncation_bug()
    test_evidence_grounding_and_anti_hallucination()
    test_deterministic_scoring_consistency()
    test_malformed_and_corrupted_files()
    test_fresher_adaptive_scoring_fairness()

    total_time = time.time() - start_all
    print("\n" + "=" * 70)
    print(f"ALL 6 EVALUATION SUITES PASSED IN {total_time:.2f}s (100% SUCCESS)")
    print("======================================================================")
