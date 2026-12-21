"""
Automated Verification & Benchmark Suite for Hirevix Universal Resume Extraction Engine.
Tests universal file formats, magic-byte security, Unicode/Tamil preservation,
unclassified content preservation, completeness auditing, and CER/WER benchmark metrics.
"""

import io
import zipfile
import pytest

from app.core.exceptions import UnsupportedFileTypeError, CorruptedFileError
from app.services.parser.document_intake import DocumentIntakeService, detect_magic_format
from app.services.parser.document_extractor import DocumentExtractor
from app.services.parser.extraction_schema import SourceSpan
from app.services.parser.universal_completeness import (
    audit_extraction_completeness,
    compute_benchmark_metrics,
)


def _make_odt_bytes(paragraphs: list[str], link: str = "https://github.com/example") -> bytes:
    buf = io.BytesIO()
    p_xml = "".join(f'<text:p>{p}</text:p>' for p in paragraphs)
    content_xml = (
        '<?xml version="1.0" encoding="UTF-8"?>'
        '<office:document-content xmlns:office="urn:oasis:names:tc:opendocument:xmlns:office:1.0" '
        'xmlns:text="urn:oasis:names:tc:opendocument:xmlns:text:1.0" '
        'xmlns:xlink="http://www.w3.org/1999/xlink">'
        f'<office:body><office:text>{p_xml}'
        f'<text:p><text:a xlink:href="{link}">GitHub</text:a></text:p>'
        '</office:text></office:body></office:document-content>'
    )
    with zipfile.ZipFile(buf, "w") as zf:
        zf.writestr("mimetype", "application/vnd.oasis.opendocument.text")
        zf.writestr("content.xml", content_xml)
    return buf.getvalue()


def test_universal_intake_rejects_spoofed_executable():
    intake = DocumentIntakeService()
    with pytest.raises(UnsupportedFileTypeError):
        intake.validate_and_prepare(b"MZ\x90\x00\x03\x00\x00\x00fake_exe", "resume.pdf", "application/pdf")


def test_odt_intake_and_native_extraction():
    odt_bytes = _make_odt_bytes([
        "Ananya Krishnan",
        "ananya.k@example.com | +91 98765 43210",
        "Senior Backend Engineer at Acme Systems (2022 - Present)",
    ])
    intake = DocumentIntakeService()
    res_intake = intake.validate_and_prepare(odt_bytes, "ananya_resume.odt", "application/vnd.oasis.opendocument.text")
    assert res_intake.detected_format == "odt"

    extractor = DocumentExtractor()
    extracted = extractor.extract_document(odt_bytes, "ananya_resume.odt")
    assert extracted["file_type"] == "odt"
    assert "Ananya Krishnan" in extracted["text"]
    assert "https://github.com/example" in extracted["detected_links"]
    assert extracted["contact_hints"]["email"] == "ananya.k@example.com"


def test_html_intake_and_native_extraction_with_links():
    html_bytes = (
        "<!DOCTYPE html><html><head><style>body{color:black}</style></head><body>"
        "<h1>Karthik Raja</h1>"
        "<p>karthik@example.com</p>"
        "<a href='https://linkedin.com/in/karthik'>LinkedIn</a>"
        "<ul><li>Built FastAPI microservices handling 10k RPM</li></ul>"
        "</body></html>"
    ).encode("utf-8")
    intake = DocumentIntakeService()
    res_intake = intake.validate_and_prepare(html_bytes, "resume.html", "text/html")
    assert res_intake.detected_format == "html"

    extractor = DocumentExtractor()
    extracted = extractor.extract_document(html_bytes, "resume.html")
    assert extracted["file_type"] == "html"
    assert "Karthik Raja" in extracted["text"]
    assert "color:black" not in extracted["text"]
    assert "https://linkedin.com/in/karthik" in extracted["detected_links"]


def test_rtf_native_extraction_and_unicode():
    rtf_bytes = (
        r"{\rtf1\ansi{\fonttbl\f0 Arial;}\par Priya Nair\par priya@example.com\par "
        r"Built distributed ETL pipelines\par}"
    ).encode("latin-1")
    assert detect_magic_format(rtf_bytes) == "rtf"
    extractor = DocumentExtractor()
    extracted = extractor.extract_document(rtf_bytes, "resume.rtf")
    assert extracted["file_type"] == "rtf"
    assert "Priya Nair" in extracted["text"]
    assert "Arial" not in extracted["text"]


def test_tamil_unicode_preservation_and_language_detection():
    tamil_resume = (
        "கபில் தேவ்\n"
        "kapil@example.com\n"
        "பணி அனுபவம்: மென்பொருள் பொறியாளர், சென்னை (2021 - 2025)\n"
        "திறன்கள்: Python, FastAPI, PostgreSQL\n"
    ).encode("utf-8")
    extractor = DocumentExtractor()
    extracted = extractor.extract_document(tamil_resume, "tamil_resume.txt")
    assert "கபில் தேவ்" in extracted["text"]
    assert extracted["detected_language"] in {"ta", "ta+en"}


def test_tiff_magic_detection_and_corrupted_rejection():
    assert detect_magic_format(b"II*\x00\x08\x00\x00\x00") == "tiff"
    assert detect_magic_format(b"MM\x00*\x00\x00\x00\x08") == "tiff"
    intake = DocumentIntakeService()
    with pytest.raises(CorruptedFileError):
        intake.validate_and_prepare(b"II*\x00broken_tiff_payload", "scan.tiff", "image/tiff")


def test_completeness_audit_preserves_unclassified_blocks_and_flags_missing():
    source_text = (
        "Meera Subramanian\n"
        "meera@example.com\n"
        "Patent Pending: Distributed Zero-Trust Resume Verifier (2025)\n"
        "Volunteer: Girls Who Code Mentor\n"
    )
    structured = {
        "personalInfo": {"name": "Meera Subramanian", "email": "meera@example.com"},
        "experience": [],
    }
    report = audit_extraction_completeness(source_text, structured)
    assert report["total_blocks"] == 4
    assert report["accounted_blocks"] == 2
    assert report["unclassified_count"] == 2
    assert any("Patent Pending" in b["text"] for b in report["unclassified_blocks"])
    assert any(f["field"] == "experience" for f in report["verification_flags"])
    assert report["status"] == "NEEDS_VERIFICATION"


def test_benchmark_metrics_and_source_span_traceability():
    span = SourceSpan(
        start_char=0,
        end_char=12,
        page_number=1,
        line_number=1,
        bbox=[72.0, 64.0, 240.0, 82.0],
        extraction_method="pymupdf_native",
        exact_quote="Zev Kapil",
        section="header",
        confidence=0.99,
    )
    assert span.bbox == [72.0, 64.0, 240.0, 82.0]
    assert span.extraction_method == "pymupdf_native"

    metrics = compute_benchmark_metrics(
        reference_text="Zev Kapil zev@example.com",
        extracted_text="Zev Kapil zev@example.com",
        expected_fields={"name": "Zev Kapil", "email": "zev@example.com", "phone": "+91 99999 88888"},
        predicted_fields={"name": "Zev Kapil", "email": "zev@example.com", "phone": "+91 99999 88888"},
    )
    assert metrics["cer"] == 0.0
    assert metrics["wer"] == 0.0
    assert metrics["field_precision"] == 1.0
    assert metrics["field_recall"] == 1.0
    assert metrics["critical_exact_match"] == 1.0
