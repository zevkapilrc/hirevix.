"""
Unit tests for HIREVIX Extraction Agent V1.0 (Increment 1.1).
Tests typed Pydantic schema validation, layout disambiguation,
character offset grounding spans, and calibrated confidence metrics.
"""

import sys
import os

# Ensure backend root is in sys.path
sys.path.insert(0, os.path.abspath(os.path.join(os.path.dirname(__file__), "..")))

from app.services.parser.extraction_schema import (
    StructuredResumeExtraction,
    ValidationStatus,
    SourceSpan,
)
from app.services.parser.extraction_agent import extraction_agent


SAMPLE_RESUME = """
ALEXANDER WRIGHT
Staff Software Engineer | Cloud Architect
Email: alexander.wright@hirevix.io | Phone: +1 (415) 555-0199
Location: Seattle, WA | LinkedIn: linkedin.com/in/alexwright | GitHub: github.com/alexwright

PROFESSIONAL SUMMARY
Distinguished Staff Software Engineer with 8+ years of engineering experience architecting scalable distributed backends, real-time telemetry systems, and resilient event streaming pipelines.

EXPERIENCE
Global Cloud Systems | Senior Distributed Systems Engineer
• Architected high-throughput ingestion pipeline using Apache Kafka and Go, handling 250,000+ events per second with 99.999% uptime.
• Reduced monthly AWS infrastructure spend by 38% ($45,000/month savings) by migrating monolith to Kubernetes clusters on EKS.
• Mentored a team of 12 software engineers across 3 geographic regions.

Staff Software Engineer, NextGen Data Corp.
• Spearheaded automated continuous integration pipeline reducing deployment time by 65%.
• Deployed real-time query cache in Redis, reducing p99 API latency from 450ms to 28ms.

PROJECTS
HyperScale DB | Go, Raft, RocksDB
• Built distributed consensus key-value database achieving 10,000+ IOPS under network partition scenarios.
• Published open-source benchmark suite with 1,200+ GitHub stars.

EDUCATION
B.S. in Computer Science
University of Washington | 2014 - 2018

SKILLS
Go, Python, TypeScript, Kubernetes, Docker, AWS, Kafka, Redis, PostgreSQL, Distributed Systems, Microservices, gRPC
"""


def test_extraction_schema_validity():
    """Verify complete extraction conforms to strict Pydantic StructuredResumeExtraction schema."""
    result = extraction_agent.extract(
        raw_text=SAMPLE_RESUME,
        detected_sections={
            "summary": "Distinguished Staff Software Engineer with 8+ years...",
            "experience": "Global Cloud Systems | Senior Distributed Systems Engineer\n• Architected high-throughput ingestion pipeline using Apache Kafka and Go, handling 250,000+ events per second with 99.999% uptime.\n• Reduced monthly AWS infrastructure spend by 38% ($45,000/month savings) by migrating monolith to Kubernetes clusters on EKS.\n• Mentored a team of 12 software engineers across 3 geographic regions.\n\nStaff Software Engineer, NextGen Data Corp.\n• Spearheaded automated continuous integration pipeline reducing deployment time by 65%.\n• Deployed real-time query cache in Redis, reducing p99 API latency from 450ms to 28ms.",
            "projects": "HyperScale DB | Go, Raft, RocksDB\n• Built distributed consensus key-value database achieving 10,000+ IOPS under network partition scenarios.\n• Published open-source benchmark suite with 1,200+ GitHub stars.",
            "education": "B.S. in Computer Science\nUniversity of Washington | 2014 - 2018",
            "skills": "Go, Python, TypeScript, Kubernetes, Docker, AWS, Kafka, Redis, PostgreSQL, Distributed Systems, Microservices, gRPC",
        },
        contact_hints={
            "name": "ALEXANDER WRIGHT",
            "email": "alexander.wright@hirevix.io",
            "phone": "+1 (415) 555-0199",
            "location": "Seattle, WA",
            "title": "Staff Software Engineer",
            "linkedin": "https://linkedin.com/in/alexwright",
            "github": "https://github.com/alexwright",
        },
        extracted_skills={
            "languages": ["Go", "Python", "TypeScript"],
            "cloud_devops": ["Kubernetes", "Docker", "AWS"],
            "databases": ["PostgreSQL", "Redis", "Kafka"],
        },
        ocr_used=False,
    )

    assert isinstance(result, StructuredResumeExtraction)
    assert result.contact.name.value == "ALEXANDER WRIGHT"
    assert result.contact.email.value == "alexander.wright@hirevix.io"
    assert result.contact.email.confidence >= 0.95
    assert result.contact.email.validation_status == ValidationStatus.VALID


def test_grounding_spans_exact_offsets():
    """Verify that extracted source spans accurately slice verbatim quotes from raw text."""
    result = extraction_agent.extract(
        raw_text=SAMPLE_RESUME,
        contact_hints={"email": "alexander.wright@hirevix.io", "name": "ALEXANDER WRIGHT"},
    )

    email_span = result.contact.email.source_span
    assert email_span is not None
    assert email_span.start_char >= 0
    assert email_span.end_char > email_span.start_char
    # Verbatim assertion: slicing raw_text with offsets MUST reproduce the exact quote
    sliced_text = SAMPLE_RESUME[email_span.start_char:email_span.end_char]
    assert sliced_text == "alexander.wright@hirevix.io"
    assert email_span.exact_quote == "alexander.wright@hirevix.io"


def test_layout_disambiguation_forward_and_inverted():
    """Verify entity disambiguation correctly separates Role vs Company regardless of layout order."""
    # Test case 1: Company first, Title second (Company | Title)
    title_1, comp_1, conf_1, was_amb_1, note_1 = extraction_agent.disambiguate_role_and_company(
        "Global Cloud Systems", "Senior Distributed Systems Engineer"
    )
    assert title_1 == "Senior Distributed Systems Engineer"
    assert comp_1 == "Global Cloud Systems"
    assert was_amb_1 is True
    assert conf_1 >= 0.85

    # Test case 2: Title first, Company second (Title, Company)
    title_2, comp_2, conf_2, was_amb_2, note_2 = extraction_agent.disambiguate_role_and_company(
        "Staff Software Engineer", "NextGen Data Corp."
    )
    assert title_2 == "Staff Software Engineer"
    assert comp_2 == "NextGen Data Corp."
    assert was_amb_2 is True
    assert conf_2 >= 0.85


def test_bullet_metrics_detection():
    """Verify that quantified metrics in experience bullets are grounded and extracted."""
    sections = {
        "experience": "Global Cloud Systems | Senior Distributed Systems Engineer\n• Architected high-throughput ingestion pipeline using Apache Kafka and Go, handling 250,000+ events per second with 99.999% uptime.\n• Reduced monthly AWS infrastructure spend by 38% ($45,000/month savings) by migrating monolith to Kubernetes clusters on EKS."
    }
    result = extraction_agent.extract(
        raw_text=SAMPLE_RESUME,
        detected_sections=sections,
    )

    assert len(result.work_experience) >= 1
    exp = result.work_experience[0]
    assert len(exp.bullets) == 2
    # Metrics should detect 38% and $45,000
    metrics_str = " ".join(exp.metrics_found)
    assert "38%" in metrics_str
    assert "$45,000" in metrics_str


def test_low_confidence_flagging():
    """Verify that ambiguous or missing fields are tagged with low confidence and flagged."""
    # Sparse text with missing contact and obscure experience header
    sparse_text = "Acme 2020\nWorked on stuff."
    result = extraction_agent.extract(
        raw_text=sparse_text,
        detected_sections={"experience": "Acme 2020\nWorked on stuff."},
        contact_hints={},
    )

    assert len(result.low_confidence_fields) > 0
    # Experience title should be flagged as low confidence or needs confirmation
    assert any("experience" in f for f in result.low_confidence_fields)


def test_empty_document_handling():
    """Verify empty document degrades gracefully without crashing."""
    result = extraction_agent.extract(raw_text="")
    assert isinstance(result, StructuredResumeExtraction)
    assert result.overall_extraction_confidence == 0.0
    assert "document_empty" in result.low_confidence_fields


if __name__ == "__main__":
    print("Running test_extraction_schema_validity...")
    test_extraction_schema_validity()
    print("PASS: test_extraction_schema_validity")

    print("Running test_grounding_spans_exact_offsets...")
    test_grounding_spans_exact_offsets()
    print("PASS: test_grounding_spans_exact_offsets")

    print("Running test_layout_disambiguation_forward_and_inverted...")
    test_layout_disambiguation_forward_and_inverted()
    print("PASS: test_layout_disambiguation_forward_and_inverted")

    print("Running test_bullet_metrics_detection...")
    test_bullet_metrics_detection()
    print("PASS: test_bullet_metrics_detection")

    print("Running test_low_confidence_flagging...")
    test_low_confidence_flagging()
    print("PASS: test_low_confidence_flagging")

    print("Running test_empty_document_handling...")
    test_empty_document_handling()
    print("PASS: test_empty_document_handling")

    print("\nALL 6 EXTRACTION AGENT UNIT TESTS PASSED SUCCESSFULLY!")
